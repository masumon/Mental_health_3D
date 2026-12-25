"""Speaks Bengali with Libra-TTS on an ordinary processor.

Our own small runner for the model's ONNX files, so that nothing but well-known packages from PyPI is
needed. The prompt layout follows the model's published code (Apache License 2.0, huggingface.co/Ekam/Libra-TTS).
"""
import json
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

FILES = ("config.json", "tokenizer.json", "onnx/talker.onnx", "onnx/predictor.onnx", "onnx/decoder.onnx", "LICENSE")


class Libra:
    def __init__(self, folder, threads=0):
        folder = Path(folder)
        self.c = json.loads((folder / "config.json").read_text(encoding="utf-8"))
        raw_tok = Tokenizer.from_file(str(folder / "tokenizer.json"))
        self.tok = raw_tok.compile() if hasattr(raw_tok, "compile") else raw_tok
        so = ort.SessionOptions()
        so.intra_op_num_threads = threads
        so.add_session_config_entry("session.intra_op.allow_spinning", "0")
        if "CUDAExecutionProvider" in ort.get_available_providers() and hasattr(ort, "preload_dlls"):
            ort.preload_dlls()  # the card's own libraries, as pip put them
        want = [p for p in ("CUDAExecutionProvider", "CPUExecutionProvider") if p in ort.get_available_providers()]
        onnx_dir = folder / "onnx" if (folder / "onnx" / "talker.onnx").exists() else folder
        self.talker, self.predictor, self.decoder = (
            ort.InferenceSession(str(onnx_dir / f"{n}.onnx"), so, providers=want) for n in ("talker", "predictor", "decoder"))
        self.voices = {v["name"]: v["id"] for v in self.c["voices"]}
        self.rate = self.c["sample_rate"]
        # On a graphics card the model's memory stays on the card between steps instead of going back and forth.
        self.bind = "cuda" if self.talker.get_providers()[0] == "CUDAExecutionProvider" else None

    def _ids(self, s):
        return self.tok.encode(s, add_special_tokens=False).ids

    def _step(self, model, feed, stay):
        """One run of a model. The outputs named in `stay` are kept where the model runs; the rest come back as arrays."""
        if not self.bind:
            return model.run(None, feed)
        io = model.io_binding()
        for name, v in feed.items():
            io.bind_ortvalue_input(name, v if isinstance(v, ort.OrtValue) else ort.OrtValue.ortvalue_from_numpy(v))
        names = [o.name for o in model.get_outputs()]
        for name in names:
            io.bind_output(name, self.bind if name in stay else "cpu")
        model.run_with_iobinding(io)
        return [v if name in stay else v.numpy() for name, v in zip(names, io.get_outputs())]

    @staticmethod
    def _pick(x, rng, temp, k):
        x = x / temp
        x = np.where(x < np.partition(x, -k)[-k], -np.inf, x)
        p = np.exp(x - x.max())
        return int(rng.choice(len(p), p=p / p.sum()))

    def _codes(self, text, voice, style, seed, temp):
        c, t, k = self.c, self.c["tokens"], self.c["codec_ids"]
        rng, top = np.random.default_rng(seed), c["sampling"]["top_k"]
        role = (self._ids(f"<|im_start|>user\n{style}<|im_end|>\n") if style else []) + [t["im_start"], t["assistant"], t["newline"]]
        said = self._ids(f"<|im_start|>assistant\n{text}<|im_end|>\n<|im_start|>assistant\n")[3:-5]
        head = [k["think"], k["think_bos"], c["languages"]["bn"]["id"], k["think_eos"], self.voices[voice], k["pad"]]
        ti = role + [t["tts_pad"]] * 5 + [t["tts_bos"]] + said + [t["tts_eos"], t["tts_pad"]]
        ci = [0] * len(role) + head + [k["pad"]] * (len(said) + 1) + [k["bos"]]
        mask = [0.0] * len(role) + [1.0] * (len(ti) - len(role))
        row = lambda a: np.array([a], np.int64)
        tk, pr = c["talker"], c["predictor"]
        empty = lambda m: np.zeros((m["layers"], 1, m["kv_heads"], 0, m["head_dim"]), np.float32)
        # The talker gives (h, logit, keys, values) and the predictor (logit, keys, values): only the scores are read here.
        keep_t = [o.name for i, o in enumerate(self.talker.get_outputs()) if i != 1]
        keep_p = [o.name for o in self.predictor.get_outputs()[1:]]
        h, logit, pk, pv = self._step(self.talker, dict(
            text_ids=row(ti), text_mask=np.ones((1, len(ti)), np.float32), codec_ids=row(ci), codec_mask=np.array([mask], np.float32),
            codes=np.zeros((1, 0, 16), np.int64), past_k=empty(tk), past_v=empty(tk)), keep_t)
        none_i, none_f = np.zeros((1, 0), np.int64), np.zeros((1, 0), np.float32)
        seen, out = np.zeros(logit.shape[-1], bool), []
        # A take that runs on far past any natural reading has lost its way.
        for f in range(int(len(text) / 12.8 * 12.5 * 3.5) + 90):
            q = logit[0].astype(np.float64)
            q = np.where(seen, np.where(q < 0, q * 1.05, q / 1.05), q)
            stop = q[k["eos"]] if f >= 2 else -np.inf
            q[2048:] = -np.inf
            q[k["eos"]] = stop
            first = self._pick(q, rng, temp, top)
            if first == k["eos"]:
                return np.array(out, np.int64)
            seen[first] = True
            _, a, b = self._step(self.predictor, dict(h=h, code=np.array([first]), past_k=empty(pr), past_v=empty(pr)), keep_p)
            codes = [first]
            for _ in range(15):
                l, a, b = self._step(self.predictor, dict(h=h, code=np.array([codes[-1]]), past_k=a, past_v=b), keep_p)
                codes.append(self._pick(l[0].astype(np.float64), rng, temp, top))
            out.append(codes)
            h, logit, pk, pv = self._step(self.talker, dict(
                text_ids=none_i, text_mask=none_f, codec_ids=none_i, codec_mask=none_f, codes=np.array([[codes]], np.int64), past_k=pk, past_v=pv), keep_t)
        return None

    def _sound(self, codes):
        names = [i for i in self.decoder.get_inputs() if i.name not in ("codes", "start")]
        state, out = {i.name: np.zeros(i.shape, np.float32) for i in names}, []
        for s in range(0, len(codes), 8):
            r = self.decoder.run(["wave"] + ["new_" + i.name for i in names], {"codes": codes[None, s:s + 8], "start": np.array([s], np.int64), **state})
            out.append(r[0][0])
            state = {i.name: v for i, v in zip(names, r[1:])}
        return np.concatenate(out)

    def say(self, text, voice, style="", seed=1, temp=0.5):
        """One take as mono floats at `self.rate`, or None when the take did not end by itself."""
        codes = self._codes(text, voice, style, seed, temp)
        return None if codes is None or len(codes) < 4 else self._sound(codes)

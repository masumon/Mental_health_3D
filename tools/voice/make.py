"""Makes the app's spoken lines on your own computer, free and offline once the model is here.

  python tools/voice/make.py get                      fetch the model once (about 1.7 GB)
  python tools/voice/make.py list                     what there is to say, by voice and tone
  python tools/voice/make.py try --voice nina         a few lines to listen to first; girl and boy are the children
  python tools/voice/make.py samples                  a minute with all six kinds of voice, voice-build/samples/six.mp3
  python tools/voice/make.py make [--only low-mood]   speak every line; stop it any time, it goes on where it was
  python tools/voice/make.py redo lo-outside-3 ...    other takes of lines you did not like
  python tools/voice/make.py pack                     put the finished files into the app (only when cleared)

Everything it makes goes to voice-build/, which Git ignores.
"""
import argparse
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SRC, OUT, MODEL = ROOT / "src" / "content", ROOT / "voice-build", ROOT / "voice-build" / "model"
REPO, REVISION = "Ekam/Libra-TTS", "a29b9e64155bffd08966f180502ca412cb358c92"  # the files the samples were made with
read = lambda p: json.loads(Path(p).read_text(encoding="utf-8"))
CAST, SAY_AS = read(HERE / "cast.json"), read(HERE / "say_as.json")["words"]
SPEAKERS = read(HERE / "speakers.json")  # who says each line: npm run sheets
URGENT = re.compile("৯৯৯|দেরি নয়|দেরি না করে|জরুরি")


# ---- what is said, by whom, in which tone -------------------------------------------------------------

def other_than(names, narrator):
    return next((n for n in names if n != narrator), names[0])


def voices_of(person):
    """The voices a person may have, best first: their own, or those for a woman, a man or a child."""
    return CAST["people"].get(person) or CAST["anyone"][SPEAKERS["sex"].get(person, person)]


def lesson_lines(d):
    hero, sex = SPEAKERS["hero"].get(d["id"]), SPEAKERS["sex"]
    n = CAST["narrator"]
    teller = n["default"] if not hero else n["female"] if sex[hero] in ("woman", "girl") else n["male"]
    for s in d["scenes"]:
        for g in s["segments"]:
            who, how, person = g.get("who"), g.get("voice"), SPEAKERS["lines"].get(g["id"])
            voice, tone = teller, "tender" if how == "companion" else "guide"
            if who or how == "inner":
                if who and not person:
                    raise ValueError(f"nobody is known to say {g['id']}: run npm run sheets")
                if person:
                    voice = other_than(voices_of(person), None if who in (None, "hero") else teller)
                tone = "inner" if how == "inner" else "doctor" if who == "doctor" else "tender" if how == "companion" else "talk"
                if tone in ("talk", "tender") and sex.get(person, person) in ("girl", "boy"):
                    tone = "child"
            if URGENT.search(g["text"]):
                tone = "steady"
            yield g["id"], g["text"], voice, tone
        t = s.get("interaction") or {}
        i, asked = s["id"], [("ask", t.get("prompt"), "guide"), ("done", t.get("done") or t.get("success"), "tender")]
        for n_, o in enumerate(t.get("options") or [], 1):
            asked += [(f"opt-{n_}", o["text"], "guide"), (f"reply-{n_}", o["reply"], "tender")]
        for n_, o in enumerate(t.get("spots") or [], 1):
            asked.append((f"reply-{n_}", o["reply"], "tender"))
        for part, text, tone in asked:
            if text and not (part.startswith("opt") and t.get("type") not in ("recognise", "say")):
                yield f"{i}-{part}", text, teller, "steady" if URGENT.search(text) else tone


def lines():
    """Every spoken line of the app as (group, id, text, voice, tone). The ids are the ones the app asks for."""
    one = CAST["narrator"]["default"]
    out = [("calm", f"{s['id']}-{k}", s[f], one, "calming") for s in read(SRC / "calm.json")["steps"] for k, f in (("a", "text"), ("b", "more"))]
    out += [("calm", "breath-in", "হালকা করে নিন", one, "calming"), ("calm", "breath-out", "ধীরে ছাড়ুন", one, "calming")]
    h = read(SRC / "help.json")
    out.append(("help", h["ask"]["id"], h["ask"]["text"], one, "calming"))
    for door, d in h["doors"].items():
        out += [("help", f"help-{door}-{i}", t, one, "steady" if door == "danger" else "tender") for i, t in enumerate(d["lines"], 1)]
    b = read(SRC / "body.json")
    out.append(("body", b["ask"]["id"], b["ask"]["text"], one, "guide"))
    for s in b["spots"]:
        out += [("body", f"where-{s['id']}-{i}", t, one, "steady" if URGENT.search(t) else "guide") for i, t in enumerate(s["lines"], 1)]
    out += [("body", f"part-{p['id']}", f"{p['name']}। {p['info']}", one, "guide") for p in read(SRC / "anatomy.json")["parts"]]
    for f in sorted((SRC / "lessons").glob("*.json")):
        d = read(f)
        out += [(d["id"], *x) for x in lesson_lines(d)]
    return out


def for_the_ear(text):
    """The words as the voice should read them. A number nobody has spelled out stops the line."""
    for k in sorted(SAY_AS, key=len, reverse=True):
        text = re.sub(rf"(?<![০-৯A-Za-z]){re.escape(k)}(?![০-৯A-Za-z])", SAY_AS[k], text)
    left = re.findall("[০-৯0-9A-Za-z]+", re.sub("<[a-z ]+>", "", text))  # <breath> and the like are for the voice
    if left:
        raise ValueError(f"write how to say {', '.join(left)} in tools/voice/say_as.json")
    return re.sub(r"\s+", " ", text).strip()


def reading(id_, voice, tone):
    """How a line is read: the model's voice, the style, how free, and for a child what makes the voice small."""
    t, child = CAST["tones"][tone], CAST["children"].get(voice)
    old = CAST["elders"].get(voice)
    if old:
        return old["from"], t["style"], t["temp"], old, None
    if not child:
        return voice, t["style"], t["temp"], None, None
    mood = CAST["child_lines"].get(id_, "curious")
    return child["from"], child["styles"][mood], child["temp"], child, mood


# ---- speaking, choosing, saving ------------------------------------------------------------------------

def score(x, raw, sr, text):
    """Lower is better. Timing, pauses and pitch only: no machine here can hear feeling, so a person listens after."""
    import polish
    a, b = polish.edges(raw, sr)
    secs, chars = (b - a) / sr, len(re.sub("[^\u0980-\u09ff]", "", text))
    speed = chars / max(secs, 0.1)
    inside = polish.silences(raw, sr)
    breaks = len(re.findall("[,।?!;]", text.rstrip("।?! ")))
    mid, moves, falls = polish.pitch(x, sr)
    bad = 3 * max(0, abs(np_log(speed / 8.5)) - 0.35)            # rushed, or words lost
    bad += 0.6 * abs(len(inside) - breaks) + 1.5 * sum(max(0, s - 1.3) for s in inside)
    bad += 0.8 * max(0, 1.6 - moves) + 0.5 * max(0, moves - 4.5)  # flat, or wandering
    bad += 0.0 if text.rstrip().endswith("?") else 0.3 * max(0, 0.5 - falls)
    bad += 0.5 * len(polish.clicks(raw)) + (2 if len(raw) - b < 0.02 * sr else 0)
    return bad, dict(seconds=round(secs, 2), pauses=[round(s, 2) for s in inside], pitch=round(mid), moves=round(moves, 2), falls=round(falls, 2))


def np_log(v):
    import math
    return math.log(max(v, 1e-6))


def speak(todo, takes, out, first_seed=1, ears=None, again=False):
    import numpy as np
    import soundfile as sf
    import polish
    from child import older, shape
    from libra import Libra
    if not (MODEL / "onnx" / "talker.onnx").exists() and not (MODEL / "talker.onnx").exists():
        sys.exit("The model is not here yet: python tools/voice/make.py get")
    tts, log = Libra(MODEL), out / "lines.json"
    done = read(log) if log.exists() else {}
    for k, (group, id_, text, voice, tone) in enumerate(todo, 1):
        t = CAST["tones"][tone]
        try:
            said = for_the_ear(text)
        except ValueError as e:
            print(f"SKIPPED {id_}: {e}")
            continue
        reader, style, temp, child, mood = reading(id_, voice, tone)
        what = [said, reader, style, temp, t["tail"]] + ([child, mood] if child else [])
        key = hashlib.sha256(json.dumps(what, ensure_ascii=False).encode()).hexdigest()[:16]
        file = out / group / f"{id_}.mp3"
        if not again and done.get(id_, {}).get("key") == key and file.exists():
            continue
        best = None
        for seed in range(first_seed, first_seed + takes):
            raw = tts.say(said, reader, style, seed, temp)
            if raw is None:
                continue
            if child:
                raw = shape(raw, tts.rate, child, mood) if mood else older(raw, tts.rate, child)
            x = polish.clean(raw, tts.rate)
            bad, about = score(x, raw, tts.rate, said)
            if ears:
                about["heard_wrong"] = round(ears(raw, tts.rate, said), 3)
                bad += 6 * about["heard_wrong"]
            if best is None or bad < best[0]:
                best = (bad, seed, x, about)
        if best is None:
            print(f"FAILED  {id_}: no take ended by itself, try redo")
            continue
        bad, seed, x, about = best
        x = np.concatenate([x, np.zeros(int(t["tail"] * tts.rate), np.float32)])
        file.parent.mkdir(parents=True, exist_ok=True)
        # 24 kHz mono at 48 kbit/s: about 0.36 MB a minute.
        sf.write(file, x, tts.rate, format="MP3", bitrate_mode="CONSTANT", compression_level=MP3_48)
        done[id_] = dict(key=key, group=group, text=text, said=said, voice=voice, tone=tone, mood=mood, seed=seed, bad=round(bad, 2), length=round(len(x) / tts.rate, 2), **about)
        log.write_text(json.dumps(done, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{k}/{len(todo)} {id_} {voice} {tone} take {seed} {about['seconds']} s")
    return done


def samples(all_, takes):
    """One minute to listen to before thousands of lines are made: every kind of voice, two or three lines of the app each."""
    import numpy as np
    import soundfile as sf
    by, out = {x[1]: x for x in all_}, OUT / "samples"
    todo = [("six", f"{who}-{i}", by[id_][2], voice, by[id_][4]) for who, (voice, *ids) in CAST["samples"].items() for i, id_ in enumerate(ids, 1)]
    speak(todo, takes, out)
    parts, rate = [], None
    for _, id_, *_ in todo:
        file = out / "six" / f"{id_}.mp3"
        if not file.exists():
            sys.exit(f"{id_} was not made")
        x, rate = sf.read(file, dtype="float32")
        last = parts and not id_.endswith("-1")
        parts += [np.zeros(int((0.3 if last else 1.2) * rate), np.float32), x]
    sf.write(out / "six.mp3", np.concatenate(parts), rate, format="MP3", bitrate_mode="CONSTANT", compression_level=MP3_48)
    print(f"{out / 'six.mp3'}: {sum(map(len, parts)) / rate:.0f} s, {', '.join(CAST['samples'])}")


# libsndfile maps 0..1 onto the bit rates of the format; at 24 kHz they run from 160 down to 8 kbit/s.
MP3_48 = (160 - 48) / (160 - 8)


def listener():
    """Optional second opinion: a speech recogniser writes down what it hears. pip install -r tools/voice/requirements-check.txt"""
    import librosa
    import torch
    from transformers import AutoModelForCTC, Wav2Vec2CTCTokenizer, Wav2Vec2FeatureExtractor
    name = "arijitx/wav2vec2-xls-r-300m-bengali"
    model, fe = AutoModelForCTC.from_pretrained(name).eval(), Wav2Vec2FeatureExtractor.from_pretrained(name)
    tok = Wav2Vec2CTCTokenizer.from_pretrained(name)
    only = lambda s: re.sub("[^\u0980-\u09e5]", "", s)

    def wrong(x, sr, text):
        y = librosa.resample(x, orig_sr=sr, target_sr=16000)
        with torch.no_grad():
            got = model(**fe(y, sampling_rate=16000, return_tensors="pt")).logits.argmax(-1)[0]
        a, b = only(text), only(tok.decode(got))
        d = list(range(len(b) + 1))
        for i, c in enumerate(a, 1):
            p, d[0] = d[0], i
            for j, e in enumerate(b, 1):
                p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (c != e))
        return d[-1] / max(1, len(a))
    return wrong


# ---- into the app --------------------------------------------------------------------------------------

def pack():
    if CAST["cleared"] is not True:
        sys.exit("Not cleared: whose voices these are is not established. Read docs/voice-making.md, part 1. Nothing was changed.")
    done, want = read(OUT / "takes" / "lines.json"), {x[1]: x for x in lines()}
    files, missing = {}, [i for i, x in want.items() if done.get(i, {}).get("text") != x[2]]
    for id_ in want:
        if id_ in missing:
            continue
        d = done[id_]
        to = ROOT / "public" / "voice" / d["group"] / f"{id_}.mp3"
        to.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(OUT / "takes" / d["group"] / f"{id_}.mp3", to)
        files[id_] = {"src": f"voice/{d['group']}/{id_}.mp3", "seconds": d["length"]}
    (SRC / "voice-pack.json").write_text(json.dumps(
        {"id": "libra", "label": "কম্পিউটারে তৈরি কণ্ঠ", "licence": "Apache-2.0", "source": f"https://huggingface.co/{REPO}", "files": files},
        ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    size = sum((ROOT / "public" / f["src"]).stat().st_size for f in files.values()) / 1e6
    print(f"{len(files)} lines, {size:.0f} MB. {len(missing)} not made or changed since, spoken by the phone's own voice: {' '.join(missing[:12])}")


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("do", choices=["get", "list", "try", "samples", "make", "redo", "pack"])
    p.add_argument("ids", nargs="*", help="for redo: ids of lines")
    p.add_argument("--only", nargs="*", help="lessons, or calm, help, body")
    p.add_argument("--voice", help="for try: another voice, or girl, boy")
    p.add_argument("--takes", type=int, default=4)
    p.add_argument("--seed", type=int, default=0, help="for redo: first take number, a new one gives new takes")
    p.add_argument("--check", action="store_true", help="also let a speech recogniser compare the takes")
    a = p.parse_args()
    if a.do == "get":
        from huggingface_hub import snapshot_download
        from libra import FILES
        print(snapshot_download(REPO, revision=REVISION, allow_patterns=list(FILES), local_dir=MODEL))
        return
    if a.do == "pack":
        return pack()
    all_ = [x for x in lines() if not a.only or x[0] in a.only]
    if a.do == "list":
        count = {}
        for x in all_:
            count[(x[3], x[4])] = count.get((x[3], x[4]), 0) + 1
            try:
                for_the_ear(x[2])
            except ValueError as e:
                print(f"{x[1]}: {e}")
            if x[3] in CAST["children"] and x[1] not in CAST["child_lines"]:
                print(f"{x[1]}: a child says this; give it a mood under child_lines in cast.json")
        for (v, t), n in sorted(count.items()):
            print(f"{v:6} {t:8} {n}")
        print(f"{len(all_)} lines, {sum(len(x[2]) for x in all_)} letters")
        return
    ears = listener() if a.check else None
    if a.do == "samples" or a.do == "make" and not (OUT / "samples" / "six.mp3").exists():
        samples(list(lines()), a.takes)
        if a.do == "samples":
            return
    if a.do == "try":
        grown = ("calm-1-b", "calm-2-a", "calm-2-b", "help-danger-1", "help-alone-1", "help-alone-2", "breath-out")
        kids = ("cf-onset-3", "cf-cloud-2", "cf-close-3", "om-morning-3", "an-home-4", "om-close-6")  # Tuni, then Tutul
        some = [x for x in all_ if x[1] in kids and a.voice in (None, x[3]) or x[1] in grown and a.voice not in CAST["children"]]
        speak([(g, i, t, a.voice or v, k) for g, i, t, v, k in some], a.takes, OUT / "try" / (a.voice or "cast"), ears=ears)
    elif a.do == "redo":
        log = OUT / "takes" / "lines.json"
        done = read(log) if log.exists() else {}
        for x in [x for x in all_ if x[1] in a.ids]:
            speak([x], a.takes, OUT / "takes", first_seed=a.seed or done.get(x[1], {}).get("seed", 0) + a.takes, ears=ears, again=True)
    else:
        speak(all_, a.takes, OUT / "takes", ears=ears)


if __name__ == "__main__":
    main()

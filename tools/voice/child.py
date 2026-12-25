"""Turns a grown-up reading into a child's voice. No child was recorded, and nobody real is imitated.

How a child differs from a grown person: the mouth and throat are smaller, so every resonance (formant)
lies higher, and the voice itself is higher. At eight a girl and a boy speak at about the same pitch; the ear
tells them apart by the resonances, which lie about a tenth lower in the boy (Perry, Ohde & Ashmead 2001).
So the girl is made from a woman's voice and the boy from a man's. The numbers are in cast.json.
"""
import sys


def shape(x, sr, how, mood):
    """`how` is an entry of cast.json `children`. Returns the sound at the same sample rate."""
    import numpy as np
    if "size" in how:  # a smaller body: pitch and resonances rise together, and the words come faster by as much
        from scipy.signal import resample_poly
        return resample_poly(x, 100, round(100 * how["size"])).astype(np.float32)
    try:
        import parselmouth
        from parselmouth.praat import call
    except ImportError:
        sys.exit("The boys' voice needs one more free package: pip install -r tools/voice/requirements.txt")
    lo, hi = how["search"]  # where the grown reader's own pitch lies, in Hz
    sound = parselmouth.Sound(x.astype(np.float64), sr)
    out = call(sound, "Change gender", lo, hi, how["formants"], how["pitch"][mood], 1.0, how["duration"])
    return out.values[0].astype(np.float32)


def older(x, sr, how):
    """An old person from a grown reader: slower, a little lower and a little darker. No shaking is put in: it would be a mask.
    `how` is an entry of cast.json `elders`. With age people speak more slowly; the rest is kept slight, so that it stays a person."""
    import numpy as np
    try:
        import parselmouth
        from parselmouth.praat import call
    except ImportError:
        sys.exit("The old voices need one more free package: pip install -r tools/voice/requirements.txt")
    lo, hi = how["search"]
    sound = parselmouth.Sound(np.asarray(x, np.float64), sr)
    f = sound.to_pitch(pitch_floor=lo, pitch_ceiling=hi).selected_array["frequency"]
    mid = float(np.median(f[f > 0])) if (f > 0).any() else 0.0  # 0 leaves the pitch as it is
    out = call(sound, "Change gender", lo, hi, how["formants"], mid * how["lower"], 1.0, how["duration"])
    return out.values[0].astype(np.float32)

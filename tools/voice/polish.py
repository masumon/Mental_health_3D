"""Light clean-up of one spoken line, and the numbers used to choose between takes. No heavy effects."""
import numpy as np
from scipy.signal import butter, lfilter, sosfilt, sosfiltfilt


def level(x, sr):
    """Loudness in LUFS (ITU-R BS.1770, gated), mono."""
    def shelf(f0, g, q):
        a, w = 10 ** (g / 40), 2 * np.pi * f0 / sr
        c, al, r = np.cos(w), np.sin(w) / (2 * q), 2 * np.sqrt(a)
        b = np.array([a * ((a + 1) + (a - 1) * c + r * al), -2 * a * ((a - 1) + (a + 1) * c), a * ((a + 1) + (a - 1) * c - r * al)])
        d = np.array([(a + 1) - (a - 1) * c + r * al, 2 * ((a - 1) - (a + 1) * c), (a + 1) - (a - 1) * c - r * al])
        return b / d[0], d / d[0]
    b, a = shelf(1681.97, 4.0, 0.7072)
    y = lfilter(b, a, x)
    w = 2 * np.pi * 38.135 / sr
    al, c = np.sin(w) / (2 * 0.5003), np.cos(w)
    y = lfilter(np.array([(1 + c) / 2, -(1 + c), (1 + c) / 2]) / (1 + al), np.array([1 + al, -2 * c, 1 - al]) / (1 + al), y)
    n, hop = int(0.4 * sr), int(0.1 * sr)
    if len(y) < n:
        y = np.pad(y, (0, n - len(y)))
    e = np.array([np.mean(y[i:i + n] ** 2) for i in range(0, len(y) - n + 1, hop)]) + 1e-12
    db = -0.691 + 10 * np.log10(e)
    if (db > -70).sum() == 0:
        return -99.0
    gate = -0.691 + 10 * np.log10(e[db > -70].mean()) - 10
    return float(-0.691 + 10 * np.log10(e[(db > -70) & (db > gate)].mean()))


def edges(x, sr, floor=0.006):
    """Where speech starts and ends, in samples."""
    w = int(0.02 * sr)
    k = np.convolve(np.abs(x), np.ones(w) / w, "same")
    i = np.where(k > max(floor, 0.03 * k.max()))[0]
    return (int(i[0]), int(i[-1])) if len(i) else (0, len(x) - 1)


def clicks(x):
    """Single samples that jump far more than their neighbours."""
    d = np.abs(np.diff(x, 2))
    near = np.convolve(d, np.ones(65) / 65, "same") + 1e-4
    return np.where((d > 14 * near) & (d > 0.05))[0]


def clean(x, sr, target=-20.0, peak=-3.0, end=0.22):
    """Trim, mend clicks, soften sharp s sounds, a touch of warmth, a soft end, even loudness."""
    x = np.asarray(x, np.float64).copy()
    a, b = edges(x, sr)
    x = x[max(0, a - int(0.09 * sr)):min(len(x), b + int((end + 0.06) * sr))]
    for i in clicks(x):
        lo, hi = max(0, i - 3), min(len(x) - 1, i + 5)
        x[lo:hi] = np.linspace(x[lo], x[hi], hi - lo)
    x = sosfiltfilt(butter(2, 65, "highpass", fs=sr, output="sos"), x)
    # Sharp s: only the 4.5 to 10 kHz band, only while it outweighs the rest, at most 6 dB.
    hiss = sosfiltfilt(butter(4, [4500, min(10000, sr * 0.46)], "bandpass", fs=sr, output="sos"), x)
    w = np.hanning(int(0.016 * sr)); w /= w.sum()
    s, whole = np.sqrt(np.convolve(hiss ** 2, w, "same")), np.sqrt(np.convolve(x ** 2, w, "same")) + 1e-6
    over = 20 * np.log10(np.maximum(s / whole / 0.45, 1e-6)) + 20 * np.log10(np.maximum(s / (np.sqrt(np.mean(x ** 2)) * 0.35 + 1e-9), 1e-6)).clip(-20, 6) * 0.5
    cut = 10 ** (-np.convolve(np.clip(over * 0.6, 0, 6), w, "same") / 20)
    x = x + hiss * (cut - 1)
    # Warmth: about 1.5 dB more body under 250 Hz, and a very faint near wall instead of a dead booth.
    x = x + 0.19 * sosfilt(butter(1, 250, "lowpass", fs=sr, output="sos"), x)
    soft = sosfilt(butter(1, 3000, "lowpass", fs=sr, output="sos"), x)
    for ms, g in ((13, 0.045), (21, 0.032), (34, 0.02)):
        d = int(ms * sr / 1000)
        x[d:] += g * soft[:-d]
    n = int(0.012 * sr); x[:n] *= np.linspace(0, 1, n)
    m = min(len(x), int(end * sr)); x[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2
    x *= 10 ** ((target - level(x, sr)) / 20)
    top, lim = np.abs(x).max(), 10 ** (peak / 20)
    if top > lim:  # round the few highest peaks, never clip
        knee = lim * 0.7
        big = np.abs(x) > knee
        x[big] = np.sign(x[big]) * (knee + (lim - knee) * np.tanh((np.abs(x[big]) - knee) / (lim - knee)))
    return x.astype(np.float32)


def pitch(x, sr):
    """Median pitch in Hz, its movement in semitones, and how far the last part falls below the middle."""
    n, hop, f = int(0.045 * sr), int(0.015 * sr), []
    for i in range(0, len(x) - n, hop):
        w = x[i:i + n] - np.mean(x[i:i + n])
        if np.sqrt(np.mean(w ** 2)) < 0.012:
            continue
        r = np.fft.irfft(np.abs(np.fft.rfft(w * np.hanning(n), 2 * n)) ** 2)[:n]
        lo, hi = int(sr / 420), int(sr / 70)
        j = lo + int(np.argmax(r[lo:hi]))
        if r[j] > 0.45 * r[0]:
            f.append(sr / j)
    if len(f) < 8:
        return 0.0, 0.0, 0.0
    f = np.array(f); mid = np.median(f)
    st = 12 * np.log2(f / mid); st = st[np.abs(st) < 9]
    return float(mid), float(np.std(st)), float(-np.median(st[-max(4, len(st) // 7):]))


def silences(x, sr, least=0.12):
    """Lengths of the pauses inside a line, in seconds."""
    a, b = edges(x, sr)
    w = int(0.02 * sr)
    q = np.convolve(np.abs(x[a:b]), np.ones(w) / w, "same") < 0.006
    out, run = [], 0
    for v in q:
        if v: run += 1
        else:
            if run > least * sr: out.append(run / sr)
            run = 0
    return out

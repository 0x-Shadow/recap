"""Render the original instrumental used by the recap. Requires numpy and ffmpeg."""
from pathlib import Path
import subprocess
import tempfile
import wave

import numpy as np

RATE = 24000
BEAT = 60 / 76
BARS = 16
LENGTH = round(BARS * 4 * BEAT * RATE)
mix = np.zeros((LENGTH, 2), dtype=np.float64)
rng = np.random.default_rng(42)


def add_note(note, when, duration, level, pan=0, bell=False):
    count = round(duration * RATE)
    t = np.arange(count) / RATE
    frequency = 440 * 2 ** ((note - 69) / 12)
    attack = 1 - np.exp(-t * (90 if bell else 45))
    decay = np.exp(-t * (2.1 if bell else 1.35))
    release = np.minimum(1, np.maximum(0, (duration - t) / .16))
    signal = np.zeros(count)
    partials = [(1, 1), (2.002, .30), (3.009, .12), (4.018, .055), (5.03, .025)]
    if bell:
        partials = [(1, 1), (2.76, .23), (4.12, .09)]
    for ratio, amplitude in partials:
        phase = rng.uniform(-.08, .08)
        signal += amplitude * np.sin(2 * np.pi * frequency * ratio * t + phase) * np.exp(-t * (ratio - 1) * .28)
    signal *= attack * decay * release * level
    indices = (round(when * RATE) + np.arange(count)) % LENGTH
    mix[indices, 0] += signal * np.sqrt((1 - pan) / 2)
    mix[indices, 1] += signal * np.sqrt((1 + pan) / 2)


chords = [
    [45, 52, 60, 64], [41, 48, 57, 64], [48, 55, 59, 64], [43, 50, 59, 62],
    [45, 52, 59, 64], [41, 48, 57, 60], [50, 57, 60, 65], [43, 50, 57, 62],
]
melody = [
    [72, 76, 71], [69, 72, 76], [74, 71, 67], [69, 71, 74],
    [76, 72, 69], [72, 67, 69], [74, 77, 76], [71, 69, 67],
]
for bar in range(BARS):
    chord = chords[bar % len(chords)]
    at = bar * 4 * BEAT
    add_note(chord[0], at, 2.8, .13, -.15)
    for step, tone in enumerate([1, 2, 3, 2, 1, 3]):
        add_note(chord[tone], at + step * BEAT * .62, 1.8, .065, -.4 + step * .14)
    for step, note in enumerate(melody[bar % len(melody)]):
        if bar >= 8 and step == 1 and bar % 2:
            note += 2
        add_note(note, at + (0.55 + step * 1.18) * BEAT, 1.7, .07, .25, True)

# Short stereo reflections, wrapped around the loop boundary.
dry = mix.copy()
for seconds, gain, cross in [(.071, .12, True), (.119, .10, False), (.211, .08, True), (.347, .05, False), (.53, .035, True)]:
    mix += np.roll(dry[:, ::-1] if cross else dry, round(seconds * RATE), axis=0) * gain
mix *= .24 / max(1e-9, np.max(np.abs(mix)))
pcm = (np.clip(mix, -1, 1) * 32767).astype("<i2")
output = Path(__file__).with_name("our-sky.mp4")
with tempfile.TemporaryDirectory() as temp:
    wav = Path(temp) / "soundtrack.wav"
    with wave.open(str(wav), "wb") as stream:
        stream.setnchannels(2)
        stream.setsampwidth(2)
        stream.setframerate(RATE)
        stream.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(output)], check=True)
print(output)

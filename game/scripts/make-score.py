"""Original score for Botherby Municipal Court. Requires numpy and ffmpeg."""
from pathlib import Path
import math
import subprocess
import tempfile
import wave
import numpy as np

rate = 24000
out = Path(__file__).resolve().parents[1] / "public" / "music"
out.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(42)

def make(name, bpm, melody, chords):
    beat = 60 / bpm
    length = len(chords) * 4 * beat
    mix = np.zeros(int(length * rate))
    def note(start, pitch, duration, level, instrument):
        offset = int(start * rate)
        count = min(int(duration * rate), len(mix) - offset)
        if count <= 0:
            return
        t = np.arange(count) / rate
        f = 440 * 2 ** ((pitch - 69) / 12)
        if instrument == "bell":
            sound = (np.sin(2 * np.pi * f * t) + .32 * np.sin(2 * np.pi * f * 2.01 * t) + .12 * np.sin(2 * np.pi * f * 3.98 * t)) * np.exp(-4.8 * t)
        elif instrument == "bass":
            sound = (np.sin(2 * np.pi * f * t) + .34 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t)) * np.exp(-6 * t)
        elif instrument == "pluck":
            sound = sum(np.sin(2 * np.pi * f * h * t) / (h ** 1.5) for h in range(1, 6)) * np.exp(-8 * t)
        else:
            sound = rng.normal(0, 1, count) * np.exp(-28 * t) * .35
        envelope = np.minimum(1, t * 180) * np.minimum(1, (duration - t) * 35)
        mix[offset:offset + count] += sound * envelope * level
    for bar, chord in enumerate(chords):
        root, third, fifth, seventh = chord
        for step in range(4):
            note((bar * 4 + step) * beat, root - 12 if step % 2 == 0 else fifth - 12, beat * .85, .20, "bass")
            note((bar * 4 + step + .5) * beat, 60, beat * .32, .09, "brush")
        for step in [0.5, 2.5]:
            for j, pitch in enumerate([third, fifth, seventh]):
                note((bar * 4 + step) * beat + j * .008, pitch + 12, beat * .7, .055, "pluck")
    for position, pitch, duration in melody:
        note(position * beat, pitch, duration * beat, .21, "bell")
    mix[:120] *= np.linspace(0, 1, 120)
    mix[-720:] *= np.linspace(1, 0, 720)
    mix *= min(.88 / max(abs(mix)), 1)
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        with wave.open(tmp.name, "wb") as f:
            f.setparams((1, 2, rate, 0, "NONE", "not compressed"))
            f.writeframes((mix * 32767).astype("<i2").tobytes())
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp.name, "-codec:a", "libmp3lame", "-b:a", "96k", str(out / (name + ".mp3"))], check=True)

chords = [(48,52,55,59),(45,48,52,55),(50,53,57,60),(43,47,50,53)]
melody = [(0,72,.7),(1,76,.45),(1.75,79,.6),(2.75,76,.7),(3.5,74,.4),
          (4,72,.7),(5,69,.5),(5.75,72,.8),(7,76,.7),(8,77,.6),(9,76,.5),
          (9.75,74,.8),(11,69,.6),(12,71,.6),(13,74,.5),(13.75,77,.7),(15,74,.7)]
turn = [(53,57,60,64),(52,55,59,62),(50,53,57,60),(43,47,50,53)]
home = [(48,52,55,59),(50,53,57,60),(43,47,50,53),(48,52,55,59)]
progression = chords + turn + chords + home
def variations(theme):
    answer = [(0,77,.7),(1,76,.5),(2,74,.7),(3,71,.6),(4,72,1),
              (6,76,.6),(7,79,.7),(8,81,.7),(9,77,.7),(10,74,1),
              (12,71,.7),(13,74,.7),(14,67,1.4)]
    return (theme + [(p+16,n,d) for p,n,d in answer]
            + [(p+32,n,d) for p,n,d in theme if p not in (1.75,9.75)]
            + [(p+48,n,d) for p,n,d in answer])
make("court", 106, variations(melody), progression)
riot = [(p, n + (12 if p % 4 == 0 else 0), d * .8) for p,n,d in melody]
make("riot", 146, variations(riot), progression)
verdict = [(0,72,1),(1,79,.6),(2,84,.8),(3,79,.7),(4,76,1.4),(6,72,1.5),
           (8,77,.6),(9,81,.7),(10,79,.8),(12,74,.8),(13,71,.7),(14,72,1.8)]
make("verdict", 118, variations(verdict), progression)

"""Render dialogue from export-voices.mjs using Kokoro v1.0.
Set KOKORO_MODEL and KOKORO_VOICES to the downloaded model paths.
Requires kokoro-onnx, soundfile, numpy and ffmpeg.
"""
import json
import os
import subprocess
from pathlib import Path
from kokoro_onnx import Kokoro
import numpy as np

model = Kokoro(os.environ["KOKORO_MODEL"], os.environ["KOKORO_VOICES"])
out = Path(__file__).resolve().parents[1] / "public" / "voices"
out.mkdir(parents=True, exist_ok=True)
voices = {"kit":"am_michael","min":"af_heart","nell":"bf_emma",
          "quill":"bm_george","bea":"af_bella","guest":"am_fenrir"}
lines_path = os.environ.get("VOICE_LINES_PATH", str(Path(__file__).resolve().parents[1] / ".cache" / "voice-lines.json"))
lines = json.load(open(lines_path))
manifest_path = Path(__file__).resolve().parents[1] / "voice-manifest.json"
manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
for i, line in enumerate(lines):
    target = out / (line["id"] + ".mp3")
    if target.exists() and manifest.get(line["id"]) == line["speechHash"]:
        continue
    voice = voices.get(line["voice"], "af_heart")
    samples, rate = model.create(line["speechText"], voice=voice, speed=1.04, lang="en-us", trim=False)
    samples = np.asarray(samples, dtype=np.float32)
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","f32le","-ar",str(rate),"-ac","1","-i","pipe:0","-af","loudnorm=I=-19:TP=-2:LRA=7","-codec:a","libmp3lame","-b:a","48k",str(target)],input=samples.tobytes(),check=True)
    manifest[line["id"]] = line["speechHash"]
    manifest_path.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
    print(line["id"], line["speechText"], flush=True)
    if i % 25 == 0:
        print(i, line["id"], flush=True)

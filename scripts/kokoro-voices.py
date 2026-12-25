"""Read the English lines in scripts/voice-lines.csv with a local Kokoro model.

  pip install kokoro-onnx
  node scripts/make-voices.mjs --export
  python scripts/kokoro-voices.py kokoro-v1.0.onnx voices-v1.0.bin out/
  node scripts/make-voices.mjs --import out/
"""
import csv, pathlib, sys, wave
import numpy as np
from kokoro_onnx import Kokoro

cast = {'narrator': ('af_heart', .95), 'nana': ('af_kore', .95), 'hachi': ('af_bella', 1.08)}
model, voices, out = sys.argv[1:4]
kokoro, out = Kokoro(model, voices), pathlib.Path(out)
out.mkdir(parents=True, exist_ok=True)
rows = csv.DictReader(open(pathlib.Path(__file__).with_name('voice-lines.csv'), encoding='utf-8-sig'))
for row in rows:
    if row['language'] != 'en':
        continue
    voice, speed = cast[row['speaker']]
    audio, rate = kokoro.create(row['text'], voice=voice, speed=speed, lang='en-us')
    audio = audio / max(1e-6, float(np.abs(audio).max())) * .89
    with wave.open(str(out / pathlib.Path(row['file']).with_suffix('.wav')), 'wb') as f:
        f.setparams((1, 2, rate, 0, 'NONE', ''))
        f.writeframes((audio * 32767).astype('<i2').tobytes())
    print(row['file'])

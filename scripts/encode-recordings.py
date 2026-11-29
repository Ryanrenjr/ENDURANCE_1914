"""Encode actual Phase 05 browser captures without cuts, speed changes or audio."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
import argparse
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--phase', default='phase-05', choices=['phase-05', 'phase-05-5', 'phase-06'])
args = parser.parse_args()
folder = ROOT / 'docs/recordings' / args.phase
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
media = []
manifest = folder / 'captures.json'
originals = ([folder / f"{item['name']}.webm" for item in json.loads(manifest.read_text(encoding='utf-8'))['captures']]
             if manifest.exists() else sorted(folder.glob('*.webm')))
for original in originals:
    if original.parent.resolve() != folder.resolve():
        raise RuntimeError('Capture path must stay in the phase folder')
    info = subprocess.run([ffmpeg, '-hide_banner', '-i', str(original)], capture_output=True, text=True).stderr
    duration = re.search(r'Duration: ([0-9:.]+)', info)
    if not duration:
        raise RuntimeError(f'Unable to inspect capture: {original.name}')
    output = original.with_suffix('.mp4')
    subprocess.run([ffmpeg, '-y', '-i', str(original), '-c:v', 'libx264', '-crf', '23', '-preset', 'fast',
                    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', str(output)], capture_output=True, check=True)
    media.append({'name': original.stem, 'duration': duration.group(1), 'nativeBytes': original.stat().st_size,
                  'mp4Bytes': output.stat().st_size, 'nativeSha256': hashlib.sha256(original.read_bytes()).hexdigest(),
                  'actualBrowserCapture': True, 'audio': False})
    print(original.stem, duration.group(1), output.stat().st_size)
(folder / 'media.json').write_text(json.dumps(media, indent=2) + '\n', encoding='utf-8')

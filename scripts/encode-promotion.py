"""Encode native captures without cuts, speed changes or sound; verify dimensions."""
from pathlib import Path
import json,hashlib,re,subprocess
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[1];folder=ROOT/'docs/recordings/phase-07/promotion';exe=imageio_ffmpeg.get_ffmpeg_exe()
captures=json.loads((folder/'captures.json').read_text('utf-8'))['captures'];media=[]
for item in captures:
 p=folder/(item['name']+'.webm');data=p.read_bytes();sha=hashlib.sha256(data).hexdigest();target=p.with_suffix('.mp4')
 info=subprocess.run([exe,'-i',str(p)],capture_output=True,text=True).stderr;duration=re.search(r'Duration: ([0-9:.]+)',info).group(1)
 expected=f"{item['output']['width']}x{item['output']['height']}"
 if not re.search(r'\b'+expected+r'\b',info):raise ValueError(f'Unexpected native resolution for {p.name}: {expected}')
 subprocess.run([exe,'-y','-ss',str(item['cleanStartSeconds']),'-i',str(p),'-t',str(item['cleanDurationSeconds']),'-c:v','libx264','-crf','20','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','-an',str(target)],capture_output=True,check=True)
 media.append({**item,'duration':duration,'nativeBytes':len(data),'mp4Bytes':target.stat().st_size,'nativeSha256':sha,'mp4Sha256':hashlib.sha256(target.read_bytes()).hexdigest()});print(item['name'],expected,duration,flush=True)
(folder/'media.json').write_text(json.dumps(media,ensure_ascii=False,indent=2)+'\n','utf-8')
text='# 中文宣传录屏 · Phase 07\n\nMP4为原始浏览器录屏中的单一连续区间，仅去除准备画面，不加速、不拼接、不调色，不添加AI帧或音轨；WebM原件完整保留。二进制仅在本地，不进入Git或部署。竖屏使用1080×1920原生录制窗口、360 CSS像素移动viewport和浏览器缩放3；不是将小录像放大或填边，不冒称真机或4K。表中时长为WebM原件，干净区间见media.json。\n\n| 镜头 | 分辨率 | 原始时长 | 文件 |\n| --- | --- | --- | --- |\n'
for m in media:text+=f"| {m['name']} | {m['output']['width']}×{m['output']['height']} | {m['duration']} | [MP4]({m['name']}.mp4) / [WebM]({m['name']}.webm) |\n"
text+='\n镜头均不含已隔离的历史照片或现代沉船实景。NASA地球纹理只作事实性地理介绍，不暗示背书；原始来源标注不能在剪辑后丢失。详见../../../PROMOTION_ASSETS.md和../../../FINAL_COPYRIGHT_REVIEW.md。\n'
(folder/'README.md').write_text(text,'utf-8')

"""Encode real keyboard endpoint supplements; keep the original walkthroughs intact."""
from pathlib import Path
import hashlib,json,re,subprocess
import imageio_ffmpeg

root=Path(__file__).resolve().parents[1]
folder=root/'docs/recordings/phase-07-5'
items=json.loads((folder/'endpoints.json').read_text('utf8'))
ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
assert len(items)==4
for item in items:
    assert item['depthMetres']==3008 and not item['pageErrors']
    raw=folder/(item['name']+'.webm');target=raw.with_suffix('.mp4')
    subprocess.run([ffmpeg,'-y','-i',str(raw),'-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-an',str(target)],check=True,capture_output=True)
    meta=subprocess.run([ffmpeg,'-i',str(target)],capture_output=True,text=True).stderr
    assert f"{item['size']['width']}x{item['size']['height']}" in meta and 'Audio:' not in meta
    item.update(actualDuration=re.search(r'Duration: ([0-9:.]+)',meta).group(1),mp4Bytes=target.stat().st_size,mp4Sha256=hashlib.sha256(target.read_bytes()).hexdigest(),webmSha256=hashlib.sha256(raw.read_bytes()).hexdigest())
    print(item['name'],item['actualDuration'],flush=True)
(folder/'endpoints.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n','utf8')
p=folder/'README.md'
text=p.read_text('utf8')+'''\n## 3,008米终点补充实录\n\n四份完整走读原片保持未剪辑。抽帧发现它们的最后视频画面停在近底滚动状态（桌面与中文移动约3,005米、英文移动约2,993米），与结束时的DOM断言及静态截图不同；不把该尾帧称为精确终点。下面另录真实键盘Home／End及终点停留，展示3,008米和发现文案；没有用静帧或合成帧修补原片。\n\n'''
for item in items:text+=f"- [{item['name']}.mp4]({item['name']}.mp4) — {item['actualDuration']}；{item['size']['width']}×{item['size']['height']}；原始[WebM]({item['name']}.webm)。\n"
text+='\n脚本：tests/capture-editorial-endpoints.mjs与scripts/encode-editorial-endpoints.py；终点截图见../../screenshots/phase-07-5/recordings/endpoint-*.png。所有视频仅供本地审阅，未公开上传。\n'
p.write_text(text,'utf8')

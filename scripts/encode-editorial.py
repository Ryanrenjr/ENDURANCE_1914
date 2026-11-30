"""Keep each browser take intact; only encode for convenient local review."""
from pathlib import Path
import json,hashlib,re,subprocess
import imageio_ffmpeg
root=Path(__file__).resolve().parents[1];folder=root/'docs/recordings/phase-07-5';ffmpeg=imageio_ffmpeg.get_ffmpeg_exe();items=json.loads((folder/'captures.json').read_text('utf-8'))['captures'];records=[]
for item in items:
    raw=folder/(item['name']+'.webm');target=raw.with_suffix('.mp4');meta=subprocess.run([ffmpeg,'-i',str(raw)],capture_output=True,text=True).stderr
    resolution=f"{item['output']['width']}x{item['output']['height']}";assert resolution in meta
    subprocess.run([ffmpeg,'-y','-i',str(raw),'-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-an',str(target)],check=True,capture_output=True)
    records.append({**item,'actualDuration':re.search(r'Duration: ([0-9:.]+)',meta).group(1),'webmBytes':raw.stat().st_size,'mp4Bytes':target.stat().st_size,'webmSha256':hashlib.sha256(raw.read_bytes()).hexdigest(),'mp4Sha256':hashlib.sha256(target.read_bytes()).hexdigest()});print(item['name'],resolution,records[-1]['actualDuration'],flush=True)
(folder/'media.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n','utf-8')
text='# Phase 07.5 · 完整中英文故事录屏\n\n实际本地Edge运行，逐章从开场滚动至独立2022尾声；字幕与正文未替换，未剪辑、变速、合成或加音轨。可暂停检查段落；不声称录像时长等于观众阅读时间。手机为模拟移动viewport，不冒称真机；竖屏为原生1080×1920窗口／360 CSS像素／浏览器缩放3。\n\n| 录屏 | 尺寸 | 实际时长 | 文件 |\n| --- | --- | --- | --- |\n'
for m in records:text+=f"| {m['name']} | {m['output']['width']}×{m['output']['height']} | {m['actualDuration']} | [MP4]({m['name']}.mp4) / [WebM]({m['name']}.webm) |\n"
text+='\n时间段、错误列表和哈希见media.json。所有十二章与独立尾声均在每个文件内。二进制仅本地保留，未推送、部署或上传社交平台。含现代CC BY-SA 2.0摄影，后续公开改编视频须保留作者、原始链接、日期和许可并遵守相同方式共享；NASA、Natural Earth及字体另按各自条款。没有未授权历史影像、现代沉船实景或现代书籍正文。\n'
text+='\n## 录屏中的现代影像署名\n\n'
for photo in json.loads((root/'public/data/release-photographs.json').read_text('utf-8')):
    text+=f"- [{photo['title']}]({photo['sourceUrl']}) — {photo['author']}；{photo['date']}；[CC BY-SA 2.0]({photo['licenseUrl']})。网站使用等比例WebP与响应式构图，非1915／1916年影像。\n"
text+='\n地球、现代地形、字体与其他条款见[逐项来源及版权报告](../../FINAL_COPYRIGHT_REVIEW.md)。本站新增示意图为原创解释性图示，不是历史影像或精确复原。后续公开剪辑请一并提供所用素材的署名、来源与许可，勿把这份本地走读自动视为已批准发布。\n'
(folder/'README.md').write_text(text,'utf-8')

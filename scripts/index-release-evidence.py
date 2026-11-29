"""Index actual screenshots and browser recordings; never synthesize evidence frames."""
from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
folder=root/'docs/screenshots/phase-06';items=[]
for p in sorted(folder.rglob('*.png')):
 with Image.open(p) as image: size=list(image.size)
 items.append({'file':p.relative_to(folder).as_posix(),'dimensions':size,'bytes':p.stat().st_size})
(folder/'index.json').write_text(json.dumps(items,indent=2)+'\n','utf-8')
(folder/'README.md').write_text('''# Phase 06 · 实际运行截图

单视口截图等待图像解码与场景稳定；长图记录完整文档，不等于sticky镜头同时出现。

- [桌面完整故事](story/desktop-full.png) / [中文手机完整故事](story/mobile-full.png)
- [桌面地图总览](desktop-atlas-overview.png) / [手机地图总览](mobile-atlas-overview.png)
- [全局时间信息](desktop-global-timeline.png) / [手机展开时间栏](mobile-expanded-timeline.png)
- [6人与22人](desktop-party-split-detail.png) / [手机人物分离](mobile-party-split-detail.png)
- [桌面Explore](desktop-explore.png) / [手机Explore](mobile-explore.png)
- [地球](desktop-a-globe.png) / [海冰](desktop-b-ice.png) / [渡海](desktop-c-voyage.png) / [深潜](desktop-d-descent.png)
- 手机对应：mobile-a-globe.png、mobile-b-ice.png、mobile-c-voyage.png、mobile-d-descent.png
- 八章：story/desktop-chapter-1.png 至 8；story/mobile-chapter-1.png 至 8。
- 首页回归：home-regression/。逐文件尺寸与字节数见[index.json](index.json)。

画面中现代地形、现代环境摄影与历史照片有各自时间和来源。地区版权限制同样适用于截图及后续传播。
''','utf-8')
record=root/'docs/recordings/phase-06'
if (record/'media.json').exists():
 media=json.loads((record/'media.json').read_text('utf-8'));capture=json.loads((record/'captures.json').read_text('utf-8'));view={v['name']:v for v in capture['captures']}
 text='# Phase 06 · 实际浏览器连续录屏\n\n原始WebM与无剪切、无加速MP4。默认静音。社交文件为连续交互镜头，可供后续剪辑；不因录屏而改变素材版权。\n\n| 文件 | 时长 | 视口 | 页面错误 |\n| --- | --- | --- | --- |\n'
 for m in media:
  v=view[m['name']];size=v['viewport'];text+=f"| [{m['name']}.mp4]({m['name']}.mp4) / [原始WebM]({m['name']}.webm) | {m['duration']} | {size['width']}×{size['height']} | {len(v['pageErrors'])} |\n"
 text+='\n哈希和字节数见media.json；视口和原始采集状态见captures.json。历史照片的地区性许可限制见../../PHASE_06_ASSETS.md。录屏使用本机Edge，不代表真实手机GPU／Safari认证。\n'
 (record/'README.md').write_text(text,'utf-8')
print('Indexed',len(items),'screenshots')

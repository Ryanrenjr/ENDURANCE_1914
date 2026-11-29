# Phase 07 · 中文宣传素材

九个镜头，每个提供1920×1080横屏与1080×1920竖屏，共18段；18段均已实际生成，两个三维镜头状态ready，pageErrors为空；以本地media.json和quality-check.json为准。二进制不进入Git或Vercel，metadata／使用条件和脚本保留在源码。

| 编号 | 内容 | 画面与来源 |
| --- | --- | --- |
| 01 | 中文首页 | Matthew Stephenson / Unsplash，现代极地摄影，非1915年 |
| 02 | 三维地球进入南极 | NASA / Reto Stöckli / July 2004 Blue Marble，事实性地理背景，无背书 |
| 03 | 完整远征地图 | Natural Earth / CleanTOPO2现代地形、CC0地名；计划与示意关系保留标签 |
| 04 | 历史时间轴与事件切换 | 真实日历事件，2022独立；非匀速历史时间 |
| 05 | 海冰密集程度 | 原创教学示意，非1915实况或物理模型 |
| 06 | 6人与22人 | 原创人数与状态图，不是人物肖像 |
| 07 | James Caird渡海 | 现代岛屿参照与有依据的示意连接，非真实航迹 |
| 08 | 3008米下潜 | 原创科普示意、Endurance22官方事实与链接，无沉船实景 |
| 09 | 28人生还结尾 | 1916年结束语，2022另作尾声 |

文件：docs/recordings/phase-07/promotion/。命名如01-home-landscape.mp4、01-home-portrait.mp4；原始WebM同名。每段来源ID、视口、尺寸、帧状态、实际时长、干净片段起止及SHA-256见captures.json／media.json；[本地播放器索引](recordings/phase-07/promotion/README.md)。截图在docs/screenshots/phase-07/promotion/。

## 采集方法与使用条件

真实Edge浏览器画面，不合成滚动帧、不替换正文、不加音乐。MP4截取准备完成后的单一连续区间，只转码，不拼接、加速、调色或添加AI帧；WebM保留完整准备过程。必要的日期、示意与来源标注保留。

竖屏使用1080×1920原生录制窗口，以360 CSS像素宽度的移动viewport与浏览器缩放形成真实响应式构图；不是把小录像放大填满，也不声称是实体手机录屏或4K。已逐段解码抽帧复核，并额外核查两个下潜终帧均到达3,008米；不能仅根据容器分辨率判断清晰度。

六份未确认目标地区权利的历史摄影不在本站与这些镜头中转载，现代沉船影像和第三方音轨也未使用。若从WebM准备画面另取出现现代CC BY-SA照片的片段，需遵守相同方式共享、署名、标题和许可链接；不得将本清单对干净片段的来源判断扩大到随意混剪。NASA画面只作事实性介绍，不暗示NASA支持本项目；商业投放、追加音乐与后续素材需单独核对适用条件。

复现：构建后运行node tests/capture-promotion.mjs，再运行.venv/Scripts/python.exe scripts/encode-promotion.py。Windows设置PLAYWRIGHT_BROWSERS_PATH为项目内.tools/pw-browsers。未擅自发布宣传片或向社交平台上传。

# 设计系统

| Token | Value | 用途 |
|---|---|---|
| Polar Night | #0B1520 | 全屏暗色背景 |
| Deep Ocean | #244458 | 地图与操作层 |
| Glacier | #A5BEC9 | 次级文字、经纬网 |
| Archive | #E9E6DC | 正文、档案纸色 |
| Expedition Gold | #C5A16A | 少量强调、焦点 |

实现位于 src/app/globals.css 的 Tailwind @theme。标题 Cormorant Garamond / Noto Serif SC，正文 Inter，科学数字 IBM Plex Mono。当前没有下载字体文件，系统回退确保离线构建；正式出版需自托管并保留字体许可。

画面优先全屏、极大衬线标题、留白、细线分隔和地图。没有仪表盘卡片、霓虹或廉价渐变。首页同心线是抽象构图，不代表地理数据。

移动断点 900px，导航允许横向滚动，地图保留触控；键盘焦点清晰、跳过导航、语义标题、表单标签。GSAP 仅在 no-preference 启用，减少动态时保留时间轴。尚需真实设备、屏幕阅读器及对比度工具复核。

## Phase 02

Five scenes: Unknown, Edge, Ship, Human Story, Begin. Slow scroll-scrub zoom, parallax, text clipping and archive mask reveal. No wheel interception, sound or blocking loader. Reduced motion removes transforms and clipping. Landscape and ship drawings are explicitly illustrative. Fonts still use system fallback.

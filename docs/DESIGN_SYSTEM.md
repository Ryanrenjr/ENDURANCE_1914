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

## Phase 02.5

首幕移除几何山峰，使用明确标注的空气/海平线占位；真实摄影接口支持独立移动构图。标题对比度、说明字号、英文行高已调整。人物幕改为独立档案色场与 14×2 / 7×4 人形排列。移动导航采用两行结构，章节热区扩大并留出底部安全区。场景边缘暗场衔接，镜头和前景雾层不同速度推进；不劫持滚动。所有说明必须保留真实性标签。视觉真实感仍取决于正式影像，不能以空气纹理替代摄影验收。

## Phase 02.6

主视觉采用真实自然摄影，档案幕采用真实彩色 Paget 与黑白摄影；不加伪造损伤或现代上色。现代雷达保留原始伪彩色并显示观测日。摄影信息见 PHOTOGRAPHY_SOURCES.md。减少黑色遮罩和颗粒，轻微镜头缩放不能掩盖摄影细节；移动构图优先保留主体。旧占位仅保留为失败回退或历史阶段记录。

## Phase 02.7

首页从逐幕画册调整为自然滚动的停留镜头：现代极地 → 历史蒙太奇 → 地理尺度 → 人与环境 → 入口。sticky 轨道控制时长，重叠退场、微缩放和遮罩形成剪辑关系。标题先于年份揭示，入口不等待动画；音频默认关。减少动态效果采用普通文档流及手动照片切换。镜头变换不得被描述为历史轨迹；视频未取得时明确回退到照片。详见 PHASE_02_7_OPENING.md。

## Phase 02 Final（覆盖上文的退场细节）

主标题桌面上限 168px、10.2vw；移动首幕采用真实照片 cover 与独立焦点。移动 sticky 画面扣除 52px 章节栏，锚点避开导航。保持所有场景容器 opacity=1、transform=none，避免滚过后失去可读性。文字不再以 clip-path 裁切字形。人物幕只使用 28 个明确标为整体示意的符号，象岛照片只出现于档案蒙太奇；当前照片同步驱动所有叙事信息。没有授权音轨时隐藏声音控件。首页架构冻结。

## Phase 04 · Story 独立分镜

保留首页架构。Story 以航船纵幅、区域地图、极夜黑场、残船反向排版、28 人群体尺度、档案白象岛、跨海示意和救援／深度结尾形成八章变化。正文始终可见，不通过全容器 opacity 或 clip 隐藏历史内容。摄影仅缓慢推进，地图随章节移动；自然滚动不拦截滚轮。

移动端摄影采用独立尺寸、正常文档流；地图章节留出地理观察窗口。章节栏持续显示八个入口、语言、分享与来源，日期在同一状态下更新。减少动态效果关闭摄影变换，地图立即定位、示意线立即显示。摄影保持原始色彩，人员符号和深度图明确为示意。未引入新字体网络请求、音频、视频或三维依赖。

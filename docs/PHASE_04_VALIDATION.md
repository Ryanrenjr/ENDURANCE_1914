# Phase 04 · Interactive Documentary 验收

当前范围：Public Documentary Edition。首页架构冻结，开发集中在 `/en/story/`、`/zh/story/`。Scientific Research Edition 的 03C1／03C2／03C3 暂停；此前数据、ETL、Notebook、候选坐标、质量与许可机制保留，无删除、降级或公众复制。

## 已实现的八章闭环

| 章节 | 分镜与实际叙事 |
| --- | --- |
| 01 Into the Unknown / 驶向未知 | 大幅真实彩色船舶摄影，1914 年出航与穿越目标，说明叙事仅跟随 Endurance 队伍。 |
| 02 Trapped / 被冰封的世界 | 全屏真实南极底图、威德尔海取景；船不航行仍会漂移的简明科学解释。 |
| 03 The Long Winter / 漫长的极夜 | Hurley 人工照明夜景、黑场与缓慢镜头推进；冬季生活与冰压。 |
| 04 Abandon Ship / 弃船 | 照片与文字反向构图；弃船和沉船时间区别、残船照片日期说明。 |
| 05 Survival on Ice / 浮冰上的家园 | 区域地图、Ocean / Patience Camp、28 个明确示意的群体符号。 |
| 06 Elephant Island / 孤岛 | 档案白、宽幅真实合影、登陆与留守／求救队伍分离；不把合影当完整 28 人。 |
| 07 The Impossible Voyage / 跨越南大洋 | 象岛—南乔治亚岛示意连接动画、真实告别摄影、小艇航行与越岛求援。 |
| 08 After a Century / 救援与百年后的重逢 | Yelcho 救援摄影、28 人生还、2022 年发现与明确示意的 3,008m 深度；结尾可重看或进入 Explore。 |

八章为原创中英内容，阅读时长约 5–10 分钟为编辑估计；无等待门槛。Homepage 的现有 Start documentary now 入口现通往完整故事。Explore 原有投影／图层／时间控制保留。

## 同步机制与交互

`InteractiveDocumentary` 在自然滚动时以视口阅读线确定章节，将章节 ID 和阅读进度交给 `ExpeditionStore.setNarrativeChapter`。章节高亮、事件日期、地名、来源面板和地图订阅同一章节。顶部八章入口同时充当关键事件序列；日期随章节变化，没有杜撰逐日航迹时间。

`DocumentaryMap` 动态加载 OpenLayers，使用 EPSG:3031 与真实南极陆地。地图在 02／05／07 开放拖动、双指缩放和键盘操作；滚轮继续自然滚动文章。镜头移动 1.2 秒，示意连接揭示 1.8 秒；返回本章区域可复位。没有将示意线中间绘图顶点存为候选观测。

GSAP / ScrollTrigger 仅对摄影做 1.01–1.065 的缓慢缩放、对引言做轻微位移。所有正文始终可见，没有整章透明退场、滚轮劫持或固定等待。匹配 reduced-motion 时不注册摄影动画，地图立即定位、示意线直接显示；组件卸载清理滚动监听、rAF、GSAP、地图和视图动画。

锚点深链接如 `/zh/story/#the-impossible-voyage` 可直接打开；语言切换保留章节。分享复制当前章节 URL，剪贴板不可用时显示链接。Story 提供双语页面级 Open Graph / Twitter 元数据；哈希章节不会产生独立社交预览卡片，独立章节卡片留待后续。所有章节支持键盘锚点导航，摄影详情保留来源／日期／权利，真实失败时才显示图片回退。

## 数据与许可

`public/data/narrative/` 包含 chapters、historical-events、locations、narrative-route、photographs、sources。来源、逐图尺寸／哈希／版权及限制详见 [PHASE_04_SOURCES.md](PHASE_04_SOURCES.md)。新增四幅真实历史摄影，复用两幅既有历史照片；无 AI 图像、未经许可的纪录片截图或音视频。

Wikidata 地名为现代 CC0 参考点，Natural Earth 陆地为公有领域概化背景；唯一动态连接持续显示“示意／非实际航迹”。没有 Old Weather 原始转录或派生坐标进入 public/data。没有生成精确历史航线、海冰分布、科研插值、数值模型或三维地球。

## 验证与性能

最终命令与结果在本文末尾记录。测试覆盖首页进入 Story、八章实际内容、桌面／移动端章节同步与溢出、地图章节联动、深链接与语言、真实图片解码、失败回退、reduced-motion、键盘跳转和分享。既有首页与 Explore 浏览器测试继续保留，Python 合成研究测试验证科研处理机制没有回归。

保持静态导出，无新生产依赖、数据库或后端。OL 通过 ssr:false 分包；摄影首图 eager/high，后续 lazy，固定图片尺寸与响应式 WebP 避免布局跳动。移动优先 700px 图片，不加载中文网络字体。慢图片测试单独延迟首图，验证正文和键盘章节导航不被阻塞；这不是移动实机 Lighthouse 或真实公网测速。

本地实际测量：六幅使用中的照片，移动端选择版本合计 398,418 bytes（约 389 KiB；不含页面 JS、CSS、地图和其他资源，也不表示首屏一次性加载）。英文引言与正文合计 1,134 词。较低分辨率源图未被人工放大为高分辨率资产。

最终检查（2026-11-28）：

| 检查 | 结果 |
| --- | --- |
| `npm run lint` | 通过，0 错误、0 警告。 |
| `npm run typecheck` | 通过。 |
| `npm test` | 5 / 5 通过，包括极地投影、时间所有权、公众数据关联和科研发布门禁。 |
| `npm run build` | 通过，静态预渲染 `/en/story`、`/zh/story` 及既有路由。 |
| `FOUNDATION_STATIC=1 npx playwright test` | 13 / 13 通过，含原有首页、地图、摄影、移动和减少动态效果测试。 |
| 最终标签避让／日期显示与结尾重叠修复后的 Story 复验 | 3 / 3 通过；重新生成本阶段 19 张截图，并断言救援照片不与深度结尾重叠。 |
| `.venv/Scripts/python -m unittest discover -s research/tests` | 16 / 16 通过，没有运行新的历史轨迹插值。 |
| 实际滚动录屏 | 36.52 秒，1440 × 900，8 章，页面运行错误 0；WebM 原录与 H.264 MP4。 |

测试过程发现的新分享断言曾误匹配另一个 status 元素，已改为明确定位分享提示并重跑通过；不是页面分享失败。录制等待条件改为地图 canvas 已挂载，因为开场地图按设计隐藏。逐帧复查发现地名重叠，最终版本已启用 OpenLayers 标签避让。阅读进度不作为连续 live announcement，避免滚动时重复打断屏幕阅读器。

## 运行截图与录屏

截图目录 `docs/screenshots/phase-04/`：

- `desktop-full.png`：1440 × 1000 视口的原生整页截图。
- `mobile-full.png`：390 × 844 视口、中英内容中的中文版本原生整页截图。
- `desktop-chapter-1.png` 至 `desktop-chapter-8.png`：每章实际运行视口，图片 decode 后等待 1.5 秒，地图／镜头稳定再截图。
- `mobile-chapter-1.png` 至 `mobile-chapter-8.png`：中文、reduced-motion 实际视口。
- `desktop-ending.png`：救援与深度分镜之后的完整结束语和后续入口。

固定地图是一个复用的运行时镜头。原生整页截图只能捕获当前地图状态，不能把所有滚动时刻的地图同时定格；它不代表所有章节的镜头。各章截图与实际录屏为地理镜头验收依据，未通过拼接或伪造地图填充整页。

录屏位于 `docs/recordings/phase-04/documentary-scroll.webm` 与 `.mp4`，为真实 Edge 页面从开场滚至八章结尾的快速预览，不是 5–10 分钟完整阅读。`capture.json` 记录视口、章节数和页面错误；复现为构建后执行 `node tests/record-documentary.mjs`。无声音，自动化仅控制真实滚动。

## 限制与下一步

新增摄影主要为澳大利亚／美国公有领域依据，不宣称全球地区权利完全一致。现代沉船高清影像和音轨尚无使用授权，未使用。公众底图 1:110m 适合区域叙事，不能用于局部航海或科学量测；小岛仍依赖地名点说明。

三维地球、人物档案、简化漂移模型、南乔治亚岛地形与深海探索保留独立接入空间，不在此阶段安装或开发。真实设备、屏幕阅读器与公网性能仍宜在发布前进一步验证。科研路线保持暂停，本阶段完成后停止，不部署或推送。

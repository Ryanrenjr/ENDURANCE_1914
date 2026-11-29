# Phase 05 · Immersive Experience 验收

日期：2026-11-29。当前主线为 Public Documentary Edition；首页架构冻结。没有恢复 03C 科研流程，没有覆盖原始研究数据，没有部署或推送。

## 实际完成的四个交互

| 场景 | 已实现内容 | 真实性与回退 |
| --- | --- | --- |
| A · Journey to Antarctica | 开场 Three.js 真实纹理扁椭球，从太空缓慢转向南方并聚焦南极／威德尔海；自然滚动与手动镜头按钮。 | NASA 2004-07 月合成明确标注；无账户、API key、付费服务或 Cesium 依赖。WebGL／纹理失败、低能力／节流设备走现有 OpenLayers 二维地理镜头。 |
| B · Trapped in Ice | 全屏 Canvas 浮冰、船形与挤压箭头，10–95 的密集程度控制、运动暂停，支持键盘和触摸。 | 全程明确为教学示意，不是 1915 年海冰、实测浓度、船冰比例或物理求解器。Canvas 不可用时控制与文字仍可使用。 |
| C · The Impossible Voyage | 全幅 OpenLayers 地图、两座岛的关系、示意线揭示、日期／叙事进度、6 人与 16 天、现代海洋摄影和小艇尺度感。 | 仅文献支持的端点关系；中间日期是日历展示，无中间船位。不是实际航迹或航程测量。真实告别摄影保留来源，现代自然摄影不冒称历史实拍。 |
| D · The Descent | 自然滚动或滑块控制 0–3,008m，下潜读数、深度尺、光线减弱、悬浮物，末段呈现 2022 年发现并链接官方公告。 | 光照与颗粒为科普示意，不是现场影像或观测剖面。未获得授权的沉船影像没有使用，也没有用其他沉船替代。 |

最终保留英文结束语：The ship was lost. Twenty-eight people returned. 中文对应版本与重看／Explore 入口保留。

## 故事与产品完整性

八章原创中英历史文案及来源全部保留；长段落进入“阅读历史”，主画面以短字幕和关键事件为主。每章新增可见的双语事实字幕 beat，明确人物、处境或日期；开场直接介绍沙克尔顿与 28 人，不要求展开长文才能理解基本故事。展开面板会刷新 ScrollTrigger 布局。航船、极夜、残船、白色象岛档案、地图与深海保持不同构图；历史照片保留缓慢局部推进，没有修改影像事实。

Explore 已替换 Foundation 页面：真实现代陆地、4 个现代地名、9 个关键事件、地点点击／键盘按钮、手动事件滑块、播放／暂停、图例、来源与返回对应章节。播放是离散事件序列，不是逐日航迹回放；后台／卸载停止计时。原投影选择与经纬网保留在“地图选项”，不占主叙事。进入 Explore 时同步 Store 的事件、章节与阅读进度，保持模式所有权。

Science 提供海冰、压力和深度的简明解释；Archive 提供六幅真实历史摄影及版权／馆藏；About 解释公众版、暂停中的科研路线、真实性与来源。公开导航不再进入工程占位页面。救援事件的地名改为象岛，现代沉船发现保留威德尔海区域参照，没有添加精确历史船位。

## 架构、性能与无障碍

新模块：`GlobeJourney`、`globe-renderer`、`IceLaboratory`、`Voyage`、`Descent`、`useScene`、`NarrativeMap`、`PublicExplorer`、`PublicInformation`。沿用 Next 静态导出、GSAP、OpenLayers 和 Zustand，无数据库／后端。Three.js 0.187.0 是经评估的轻量等效方案，不声称具备 Cesium 的地形或量测能力；决策见 ADR-010。

三维只在开场接近视口时加载，像素比上限 1.5。离场清理 canvas、geometry、material、texture、renderer、WebGL context；静止近景、后台和 reduced-motion 停止持续渲染。二维与摄影失败均有文字回退。滚轮不被截获，声音默认不存在。

reduced-motion 保留静止地球与手动镜头，二维即时定位，浮冰静止，下潜颗粒隐藏。章节、滑块、折叠面板、来源与地图均可通过键盘操作；移动端使用原生触摸控制。日期移到导航下方，说明文字不被底部浮层遮挡。375 × 667 的较矮屏幕专门检查控件与来源说明的边界。

性能实际数值和限制见 [PHASE_05_PERFORMANCE.md](PHASE_05_PERFORMANCE.md)，原始记录为 `docs/performance/phase-05/measurements.json`。文字可读时间与三维纹理就绪分开测量，不把文本 LCP 当作三维加载完成。未声称已完成真实手机、GPU 显存或公网 Lighthouse 审计。

最终本地冷缓存测量：标题约 0.36 秒可读、地球约 0.76 秒就绪；4 倍 CPU 节流、1.5Mbps、150ms 且服务器不压缩时，分别约 1.89 秒与 11.67 秒。两次 CLS 均为 0，首页三维 chunk 请求数为 0。弱网下三维明显较慢，文字、滚动与二维入口不等待它完成。

## 验证

- ESLint：最终通过，0 错误、0 警告。
- TypeScript strict：通过。
- Production Build：通过，所有双语路由静态导出。
- 前端单元测试：7/7，包含地球经纬方向、下潜边界、日期端点、Story／Explore 所有权及公众数据引用。
- Python 合成研究回归：16/16。没有运行新的 Notebook、历史插值或科研核验流程。
- 浏览器：完整回归 20/20；覆盖八章、双语深链接、摄影加载／回退、真实 WebGL、无 WebGL、纹理失败、低能力设备、移动触摸、375 × 667 边界、地图点击、投影、播放／暂停、日历进度、键盘深度和结束语。另在镜头尚未停下时检查独立路线 canvas 的真实绘制像素，防止“停稳才有线”的回归。
- 素材、版权与来源：[PHASE_05_ASSETS.md](PHASE_05_ASSETS.md)。没有公开未经许可的研究转录或候选坐标。

本轮修复了照片容器的移动横向溢出、移动地图与浮冰截图早于绘制的问题、控件遮挡地名、日期遮挡来源说明，以及冰面白色区域上说明文字的对比度。截图会等待真实底图与 Canvas 绘制就绪；没有用合成图片替代实际运行效果。

实际录屏进一步暴露了 OpenLayers 在持续镜头动画中暂缓更新路线批次的问题；现已让单条示意线在动画／交互中重绘。重录了完整 Story、跨海与 Explore 片段；其余镜头保持真实原录。深度截图另等待光线过渡结束后捕获。

环境限制：受限进程的 Node 用户目录查询出现已知 `uv_os_get_passwd / ENOMEM`，正常进程执行同一套单元测试通过，未更改测试逻辑。Sharp 原生模块被 Windows Application Control 阻止；网站继续使用已有本地 WebP／原生图片，不依赖运行时 Sharp。兼容 favicon 由浏览器对项目既有 SVG 原样栅格化，再做 ICO 格式转换；没有修改安全策略或新增标识设计。

## 截图与录屏

`docs/screenshots/phase-05/`：

| 文件 | 内容 |
| --- | --- |
| `desktop-a-globe.png`、`desktop-a-antarctica.png` | 太空开场与南极近景，实际 WebGL 渲染。 |
| `desktop-b-ice.png`、`desktop-c-voyage.png`、`desktop-d-descent.png` | 三个实际交互状态。 |
| `desktop-c-voyage-in-motion.png` | 镜头尚在移动时，示意线已经绘制。 |
| `mobile-a-globe.png` 至 `mobile-d-descent.png` | 390 × 844 移动场景；reduced-motion。 |
| `desktop-explore.png`、`mobile-explore.png` | 公众地图与事件面板。 |
| `desktop-ending.png` | 最终结束语与入口。 |
| `story/desktop-full.png`、`story/mobile-full.png` | 原生完整页面截图；同目录保留八章视口。 |
| `home-regression/` | 首页回归，本阶段截图独立保存，不覆盖旧阶段交付。 |
| `globe-capability.json` | 本地实际三维状态。 |
| `local-first-frame.png`、`constrained-first-frame.png` | 性能测量期间真实首帧。 |

长截图不能在一张图中同时记录多个 sticky 地图／地球时间状态，各场景视口与真实录屏作为交互镜头依据。没有把静止长截图当作所有镜头的合成。

`docs/recordings/phase-05/` 提供下列实际 Edge 原录 WebM 与 H.264 MP4：

- `story-desktop`、`story-mobile`：从开场经过八章与四个场景至结尾的完整流程快速演示，未替代正常 5–10 分钟阅读／交互时间。
- `a-journey`、`b-ice`、`c-voyage`、`d-descent`：各场景独立操作。
- `explore`：地点、播放、手动时间与进入故事。
- `captures.json`：视口、实际页面错误记录；编码完成后 `media.json` 记录时长和字节数。

最终交付为 49 张 PNG 与 7 组 WebM／MP4。桌面完整流程 64.00 秒，移动完整流程 58.04 秒；A／B／C／D 独立片段为 11.44／9.48／13.80／15.60 秒，Explore 为 11.72 秒。7 组均无页面运行错误；原录 SHA-256 与编码文件尺寸已核对。完整流程属于快速浏览演示，正常体验不变速、不强制等待。

复现：构建后执行 `node tests/capture-immersive.mjs`；需要已有 Edge 与 Playwright FFmpeg。录屏无音轨、无拼接假场景、无后期生成历史影像。

## 未完成与停止边界

没有获得高分辨率现代 Endurance 沉船影像或音轨使用授权，因此下潜采用完成的科普交互与官方链接。Natural Earth 为 1:110m 概化地图，小岛依赖地名点；不能作为局部航海或距离量测底图。真实 iOS／Android、屏幕阅读器、热量与内存仍需发布前复核。章节哈希继续共享页面级社交元数据，独立分享卡片留待后续。

没有地形、3D Tiles、复杂冰动力学、历史轨迹插值或重新开启 03C；研究标准和资产保留。建议下一步仅在负责人审查后开展真实设备与素材补充。本阶段完成后停止，不部署、不提交或推送远程仓库。

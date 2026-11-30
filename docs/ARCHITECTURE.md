# 架构与决策记录

当前本地为Final Editorial Polish，保留十二章／独立尾声／共享时钟，无新核心功能，科研暂停、未推送或部署；见[FINAL_EDITORIAL_POLISH.md](FINAL_EDITORIAL_POLISH.md)。下方阶段记录保留。

当前本地工作为 **Phase 07.5 Historical Narrative & Editorial Revision**：十二章原创双语故事与独立2022尾声。部署暂停；本轮修改、截图与录屏仅供本地审阅，未推送、未部署。现有线上Beta不因本地修改自动变化。03C科研保持暂停。验收见 [PHASE_07_5_VALIDATION.md](PHASE_07_5_VALIDATION.md)。下文旧阶段均为沿革。

当前为Phase 07 Public Beta Preparation：首页与交互架构冻结，最终局部修复和发布隔离；见PHASE_07_VALIDATION.md、FINAL_COPYRIGHT_REVIEW.md及根目录PUBLIC_BETA_CHECKLIST.md。下方旧阶段保留为历史记录。

当前实现为Phase 06 Release Candidate，见ADR-011（统一事件时间）与ADR-012（静态地形／字体／发布边界）。下文ADR保留历史决策；早期Caird中间日期等表述已由ADR-011的固定端点范围和局部控制隔离规则取代。

## ADR-010 · Phase 05：公众交互体验

2026-11-29：负责人授权在 Story / Explore 开发沉浸式体验，首页架构继续冻结，03C1／03C2／03C3 继续暂停。Three.js 是经评估的 Cesium 轻量替代：当前只需要真实纹理地球与镜头，不需要地形、3D Tiles、ion 服务或账户。新增 Three.js 0.187.0（MIT）与开发类型，不安装 Cesium。该选择不表示实现了 Cesium 的地形／量测能力。

Three.js 仅在开场场景邻近视口时动态 import；使用 NASA 本地 2004-07 月合成纹理与扁椭球。相机参数表示观看视角，不是历史船位或测地转换。Three 的纹理坐标与地理经纬方向有独立测试；地球仅供全球背景，不用于科学测量。低能力／节流设备、WebGL／纹理失败走真实二维地理回退。离场 dispose 几何、材质、纹理、renderer 与 context；静止近景、后台与 reduced-motion 停止持续渲染。

useScene 只计算组件展示进度，不创建历史观测时钟。Story 的章节与阅读进度继续由 ExpeditionStore 所有；Explore 新增 publicEventId / setPublicEvent，并在 explore 模式下协调事件、章节和进度。Ice / Descent 滑块属于教学画面参数，不回写历史日期。Caird 的中间日期是文献端点之间的叙事日历，明确没有逐日位置。

NarrativeMap 为 Voyage 和 Explore 复用现代地点、Natural Earth 底图与公开示意连接；不导入 research。只有 endpoint 示意线，没有插值候选点。Explore 通过离散事件播放、手动滑块、地图点击与地点按钮进入同一事件状态，后台或离场停止定时器。地图投影／经纬网放入折叠选项；World context 明示极地区域限制。

录屏复核发现 OL 默认在动画结束后重建向量批次，会让不断更新的示意线在持续移动时暂不显示。仅该单线图层启用 updateWhileAnimating / updateWhileInteracting，并独立 canvas；底图保持默认以控制开销。依据 [OpenLayers VectorLayer 官方选项](https://openlayers.org/en/latest/apidoc/module-ol_layer_Vector-VectorLayer.html)。浏览器在 900ms 镜头动画内的 200ms 时刻检查实际线条像素，避免只检验停稳后的截图。

海冰 Canvas 是确定性的艺术示意，密集程度不是观测浓度、力学模型或风险预测。下潜深度 0–3,008m 为叙事控制，光照与颗粒为示意；没有替代沉船影像。长文保存在可展开语义 details，开关触发 ScrollTrigger 刷新，正文与资料仍可访问。Science / Archive / About 改为有内容的公众页面，不再链接 Foundation 测试界面。全部继续静态导出，无新后端或音频。

## ADR-009 · 公众纪录片与科研路线分离

2026-11-28：Public Documentary Edition 为当前主线；Scientific Research Edition 的 03C1/03C2/03C3 暂停，保留全部已有成果。首页冻结，重点为双语 Story。研究坐标不进入公众数据层。

public/data/narrative 包含章节、事件、摄影、来源，以及 GeoJSON 格式的 locations.json、narrative-route.json（.json 后缀供 TypeScript 静态导入）。地点来自 Wikidata CC0，底图来自 Natural Earth，镜头中心只是区域取景。岛屿连线为显式标记 schematic 的地理连接，不是拟合历史轨迹。

InteractiveDocumentary 的自然滚动和锚点通过 ExpeditionStore.setNarrativeChapter 协调章节、事件日期和进度。DocumentaryMap 订阅同一章节，动态加载并清理 OL、GSAP 与监听；Explore 原有时间所有权保留。固定地图只在地图章节可交互，照片章独立排版。逐章视口与原生全页截图分别说明，不能将固定地图的一次捕获误认所有章节镜头。

## ADR-008 · Phase 03B 本地研究隔离

首页与前端模型不变。历史 ETL 拆分为无损解析、显式 datum／时间假设、主体分段、椭球 QC 与聚合报告。未知历史 datum 不能通过标注 EPSG:4326 伪装已核验转换，候选字段明确为 WGS84 assumed。公开许可未明时，候选坐标、冲突明细、图表和带输出 Notebook 均被 Git 忽略；可提交源码、合成测试、权利状态与无坐标聚合统计。停止于 03B，无插值或公开航线。

## ADR-001 · 静态优先

Next.js App Router + React + strict TypeScript；output: export 预生成双语路由。无数据库、API 服务或账户。根入口选择语言，/[locale] 为首页，/[locale]/[section] 为五个基础页面。服务器组件承载正文，地图动态加载并关闭 SSR，避免 OpenLayers DOM 依赖污染服务端。

trailingSlash 让简单静态服务器可直接使用目录 index.html。关闭 Link 的预取，避免当前 Next 分段预取在普通静态服务器上产生无必要的 404；点击导航与直接访问均通过生产浏览器检查。

## ADR-002 · 地理坐标

输入约定 WGS84 [longitude, latitude]。Map Engine 注册 Proj4 EPSG:3031，标准纬线 -71°、中央经线 0°，单位米。EPSG:3857 仅供全局上下文，不适合南极分析、面积比较或极点。切换投影重置视图，避免将一种投影的坐标误用于另一种。未来全航线视图需评估适当世界投影。

官方依据：https://openlayers.org/en/latest/apidoc/module-ol_proj_proj4.html 与 https://epsg.io/3031 。离线经纬网是数学示意，不是观测或海岸线。

## ADR-003 · 一个时钟

ExpeditionStore 统一持有 mode / progress / chapterId / projection / layers。Timeline Engine 校验进度；Story Engine 根据预览进度导出章节；Story 页面 ScrollTrigger 提交 story 控制源，Explore 时间轴提交 explore 控制源。Store 拒绝非当前控制源。Story 时间轴作为键盘和 reduced-motion 替代控制。地图订阅投影、图层；没有历史记录时不根据时间绘制位置。

## ADR-004 · 可追溯与隔离

Science Engine 目前只实现核验/版权发布门禁，无科学计算模型。Provenance 是所有未来记录的必填字段，来源 ID 对应 public/data/sources.json。Python 独立，原始数据 Git 忽略；后续通过经核验的派生静态文件接入前端。

## ADR-005 · 轻量设计

CSS/Tailwind v4 tokens，共享布局和字典；不引入 i18n 服务。字体使用指定栈及系统回退，构建不依赖 Google Fonts。未使用历史摄影，避免未核验版权。GSAP 只承担 Story 进度基础连接，媒体查询尊重 reduced-motion。地图和触发器卸载时清理。

## ADR-006 · 工具链兼容性

保留 ESLint 9：当前 Next 配置依赖的 import / jsx-a11y / react 插件声明支持至 9，ESLint 10 会产生 peer dependency 冲突。虽然 9 有维护状态警告，现阶段优先保持兼容；后续随插件升级整体更新，不能通过强制覆盖掩盖冲突。

## Phase 02

Static bilingual routes have independent root layouts with valid html/body boundaries. ScrollSequence uses gsap.context and matchMedia cleanup. ChapterProgress uses a disconnected-on-unmount IntersectionObserver. Scene navigation never changes ExpeditionStore time. Camera planes provide parallax; adjacent full-screen sections provide transitions. Production tests use port 3100 to preserve the user preview.

## Phase 02.5

章节同步改为 passive scroll + requestAnimationFrame，按视口 45% 阅读线判定场景，并清理监听。VisualAssetFrame 处理响应式本地图像、核验门禁、懒加载、照片详情及 hydration 前失败回退。首页地图 compact 模式隐藏科学控件，Explore 保留投影、网格与时间轴。GeographicCamera 为世界平面/南极/威德尔海使用真实坐标和适当投影，世界尺度不是三维地球。切换投影重载 GeoJSON；极地只加载南纬 60° 以南的完整陆地多边形，避免北极奇点污染渲染。衍生脚本及来源沿用 Natural Earth；尚无历史路线。satellite、historical 素材槽通过统一 manifest 预留，未引入影像服务。

## Phase 02.6

本地 WebP 从下载原件等比例派生，原件不入 Git；manifest 保存来源/许可/尺寸/校验和/派生信息。原始照片方向与颜色保持不变，无 AI 修复。VisualAssetFrame 采用原始比例、srcSet、移动 source 与可访问 details；摄影解码后才拍截图。科学雷达是独立图版，不把未配准图像当作地图底图。图片加载记录是本地验证，不是网络性能承诺。

## Phase 02.7

片头使用 sticky 画面与自然滚动轨道，历史蒙太奇与地图地理尺度都有专用控制器。JourneyMap 的镜头状态属于首页演示，不写 ExpeditionStore 历史时钟；同投影平滑移动，跨投影重建视图。OpeningMedia 的视频配置必须 verified 才传入本地 src；AmbientSound 只有经过验证的显式音轨才创建 audio。无媒体时采用照片与静音回退。详细分镜、下载阻塞和验收限制见 PHASE_02_7_OPENING.md。

## ADR-007 · Phase 02 Final / Phase 03A

冻结首页五幕、sticky 镜头与二维地图架构；动画只作用于画面内部，不改变 sticky 容器的 transform/opacity，不裁切标题字形。无合格音轨不显示控件；蒙太奇内容与来源统一由 active asset 驱动。正常滚动视口与 reduced-motion 全页截图分别验收，禁止把长截图的时间采样问题混为正常浏览行为。

研究数据不接入现有预览时钟。原始字节、OCR 和逐行坐标在忽略目录；可提交元数据、校验和、处理脚本、统计报告和已执行 Notebook。Historical record 先作为研究类别，不将未经原件核验的转录自动升级为 Observed。十进制度记法转换不等于历史 datum 到 WGS84 的精密转换。

Cesium 仅做文档评估，不安装；未来适配器共享已核验地理坐标、时间与证据状态，保留 OL EPSG:3031 科学视图。详见 GLOBE_2D_FEASIBILITY.md。停止于 Phase 03A，等待数据审查。


## ADR-011 · Phase 05.5 单一事件状态与三种进度

`narrative-timeline.ts` 负责公众事件索引、日期精度、日历区间、深链接映射和原子状态快照。`selectNarrativeEvent(id, owner)` 按 Story/Explore 所有权更新 activeChapterId、activeEventId、historicalDateOrRange、locationLabel、expeditionPhase、groupState、currentObjective、evidenceType、activeMapRegion。旧 foundation progress/action 保留兼容，但公众日期不再从0–1进度推导。readingProgress / chapterProgress 只用于阅读；海冰、地球、连线与下潜各自管理局部视觉参数。

历史轴在1914-08-08至1916-08-30的753日历日之间定位。UTC仅用于确定性的日期运算，不产生具有观测含义的午夜时间。月份扩展到月初／月末只为绘制范围条带；不冒称精确事件日。2022 event 的历史轴位置返回 null，使用独立尾声。James Caird 没有逐日位置，局部动画不推进日历。

Story 按实际信息栏下方阅读线选事件标记，正反滚动用同一规则。日期／照片元数据分开呈现。ResizeObserver 实测固定栏高，scroll-margin、sticky 与 useScene 统一使用同一变量；显式事件跳转在React更新后校准位置。原生 history/hash 支持前进后退、章节／事件深链接及语言保持；长文展开时刷新GSAP并清理监听与上下文。

Explore复用同一事件而非数组下标或另一时钟。日历滑块以实际天数定位最近已知事件，不插值日期、位置或队伍状态；事件播放为等阅读停留，主动标注其非等历史时间。完整事件选择器可访问密集节点，避免将点击热区扩大而改变历史轴。

地图只读取公众现代参考地名和明确schematic关系。计划图在EPSG:3031中使用南极点；Mercator排除极点，极地视图排除北方地点，避免奇点或将英国硬塞入南极视图。计划、全球背景、总览与当前区域是地理视角，不改历史事件。缺乏依据的冰漂、救生艇、山区与救援路线保留空缺。来源与未决版权见 PHASE_05_5_SOURCES.md。

## ADR-012 · Phase 06 静态地形与发布候选边界

共享map-art.ts选择已配准的EPSG:3031／3857本地ImageStatic，叠加同源50m现代海岸；不安装瓦片服务、账号、Cesium或后端。地形为Natural Earth Gray Earth / CleanTOPO2，Python离线逆投影双线性处理，投影、extent和SHA-256固定登记。只有48°S以南的完整多边形进入极地矢量，避免奇点与虚假切口；Mercator仍不支持极点。地图加载分别跟踪栅格／矢量，单源失败有真实地理回退，双源失败保留文字和事件操作。公众连接语义、研究隔离不变。

历史事件快照groupState允许null，2022明确使用null；不是把“全部28人生还”持续模拟为现代队伍。南乔治亚岛6人上岸和象岛22人同步保留。初次字体换入后只在读者无输入时校准原深链接一次，清理所有监听；滚轮保持自然。

字体文件OFL1.1自托管，修改的子集内部改名且保留版权；无运行时字体请求。SITE_URL只在构建时读取真实origin，未配置时本地metadataBase与noindex明确体现RC状态。原创OG图不引用地区权利未清历史摄影。来源验证与全球权利清理使用独立登记字段，不能把verified误读为全球授权。未配置音轨／视频继续不创建空播放器。

## ADR-013 · Public Beta发布与版权隔离

未知正式origin时不生成canonical／虚构sitemap地址。SITE_URL仅是构建配置，生产要求确认后的HTTPS origin；Preview仅可用环境实际提供的VERCEL_URL。SITE_INDEXING独立于origin，Beta默认disabled。robots/sitemap使用force-static，global-not-found用于既有多root layout，不重组页面架构。

历史图片不因source verified而获得全球发布权。六图改成external-only，无src/srcSet，组件对历史类型默认外链；构建前后检查public与out。副本经哈希核对保存在忽略目录，本地原图与研究不删除。旧执行Notebook仅从索引排除，提供无输出模板；捕获二进制不进源码或部署，旧Git历史不改写。

Explore加载模块前有现代地理预览，底图8秒未响应转为失败反馈，重试追加独立请求键并保持同一事件。自然滚动、EPSG边界与共享Zustand时钟不变。下潜单米步长，只有depth===3008才显示发现字幕，不改历史事件。

Node24与静态out固定验收；vercel.json关闭Git自动部署，.vercelignore排除研究／docs／原件／运行时。资源缓存声明需部署后实测，不能用本地服务器替代Vercel CDN验收。

## ADR-014 · Public Beta部署适配

2026-11-29负责人批准推送及Vercel部署。保留Next.js output: export；Vercel Framework选择nextjs时不覆盖Output Directory，内部清单默认在.next，实际静态导出仍为out。首次云端NEXT_NO_ROUTES_MANIFEST证实将Output Directory设为out会误导适配器；只修此配置，不改App Router或静态架构。

Vercel确认的endurance-1914.vercel.app用作Production SITE_URL，Beta仍noindex。标准保护仅限制唯一部署URL和预览，公众主域名匿名开放。Git自动部署保持关闭，只手动部署已核对SHA。GitHub实际可见性为public，旧历史中仍有15份历史影像衍生文件与1份执行Notebook对象；记录风险，不擅自改可见性或历史。

## ADR-015 · 十二章编辑层与版权退出后的有效视觉

保持静态Next／OpenLayers／GSAP／Zustand和三个时钟边界；扩展公众chapters为12、events为20，2022独立。sourceLocators、主文、补充阅读与地理因果说明是可追溯编辑内容，不是科研观测数据。旧hash仍定位保留事件；after-a-century映射救援。段内事件标记保持阅读位置与事件一致。

不恢复版权不明的照片，使用本地现代摄影、近视口地图及十类原生SVG解释机制。没有额外依赖、后端或模型。图示无真实航迹／船体工程精度；research零改动。删除空白固定摄影背景，按章内容自适应高度；GSAP只做克制镜头，核心正文始终可读。完整录屏和图像核查是本地工件，大型视频不入Git。

### ADR-015 编辑收尾补记

新增editorial-evidence.json仅为公众文案的段落来源索引；geography-distances.json仅为既有现代地名的椭球最短距离。二者均不导入科研坐标，不产生轨迹。复用原有图片、details和地图机制；人物、章节与历史时间仍由同一事件状态协调。无新依赖或核心交互。

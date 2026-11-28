# 架构与决策记录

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

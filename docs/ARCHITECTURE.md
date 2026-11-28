# 架构与决策记录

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

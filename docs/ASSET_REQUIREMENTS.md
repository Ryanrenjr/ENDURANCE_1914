# Phase 02.5 · 素材接口、采购与版权要求

正式影像尚未交付。当前空气与海平线只是原创 atmosphere.svg 示意，不是电影级摄影完成品；旧几何山峰与船舶线稿不再用于首页。禁止将任何占位宣称为历史真实影像。

| 分类/用途 | 构图与主体位置 | 推荐交付尺寸 | 色调 | 权利要求 |
|---|---|---|---|---|
| cinematic / 首幕 | 低地平线，标题区域留空；前景冰缘、中景海面、远景低山/雾；船位预留画面 60% 宽、63% 高处 | 横向 3200×2000；独立竖向 1200×1800 | 冷灰蓝，保留中间调，避免高亮白雪淹没标题 | 摄影师/机构明确授权网络展示、裁切与色彩处理；现代景观须注明日期，不能代表 1915 年海冰 |
| historical / 坚忍号 | 船体与桅杆完整，四周留裁切余量；不添加重建细节 | 长边 2400px 以上，另供 1200px 版本 | 保留原黑白层次，禁止伪造胶片损伤 | 原馆藏永久链接、摄影师、日期、藏品号、原件说明；核查目标发布地区公有领域或明确授权 |
| historical / 人物幕 | 集体合影优先，人物居中；不得把示意符号对应到未经核验姓名 | 横向 2400px；竖向独立裁切 | 档案黑白 | 每张照片记录人物身份可信度、馆藏与权利；无身份材料时不发布姓名/角色 |
| satellite / 现代背景 | 南极与威德尔海；保留观测日期和分辨率，适配真实 CRS | 分辨率/瓦片级别由来源决定 | 自然色或明确标识伪彩色 | 机构、传感器、产品版本、时间、许可、归属和处理记录；不能作为历史海冰 |
| geography / 标注与航线 | 地名须有权威来源；航线须有原始观测与不确定性 | GeoJSON/WGS84，经纬度顺序固定 | 沿用 tokens | 静态派生来源、处理脚本、许可、校验和；当前没有历史航线 |

## 清单与加载

public/data/assets-manifest.json 按 cinematic、historical、satellite、geography 分类；VisualAsset 类型要求作者、日期、许可、真实性和核验状态。仅 verified 且有 src 的记录允许图像展示；placeholder/unverified 不加载照片。assets.json 为 Phase 02 兼容记录，不再作为新影像配置入口。

VisualAssetFrame 支持本地 src、mobileSrc、srcSet、sizes，既可提供 WebP/AVIF，也可保留兼容源。首幕 eager/high；档案 lazy。固定宽高与容器比例避免布局跳动；onError 保留有文字说明的占位。历史照片可展开来源、日期、许可和馆藏详情。替换素材时同时更新清单与 sourceUrl，禁止只换文件名。

当前没有下载第三方影像。分类为空的目录不表示存在可用素材。后续有资格的主体影像才是电影级真实感的关键，接口与雾气不能替代摄影。

## 字体许可与自托管方案

已查阅 Google Fonts 官方仓库中 Cormorant Garamond、Noto Serif SC、Inter、IBM Plex Mono 的 OFL.txt；四者均使用 SIL OFL 1.1。正式引入时下载字体和同目录许可，记录版本/校验和并保留版权声明。当前仍使用系统回退，不提前下载整套中文字体。

- https://github.com/google/fonts/tree/main/ofl/cormorantgaramond
- https://github.com/google/fonts/tree/main/ofl/notoserifsc
- https://github.com/google/fonts/tree/main/ofl/inter
- https://github.com/google/fonts/tree/main/ofl/ibmplexmono

推荐拉丁 WOFF2 只载实际字重；中文按所需字符/Unicode 范围合法子集化，保留许可和衍生说明。font-display: swap；只预加载首屏必要拉丁字体。先测量体积、覆盖范围和首屏，再决定中文子集加载策略，禁止全量 CJK 文件阻塞首屏。

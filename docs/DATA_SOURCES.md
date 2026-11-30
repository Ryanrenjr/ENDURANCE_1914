# 来源登记

当前本地为Phase 07.5历史叙事修订，部署暂停、科研暂停。实际读取范围与来源差异见[NARRATIVE_SOURCE_REVIEW.md](NARRATIVE_SOURCE_REVIEW.md)，事件对照见[HISTORICAL_EVENT_REGISTER.md](HISTORICAL_EVENT_REGISTER.md)。下文较早阶段状态作为来源沿革保留，不代表本版已经发布。

当前为Phase 07 Public Beta Preparation：首页与交互架构冻结，最终局部修复和发布隔离；见PHASE_07_VALIDATION.md、FINAL_COPYRIGHT_REVIEW.md及根目录PUBLIC_BETA_CHECKLIST.md。下方旧阶段保留为历史记录。

当前Phase 06素材与地区版权审查见PHASE_06_ASSETS.md；现代地形、摄影／遥感、字体与权利分开登记，不能把source verified解释为全球版权清理。下方早期来源记录保留。

Phase 01 的 public/data/sources.json 只登记技术与未来研究入口，不能作为已核验航线数据。最新 Phase 03A 已获取本地研究材料；清单为 research/sources/data-sources.json，精确下载与校验记录为 research/sources/acquisition.json。覆盖、许可和阻塞详见 PHASE_03A_DATA_INVENTORY.md；没有任何历史路线被导入前端。

| 来源 | 目的 | 状态 |
|---|---|---|
| https://openlayers.org/en/latest/apidoc/module-ol_proj_proj4.html | 投影注册接口 | 技术文档已查阅 |
| https://nextjs.org/docs/app/getting-started/installation | 工程运行环境 | 技术文档已查阅 |
| https://epsg.io/3031 | EPSG:3031 定义入口 | 定义需与权威 EPSG 数据集复核 |
| https://www.spri.cam.ac.uk/ | 未来历史档案检索入口 | 未导入，unverified |
| https://nsidc.org/ | 未来现代海冰数据入口 | 未导入，unverified |

每个数据集必须记录：来源 URL/机构、版本、获取时间、许可、时间覆盖、CRS、处理脚本、局限性和校验和。资料入口不等于具体数据来源。

Observed=历史观测；Reconstructed=科学重建；Interpolated=插值估计；Illustrative=科普示意；Modern Observation=现代观测。现代卫星数据不能冒充 1915 年海冰。

## Phase 02

Asset registry: public/data/assets.json. Natural Earth public-domain 1:110m land geometry is projected to EPSG:3031 by research/scripts/build_visuals.py; original URL and SHA-256 recorded. Modern generalized cartography, never 1915 ice. Crew count source: https://www.rgs.org/media/y5mnwknn/endurance22-infographic-final.pdf . Historical photo candidate https://commons.wikimedia.org/wiki/File:Endurance_trapped_in_pack_ice.jpg is NOT used; original and jurisdictional rights review pending.

## Phase 04 · 当前公众叙事层

公众 Story 数据独立于科研：`public/data/narrative/` 登记原创章节、关键历史事件、现代地名、示意连接、摄影和来源。完整逐项说明见 [PHASE_04_SOURCES.md](PHASE_04_SOURCES.md)。地名为 Wikidata CC0，陆地复用 Natural Earth；摄影来源与地区权利单独登记。NSIDC 仅为原创海冰科普的参考，没有复制影像或数据。历史 ETL、Old Weather 转录和未获发布许可的候选坐标保持本地隔离，03C1／03C2／03C3 暂停。

## Phase 05 · 沉浸体验增量

NASA Blue Marble 2004-07 月合成从官方页面核查并下载为本地地球纹理，来源／日期／许可／SHA 与尺寸为 `public/data/experience-assets.json`。公众 source registry 增加 nasa-bmng；科学研究数据没有进入场景。海冰、日历进度、示意连线与深度光照均不是新增历史观测，详见 PHASE_05_ASSETS.md。


## Phase 05.5 公众时间轴

独立公众数据扩展为13个1914—1916节点／范围与1个2022事件、9个CC0现代地点和有出处的示意地理关系。详见 PHASE_05_5_SOURCES.md 逐事件来源审查；不采用RGS重复营地日期、RMG弃船／沉没混写和未经裁决的1月18／19日。所有public坐标仍与research隔离。

## Phase 06 · 非科研增量

现代地形：Natural Earth Gray Earth 50m / CleanTOPO2与ne_50m_land，公有领域；本地正确投影的栅格与完整多边形，不是卫星照片或1915冰况。现代遥感：INPE CBERS-4、2019年12月威德尔海图版，CC BY-SA 2.0，日期歧义保留；现代岛屿摄影：Liam Quinn、2011年象岛／南乔治亚岛，同许可。字体来自Google Fonts官方源，OFL1.1。来源、日期、哈希、地区性限制见PHASE_06_ASSETS.md及public/data四份独立清单；统一assets-manifest.json链接它们。没有复制Old Weather或研究候选坐标进public/data。

## Phase 07 · 没有新增科研数据

公众事件和地名沿用既有来源，未生成历史航迹或1915冰况。新增仅为publication-rights.json使用决定、dependency-licenses.json许可声明与发布门禁。历史图片来源记录保留，但不是本站转载授权。科研原始数据、候选坐标、ETL与执行成果仍在本地；无输出Notebook模板用于可复现代码归档，不代表重启研究。
# Phase 07.5 editorial addendum

本地十二章修订的实际史料访问范围、版本、日期差异及未读资料，统一记录于[NARRATIVE_SOURCE_REVIEW.md](NARRATIVE_SOURCE_REVIEW.md)；逐事件依据见[HISTORICAL_EVENT_REGISTER.md](HISTORICAL_EVENT_REGISTER.md)。用户指定PG入口本轮503，实际使用Standard Ebooks可访问South文本的相关段落；未声称取得Lansing全文或核对原始日志。新增内容为原创公众叙事，不包含research派生坐标。既有来源及科研许可记录保留如下。

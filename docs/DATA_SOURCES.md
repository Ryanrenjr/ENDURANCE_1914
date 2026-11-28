# 来源登记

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

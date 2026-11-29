# Phase 05.5 · 叙事日期、地理与素材审查

审查日期：2026-11-29。只核查公众叙事事实，不重启科研 ETL 或逐日船位核验。下表是原创叙事的事实依据，没有复制现代书籍或纪录片旁白。

| 事件 | 公众时间表示 | 主要依据与处理 |
| --- | --- | --- |
| 远征开始 | 1914-08-08 | SGHT 与 RGS 时间表。指 Endurance 从普利茅斯启程；SGHT 明确沙克尔顿随后加入。28 是本片最终队伍群体，不宣称出港当天恰好28人。 |
| 离开南乔治亚岛 | 1914-12-05 | South、SGHT、RGS。Grytviken 是现代地点参照，不是历史定位记录。 |
| 被困海冰 | 1915-01 | RGS/SGHT 写1月18日；RMG 写1月19日。公众展示月份，保留差异，不擅自裁决。 |
| 越冬 | 1915-05—08 | South 的冬季叙事背景；这是编辑归纳的宽季节范围，不是精确极夜起止观测。 |
| 弃船 | 1915-10-27 | South、NSW Hurley 日记、RGS。不能与沉没日期混淆。 |
| 沉船 | 1915-11-21 | South、SGHT、RGS。RMG 简介有将10月27日与沉没合写的错误，本项目不采用。 |
| 沉船后冰营生活 | 1915-11-21—1916-04-09 | 用“沉船”至“离冰上艇”两个已知事件定义叙事区间；不宣称这一天建立营地。RGS 的 Patience Camp 建立日期条目互相矛盾，未采用。 |
| 三艇离冰 | 1916-04-09 | South、SGHT、RGS。没有发布救生艇逐日船位。 |
| 抵达象岛 | 1916-04-15 | South、RGS。区别于随后移动至 Cape Wild；现代岛屿点不代表登陆点。 |
| James Caird 出发 | 1916-04-24 | South、SGHT、RGS。6人出发，Frank Wild 领导22人留守。 |
| 抵达南乔治亚岛 | 1916-05-10 | South、SGHT、RGS。现代岛屿中心不是南岸登陆坐标。 |
| 山区穿越 | 1916-05-19—20 | RGS 与 South：19日出发、20日到 Stromness。3人穿越、3人留在海岸、22人在象岛；不绘制山地路线。 |
| 象岛留守者获救 | 1916-08-30 | South、SGHT、Antarctic Treaty 管理计划；Luis Pardo 指挥 Yelcho，接走22名留守者。总计28人全部生还，不说28人都在象岛被接走。 |
| 现代沉船发现 | 2022-03-05 | Antarctic Treaty 管理计划；Endurance22 公告发布日期是3月9日，不能替代发现日期。3,008m 为官方报告深度。独立于1914—1916轴。 |

## 可追溯链接与限制

- [South，沙克尔顿原著的数字版本](https://archive.org/details/cu31924032382529)：现有公众叙事的主要历史依据。没有将研究目录中的转录坐标移入公众数据。
- [South Georgia Heritage Trust 事件目录](https://sght.org/endurance-expedition/)：交叉核对计划、启程、冰漂、求援与救援；其目录标题／年份存在个别笔误，不照抄；部分配图标为 AI recreation，未引入。
- [RGS 时间表 PDF](https://www.rgs.org/media/3zujldiz/ks2_shackleton_l2_shackleton-timeline-and-historical-overview-v2.pdf)：日期交叉核对；并非无错原始日志。其启程乘员暗示、困冰日及重复营地日期按上表审慎处理。
- [Royal Museums Greenwich](https://www.rmg.co.uk/stories/maritime-history/sir-ernest-shackleton)：探险家身份、横贯目标与困冰日期的独立对照；不采用其弃船／沉没混写。
- [Antarctic Treaty / Endurance Conservation Management Plan](https://documents.ats.aq/ATCM46/att/ATCM46_att010_e.pdf)：2024年公开管理资料，用于救援人数、发现日与深度事实，不导入精确沉船坐标。
- [Endurance22 官方公告](https://endurance22.org/endurance-is-found)：现代考古搜索、Worsley记录、无人潜器和受保护沉船背景。

## 地理数据与示意线

`locations.json` 共9个现代参照。新增 Plymouth（Q43382）、Buenos Aires（Q1486）、Ross Sea（Q164466）、South Pole（Q933）、Stromness / South Georgia（Q279780）。逐项核对 Wikidata 英文实体标签与经纬度，记录来源、CC0、原始精度与检索日期。Stromness 不使用奥克尼群岛同名地点；错误候选实体 Q43345 未导入。

Natural Earth 1:110m 为现有公有领域背景。EPSG:3031 用于南极；世界背景用 EPSG:3857，不在 Mercator 中画南极点。概略地图不会承担精密距离测量。

新增 `geographic-context.json` 仅包含：普利茅斯—布宜诺斯艾利斯—南乔治亚岛的地理关系、南乔治亚岛至威德尔海区域的关系、威德尔海—南极点—罗斯海的未实施计划。所有线标 `schematic`、`notHistoricalTrack`。原有 James Caird 两岛连接继续使用。上述顶点都是现代地理参照；连线不是航行轨迹，也不是大地线航程。冰漂、冰营、三艇、山地与救援段保持断点，未使用 Old Weather 或任何许可未确认的研究派生坐标。

## 版权与真实沉船影像

本阶段没有新增历史摄影、音频、商业片段或 AI 历史图像。沿用已登记的 Frank Hurley 等历史照片、Unsplash 现代自然摄影与 NASA 2004-07 现代纹理，许可仍由原 manifest、[PHASE_05_ASSETS.md](PHASE_05_ASSETS.md) 与 `experience-assets.json`记录。事件日期与照片拍摄日期现在在主画面明确区分。

2026-11-29 再次检查 Endurance22 官方发现公告：沉船照片标注 © Falklands Maritime Heritage Trust / National Geographic，未见允许本站再发布的明确开放许可。没有下载或热链这些图片，也没有发送授权申请。继续采用明确标注的深海科普示意，提供官方影像链接。后续需要书面明确网站、衍生尺寸、移动裁切、社交预览与署名范围的许可；公开可浏览不等于可转载。

# Phase 03A — Historical Data Inventory

审查日期：2026-11-28。状态：获取与初审完成，等待数据审查；未形成可发布历史航线。

## 已获取的原始材料

原始字节位于 `research/data/raw/phase-03a/`，被 Git 忽略；逐行审查结果位于 `research/data/processed/phase-03a/`，同样不公开。精确 URL、版本、获取时间、大小、SHA-256 与阻塞原因在 `research/sources/acquisition.json`。人工来源／许可清单在 `research/sources/data-sources.json`。

| 材料 | 实际取得内容与范围 | 许可／发布状态 |
|---|---|---|
| Old Weather 坚忍号主表 | 2,721 条日期记录，1914-08-08—1916-04-15；含航海气象与位置字段，并延伸至弃船后的队伍 | 公开下载，不等于开放再分发；未找到明确数据集许可，发布 hold |
| Old Weather 漂移位置表 | TSV 99 行，1915-04-05—1916-04-12；另存原始 XLSX，待逐格复核 | 同上；包含假定／推导经度相关表头，不能统一当作原始观测 |
| James Caird 转录 | 28 行，1916-04-24—05-13；包含登陆后记录 | 同上；原件 OP/DR 的视觉标记未在 TSV 中完整保留 |
| 救援航程转录 | 569 行，1916-07-16—09-01；并非文件名所示仅至八月 | 同上；还需区分 Emma、Yelcho 和不同航次 |
| 上游转换产物与脚本 | 三份 IMMA、三份 Perl 转换脚本、官方使用说明与署名记录 | 只作转换审查；不将 IMMA 当作独立的原始观测 |
| 《South》 | Cornell 藏 1920 Macmillan 版的 Internet Archive 元数据与约 1 MB OCR | 历史版本已确认；当前条目没有明确 license 字段，文本／扫描再发布仍需核查；OCR 不作精确位置证据 |
| 2018 James Caird 航海研究 | 博物馆官方 44 页 PDF，附航海日志原件与转录 | 未找到明确开放再发布许可，扫描不进入前端 |
| 2023 漂移重建研究 | 出版社完整 HTML 与数据说明 | 论文 CC BY 4.0；日记和再分析数据许可需分别核实 |
| 2025 气候研究 | White Rose 机构库 accepted manuscript，27 页 | 该版本 CC BY 4.0；输入数据许可单独记录 |
| BAS／SCAR ADD v7.12 | 官方海岸线 ZIP 47,193,783 字节，现代编纂，南纬 60°以南 | 数据 CC BY 4.0，须署名；目录元数据另标 CC BY-ND 4.0；不当作 1915 海冰 |
| 两个 Figshare 集合 | 气压与海冰重建集合、16 个子条目元数据，含逐条许可和文件大小 | 未下载大网格载荷；见 reconstruction-catalog.json，不笼统继承集合许可 |
| SOFI | BAS South Orkney fast-ice series v1.0 元数据，1903—2008 | 元数据说明数据 OGL v2.0；数据载荷待取得；仅为局地固定冰系列 |
| Endurance22 | 2022-03-09 官方发现公告 | 现代发现记录；未取得原始测量坐标或可重用沉船影像授权 |

历史转录文件固定上游提交 `e0de4d733458a8d055bae1a41397ff3d66ab85a6`。原始下载是“数字转录源”，不是纸本日志本身；不能将本阶段下载完成描述为完成史料核验。

## 原始来源与替代路径

1. [Old Weather 官方探险页](https://oldweather.org/Expeditions/voyages/Imperial_trans_antarctic.html) → pinned GitHub `as_digitised`、`imma` 和 conversion scripts。官方[使用说明](https://oldweather.org/Expeditions/instructions.html)建议一般气象观测使用 ICOADS release 3；本项目为检查来源和加工链，先审查转录原件。下一步需要核对 ICOADS 对应版本、质量标记与再利用条款。
2. [Project Gutenberg 5199](https://www.gutenberg.org/ebooks/5199) 的纯文本、目录、静态 HTML 均返回 HTTP 503。成功替代路径：[Cornell／Internet Archive 1920 版](https://archive.org/details/cu31924032382529)。保留版本区别，OCR 需与扫描页逐字核验，尤其数字、度分秒、人物和日期。
3. [Canterbury Museum 2018 研究](https://cms.canterburymuseum.com/assets/Navigation-of-the-James-Caird-on-the-Shackleton-Expedition.pdf?v=1678156674)的 Appendix A 提供 Worsley 日志页与转录，原件参考号 `2001.177.20`。已渲染检查首批页，尚未逐条双人录入。论文以单／双下划线区分 DR／OP，是 TSV 中丢失的重要信息。
4. [NLS 午间位置目录 Acc.12559/16](https://manuscripts.nls.uk/repositories/2/archival_objects/77083)可通过网页索引确认；直接请求 403，未取得原表。馆方说明正常复制条件受版权约束。后续申请扫描与使用条件，不把目录里的“Download PDF”误当原始记录已获取。
5. [NZ National Library Worsley journal](https://natlib.govt.nz/records/23126252)的下载返回 HTTP 200，但内容仅为反爬挑战，已标 blocked。后续在馆方环境查看或申请微缩胶片／数字副本；Canterbury 的航海工作簿是不同材料，不能混为同一本日志。
6. [de Vos et al. 2023](https://hgss.copernicus.org/articles/14/1/2023/)研究最后数日的可能漂移。数据说明将 Hussey 气象日记与 James 日记指向 SPRI 档案申请；当前未找到可直接下载的机器可读轨迹补充文件。须向档案馆申请原件与核验条件，或请求作者的数字轨迹与方法说明。未发送任何申请消息。
7. [Fogt et al. 2025 机构库记录](https://eprints.whiterose.ac.uk/id/eprint/232643/)作为 AMS 出版社 403 的成功替代路径。其数据说明指向 Old Weather、ERA5、READER、Figshare、NSIDC 和 SOFI。它们分别是转录、再分析、站点观测、重建与现代卫星产品，不能合为“1915 实测海冰”。
8. [BAS／SCAR 海岸线 DOI](https://doi.org/10.5285/dbaf29f5-c8dc-4e79-aeb1-1df316e951ec)已核验到真实产品标题与 v7.12，而不是仅凭搜索摘要选择海岸线字样。官方 ZIP 已保存。图面短署名按目录使用 “Data from the SCAR Antarctic Digital Database, 2026”；详细作者见 JSON。
9. [Endurance22 官方发现公告](https://endurance22.org/endurance-is-found)提供 2022 发现与深度信息。它不是原始海底测绘数据授权，也不是 1915 船位。后续需取得可发布的原始调查坐标与定位误差，不从新闻配图量取精确沉船点。

## 分阶段实体，不连线冒充路线

| 研究单元 | 候选日期范围／边界 | 当前缺口 |
|---|---|---|
| 坚忍号自主航行 | 1914 出航—1915-01-18/19 陷冰边界 | 各版本边界与当地日期待复核；不能将早期英国、南大西洋段错误用于南极投影 |
| 船只随冰漂移 | 陷冰—1915-10-27 弃船 | 固定时刻位置、OP/DR、钟差与缺测需核验 |
| 弃船后冰面营地／队伍 | 1915-10-27—1916-04-09 | 队伍、营地、残船不再总是同一位置；沉船后记录绝非船只继续航行 |
| 三艘救生艇至象岛 | 1916-04-09—04-15，之后营地转移 | 不能把仅有队伍位置假定为每艘艇的位置；4 月 15—24 的记录稀疏 |
| James Caird | 1916-04-24—05-10 航行；日志延伸至 05-13 | 观察与推算混合；登陆后三日不属于继续海上航线；剩余象岛队伍另设实体 |
| 陆路穿越／各次救援 | 1916 年 5—8 月，已获表覆盖 7 月至 9 月 | 陆路、早期救援尝试、船名与航次未齐全，不能补一条连续线 |
| 2022 沉船发现 | 独立现代调查事件 | 不将现代发现点强制等同于 1915 最后天文定位 |

候选阶段只是研究分组，不是已审核事件时间轴；Notebook 用 `phase_candidate` 标记并保留边界审查区间。

## 复现

在独立研究 Python 环境中：

```powershell
$env:PYTHONUTF8 = '1'
$env:UV_CACHE_DIR = "$PWD\.tools\uv-cache"
.tools\uv\uv.exe pip install -r research/inspection-requirements.txt --python .venv/Scripts/python.exe
.venv\Scripts\python.exe research/scripts/acquire_history.py
.venv\Scripts\python.exe research/scripts/catalog_reconstructions.py
.venv\Scripts\python.exe research/scripts/inspect_sources.py
.venv\Scripts\python.exe research/scripts/build_exploration_notebook.py
.venv\Scripts\python.exe -m unittest discover -s research/tests
```

其他机器使用标准 venv／pip 安装 `research/requirements.txt` 和 inspection requirements 即可，路径相应替换。Notebook 的 6 个代码单元已实际执行，无下载步骤，只从本地原始文件复现审查结果。重新获取在线元数据可能出现更新，下载记录的 SHA-256 用于辨识快照。

下一阶段只是一份待审查的轨迹重建方案，见 DATA_QUALITY；本阶段未进入 Phase 03B、未生成 GeoJSON 航线、未改动前端时间含义。

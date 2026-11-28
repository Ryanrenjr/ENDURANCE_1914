# Phase 03B — Historical Data Processing

日期：2026-11-28。首页视觉、前端状态模型与依赖未修改；没有三维、航线插值或公开数据发布。

## 可复现流程

`parse_historical_records.py` 读取原始字节，保留制表符字段及行号；`build_observation_dataset.py` 核对 03A SHA-256 后标准化、分段并统计；`validate_positions.py` 只标记异常；`build_processing_notebook.py` 执行并保存 7 幅图表。原始文件从不覆盖。

```powershell
$env:PYTHONUTF8="1"
.venv\Scripts\python.exe research/scripts/build_observation_dataset.py
.venv\Scripts\python.exe research/scripts/build_processing_notebook.py
.venv\Scripts\python.exe research/scripts/build_processing_reports.py
.venv\Scripts\python.exe -m unittest discover -s research/tests
```

## 实际统计

来源均为 Old Weather 官方 ITAE 页所链接的四份转录，精确 URL、提交版本、SHA-256 继承 research/sources/acquisition.json；下表不是独立天文定位次数。

|来源 ID|原始行 / 日期记录|日期范围|独立日期|可解析坐标对|纬度空 / 经度空|不完整坐标对|非空解析问题记录|同日多记录天 / 同日多有效位置天|
|---|---:|---|---:|---:|---:|---:|---:|---:|
|ow-endurance|2725 / 2721|1914-08-08—1916-04-15|524|316|2358 / 2398|2405|4|462 / 0|
|ow-drift|103 / 99|1915-04-05—1916-04-12|99|99|0 / 0|0|0|0 / 0|
|ow-james-caird|34 / 28|1916-04-24—1916-05-13|20|15|12 / 13|13|1|7 / 0|
|ow-rescue|572 / 569|1916-07-16—1916-09-01|38|27|524 / 542|542|18|32 / 1|

合计 3,417 条日期行、457 个语法可解析坐标对、2,960 条不完整坐标记录。四表内部完全重复均为 0；没有任何去重删除。非空解析问题包含港名／备注，不可全部称作抄录错误。全部日期语法有效（invalid_dates=0），但 3,417 条日期均未经原件核验。没有可认定的真实 UTC 时刻。

## 分阶段实际覆盖

分母为登记研究窗的日历天，包含前后缺测；分子为该主体该阶段至少一个候选坐标对的不同日期。分组是候选归属，不是观测质量评分。

|阶段 / 主体|日期窗|有记录天|有候选位置天 / 总天数|覆盖率|最长连续无位置区间|
|---|---|---:|---:|---:|---|
|active_navigation / endurance|1914-08-08—1915-01-17|123|88 / 163|54.0%|1914-11-05—1914-12-04（30 天）|
|passive_ice_drift / endurance|1915-01-20—1915-10-26|280|149 / 280|53.2%|1915-02-14—1915-02-19（6 天）|
|ice_camp_drift / ice_party|1915-10-27—1916-04-08|119|93 / 165|56.4%|1915-10-28—1915-11-01（5 天）|
|lifeboat_voyage / lifeboat_party|1916-04-09—1916-04-15|3|2 / 7|28.6%|1916-04-13—1916-04-15（3 天）|
|james_caird_voyage / james_caird_party|1916-04-24—1916-05-10|17|14 / 17|82.4%|1916-05-09—1916-05-10（2 天）|
|south_georgia_overland / overland_party|1916-05-19—1916-05-20|0|0 / 2|0.0%|1916-05-19—1916-05-20（2 天）|
|rescue_operations / rescue_vessel_unresolved|1916-05-21—1916-09-01|38|26 / 104|25.0%|1916-05-21—1916-07-15（56 天）|
|elephant_island_wait / elephant_island_party|1916-04-24—1916-08-30|0|0 / 129|0.0%|1916-04-24—1916-08-30（129 天）|

边界证据和实体关系见 `research/sources/phase-03b-boundaries.json`。1 月 18—19 日来源分歧，单列 unresolved，不默选一天；自主航行研究窗从原表首日起，不冒充伦敦出发日。救援窗从 5 月 21 日营地救援起，包括返航至表末 9 月 1 日，不是单一船航次。象岛留守与 James Caird、南乔治亚陆行分别建 entity_id / trajectory_id；没有把一组位置复制给其他群体或三艘救生艇。

边界交叉核验：[Canterbury 2018](https://cms.canterburymuseum.com/assets/Navigation-of-the-James-Caird-on-the-Shackleton-Expedition.pdf?v=1678156674)（艇程／弃船）、[NSW](https://www2.sl.nsw.gov.au/archive/discover_collections/natural_world/antarctica/hurley/shackleton/crushing/index.html)（弃船）、[SGHT](https://sght.org/endurance-expedition/)（分队、登陆、陆行与救援）。SGHT 索引把弃船年份误写为 2015；没有照搬。18／19 日分歧保留。5 月 20 日终点仍为叙事层核验，非航海时刻核验。

## 标准化语义

顺序固定 [longitude, latitude]。D.MM[.SS] 按度分秒解析，记录 written precision_arcsec（1 或 60），该精度只是书写粒度，不是定位准确度。显式符号与半球矛盾、分秒越界、缺半球均拒绝数值解析；港名不查表补坐标。观测栏与 DR 栏分开保留，DR 不填观测缺口；ADC 推导列保留在 raw_fields。

历史 datum 未知，不能凭度分秒转换声称已完成真实 WGS84 基准转换。工作字段 `coordinates_wgs84_assumed` / target_crs EPSG:4326 仅采用 WGS84 等价假设供散点与椭球诊断，`datum_transform_verified=false`；没有伪造 Helmert 参数。正式基准转换仍待源资料。

source_date / date_normalized 是原记录日期；24:00 只在 local_datetime 中滚至翌日，保留原日原时。日期级记录 local_datetime=null，全部 utc_datetime=null。不能把空时间填为 UTC 午夜。

每条保存：原始字段／经纬字符串／日期时间、标准化日期与浮动本地时间、时间精度、坐标书写精度与解析方法、原数据 SHA-256、来源 ID、hash+行号记录 ID、候选 entity/trajectory、方法声明、原件核验、许可和 publishable=false。

## 多来源与质量结论

主表与漂移表有 96 个共同记录日期，其中 81 对可比较同实体候选位置，38 对数值一致。它们共享转录来源链，不代表 81 次独立验证。其余两份表日期不重叠。另列 119 对相差一天的筛查组合，绝不自动挪日配对或纠正日期。

|同日差异|椭球距离（WGS84 假设）|处理|
|---|---:|---|
|1915-04-19 主表／漂移表|26.8217 km|经度记录不同；保留双方，原件、钟差和观测方式未清，不直接择优|
|1916-01-07 主表／漂移表|1.4861 km|差异可能涉及精度／时刻／转录，未确定原因；保留双方|
|1916-08-29 救援表同日两条|128.0090 km|不是完全重复；时间和船主体须核查，不删除|

原始数值与行号在本地 quality-control.json / candidate-observations.json，未放入可提交文档。James Caird 5 月 13 日原经度与上游脚本修正值冲突另标记，未采用修正；登陆后点不充当继续航行。现代研究尚无原件审查通过的机器可读轨迹供独立交叉核验，不能把论文配图数字化当作观测。

所有距离用 pyproj.Geod(ellps="WGS84").inv，未用经纬度欧氏距离或 EPSG:3031 平面距离。相邻候选点仅作 QC 比较，不形成路线，也不累加为真实航程。250 km 距离、1 km 来源差异，以及航行40／冰漂10／救生艇25 km/h 仅是宽松人工复核阈值，不是物理极限。只有同一可识别主体且两点有本地时间才算 nominal speed；未核验 UTC、钟差和船别，故仍非真实速度；救援船别未解时禁算速度。

标记统计：{"time_review": 483, "latitude_unparseable": 20, "longitude_out_of_range": 1, "longitude_hemisphere_missing": 1, "latitude_hemisphere_missing": 1, "transcript_converter_conflict": 1, "large_pair_distance": 35}。483 条时间复核包含 481 个 2400 与 2 个文本时间；不是 483 个日期错误。35 个大距离候选对可能跨停泊／缺测，应保留审查。当前没有超过配置阈值的 nominal-speed 标记，不等于所有速度已验证。全部异常保留，不按预期路线删点。

## 许可与本地产物

逐表权利见 [许可报告](../research/sources/PHASE_03B_LICENSE_REPORT.md)：研究使用授权、原始再分发、派生发布与署名条款均未完整明确，当前不作合法性保证、不取得额外授权。仅按用户指令本地研究。

- `research/data/processed/phase-03b/candidate-observations.json`：3,417 条记录（457 个 primary 候选坐标对，DR 另存）。
- `quality-control.json`：异常、跨来源／同日比较、近日期候选和距离诊断。
- `excluded-lines.json`：原表非日期行与原文，未丢弃续注。
- `summary.json`：统计和覆盖率；不含坐标的副本为 research/reports/phase-03b-summary.json。
- `figures/01_*.png` 至 `07_*.png`：数量、时间、坐标分布、缺失、阶段覆盖、空间散点、冲突与异常。
- `research/notebooks/02_data_processing_and_quality.ipynb`：8 个实际执行代码单元，7 幅图及表格输出，因包含派生坐标图而 Git 忽略。

本地候选数据、明细、图表和 Notebook 均不进入 public/data 或 Git。Notebook 构建脚本与合成测试可版本控制。

## Phase 03C 方法建议（未实施）

优先：被动冰漂（149/280 天）及营地漂移（93/165 天），资料较密但必须先核验 OP/DR、原件、时刻、独立性和许可。James Caird 的 14/17 天只是混合记载／推算，先识别天文观测与钟差，不能因覆盖高就直接拟合。主动航行需分停港与海上段，30 天缺口不可直线补齐。救生艇仅2/7天；救援船别未解；陆行和留守群体无坐标序列，当前不具备数据驱动轨迹重建条件。

没有任何阶段已具备“直接生成完整可靠轨迹”的条件。完成上述门禁后，才讨论不确定性包络、方法比较和短缺口方案；不得用事件连线、平滑插值或现代卫星海冰替代证据。此阶段停止，不进入 03C。

# Phase 03B Validation

日期：2026-11-28。结果：候选数据整理、质量审查与本地探索完成；停止于 03B。

## 验收记录

| 项目 | 结果 |
|---|---|
| 原始文件完整性 | 每次 ETL 校验四表 SHA-256 与 03A acquisition.json 一致；无原件覆盖 |
| 行数守恒 | 2,721 + 99 + 28 + 569 = 3,417 日期行；457 主坐标对；未删除异常或同日记录 |
| 精度与时间 | 原始字符串、字段、行号和 SHA 保留；度分秒书写粒度保留；UTC 均为空；24:00 只换算浮动本地时间 |
| 坐标基准 | EPSG:4326 工作假设明确标记；历史 datum 未知，没有声称已完成真实基准转换 |
| 多主体 | 船、营地／队伍、集体救生艇、James Caird、留守队伍、陆行和未解救援主体分离；未复制群体坐标 |
| QC 距离 | pyproj.Geod WGS84 椭球反算；日期级记录不计算速度；救援船别未解时禁算速度 |
| 跨源与冲突 | 96 共同记录日期、81 同日同主体可比对、38 数值一致、2 对 >1 km；另存 119 近日期筛查组合，不自动更改日期 |
| 原件／现代研究核验 | 所有历史候选点 original_verified=false；没有独立现代轨迹载荷可作真实性确认，不夸大核验范围 |
| Notebook | 实际运行 8 个代码单元、7 幅图表，无 error 输出；图表另存本地 figures/ |
| Python | 既有 6 项 + 新增 6 项，共 12/12 通过 |
| 前端 | ESLint、strict TypeScript、production build 通过；核心测试 3/3、foundation 浏览器回归 3/3 通过 |
| 发布隔离 | 候选记录、异常明细、散点图和带输出 Notebook 均受 Git 忽略；public/data 不新增历史数据 |

新测试覆盖：DMS 与半球／符号冲突、分秒／极值、日期级时间与午夜跨日、不虚构 UTC、跨日期变更线 Geod 距离、前后缺测区间、分队与陷冰边界、同日多位置保留。既有回归覆盖地图投影、双语、时间所有权与基础发布门禁。

核心测试首次在受限进程遇到 Node `uv_os_get_passwd` 错误；使用正常进程执行同一命令后 3/3 通过。没有更改测试逻辑规避失败。浏览器使用生产静态导出与独立端口，不改首页。

## 本地产物与权利限制

- `research/notebooks/02_data_processing_and_quality.ipynb`：包含坐标派生图，**本地交付，Git 忽略**。
- `research/data/processed/phase-03b/`：candidate-observations、quality-control、excluded-lines、summary 与 figures，全部本地保留。
- `research/reports/phase-03b-summary.json`：仅聚合统计，无候选坐标。
- `research/sources/PHASE_03B_LICENSE_REPORT.md`：四表分别记录研究／原始再分发／派生发布／署名／未决限制。
- `research/sources/phase-03b-boundaries.json`：边界证据、分歧与实体登记。

详见 [处理报告](PHASE_03B_DATA_PROCESSING.md)。未把来源可下载、机构叙事、格式可解析或现代地图背景当作观测核验。没有因贴合预期路线选择性删值。

## 尚未完成的条件

历史 datum、原件逐条核验、天文定位与航位推算识别、钟差、ADC 注记作者与方法、四表再利用许可、救援各船与航次归属，均未完成。1 月 18／19 日陷冰边界仍存在来源分歧，保留未决区间。

目前只有冰漂和营地段具备优先复核资料基础；James Caird 可做 OP/DR 审查，不能直接从 14 个航行期坐标推断 14 次实测。任何阶段均未获完整轨迹重建／发布准入。Phase 03C 的方法建议已写入处理报告，但没有实施插值、轨迹拟合、部署或推送。

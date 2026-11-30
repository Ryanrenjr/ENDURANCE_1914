# ENDURANCE 1914 · 冰封之路

**当前本地修订为Final Editorial Polish**：保留十二章，深化五个关键历史章节，新增现代地理解释与两张获许可摄影。未发布、未推送；见[修改与验收](docs/FINAL_EDITORIAL_POLISH.md)及[来源增量](docs/HISTORICAL_SOURCE_INCREMENT.md)。下方07.5为上一轮本地记录。

**本地未发布修订：Phase 07.5。** 十二章中英文历史叙事、独立2022尾声及视觉替代已在本工作区实现；部署暂停，本轮未推送。下方线上Public Beta链接仍是前一轮发布，不包含这些本地修订。请按本地运行方式审阅，见[阶段验收](docs/PHASE_07_5_VALIDATION.md)、[叙事大纲](docs/NARRATIVE_OUTLINE.md)与[实际来源审阅](docs/NARRATIVE_SOURCE_REVIEW.md)。

EARTH NOTES / Public Documentary Edition。静态数据驱动的南极交互纪录片。线上上一版1.0.0-beta.1 Public Beta入口：[中文](https://endurance-1914.vercel.app/zh/) / [English](https://endurance-1914.vercel.app/en/)。该已发布版本的部署报告见[PUBLIC_BETA_DEPLOYMENT.md](docs/PUBLIC_BETA_DEPLOYMENT.md)；当前本地十二章修订尚未发布。

当前验收与发布门槛见[PUBLIC_BETA_CHECKLIST.md](PUBLIC_BETA_CHECKLIST.md)及[PHASE_07_VALIDATION.md](docs/PHASE_07_VALIDATION.md)。六份未确认目标地区转载权利的历史影像改为来源档案外链；其图片不进入网站或宣传文件。生产SITE_URL使用Vercel确认分配的https://endurance-1914.vercel.app；未购买域名。Beta默认noindex，未配置origin的本地构建仍不输出虚构canonical或sitemap URL。

## 本地运行

常规环境：Node.js 24.x、npm。执行 `npm ci`、`npm run dev`，访问 http://localhost:3000/zh/ 或 /en/。

本工作区已下载便携 Node.js 24.22.3（SHA-256 核验），并通过项目内 uv 与 python.org 官方 Python 3.13.7 创建科学虚拟环境，未修改系统 PATH。PowerShell：

```powershell
$env:PATH = "$PWD\.tools\node-v24.22.3-win-x64;$env:PATH"
npm.cmd run dev
```

验证：`npm run lint`、`npm run typecheck`、`npm test`、`npm run build`。浏览器测试：`npx playwright test`（当前使用 Windows 已安装的 Edge；其他环境可修改 playwright.config.ts 的 channel）。生产静态输出为 `out/`，Vercel Next.js适配器使用默认内部构建目录，不覆盖Output Directory。`npm start` 不适用于静态导出，使用 `.\.venv\Scripts\python scripts/serve-static.py --port 8080` 预览。

## 范围

首页电影入口保持冻结。`/zh/story/`、`/en/story/` 提供十二章原创叙事与独立2022尾声、历史影像来源索引与真实现代摄影、关键事件、章节深链接与分享，以及滚动联动的 OpenLayers 地理镜头。Explore 保留投影与图层操作；Science / Archive / About 提供实际科普、档案来源及方法说明。公众地点与显式示意连接独立存放于 `public/data/narrative/`，不使用未获发布许可的科研坐标，不声称重建历史航迹或 1915 年海冰。

四份正式字体已按SIL OFL 1.1自托管；中文使用当前内容子集，新增文字需重建。许可原文在public/licenses/fonts/，没有外部字体请求。

## Python

前端与 Python 独立。已安装 NumPy、pandas、pyproj、Matplotlib、JupyterLab；精确版本见 research/requirements.lock（当前 Windows / Python 3.13 环境生成）。现有环境可直接运行：

```powershell
.\.venv\Scripts\python -m unittest discover -s research/tests
.\.venv\Scripts\python -m jupyterlab
```

其他机器可用标准 Python 创建 venv 并通过 pip 安装 requirements.lock；跨平台需重新解析 requirements.txt。项目内 uv 的安装、缓存与 Python 本体都在被忽略的 .tools/，.venv/ 也不提交 Git。当前 .venv 基于 .tools/python/，请保留该路径。uv 托管的 CPython 被 Windows Application Control 阻止加载 SSL DLL，已改用验证可用的官方发行版；正式研究使用 .venv。

当前工作区重建环境（PowerShell）：

```powershell
$env:UV_CACHE_DIR = "$PWD\.tools\uv-cache"
.\.tools\uv\uv.exe venv .venv --python .tools/python/python.exe
.\.tools\uv\uv.exe pip sync research/requirements.lock --python .venv/Scripts/python.exe
```

请先阅读 AGENTS.md 及 docs/。当前主线为 Phase 07.5 本地历史叙事修订；独立科研路线的 03C1/03C2/03C3 按负责人要求暂停，所有已有成果保留。原始研究文件不入 Git、不自动发布为航线。

## Phase 05

Story 新增真实纹理三维地球、浮冰密集程度教学交互、James Caird 地图与海洋尺度、0–3,008m 滚动／手动下潜。三维为按需加载 Three.js，无账户、API key 或付费服务；WebGL／纹理失败与低能力设备自动采用二维回退。完整八章文案保留在“阅读历史”。Explore 提供地点选择、9 个事件的时间轴、播放／暂停、来源与返回章节；Science / Archive / About 均有实际内容。

[验收报告](docs/PHASE_05_VALIDATION.md)、[素材与版权](docs/PHASE_05_ASSETS.md)、[性能报告](docs/PHASE_05_PERFORMANCE.md)。截图 `docs/screenshots/phase-05/`，录屏 `docs/recordings/phase-05/`。构建后可运行 `node tests/capture-immersive.mjs` 复现录屏，`node tests/measure-immersive.mjs` 复现本地性能测量；需已安装 Edge 与项目内 Playwright FFmpeg。NASA 原图在忽略目录，优化脚本 `scripts/prepare-earth.py`，来源与哈希为 `public/data/experience-assets.json`。本阶段不部署或推送。

WebM 原录可通过 `python scripts/encode-recordings.py` 编码为 MP4（项目 `.venv` 已有 imageio-ffmpeg），不剪辑、不变速、不添加音轨。

Phase 03B 本地处理入口与结果：[处理报告](docs/PHASE_03B_DATA_PROCESSING.md)、[验证报告](docs/PHASE_03B_VALIDATION.md)。带坐标图的 `research/notebooks/02_data_processing_and_quality.ipynb` 实际执行并仅保留本地，复现脚本为 `research/scripts/build_processing_notebook.py`。03C1 的已有本地工作也保留，暂停继续核验及后续重建。

## Phase 04

[阶段验收](docs/PHASE_04_VALIDATION.md)、[叙事素材与来源](docs/PHASE_04_SOURCES.md)。截图位于 `docs/screenshots/phase-04/`，实际滚动录屏位于 `docs/recordings/phase-04/`。生产浏览器验证：`$env:FOUNDATION_STATIC='1'; npx playwright test`；录屏复现：`node tests/record-documentary.mjs`（需要项目内 Playwright FFmpeg 与 Edge）。完成此阶段后停止，无部署或推送。

## Phase 02

Five-scene cinematic homepage. Source registry: public/data/assets.json. Screenshots: docs/screenshots/. Existing polar map and Story/Explore remain available. No historical route or sea ice reconstruction.

## Phase 02.6

Real natural and historical photographs plus dated NASA/JPL radar imagery now replace the main visual placeholders. Current registry: public/data/assets-manifest.json. Copyright/source report: docs/PHOTOGRAPHY_SOURCES.md. Screenshot delivery: docs/screenshots/phase-02-6/. Large downloaded originals remain in ignored research/data/photography-originals/; reproducible WebP conversion is in research/scripts/prepare_photography.py.

## Phase 02 Final / Phase 03A

首页架构冻结，修复记录与截图说明见 [Final Validation](docs/PHASE_02_FINAL_VALIDATION.md)。原始数据、许可、获取阻塞及复现命令见 [Data Inventory](docs/PHASE_03A_DATA_INVENTORY.md)，初步缺测与错误审查见 [Data Quality](docs/PHASE_03A_DATA_QUALITY.md)。已执行 Notebook 原件仅在本地保留，RC提供[无输出模板](research/notebooks/01_data_exploration.template.ipynb)。三维协同仅评估：[Globe / 2D Feasibility](docs/GLOBE_2D_FEASIBILITY.md)。未进入 Phase 03B，未安装 Cesium、未部署或推送。


Phase 05.5 历史记录：Story 开场总览、真实日历时间轴、事件与地图／队伍共享状态、因果桥及独立2022尾声已接入。验收与路径见 [PHASE_05_5_VALIDATION.md](docs/PHASE_05_5_VALIDATION.md)，事实差异与版权见 [PHASE_05_5_SOURCES.md](docs/PHASE_05_5_SOURCES.md)。保留Phase05产物与全部科研资料，不部署或推送。

## Phase 06 复现

`$env:FOUNDATION_STATIC='1'; npx playwright test` 对生产导出执行全部Edge回归；`node tests/capture-release.mjs` 保存实际桌面／手机／Explore及连续社交镜头，`python scripts/encode-recordings.py --phase phase-06` 无加速转码。`node tests/measure-release.mjs` 单独测量本机冷缓存和模拟弱网，避免与录屏同时运行。图片和字体重建脚本位于scripts/；依赖已核验的本地原件，未找到原件时应报错，不能另造来源。

`public/data/terrain-assets.json`、`release-photographs.json`、`font-assets.json`和`rights-review.json`分别记录底图、摄影、字体与地区权利。研究原始数据及未经许可衍生坐标继续留在Git忽略的research/data/，不接入公众地图。新增素材、性能和真实环境限制见PHASE_06_ASSETS.md、PHASE_06_PERFORMANCE.md。

## Public Beta · 部署与复核

`npm run build`在构建前后审查public/和out/，拒绝受限历史图片重新进入发布树。Vercel配置在vercel.json，Node24、out静态输出、非哈希资源缓存及git.deploymentEnabled=false已准备；已在Ryan’s projects / endurance-1914部署，只有Vercel免费提供的测试域名，无域名购买。生产SITE_URL已设置并核对canonical／12项sitemap／OG；Beta继续SITE_INDEXING=disabled。Git自动部署仍关闭。

完整验证：`$env:FOUNDATION_STATIC='1'; npx playwright test`，以及npm run lint、npm run typecheck、npm test、npm run build和现有Python回归。源代码、公开叙事、许可、文档与测试进RC；大录屏、截图、原图与执行Notebook留在本地。研究Notebook原件完整保留，Git中提供无输出.template.ipynb；未开启科研。GitHub实际返回仓库为public，旧历史仍有受限素材和执行输出，当前树隔离不等于历史清除；详见部署报告，未擅自修改可见性或历史。

[版本说明](RELEASE_NOTES.md) · [最终版权报告](docs/FINAL_COPYRIGHT_REVIEW.md) · [部署配置](docs/DEPLOYMENT_CONFIGURATION.md) · [真实设备清单](docs/REAL_DEVICE_TEST_MATRIX.md) · [中文宣传素材](docs/PROMOTION_ASSETS.md)。宣传视频位于docs/recordings/phase-07/promotion/，二进制不随Git／部署分发；运行tests/capture-promotion.mjs和scripts/encode-promotion.py复现。

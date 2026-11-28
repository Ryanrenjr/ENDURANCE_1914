# ENDURANCE 1914 · 冰封之路

EARTH NOTES / Phase 01 Foundation。静态数据驱动的南极交互纪录片基础工程。

## 本地运行

常规环境：Node.js 22+、npm。执行 `npm ci`、`npm run dev`，访问 http://localhost:3000/zh/ 或 /en/。

本工作区已下载便携 Node.js 24.22.3（SHA-256 核验），并通过项目内 uv 与 python.org 官方 Python 3.13.7 创建科学虚拟环境，未修改系统 PATH。PowerShell：

```powershell
$env:PATH = "$PWD\.tools\node-v24.22.3-win-x64;$env:PATH"
npm.cmd run dev
```

验证：`npm run lint`、`npm run typecheck`、`npm test`、`npm run build`。浏览器测试：`npx playwright test`（当前使用 Windows 已安装的 Edge；其他环境可修改 playwright.config.ts 的 channel）。生产输出为 `out/`；本阶段未部署。`npm start` 不适用于静态导出，使用 `.\.venv\Scripts\python -m http.server 8080 --directory out --bind 127.0.0.1` 预览。

## 范围

中英首页及 Story / Explore / Science / Archive / About 路由；客户端 OpenLayers 极地经纬网；投影切换、图层开关、时间控制权；最小 ScrollTrigger 演示。进度仅用于 UI 验证，不映射历史日期。无历史轨迹、海岸线、海冰、照片或人物引语。

字体已建立指定字体栈，当前使用系统回退；未联网请求字体。正式字体文件与许可需后续核验并自托管。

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

本阶段不下载原始科学数据。请先阅读 AGENTS.md 及 docs/。

## Phase 02

Five-scene cinematic homepage. Source registry: public/data/assets.json. Screenshots: docs/screenshots/. Existing polar map and Story/Explore remain available. No historical route or sea ice reconstruction.

## Phase 02.6

Real natural and historical photographs plus dated NASA/JPL radar imagery now replace the main visual placeholders. Current registry: public/data/assets-manifest.json. Copyright/source report: docs/PHOTOGRAPHY_SOURCES.md. Screenshot delivery: docs/screenshots/phase-02-6/. Large downloaded originals remain in ignored research/data/photography-originals/; reproducible WebP conversion is in research/scripts/prepare_photography.py.

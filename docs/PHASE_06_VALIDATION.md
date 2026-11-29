# Phase 06 · Final Art Direction & Release Candidate

日期：2026-11-29。当前为本地RC，完成本阶段后停止；不部署、不推送、不启动科研。

## 本轮交付

- 首页五幕与八章Story架构保持不变。共享OpenLayers地图升级为本地现代地形阴影／海底背景＋50m海岸线；投影正确、岛屿可辨、地名增大，比例尺与来源常驻。计划、实际概略地理、当前事件的语义和无证据路线空缺保留。
- 地图分别跟踪地形与海岸加载，底图失败保留真实海岸；两者失败显示明确提示，时间轴／地点／叙事继续可用。没有以虚假图形遮掩错误。
- 时间栏突出日期／地点／事件，桌面保留真实日历间隔，阅读进度另示；次要目标、完整事件选择与人员状态进入可展开面板。手机顶部精简，章节菜单和语言保持可操作。
- 主画面去掉重复目标和章节内冗余段落。完整历史文字在可访问details保留；主要人员变化节点直接呈现。新增长期困冰现代遥感、象岛与南乔治亚岛环境摄影对照，避免重复冰山；历史照片拍摄日期独立标注并中文化。
- 海冰Canvas保留原教学机制，更新不规则冰面、表面纹理、边缘阴影、木质三桅船主体和压力提示；仍非实况、非物理模型、不按真实比例。下潜强化光衰减、微粒、500米刻度和海底氛围，全部明确示意。
- 修正南乔治亚岛登陆后6人已上岸的状态；22人仍在象岛。冰营章节清楚区分10月27日弃船建营和11月21日沉船后的阶段。2022事件groupState=null，Story/Explore均不展示1916年的实时分组。
- 深链接保留共享事件ID；字体加载后只在读者尚未操作时校准一次，避免字体换入造成位置偏移。局部控制不改历史时间。
- 四份OFL正式字体自托管、中文子集、响应式本地WebP；双语标题／描述／canonical／Open Graph及1200×630原创分享图已接入。

## 核验与证据

最终命令、数量、性能测量和素材隔离审查结果见本文件末尾。自动化截图不等于真实手机／Safari兼容性认证。

截图目录：`docs/screenshots/phase-06/`。包含桌面／手机四个交互、八章截图与长图、首页回归、地图总览、人物分支和尾声。截图等待图片解码及动画／地图稳定；长图与实际单视口分开保留，长图不代表一次同时出现的sticky画面。

原始连续浏览器WebM及无加速MP4：`docs/recordings/phase-06/`。记录完整桌面Story、中文移动Story、Explore和四段适合后续剪辑的连续交互。`captures.json`记录浏览器视口和页面错误，`media.json`记录真实时长和哈希。录屏没有音轨、拼接、合成滚动帧或速度修改。复现脚本：`tests/capture-release.mjs`、`tests/capture-release-evidence.mjs`、`scripts/encode-recordings.py --phase phase-06`。

## 人工审查范围

实际查看地图、船舶、冰面、时间栏、下潜以及中英文移动截图；检查关键事实直接可见、章节因果仍在、2022独立。八章原有故事闭环保留：计划横贯→海冰围困→越冬→弃船与沉没→浮冰营地→象岛→6人求援和3人翻山→28人获救，再进入现代发现。

没有将地图加载状态、截图通过或现代底图当作历史航线核验，也没有将模拟网络性能视为真实公网成绩。

## Public Beta前尚需处理

1. **历史影像地区权利**：六图的澳大利亚／美国来源记录不能自动清理全球发布。英国、欧盟及其他目标地区仍需逐图确认；不宣称已完成全球版权核验。详见 [PHASE_06_ASSETS.md](PHASE_06_ASSETS.md) 与公开rights-review.json。
2. **确认真实发布域名**：本地未提供SITE_URL，metadata使用localhost并输出noindex/nofollow。发布前设置真实公共origin、重建，核验canonical／OG绝对URL和分享抓取。没有编造域名或自动部署。
3. 真机iOS/Safari、Android低端设备、屏幕阅读器、实际CDN压缩／缓存与公网弱网仍需Public Beta前后复查；当前为本机Edge和模拟手机视口。
4. 正式沉船影像、可选音轨与更多历史高分辨率扫描尚缺；当前清楚标注的示意和静音能够独立使用。未擅自联系权利人。

因此这是**技术与视觉候选版本，等待发布审查**，不是已经上线或全球版权已完成清理的正式版。研究资料、原始转录、ETL、Notebook及质量标准完整保留，未进入公开地图。

## 最终执行结果

| 检查 | 实际结果 |
| --- | --- |
| ESLint | 通过 |
| TypeScript strict / tsc --noEmit | 通过 |
| 前端单元测试 | 12/12通过（含地形／字体哈希、OFL与地区许可隔离） |
| 生产构建 | Next.js静态导出成功，所有中英页面生成到out/ |
| 完整Edge浏览器回归 | 30/30通过 |
| 长截图状态复核 | 额外2/2通过；先回到远征开始并确认事件ID，再保存完整页面，避免把1916年固定栏留在开场长图顶部 |
| Python既有回归 | 16/16通过；没有开展新的科研处理 |
| Git工作区差异检查 | 无空白格式错误；未修改research文件 |
| 公众文件面检查 | 未发现被检查规则命中的密钥、研究原始文件或未经许可候选坐标文件；不是全面密钥扫描认证 |

浏览器涵盖五幕首页、八章正反滚动、章节与事件点击、历史时间／阅读／局部参数隔离、深链接、语言切换、Story/Explore来回、浏览器前后退、28人与分组、手机触摸与小视口、reduced-motion、WebGL/纹理超时或失败、图片失败、地形单源／双源失败、两种地图投影、正式字体、OG和noindex，以及尾声字幕不与标尺重叠。使用静态out和本机Edge，不把模拟视口称为真机认证。

命令：npm run lint；npm run typecheck；npm test；npm run build；FOUNDATION_STATIC=1 npx playwright test；.venv/Scripts/python.exe -m unittest discover -s research/tests -v。Windows录屏依赖本地编码器目录：PLAYWRIGHT_BROWSERS_PATH=$PWD/.tools/pw-browsers。

实际截图65张；录屏7份，各有原始WebM和MP4，全部无页面错误和音轨。索引：[截图](screenshots/phase-06/README.md)、[录屏及真实时长](recordings/phase-06/README.md)。完整录屏为全章快速浏览，不等于逐字阅读时长。

| 录屏 | 实际时长 |
| --- | --- |
| story-desktop | 00:01:38.44 |
| story-mobile | 00:01:38.96 |
| explore-timeline | 00:00:18.72 |
| social-polar-journey | 00:00:18.52 |
| social-ice-pressure | 00:00:19.88 |
| social-island-crossing | 00:00:21.76 |
| social-ocean-descent | 00:00:22.24 |

### 冷缓存与模拟弱网

| 配置 | 首屏LCP ms | 首屏CLS | 进入地球后至ready/fallback ms | 实际状态 |
| --- | --- | --- | --- | --- |
| local unthrottled / cold cache | 600 | 0.0334 | 288 | ready |
| 4x CPU / 1.5Mbps / 150ms RTT, uncompressed local server | 2788 | 0.0014 | 7167 | fallback |

首屏先读远征总览，三维只在进入场景后激活；因此“首次可读”和“三维ready/fallback”分开测量。6秒为加载超时策略，观察到的挂载／回退总时间还包括React调度与二维场景准备。局部rAF采样不是GPU FPS认证。完整数据与方法见[PHASE_06_PERFORMANCE.md](PHASE_06_PERFORMANCE.md)及[measurements.json](performance/phase-06/measurements.json)。模拟服务器未启用压缩；全球50m海岸JSON约2.31MB，真实CDN应启用压缩／缓存并重新实测。

图片按800/1600/2400px响应式本地WebP懒加载；两份现代底图合计307,844bytes。四份WOFF2合计405,668bytes，其中当前中文子集298,840bytes。字体swap，无外部字体请求；Three.js按需加载，离场释放GPU，低性能／弱网有2D回退。没有新增前端依赖、数据库、后端、收费影像服务或音轨。

### 剩余素材与编辑限制

仍缺开放许可的远洋风浪、南乔治亚山地近景、冰营高分辨率新扫描和真实沉船实景。南乔治亚现代海岸在远岸尺度与登陆后环境中重复使用，后续可用更贴切的独立画面替换；它明确不是1916年登陆点。历史照片原件分辨率、地区权利和日期精度不因视觉升级而自动改善。没有为了填补素材缺口伪造来源。

已停止于Phase 06。代码、文档和证据保存在本地工作区；未创建部署、未提交或推送远程仓库。Public Beta仍受上方地区权利和真实域名配置等发布门槛约束。

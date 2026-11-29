# Phase 05.5 · Narrative Clarity & Expedition Timeline

日期：2026-11-29。本阶段优先级为故事清晰度、地理理解、交互体验、视觉效果、技术复杂度。首页五幕架构冻结；科研路线、原件、Notebook、ETL 与许可门禁完整保留。没有部署、推送或启动后续科研阶段。

## 已实现的叙事闭环

Story 开场增加远征总览，直接介绍沙克尔顿、三桅探险船 Endurance、横贯大陆的目标和最终28人队伍；三种地图视角对照原定计划、实际经历与全球背景。八章和原始双语长文保留，主画面新增可见事实、当下目标、人数分支与章末因果桥，不要求展开“阅读历史”才能理解基本情节。

统一事件数据为13个1914—1916节点／范围和1个2022尾声。历史轴按753个实际日历日布置，宽时间范围用条带表示；密集日期通过可键盘操作的事件选择器访问，不为增大点击区域而篡改日期间隔。阅读百分比仅表示章节阅读；播放的等长停留仅供阅读，不代表匀速历史时钟。2022不进入远征线性轴。

Zustand 以 activeEventId 一次更新章节、日期／范围、地点、阶段、队伍、目标、证据类别和地图区域。Story 滚动与 Explore 事件选择各自保有控制权。海冰滑块、地球镜头、James Caird 连线揭示和下潜深度均为局部状态，不推算历史日期或船位。删除 James Caird 局部动画产生的中间日期，只呈现有依据的整段航行起止范围。

桌面固定栏呈现日期、地点、事件、阶段、人数、目标和真实日历轴；移动端保留紧凑事实栏，可展开时间／队伍详情。八章目录具有名称、44px目标和当前章节状态。通过 ResizeObserver 共享实际栏高，sticky 场景与跳转统一留出空间；事件文字导致栏高变化后再次对齐。Story 中移除重复的全站 masthead，以信息栏的 Home / Map / language / sources 入口替代，不改首页。

求援阶段持续区分6人／22人，山区阶段区分3／3／22，救援明确接走象岛22人、总计28人全部生还。1916年救援摄影与结束语先完成求生故事；随后独立2022尾声解释现代寻找沉船、考古和无人潜器，而非第二次人员救援。结尾原句保留：The ship was lost. Twenty-eight people returned.

## 普通观众视角逐项走查

这是开发者按首次观众问题进行的完整体验走查，不冒称外部用户研究。

| 观众问题 | 无需展开的答案位置 |
| --- | --- |
| 沙克尔顿是谁？ | 开场总览：南极探险家，姓名与身份直接可见。 |
| 为什么开始、原计划是什么？ | 原定横贯大陆目标、威德尔海—南极点—罗斯海概念图。 |
| 坚忍号是什么、多少人？ | 三桅探险船与本片最终28人群体；区别于出港乘员清单和另一支 Ross Sea Party。 |
| 为什么被困？ | 第二章：海冰固定船体，风流推动冰；教学控制解释挤压，非1915重建。 |
| 何时弃船、船何时沉？ | 第四章分列1915-10-27与1915-11-21，避免混为一件事。 |
| 为什么去象岛？ | 冰营与4月9日事件解释浮冰不再可靠，三艇寻找陆地；象岛暂时提供陆地。 |
| 为什么六人离开？ | 象岛远离航道、不能指望被发现；六人赴有捕鲸站的南乔治亚岛，Wild带22人留守。 |
| 如何获救？ | 3人穿山到Stromness、多次救援受冰阻、8月30日Pardo的Yelcho接回22人；28人全部生还。 |
| 为什么2022年再见这艘船？ | 独立尾声解释历史船已沉没、现代考古搜索借助记录与无人潜器，沉船受保护且未打捞。 |

## 地理、日期与版权约束

详见 [PHASE_05_5_SOURCES.md](PHASE_05_5_SOURCES.md)。困冰的1月18／19日来源差异保留月份；越冬是宽叙事范围；冰营区间不冒称营地建立日。九个地点均是有来源的现代地理参照，非精确历史船位。图上虚线只表达未实施计划或地理关系，均有图例与说明。冰漂、三艇、山地、救援等缺乏公开可靠路线的部分不补线。地图提供比例尺，不能把示意线当航程。

官方2022沉船影像仍未取得本站再发布许可，继续示意并链接官方公告。保留真实历史摄影与版权详情；照片日期独立标注。没有引入科研坐标、AI历史影像或未经授权音轨。

## 验证与交付记录

最终检查结果与录屏时长见下方运行记录。

截图目录：`docs/screenshots/phase-05-5/`。包括八章桌面／移动截图与完整布局、历史轴、地图总览、6+22、3+3+22、最终生还与独立尾声。正常滚动视口代表当前镜头；长截图仅记录布局，不能把同一张长图当作所有 sticky 动画在不同时间均达到终态的证据。已有 Phase05 截图和录屏保留。

实际浏览器录屏：`docs/recordings/phase-05-5/`；复现脚本 `tests/capture-narrative.mjs`，原生 WebM 保留，MP4 仅转码，不剪切、调速或加入声音。`captures.json` / `media.json` 记录视口、浏览器错误、时长和原生 SHA256。

## 剩余限制与下一步建议

- 尚无可再发布的官方沉船影像；不影响清楚标注的2022尾声。
- 小岛与海岸在Natural Earth 1:110m下很概化；地名用于区域认知，不能识别具体登陆点。后续可独立审查更精细的开放底图，不能把当前参照误读为历史坐标。
- 季节／月份不确定性与航迹缺口按证据保留。当前公众叙事可完整体验，不等于已完成专业历史定位核验。
- 浏览器自动化与模拟触摸不替代真实手机、Safari、读屏器和外部首次观众测试；本阶段不据此宣称全部设备性能或无障碍认证。
- 没有增加新的复杂交互、依赖、付费API、账户、数据库或服务器。本阶段完成即停止，等待负责人审查。


补充语义：初始28人为最终队伍群体，救援中的6人为求援者生还群体；没有证据支持他们在同一时刻同地时，分支locationId留空。2022保存的是1916生还结局，不表示探险队员在现代沉船地点的状态，事件证据类别为Modern Observation。地图总览按关键地点自动取景；Explore日历前置，地图与事件面板同排，避免跨网格sticky造成遮挡。全站Explore语言入口也保留当前事件，浏览器前进后退会暂停事件播放。


## 最终运行结果

- `npm run lint`：通过，0错误／0警告。
- `npm run typecheck`：TypeScript strict通过。
- `npm test`：10项通过，包含真实日历间距、月份范围、2022排除、28人分支总数、来源引用和模式所有权。
- `.venv/Scripts/python.exe -m unittest discover -s research/tests -v`：16项通过；只运行已有回归，没有开展科研数据处理。
- `npm run build`：通过，15个静态页面输出；没有部署。
- `FOUNDATION_STATIC=1 npx playwright test --reporter=line`：最终25项全部通过。包括八章正／反向滚动、全部14事件、章节键盘跳转、历史事件选择、Story/Explore及浏览器前进后退、精确事件深链接、两处语言入口、375×667与390×844、reduced-motion、地图投影／经纬网、照片失败、WebGL失败、纹理失败、低能力设备和纹理停滞。
- 地球在正常桌面Edge实际报告`ready`（见截图目录globe-capability.json）。新增进入场景后的6秒加载期限，避免脚本或纹理停滞时无限loading；离场／卸载清理期限与渲染资源。弱网测试明确先进入懒加载场景，再验证自动二维回退。
- 地图、主画面与队伍状态截图经实际查看，修正总览南乔治亚岛出框、移动端象岛地名被局部控件遮挡及Explore图例覆盖地名等问题。没有以单纯技术通过替代画面检查。

### 可直接审查的文件

| 内容 | 文件 |
| --- | --- |
| 桌面完整布局 | `docs/screenshots/phase-05-5/story/desktop-full.png` |
| 移动完整布局 | `docs/screenshots/phase-05-5/story/mobile-full.png` |
| 八章视口 | `docs/screenshots/phase-05-5/story/desktop-chapter-1.png` 至 `desktop-chapter-8.png`；对应 `mobile-chapter-1.png` 至 `mobile-chapter-8.png` |
| 全局历史轴 | `docs/screenshots/phase-05-5/desktop-global-timeline.png` |
| 移动展开时间栏 | `docs/screenshots/phase-05-5/mobile-expanded-timeline.png` |
| 计划／经历对照 | `docs/screenshots/phase-05-5/desktop-plan-comparison.png`、`desktop-map-overview.png`；对应`mobile-`版本 |
| 公众地图总览 | `docs/screenshots/phase-05-5/desktop-atlas-overview.png`、`mobile-atlas-overview.png` |
| 6人／22人 | `docs/screenshots/phase-05-5/desktop-party-split-detail.png`、`mobile-party-split-detail.png` |
| 3人／3人／22人 | `docs/screenshots/phase-05-5/desktop-party-3-3-and-22.png` |
| 28人最终生还 | `docs/screenshots/phase-05-5/desktop-party-all-survived.png` |
| 2022独立尾声 | `docs/screenshots/phase-05-5/desktop-separate-epilogue.png` |

### 实际录屏

| 文件 | 时长 | MP4字节 |
| --- | --- | --- |
| `docs/recordings/phase-05-5/story-desktop.mp4` | 00:01:30.88 | 19,333,706 |
| `docs/recordings/phase-05-5/story-mobile.mp4` | 00:01:33.28 | 10,120,377 |
| `docs/recordings/phase-05-5/explore-timeline.mp4` | 00:00:19.60 | 1,598,718 |

原生WebM、SHA256和无声音记录保存在同目录media.json / captures.json。三次捕获均无pageerror。录屏为快速审查用的实际自动滚动走查，不是普通观众逐字阅读时长；没有剪辑或加速。复现前设`PLAYWRIGHT_BROWSERS_PATH=.tools/pw-browsers`，使用本地Edge和已安装ffmpeg：`node tests/capture-narrative.mjs`，随后`.venv/Scripts/python.exe scripts/encode-recordings.py --phase phase-05-5`。定点证据截图由`node tests/capture-narrative-evidence.mjs`生成。

结论：Phase05.5完成并停止。真实设备／Safari／读屏器与外部首次观众测试、沉船影像再发布授权仍待后续审查，不在本次继续实施。

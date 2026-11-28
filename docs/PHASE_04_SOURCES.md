# Phase 04 · 公众叙事来源与素材

核查日期：2026-11-28。此清单独立于科研候选坐标、来源核验等级和发布许可门禁。摄影登记中的 verified 仅指本次检查来源描述、作者、尺寸和权利标签，不表示照片涵盖了同章每个事件，亦不等同历史位置核验 A 级。

## 文字与历史事实

`public/data/narrative/chapters.json` 是项目原创双语叙事，八章约 5–10 分钟的阅读时长为编辑估计，无强制停留。没有复制现代纪录片旁白，没有虚构人物引语。

| 来源 | 用途与限制 |
| --- | --- |
| [Shackleton, South，Cornell 藏本 1920 版](https://archive.org/details/cu31924032382529) | 出航、冰困、营地、救生艇、James Caird、越岛与救援的历史事实；只引用事实，未向网站复制整书或扫描图。 |
| [South Georgia Heritage Trust](https://sght.org/endurance-expedition/) | 事件交叉检查；网页弃船条目的 2015 年明显排字错误未沿用，不采用网页中的现代重建影像。 |
| [State Library of NSW：1915 年 10 月日记背景](https://www2.sl.nsw.gov.au/archive/discover_collections/natural_world/antarctica/hurley/shackleton/crushing/index.html) | 弃船日期 1915-10-27；未复制日记引文。 |
| [Royal Geographical Society](https://interactives.rgs.org/endurance-22/) | 救援与现代发现背景；未复制其图片或交互作品。 |
| [Endurance22 官方公告](https://endurance22.org/endurance-is-found) | 2022-03-05 发现、3,008 米深度；公告发布于 3 月 9 日，两日期不混用。未下载或使用其沉船照片。 |
| [NSIDC Sea Ice](https://nsidc.org/learn/parts-cryosphere/sea-ice) | 海冰是冻结海水的科普依据；无现代海冰数据或图像冒充 1915 年观测。 |

1915 年 1 月冰困采用月精度，不擅自解决研究中具体日界与航海时间问题。象岛登岸、James Caird 抵达与救援日期按上述出版记录交叉检查。完整事实索引见 `historical-events.json`；章节 sourceIds 链接 `sources.json`。Endurance 的 28 人与 Ross Sea Party 明确区分。

## 实际使用的历史摄影

摄影师均为 Frank Hurley。以下链接提供照片、馆藏链路和 Licensing 段落；具体下载 URL、SHA-256、原始尺寸、响应式输出尺寸／字节数见 `photographs.json`。原始高分辨率文件保留于忽略目录，不依赖热链或搜索缩略图。

| 章节／素材 | 原始尺寸 | 记录日期／馆藏与使用边界 |
| --- | --- | --- |
| 01 · [Endurance under full sail](https://commons.wikimedia.org/wiki/File:Endurance_under_full_sail_Frank_Hurley_State_Library_NSW_a090012h.jpg) | 2828 × 3912 | 1915，Mitchell Library / State Library of NSW，ON 26-12 / a090012h。原始彩色 Paget，不是现代上色；用于船舶引介，不声称拍于 1914 年出航日。 |
| 03 · [Endurance at night](https://commons.wikimedia.org/wiki/File:Endurance_night_1915_SLNSW.jpg) | 2590 × 3502 | 1915，State Library of NSW，PXA 715。人工闪光照明，不冒充连续自然光照。 |
| 04 · [Endurance Final Sinking](https://commons.wikimedia.org/wiki/File:Endurance_Final_Sinking.jpg) | 2230 × 2973 | 1915 年 11 月，State Library of NSW。照片展示残船与犬只，明确晚于 10 月 27 日弃船，不能用文件标题推断精确沉没瞬间。 |
| 06 · [Elephant Island party](https://commons.wikimedia.org/wiki/File:Elephant_island_party.jpg) | 1348 × 945 | 来源记录 1916-05-10，James Caird Society 经 Commons。并非全部 28 人的合影；不是 4 月 15 日登岸瞬间。 |
| 07 · [Waving goodbye to James Caird](https://commons.wikimedia.org/wiki/File:Elephant_Island_party_waving_goodbye_to_James_Caird_state_library_nsw_a423041h.jpg) | 1400 × 1043 | 来源记录 1916-04-24，State Library of NSW，a423041h。用于告别场景，不误作获救。 |
| 08 · [Rescued by Yelcho](https://commons.wikimedia.org/wiki/File:Elephant_Isle_party_being_rescued_by_the_tug_Yelcho.jpg) | 1115 × 724 | 1916，State Library of NSW，FL3181759；来源页面未提供更精确拍摄日，不伪造到日的照片时间。 |

权利依据：Commons 文件页面的澳大利亚历史摄影公有领域以及美国出版／URAA 状态标签；保留馆藏与作者署名。年代久远不意味着全球统一公有领域，本清单不作其他地区的权利保证。项目本阶段没有部署；正式全球发布前仍应按目标地区复核历史摄影权利。已有象岛与船舶资料沿用 Phase 02.6 来源报告，不改写其地区限制。

新增四份照片只做等比缩放与 WebP 编码，最长输出宽度不超过原图；没有 AI 修复、扩图、去物体、合成、上色或伪造损伤。桌面使用 srcSet，移动优先 700px；后续照片懒加载。原图范围为 1115–2590px 宽，较小救援／告别照片不假称 4K。缺少更高清版本时保持可见颗粒和历史质感。

另外检查过 `All Safe! All Well!`：其告别场景不能冒充救援，未纳入公众 Story。另一张 Caird 下水候选的地区权利不够明确，也未纳入。候选原文件在本地保留，未将排除素材作为许可明确作品发布。现代极地摄影记录沿用旧清单，Story 当前不使用该条目。

## 地理数据与示意连接

- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)：1:110m 公有领域现代概化陆地，复用南极子集 `antarctica-110m.geojson`。不是海冰或历史海岸线；小岛轮廓可能受概化影响。
- [Wikidata CC0](https://www.wikidata.org/wiki/Wikidata:Licensing)：Q1137202 南乔治亚岛、Q988689 象岛、Q185672 Grytviken、Q173343 威德尔海。实体链接与来源坐标精度逐点保留，输入为 `[longitude, latitude]`。这些是现代地名参照，不能作为历史船位。
- `locations.json` 与 `narrative-route.json` 使用 GeoJSON 结构，以 .json 后缀支持 TypeScript 静态导入。后者只有象岛—南乔治亚岛的示意连接；行程关系依据 South / SGHT，端点来自现代地名。明确标为 schematic / notHistoricalTrack；不代表实际所航路径，不可用来计算航程。动画是连接线的视觉揭示，没有推算任何历史中间船位。
- 镜头中心为取景参数，不是历史观测；没有 1915 年海冰边界、原始转录、未获许可的派生坐标、插值轨迹或现代卫星替代历史观测。

## 仍缺少的素材

| 用途 | 构图与建议规格 | 版权条件／当前方案 |
| --- | --- | --- |
| 冰困、冰面营地 | 船与冰面关系或营地生活，横幅原件约 2400px 以上，保持原始色调 | 可靠馆藏、明确允许公开展示与衍生编码；当前用真实底图与 28 人尺度示意，不造假历史图像。 |
| James Caird 船体细节 | 小艇与人物尺度，主体完整，约 2000px 以上 | 可追溯原件、明确地区权利；当前使用已核验的告别摄影。 |
| 2022 沉船 | 完整船体或艉部铭文，深海真实影像 | 需要权利人明确授权；当前使用历史救援照片和标注为示意的深度图。 |
| 环境声音／原创配乐 | 无需自动播放 | 需允许网站使用、编辑与分发；当前没有声音按钮或音轨。 |

三维地球、个人档案、漂移模型、岛屿地形、深海交互均为后续能力，不以缺少这些素材阻塞本阶段故事闭环。

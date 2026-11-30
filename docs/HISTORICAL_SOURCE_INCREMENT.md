# Final Editorial Polish · 历史来源增量报告

本地编辑日期：2026-11-29。十二章、独立2022尾声、20个既有事件ID及时间轴范围不变。未启动研究路线、轨迹重建或插值。

## 实际读取范围

本轮使用上轮合法取得的Standard Ebooks《South》XHTML本地副本，SHA-256仍为`09689bee3841021af0e8a9ff90714ec646f13bfb42cabac743418cf4465a0723`。逐段读取VII的食物／燃料与捕猎、VIII的裂冰与三艇航行、IX的改艇／值班／风暴／登陆与装备、X的山地困难、XI的四次救援及XII的留守生活相关段落，另检索序言Captain Luis Pardo致谢。未把它称为原始手稿或航海日志逐页核验。

第XII章作者自己说明是后来根据留守队员日记与谈话整理；沙克尔顿当时不在象岛。文中叙述不自动成为他本人的同时目击。没有新增Lansing全文阅读、日记原件或2019航海研究全文的核验声明。上一轮对1916年4月15日登陆的交叉核对沿用，详见NARRATIVE_SOURCE_REVIEW.md。

## 新增／深化事实与定位

下表每行对应一段原创双语主文或补充阅读。完整中文与英文、稳定章节ID、段落序号、原段开头和SHA见`public/data/narrative/editorial-evidence.json`。工作段号为本地提取数组的一基索引，**不是印刷页码**；实际定位以出版HTML的chapter-N节与开头文字为准。不是每一行的每个词都为本轮首次出现，记录的是本轮深化后整段的依据。

| 对照ID | 本轮内容 | 实际依据 |
| --- | --- | --- |
| polish-07-01 | 耐心营地要先把旧营地里的东西取回来。1916年2月2日，怀尔德带队拖着空艇橇返回海洋营地，搬运余下的食物和第三艘艇Stancomb Wills。后来再去时，新水道已切断道路；这条补给线就此关闭。 | South 第7章，工作段8：“The storehouse next the galley had taken on a list of several…”；South 第7章，工作段9：“The next day I sent Macklin and Crean back to make a further…” |
| polish-07-02 | 到2月中旬，脂肪已经紧缺，连先前丢弃的海豹头和鳍肢都被挖出，剥取残余脂肪。3月21日盘点时，肉只够约十天，炉灶燃料还撑不到那么久。保留下来的雪橇口粮要尽可能留给离冰后的航行，午间只能分到一块饼干。 | South 第7章，工作段10：“By the middle of February the blubber question was a serious…”；South 第7章，工作段19：“Seals and penguins now seemed to studiously avoid us, and on…”；South 第7章，工作段23：“Our stock of forty days’ sledging rations remained practically…” |
| polish-07-03 | 一次，豹海豹爬上浮冰袭击队员，怀尔德闻声赶来将它击毙。队员在剖开它时还找到尚未消化的鱼，便用海豹脂肪煎食。4月5日又捕到两只海豹，配给才稍有增加。每次捕猎同时关系到下一顿肉和能否生火。 | South 第7章，工作段20：“Our meals were now practically all seal meat, with one biscuit…”；South 第7章，工作段21：“On April 5 we killed two seals, and this, with the sea-leopard…” |
| polish-07-04 | 4月8日晚，裂缝出现在James Caird下面，并把另外两艇与帐篷营地隔开；队员在五分钟内把艇移近帐篷。9日，浮冰再次从艇下裂开，裂口穿过沙克尔顿原来的帐篷位置。等到水道重新打开，28人装艇离开：继续留在浮冰上的风险已经大于下海。 | South 第8章，工作段8：“At 6:30 p.m. a particularly heavy shock went through our floe.…”；South 第8章，工作段11：“Soon after breakfast the ice closed again. We were standing by,…”；South 第8章，工作段12：“The fragments of our floe came together again a little later,…” |
| polish-08-01 | 4月9日，James Caird、Dudley Docker和Stancomb Wills载着28人离开浮冰。沙克尔顿最初希望抵达更偏西的迪塞普申岛：航海资料提到那里有遇难者储备，捕鲸船也可能尚未离开。目标是找到外界留下的补给或船只，而不仅是一片可以站立的土地。 | South 第8章，工作段4：“A little later, after reviewing the whole situation in the light…”；South 第8章，工作段9：“The following day was Sunday (April 9), but it proved no day of…”；South 第8章，工作段10：“I had decided to take the James Caird myself, with Wild and…” |
| polish-08-02 | 第一晚，他们把艇拖上另一块浮冰扎营。接近午夜，冰从帐篷下面裂开，霍尔尼斯连同睡袋落入水中；沙克尔顿把他拉了上来。营地又被分成两部分，队员拉艇过裂口，怀尔德再派小艇接走落在另一侧的沙克尔顿。那一夜，没有人再睡。 | South 第8章，工作段14：“We pulled hard for an hour to windward of the berg that lay in…”；South 第8章，工作段15：“Some intangible feeling of uneasiness made me leave my tent…”；South 第8章，工作段16：““There are two in the water,” somebody answered. The crack had…”；South 第8章，工作段17：“We were now on a piece of flat ice about 200 ft. long and 100…” |
| polish-08-03 | 4月12日，沃斯利扶着Dudley Docker的桅杆取得太阳观测。结果表明，几天向西的划行并未带来预想的进展：他们反而退到了离冰位置以东。迪塞普申岛已难以企及。沙克尔顿与沃斯利、怀尔德商议后，一度把目标改为南极半岛上的希望湾。 | South 第8章，工作段22：“Early in the morning of April 12 the weather improved and the…”；South 第8章，工作段23：“We had been making westward with oars and sails since April 9,…”；South 第8章，工作段24：“The question of our course now demanded further consideration.…” |
| polish-08-04 | 13日，希望湾方向的海冰在夜间合拢，而风转为有利于前往象岛。队员也已越来越虚弱，必须尽快登岸。三艇于是转向象岛；出冰后艇身上的喷溅结冰都要清除，以免艇越来越重。航向随着风、流和可通行的水面改变。 | South 第8章，工作段26：“The dawn of April 13 came clear and bright, with occasional…”；South 第8章，工作段27：“We ran before the wind through the loose pack, a man in the bow…”；South 第8章，工作段30：“At last daylight came, and with the dawn the weather cleared and…” |
| polish-08-05 | 离开浮冰区太突然，他们来不及装上足够的冰来融水。Dudley Docker仅存的一块冰被分给全队，吮冰略解口渴，却让人更冷。衣服不断被盐水打湿；夜里看不清浮冰，也不敢靠猛划取暖。睡眠被值守、寒冷和防止艇只相撞的工作反复打断。 | South 第8章，工作段21：“At dusk we made fast to a heavy floe, each boat having its…”；South 第8章，工作段25：“The boats were bumping so heavily that I had to slack away the…”；South 第8章，工作段29：“During the afternoon we had to take a second reef in the sails,…” |
| polish-08-06 | 最后一夜，沙克尔顿把手放在拖着Stancomb Wills的缆绳上，以便及时知道后艇是否脱开。15日，三艇终于让全部28人登上象岛。要先卸下物资、减轻载重，较重的James Caird才能过礁靠岸；上岸后还得涉过冰冷海水，把补给搬到潮线以上。 | South 第8章，工作段33：“We were making up for the southeast side of Elephant Island, the…”；South 第8章，工作段38：“Rowing carefully and avoiding the blind rollers which showed…”；South 第8章，工作段39：“Soon half a dozen of us had the stores ashore. Our strength was…” |
| polish-10-01 | 出发前，木匠麦克尼什用Stancomb Wills的桅杆加固James Caird，又把橇条和箱盖拼成支撑帆布的框架。木料不够做真正的甲板；冻硬的帆布要先在脂肪炉旁逐段烤软，才能裁缝、钉牢。这个遮盖无法完全挡水，却让艇内保留了做热食的可能。 | South 第9章，工作段7：“There was a lull in the bad weather on April 21, and the…”；South 第9章，工作段18：“I had all sails set, and the James Caird quickly dipped the…” |
| polish-10-02 | 4月24日，沙克尔顿、沃斯利、克里恩、麦克尼什、文森特和麦卡锡启航，22人留给怀尔德带领。艇上装了计划供六人使用一个月的食物、两桶淡水和一批冰；沙袋与石块充作压舱。转运时一只水桶撞破，混进海水，后来成了严重的饮水问题。 | South 第9章，工作段9：“The weather was fine on April 23, and we hurried forward our…”；South 第9章，工作段11：“Our last night on the solid ground of Elephant Island was cold…”；South 第9章，工作段12：“The stores taken in the James Caird, which would last six men…”；South 第9章，工作段16：“The James Caird was soon clear of the breakers. We used all the…”；South 第9章，工作段17：“By midday the James Caird was ready for the voyage. Vincent and…” |
| polish-10-03 | 每班三人，四小时轮换：一人操舵，一人照管帆索，一人排水。交班也要按次序在横座板下爬行，以免挤撞并破坏艇的平衡。想做一顿热食，需要三个人配合，分别稳住炉具、照看炊锅；艇一颠簸，锅就得移开，防止热食泼尽。 | South 第9章，工作段18：“I had all sails set, and the James Caird quickly dipped the…”；South 第9章，工作段22：“The difficulty of movement in the boat would have had its…” |
| polish-10-04 | 休息的人只能挤在湿睡袋与压舱石之间，睡袋脱下的毛还会堵住抽水泵。风浪拉松了帆布下的木框，水从各处渗入。结冰过重时，他们丢掉冻硬的备用桨和两只湿睡袋，再一点点清掉艇上的冰，才让艇重新轻一些。 | South 第9章，工作段21：“The wind came up strong and worked into a gale from the…”；South 第9章，工作段23：“While a new watch was shivering in the wind and spray, the men…”；South 第9章，工作段26：“When daylight came on the morning of the sixth day out we saw…” |
| polish-10-05 | 沃斯利趁云隙观测太阳，再把观测与航向、时间和航位推算结合。5月5日晚，一道巨浪被沙克尔顿误看成天边转晴，随后砸下来，使艇内积了大量海水。他们用手边容器不停排水，直到小艇重新浮稳；做出热饮已是后半夜。 | South 第9章，工作段32：“On the tenth night Worsley could not straighten his body after…”；South 第9章，工作段33：“The conditions in the boat, uncomfortable before, had been made…”；South 第9章，工作段34：“The weather was better on the following day (May 6), and we got…” |
| polish-10-06 | 5月6日，淡水配给减至每人每天半品脱。他们已经开始喝到受海水污染的那桶水，又不敢提前用掉次日的份额。8日，麦卡锡先看见南乔治亚岛的黑色山崖；可礁石、陡岸和把艇推向岸边的风暴，使看见陆地仍不能立即登陆。 | South 第9章，工作段34：“The weather was better on the following day (May 6), and we got…”；South 第9章，工作段35：“We stood in towards the shore to look for a landing-place, and…” |
| polish-10-07 | 5月10日，James Caird终于在哈康国王湾（King Haakon Bay）入口附近的小海湾上岸。六人找到溪水，补水和休整才成为现实。但捕鲸站在岛的另一侧：靠岸解决了眼前的饥渴，尚未让象岛上的22人获得援助。 | South 第9章，工作段36：“We stood off shore again, tired almost to the point of apathy.…”；South 第9章，工作段43：“The final stage of the journey had still to be attempted. I…” |
| polish-11-01 | 5月15日，六人把James Caird驶到哈康国王湾更深处，在北岸倒扣小艇，搭起临时住处。南乔治亚岛的南岸与有捕鲸站的北岸，被山脊、雪原和冰川隔开。麦克尼什和文森特还很虚弱，再冒险乘艇绕岛并非稳妥的选择。 | South 第9章，工作段43：“The final stage of the journey had still to be attempted. I…”；South 第9章，工作段49：“May 15 was a great day. We made our hoosh at 7:30 a.m. Then we…” |
| polish-11-02 | 5月18日试运装备后，他们放弃了笨重雪橇，也留下睡袋，改带三天食物、炉具、木工锛和绳索。麦克尼什把艇上的螺钉旋进靴底，帮助抓住冰面。19日凌晨，沙克尔顿、沃斯利和克里恩出发，麦克尼什、文森特和麦卡锡留守营地。 | South 第9章，工作段53：“We overhauled our gear on Thursday, May 18; and hauled our…”；South 第9章，工作段55：“We turned out at 2 a.m. on the Friday morning and had our hoosh…” |
| polish-11-03 | 他们登上第一道山脊，才发现另一侧是无法下去的绝壁，只得退回、重新找路。白天的日照使雪松软，雾又从山谷升上来。夜里，没有帐篷和睡袋可供扎营；三人最终从一段雪坡滑到较低处，避开了逐渐笼住高处的雾。 | South 第10章，工作段1：“The sun rose in the sky with every appearance of a fine day, and…”；South 第10章，工作段2：“Once more we started for the crest. After another weary climb we…”；South 第10章，工作段3：“The ridge was studded with peaks, which prevented us getting a…” |
| polish-11-04 | 20日清晨，他们听见捕鲸站的汽笛，却仍隔着难走的地形。面对陡峭蓝冰，沙克尔顿用锛凿出台阶，三人依靠绳索逐段下降；这一段耗去两小时。到海湾后还要重新翻上山脊，途中一度陷入覆盖积雪的水面。 | South 第10章，工作段8：“We went through the gap at 6 a.m. with anxious hearts as well as…”；South 第10章，工作段9：“My examination of the country from a higher point had not…”；South 第10章，工作段11：“Noon found us well up the slope on the other side of the bay…” |
| polish-11-05 | 看见斯特罗姆内斯的船和厂房后，最后一道沟谷仍以瀑布收尾。他们沿绳索从流水中下降，丢下无法取回的绳索，终于抵达斯特罗姆内斯捕鲸站。消息可以向外传出，另外三名渡海者也随后被船接走；但这还不是象岛22人的救援终点。 | South 第10章，工作段12：“At 1:30 p.m. we climbed round a final ridge and saw a little…”；South 第10章，工作段13：“Cautiously we started down the slope that led to warmth and…”；South 第10章，工作段29：“Mr. Sorlle’s kindness did not end with his personal care for the…”；South 第10章，工作段30：“I arranged that Worsley should go with the relief ship to show…” |
| polish-12-01 | 三人抵达捕鲸站后，故事分成了两条同时进行的线：沙克尔顿四处寻找救援船，象岛上的22人继续由怀尔德带领。岛上这条线要从4月24日求援艇离开后说起——他们无法知道James Caird是否已经到岸。 | South 第12章，工作段1：“The twenty-two men who had been left behind on Elephant Island…”；South 第11章，工作段10：“The events of the days that followed our arrival at the Falkland…” |
| polish-12-02 | 他们把留下的两艘艇倒扣，垒石、覆上帆布，抵御风雪。把炉灶搬进住处后，脂肪燃烧的浓烟又伤了眼睛；队员用饼干箱的铁皮做烟囱。怀尔德把航海钟盒的玻璃盖缝进篷壁，后来又添了窗，才让狭小住处透进些光。 | South 第12章，工作段2：“The first consideration, which was even more important than that…”；South 第12章，工作段4：“The floor was at first covered with snow and ice, frozen in…”；South 第12章，工作段5：“At first all the cooking was done outside under the lee of some…”；South 第12章，工作段6：“A chimney was soon fitted, made by Kerr out of the tin lining of…”；South 第12章，工作段10：“Wild was the first to overcome this difficulty by sewing into…” |
| polish-12-03 | 天气转暖，融水会灌进住处，他们用锅舀水，最后挖出排向海边的沟。食物靠捕猎，淡水靠融化冲上岸的冰川冰；储肉一度因升温变坏，动物也并不总能找到。医生在岛上为布莱克博罗截除坏死脚趾，照料冻伤与疾病，留守并不是安静地等船。 | South 第12章，工作段11：“As the floor of the hut had been raised by the addition of loads…”；South 第12章，工作段26：“As soon as I had left the island to get help for the rest of the…”；South 第12章，工作段30：“There were occasionally very welcome variations from this menu.…”；South 第12章，工作段40：“Once they were settled in their hut, the health of the party was…” |
| polish-12-04 | 海上，第一次行动于5月23日开始。Southern Sky沿途遇到新冰和旧浮冰，船体不能承受撞击。它只装得下约十天的煤，出海六天后，已不能继续在冰缘等待开口；沙克尔顿转向福克兰群岛另找船只。 | South 第11章，工作段7：“The early part of the voyage down to Elephant Island in the…”；South 第11章，工作段8：“To admit failure at this stage was hard, but the facts had to be…” |
| polish-12-05 | 6月10日，乌拉圭的Instituto de Pesca No. 1从斯坦利港启程，随后已能看见象岛山峰，却再次被密集海冰挡住。试探推进后只能倒车退出，船上只剩约三天的煤，发动机也出了问题。岛上的队员没有看见这次接近。 | South 第11章，工作段11：“The British Admiralty informed me that no suitable vessel was…”；South 第11章，工作段12：“The weather was bad but the trawler made good progress, steaming…”；South 第11章，工作段13：“The Uruguayan Government offered to send the trawler to Punta…” |
| polish-12-06 | 第三次换成木帆船Emma。7月21日试入浮冰时，船首支索受损，发动机进水口又被冰堵住；后续尝试仍找不到通路。另一边，22人继续清雪、捕猎，到食物越来越少时，重新煮旧海豹骨头，并到退潮的岩石间捡帽贝。 | South 第11章，工作段17：“At dawn of Friday, July 21, we were within a hundred miles of…”；South 第11章，工作段18：“I took the schooner south at every chance, but always the line…”；South 第12章，工作段38：“The penguins and seals which had migrated north at the beginning…” |
| polish-12-07 | 8月25日，智利海军Yelcho在船长Luis Pardo指挥下展开第四次行动。它也不适合硬闯厚冰，机会来自风把岛旁海冰暂时移走。对留守者来说，这条通道既看不见，也无法催促；他们仍须守住营地，等待海面出现船影。 | South 第11章，工作段19：“There was no suitable ship to be obtained. The weather was…”；South 第12章，工作段25：“Fifteen inches of snow fell in the next twenty-four hours,…” |
| polish-12-08 | 8月30日，Yelcho接近象岛，雾中终于显出营地。海况随时会变，22人和探险记录在一小时内转移上船。六名渡海者此前已脱险，留守者如今也全部获救：坚忍号队伍28人生还。这个结局属于这28人，不能扩展成整个帝国横贯南极远征无人遇难。 | South 第11章，工作段19：“There was no suitable ship to be obtained. The weather was…”；South 第12章，工作段41：“August 30, 1916, is described in their diaries as a “day of…” |
| polish-07-detail-1 | 《South》第VII章把食物、脂肪与储备口粮分开记账。“十天”是3月21日那次盘点的记载，不是整个营地阶段始终相同的配给；豹海豹袭击一事没有在段内给出精确日期。 | South 第7章，工作段19：“Seals and penguins now seemed to studiously avoid us, and on…” |
| polish-08-detail-1 | 4月9日至15日相隔六天、跨越七个日历日期。《South》第VIII章后段有“登陆后次日为15日”的日期错位；这里仍采用RGS年表和坎特伯雷博物馆2018年研究支持的15日登陆。 | South 第8章，工作段43：“Early next morning (April 15) all hands were astir. The sun soon…” |
| polish-10-detail-1 | 三人一班、四小时值班制度与原文另述的“两小时换舵”指不同的工作轮换，不能把两者当成互相排斥的作息。半品脱保留历史文本单位，没有改写成一份精确的现代饮水测量。 | South 第9章，工作段19：“The tale of the next sixteen days is one of supreme strife amid…”；South 第9章，工作段22：“The difficulty of movement in the boat would have had its…” |
| polish-11-detail-1 | 原文第IX章还记载：三人每人分装自己的三天口粮，带走一盒剩余48根的火柴，把满盒留给营地。这里是一次历史装备选择的记载，不是现代冰川或登山安全指南。 | South 第9章，工作段53：“We overhauled our gear on Thursday, May 18; and hauled our…” |
| polish-12-detail-1 | 第XII章的留守叙述是沙克尔顿后来根据队员日记和交谈整理的，并非他亲自在岛上同时观察。这里使用出版记载，不声称逐条核对了日记原件。 | South 第12章，工作段1：“The twenty-two men who had been left behind on Elephant Island…” |
| polish-12-detail-2 | 原文说，获救日只剩约两天的海豹和企鹅肉。这是当时一次存量描述，不代表此前四个月都按相同配给生活。Pardo的船长身份另据《South》序言与既有遗产管理计划记录。 | South 第12章，工作段41：“August 30, 1916, is described in their diaries as a “day of…” |

## 采纳与不采纳的边界

- 肉约够十天、脂肪更少，对应3月21日的盘点，不延伸为整个营地始终相同的储量。豹海豹袭击的段落未给精确日期，不为它补造某一天。
- 4月9—15日三艇载28人；4月24日—5月10日James Caird载6人。Holness落水属于前一次航行；5月大浪属于后一次，不把两段影像与叙述混接成一次艇行。
- 四小时三人值班与另述两小时换舵属于不同工作轮换；正文采用值班分工，补充阅读说明差异。保留半品脱原单位，不宣称精确换算或现代饮水测量。
- 山地回撤、滑降、凿冰与瀑布是出版历史记载，不是现代旅行建议。没有从回忆录形容或现代照片推算精确地形路径。
- 第12章保留两条并行线：岛上22人维持营地；海上接连更换船只求援。三次退回分别说明冰／煤／船损限制，第四次利用暂时开口。Pardo身份据序言，不只把救援归于沙克尔顿。
- 起始事件仍为1914年8月8日，标题改为英国启航；筹备背景明确早于起航，不把该日当作横贯计划提出日。20个ID、日期范围、旧章与交互锚均保留。

## 现代地理增量

沿用现有公共CC0地名参照，另用[Port Foster Q3398350](https://www.wikidata.org/wiki/Q3398350)与[King Haakon Bay Q1742039](https://www.wikidata.org/wiki/Q1742039)的现代坐标。Port Foster是迪塞普申岛内的港湾参照，不是该队曾抵达的位置；哈康国王湾参照也不是10日小湾登陆点或15日营地。

复现：`.venv/Scripts/python.exe scripts/build-editorial-geography.py`。`pyproj.Geod(ellps='WGS84').inv`计算椭球面最短距离，输入顺序[经度,纬度]。没有用经纬度欧氏距离、EPSG:3031平面距离、现代滑雪轨迹或候选科研点计算历史航程。

| 现代参照 | 椭球距离计算值 | 公众显示 | 含义 |
| --- | --- | --- | --- |
| 象岛—南乔治亚岛 | 1329.96 km | 约1,300 km | 现代参照之间的最短地表距离，非实际航程／步行里程 |
| 象岛—迪塞普申岛港湾 | 351.81 km | 约350 km | 现代参照之间的最短地表距离，非实际航程／步行里程 |
| 哈康国王湾—斯特罗姆内斯 | 41.60 km | 约40 km | 现代参照之间的最短地表距离，非实际航程／步行里程 |

精确计算输出不代表端点地理定义同样精确，因此正文粗化到100／10公里。数据和来源见`public/data/narrative/geography-distances.json`；未写入research，也未生成新历史线路。

[Deception Island Management Group简介](https://www.deceptionisland.aq/)实际读取到南设得兰位置与进水火山口；[NASA2022威德尔海说明](https://science.nasa.gov/earth/earth-observatory/enduring-antarctic-sea-ice-149567/)读取地理、风流与现代海冰段落，未采用其第三方现场照片。南北海岸表述另核对[2010现代远征报告首页Introduction](https://gov.gs/wp-content/uploads/2022/11/Oceanwide-Expeditions-South-Georgia-Expedition-Report-2010.pdf)：哈康国王湾南岸、Stromness Bay北岸；未拿它的现代行程、40—50km里程或路线图替代1916年的穿越。

## 摄影与许可增量

原图保存在忽略的`.tools/editorial-polish/originals/`。已实际查看两张原图，未见水印；仅做等比例下采样与WebP编码，保留原始色彩和构图，没有AI修复、扩图或内容替换。许可依据是所列Commons文件元数据／许可页，不声称取得另行书面授权。

| 文件与用途 | 作者／日期／许可 | 原始来源及限制 |
| --- | --- | --- |
| public/images/editorial/southern-ocean-800.webp、public/images/editorial/southern-ocean-1600.webp、public/images/editorial/southern-ocean-2048.webp；第10章风浪环境 | Christopher Michel / 2016-02-04 / [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [The Southern Ocean (139653147)](https://commons.wikimedia.org/wiki/File:The_Southern_Ocean_(139653147).jpeg)；原图2048×1366，SHA `fd55b22a4aa97689eece1a6bca4bc6385f804a9fe1e9d416b8f7e857ebab95d0`。现代环境，非1916现场或精确路径。 |
| public/images/editorial/stromness-800.webp、public/images/editorial/stromness-1600.webp、public/images/editorial/stromness-2400.webp；第11章真实湾区山地 | Liam Quinn from Canada / 2011-01-16 / [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | [Stromness Bay, South Georgia (5717914200)](https://commons.wikimedia.org/wiki/File:Stromness_Bay,_South_Georgia_(5717914200).jpg)；原图5616×3744，SHA `3a7affe36418bf28bf7f20525643a48116d996643b116afcc6937fef27b85e22`。现代环境，非1916现场或精确路径。 |

CC BY 3.0须保留作者、题名、原链、许可和修改说明；CC BY-SA 2.0衍生图还须遵守相同方式共享。署名、来源与WebP处理说明在图片详情中可读。清单为release-photographs.json、photo-locales.json及publication-rights.json，逐个衍生文件记录尺寸、字节和SHA。六份目标地区许可不明的历史摄影继续外链隔离；没有新增历史照片、沉船影像、音频或NASA第三方照片。

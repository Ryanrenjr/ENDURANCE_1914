# Phase 06 · 素材、字体与地区版权审查

核查日期：2026-11-29。用于本地 Release Candidate 审查，**尚不构成全球公开发布权利清理完成**。旧阶段来源登记全部保留。

## 新增真实素材

| ID / 用途 | 作者、日期、原始尺寸 | 来源 / 许可 | 真实性与限制 |
| --- | --- | --- | --- |
| modern-south-georgia / 求援航行远岸、上岸后环境 | Liam Quinn，2011-01-19，5616×3744 | [South Georgia's south-east coast](https://commons.wikimedia.org/wiki/File:South_Georgia%27s_south-east_coast_(5895288331).jpg)，CC BY-SA 2.0 | 现代东南海岸；不是1916年登陆点或翻山路线 |
| modern-elephant / 象岛环境对照 | Liam Quinn，2011-01-22，5616×3744 | [Chinstrap Penguins dot the landscape at Point Wild](https://commons.wikimedia.org/wiki/File:Chinstrap_Penguins_dot_the_landscape_at_Point_Wild,_Elephant_Island_(6019007901).jpg)，CC BY-SA 2.0 | 现代Point Wild与企鹅；不是1916年营地照片 |
| modern-pack-ice / 困冰章节遥感图版 | Oton Barros / INPE，CBERS-4 PAN5M，原图宽10457px | [Weddell Sea, Antartica](https://commons.wikimedia.org/wiki/File:Weddell_Sea,_Antartica.jpg)，CC BY-SA 2.0 | **现代卫星影像**，不是普通航拍或1915年冰况。来源说明含12月13日场景与17日发布信息，采用2019年12月标注，不虚构精确观测时间 |

从原件下载，核查Commons imageinfo/extmetadata和实际构图；未采用搜索缩略图。800/1600/2400px WebP保留原色和内容，响应式cover只是展示裁切，无AI扩图、修复或内容替换。逐文件SHA-256、原始链接、完整尺寸、衍生尺寸与字节数见 [release-photographs.json](../public/data/release-photographs.json)。原始标题、摄影师、来源、许可链接和变更说明在照片详情中保留。按[许可条款](https://creativecommons.org/licenses/by-sa/2.0/)，图片衍生版本继续CC BY-SA 2.0；不据此将整个网站代码重新许可。

未采用W. Bulach的Drake Passage候选：现代邮轮和救生艇占据构图，不适合作为James Caird环境画面。没有把它去除、替换或冒充历史船只。尚缺少更合适的开放许可远洋风浪、船体破损／冰面生活新扫描。

## 现代地形

[Natural Earth Gray Earth 1:50m](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/) v3.2.0：现代陆地阴影和CleanTOPO2海底形态；50m陆地矢量同源。依据[官方使用条款](https://www.naturalearthdata.com/about/terms-of-use/)，栅格和矢量可修改、电子分发及商业使用，属于公有领域。

原件从项目NACIS CDN取得：GRAY_50M_SR_OB.zip、ne_50m_land.zip。原始栅格10800×5400，WGS84经纬网；pyproj逆投影、双线性采样，以真实陆地掩膜染色，输出正确配准的EPSG:3031与EPSG:3857本地2048² WebP（81,748 / 226,096 bytes）。这是概化制图背景，**不是卫星照片、精密海深测量或1915年海冰**。地图持续展示此说明。

南极矢量仅选择完全位于48°S以南的完整多边形，避免北极奇点和人为纬线切口；包括南极、象岛及南乔治亚岛。全球图使用全部现代陆地；Mercator不能显示极点。归档哈希、投影与extent见 [terrain-assets.json](../public/data/terrain-assets.json)。脚本 `scripts/prepare-release-media.py`，原件在Git忽略目录 `.tools/media-originals/phase-06/`，不进入research。

## 字体

四份正式字体来自[Google Fonts官方仓库](https://github.com/google/fonts/tree/main/ofl)，分别为Cormorant Garamond、Inter、Noto Serif SC、IBM Plex Mono；每份SIL OFL 1.1原文保存在 `public/licenses/fonts/`。WOFF2子集自托管，font-display:swap，无Google字体网络请求。中文仅覆盖当前公众双语内容和标点，其他字符由系统回退；新增文案后需重建子集。修改后的内部名称为EarthNotesSerif/Sans/SC/Mono，保留版权记录并遵守保留字体名称规则。原始与输出哈希、文件体积见 [font-assets.json](../public/data/font-assets.json)。没有改动研究Python环境的锁文件；媒体处理附加环境见 `scripts/media-requirements.txt`。

## 既有历史摄影：地区性证据与未决问题

六份Frank Hurley摄影：endurance-photo、elephant-island-party、winter、wreck、departure、rescue。沿用原先逐图Commons/馆藏记录、原色和日期；没有新增授权不明历史图片。详见 PHOTOGRAPHY_SOURCES.md、PHASE_04_SOURCES.md。

| 地区 | 本阶段可支持的结论 | 发布状态 |
| --- | --- | --- |
| 澳大利亚 | Commons逐图PD-Australia记录；[NLA图像权利指南](https://www.library.gov.au/services/copyright-library-collections/rights-and-pictures-collection)支持1955年前澳大利亚照片的一般期限说明 | 保留逐图来源与馆藏致谢，不推广为全球结论 |
| 美国 | 各来源登记的早期发表／公有领域依据，部分发表信息来自Commons而非本次逐页原刊核验 | 地区证据保留；正式发布前仍应复查逐图发表记录 |
| 英国、欧盟及其他地区 | 没有取得逐图全球再发布授权。Hurley为1885–1962（[NLA馆藏说明](https://www.library.gov.au/research/guides-and-resources/guides-selected-collections/hurley-collection)）；[英国官方期限指南](https://www.gov.uk/copyright/how-long-copyright-lasts)说明期限受作品类型及年代影响，不能用一般期限规则替代旧外国照片的具体判断 | **未解决，不声明全球clear**；面向无限制Public Beta前需要地区权利复核或明确覆盖目标地区的许可／合格替代 |

素材的`verification:verified`仅指来源／文件记录核查，不等于全球版权清理。独立的 [rights-review.json](../public/data/rights-review.json) 明确六图globalClearance=false。About提供可访问的版权地区审查入口。没有把某地区公有领域标签重写为“全球授权”。

既有Unsplash现代摄影仍按Unsplash License；NASA1994雷达与2004地球纹理按各来源媒体使用条件，保留署名、现代时间和不背书声明。上述许可不可互相替代。首页构图冻结，Story用新增现代环境素材减少冰山重复。

## 未取得的素材

[Endurance22官方公告](https://endurance22.org/endurance-is-found)的沉船影像署名©Falklands Maritime Heritage Trust / National Geographic，未取得本站再发布许可。本阶段没有联系权利人、下载或热链图片；保留明确科普示意与官方链接，不使用其他沉船。合适音频和配乐也尚无授权，默认静音，无空置声音按钮；不作为发布阻塞条件。

分享图为原创排版＋公有领域现代地形，`public/social/og-en.jpg` / `og-zh.jpg`（1200×630），避免把地区权利尚未清理的历史照片嵌入社交传播图。剪辑素材为实际浏览器原始连续录屏，**含历史摄影的片段同样受上述地区审查限制**，不能因录屏而绕过照片权利。

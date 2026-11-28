# Phase 02.6 · 摄影来源与版权报告

核查日期：2026-11-28。最终素材配置见 public/data/assets-manifest.json；原图尺寸、SHA-256、派生文件尺寸和字节数见 public/data/photography-files.json。原图保存在被 Git 忽略的 research/data/photography-originals/；网站使用本地 WebP，不依赖远程图片请求。

| 用途 | 作者 / 原图尺寸 | 日期与真实性 | 来源与使用依据 |
|---|---|---|---|
| Scene 01 主选 A | Matthew Stephenson / 5639×3759 | 发布于 2025-04-24，拍摄日未核实；现代自然摄影 | [Unsplash 原页](https://unsplash.com/photos/a-large-iceberg-floats-on-a-dark-cloudy-day-k7QeY11OHks)，页面注明 [Unsplash License](https://unsplash.com/license) |
| 首幕备选 B | DD Wido / 3785×2326 | 发布于 2025-12-17；Charlotte Bay；现代自然摄影 | [Unsplash 原页](https://unsplash.com/photos/snow-covered-mountains-and-icebergs-in-the-ocean-bu183EEgaVY)，同许可 |
| 首幕备选 C | Matthew Stephenson / 4594×3063 | 发布于 2025-04-22；现代自然摄影 | [Unsplash 原页](https://unsplash.com/photos/a-massive-iceberg-floats-in-the-ocean-IXN9JARdjhY)，同许可 |
| 首幕备选 D | Matthew Stephenson / 6351×4234 | 发布于 2025-04-24；现代自然摄影 | [Unsplash 原页](https://unsplash.com/photos/iceberg-floats-in-the-cold-dark-ocean-water-fqYZdYo1NgI)，同许可 |
| Scene 02 雷达图版 | NASA/JPL / 3500×1436 | 观测 1994-10-03；SIR-C/X-SAR 多波段伪彩色；不是 1915 海冰 | [NASA PIA01786](https://science.nasa.gov/photojournal/space-radar-image-of-weddell-sea-ice/)，依据 [NASA 媒体指南](https://www.nasa.gov/nasa-brand-center/images-and-media/)用于事实性教育展示并署名，不暗示 NASA 背书 |
| Scene 03 坚忍号 | Frank Hurley / 2828×3912 | 1915，具体日未核实；原始彩色 Paget 摄影，不是现代上色 | [Commons 原件记录](https://commons.wikimedia.org/wiki/File:Endurance_under_full_sail_Frank_Hurley_State_Library_NSW_a090012h.jpg)，Mitchell Library, State Library of NSW，ON 26-12 / a090012h；记录列明澳大利亚与美国公有领域，并要求馆藏致谢 |
| Scene 04 象岛队员 | Frank Hurley / 1348×945 | 1916-05-10，按来源记录；黑白历史照片，不是全体 28 人 | [Commons 原件记录](https://commons.wikimedia.org/wiki/File:Elephant_island_party.jpg)，源自 James Caird Society；记录注明澳大利亚公有领域、1918 年在澳大利亚首次发表。美国依据早期发表状态；不宣称所有司法辖区均无权利限制 |

Unsplash 许可允许下载、修改并用于商业或非商业作品；不允许原样售卖图片或复制竞争图库。本项目保留摄影师署名，非图库服务。以上历史影像的公有领域判断按所列来源和地区记录，正式面向其他地区出版需按当地规则复核。

## 下载与处理记录

- 使用原图 CDN/原件链接下载，未使用搜索缩略图或带水印图片。Commons 的 PowerShell 请求曾返回 429，馆藏入口也不可用；curl 从同一原件 URL 成功取得完整图片，未更换为未知来源。
- Pillow 仅执行 EXIF 方向规范化、等比例缩小和 WebP 编码，不放大、修补、去水印、AI 扩图或重着色。历史照片保留下载原件色彩。crew 的最大尺寸受可下载原件 1348px 限制，已明示，没有假装高分辨率扫描。
- 首幕生成 1000/1600/2400px；船 700/1400/2200px；队员 700/1348px；雷达 1000/2000/3500px。备选图输出审阅版本。脚本：research/scripts/prepare_photography.py。
- 首幕移动端使用完整照片适配，避免裁掉冰山主体；没有 AI 延展。移动端留白是独立编辑构图，不强行用窄幅裁切充满全部高度。

## 未采用及阻塞

- [LOC 2013646113](https://www.loc.gov/item/2013646113/) 与 [LOC 2005694016](https://www.loc.gov/pictures/item/2005694016/) 页面及 JSON 接口返回 403/验证页，未下载或猜测其图片内容。
- [Harry Ransom Center 集合](https://research.hrc.utexas.edu/photopublic/fullDisplay.cfm?CollID=15638)读取超时，且未取得逐图再利用条件；未使用其图片。
- [2022 年 Landsat 自然色图](https://science.nasa.gov/earth/earth-observatory/enduring-antarctic-sea-ice-149567/)核查到观测日 2022-02-23，但原图下载连接重置，未纳入页面；不使用该页面第三方船舶照片。
- [Ice in the Weddell Sea](https://science.nasa.gov/earth/earth-observatory/ice-in-the-weddell-sea-91490/)为 NASA/DMS 2017-11-12 航空摄影，不是卫星观测；下载到 1280×853 版本，仅留研究参考，未作为高分辨率网站主视觉。

## 首屏备选结论

A：低位完整冰山、天空留白、冷蓝层次，选作主视觉。B：山脉光影更暖且信息密集，适合后续自然地理章节。C：近景纹理强但主体占幅较大，标题空间不足。D：冰山轮廓完整但整体更暗，为替补。审阅拼版：docs/screenshots/phase-02-6/hero-alternatives.jpg；优化版位于 public/images/cinematic/alternative-*。

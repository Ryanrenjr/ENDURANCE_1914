# Phase 05 · 素材、来源与版权

核查日期：2026-11-29。本阶段没有生成或假冒历史照片，没有下载来源不明的音频、影片或其他沉船素材。科研转录和逐日坐标保持隔离。

## 新增：真实地球纹理

| 字段 | 记录 |
| --- | --- |
| 名称 | NASA Blue Marble: Next Generation，July 2004，Base Map |
| 作者／机构 | Reto Stöckli / NASA Earth Observatory |
| 来源 | [NASA Base Map 页面](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/) |
| 原始下载 | [NASA 5400 × 2700 JPEG](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/july/world.200407.3x5400x2700.jpg) |
| 影像时间 | 2004 年 7 月月合成，不是单次摄影，更不是 1915 年海冰或当前冰况。 |
| 本地版本 | `public/images/earth/blue-marble-2048.webp`，2048 × 1024，152,768 bytes。 |
| SHA-256（原件） | `f55226d46d27e05511f2118dc6aa24f5dbf9b6b2cddc87cc6e0e7dd067c00b11` |
| 许可依据 | [NASA Images and Media Usage Guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)，教育／信息展示；保留原作者与 NASA 来源，不暗示 NASA 为本项目背书。 |
| 处理 | 仅等比缩小、WebP 编码，无 AI、扩图、修复、重绘或内容替换。 |

原件保存在被忽略的 `research/data/photography-originals/phase-05/`；这只是媒体保存路径，不代表重新启动科研流程。可复现处理为 `scripts/prepare-earth.py`；机器登记为 `public/data/experience-assets.json`。官方源 JPEG 首次经 Python TLS 下载被远端重置，改用系统 curl 从同一 NASA 官方 URL 成功取得，未更换来源。

NASA 内容的一般使用条件不能扩展到其标注的第三方版权作品、商标或人员肖像。本文件使用的是明确署名 NASA 的全球地表合成，没有 NASA 标志或人员；不将一般使用指南描述为全体 NASA 资产的无条件许可。

## 复用：摄影与地理

- 六幅 Frank Hurley 历史摄影继续使用 [Phase 04 清单](PHASE_04_SOURCES.md) 和 `public/data/narrative/photographs.json`。作者、馆藏、原始日期、地区权利与哈希保留。1915 年船舶摄影不冒称拍于 1914 年出航；11 月残船不冒称 10 月弃船瞬间；象岛合影不是全体 28 人；救援摄影不是现代沉船影像。
- 现代南极冰山摄影为 Matthew Stephenson，来源 [Unsplash 原件页面](https://unsplash.com/photos/a-large-iceberg-floats-on-a-dark-cloudy-day-k7QeY11OHks)，遵循 [Unsplash License](https://unsplash.com/license)。图像来自既有本地 WebP，不热链。拍摄日未核验，明确为现代自然环境，不是 James Caird 航行实拍。
- Natural Earth 1:110m 陆地遵循其 [公有领域说明](https://www.naturalearthdata.com/about/terms-of-use/)；现代地名遵循 [Wikidata CC0](https://www.wikidata.org/wiki/Wikidata:Licensing)。位置来源逐点保留，既有南极子集与全球地理文件复用。
- 三维库 [Three.js MIT](https://github.com/mrdoob/three.js/blob/master/LICENSE)，当前版本原样许可另保存在 `public/licenses/three-MIT.txt`。代码库许可不授予影像权利；二者分开记录。

## 项目原创示意

| 场景 | 真实性边界 |
| --- | --- |
| 海冰 Canvas | 浮冰、船形、运动和箭头均为教学示意；密集程度百分比为控制参数，不是历史浓度或力学计算结果。船与浮冰未按实测比例构建。 |
| James Caird | 岛屿节点来自现代地名；连线仅表达文献支持的象岛—南乔治亚岛关系。中间日期是日历叙事，不含中间船位。6 人、4 月 24 日至 5 月 10 日来自既有历史来源；16 为两日期间隔天数，不断言精确小时。 |
| 海洋尺度 | 照片是真实现代摄影，叠加的小艇符号是尺度感示意，不是照片中真实存在的船舶或测量图。 |
| 深海下潜 | 光线、颗粒、深度尺为艺术科普表达，不是实测光学、水深剖面或沉船影像。终点 3,008m 与发现事件链接 [Endurance22 官方公告](https://endurance22.org/endurance-is-found)。 |
| 地球镜头 | 使用真实纹理的扁椭球与观看相机，不是 1914 年实时地球、历史日照、地形或地理量测。 |

仍缺少可公开使用的高分辨率 Endurance22 沉船影像与音轨。当前下潜不展示替代沉船；通过清晰示意与官方资料链接完成体验。历史摄影仍保留其澳大利亚／美国地区权利依据，不宣称全球地区权利自动一致。正式发布前按发行区域继续核查。

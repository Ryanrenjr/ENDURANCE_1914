# Phase 02.7 · 交互纪录片片头

## 分镜与实现

镜头顺序：现代极地现场 → 1915 坚忍号与 1916 象岛照片蒙太奇 → 世界平面尺度 → 南极大陆 → 威德尔海 → 人的集体尺度 → Story / Explore 入口。五个章节锚点保留，镜头尺度在地理章节内部推进；没有虚构地球三维或历史路线。

CinematicScene 现在由滚动轨道和 sticky 画面组成。自然页面滚动提供镜头时长，前后轨道适度重叠；ScrollTrigger 控制退场缩放/透明度、前景视差和文字遮罩。标题与年份分阶段揭示，立即可滚动或点入故事，不设加载屏。地图同投影内平移与缩放，跨投影重新建立有效视图，不把不同坐标直接混合。现代遥感图保留自己的观测日期。

HistoricalMontage 使用已有两张真实 Frank Hurley 照片，随滚动换片，配合遮罩/短交叠与缓慢 Ken Burns 镜头；照片详情中的日期、来源和版权随当前照片变化。手动按钮始终可用；reduced-motion 不自动换片，避免强制动画。没有新增或伪造历史图像。

## 视频与声音

候选：[NASA SVS 13461 — Operation IceBridge, Antarctic Icebergs](https://svs.gsfc.nasa.gov/13461/)。页面注明 NASA/GSFC，摄影 Jefferson Beck (USRA)，发布 2019-12-09；文件名含 2018，但具体拍摄日未经核实。依照页面指向的 [NASA 媒体再利用指南](https://www.nasa.gov/nasa-brand-center/images-and-media/)记录教育性署名使用条件。页面还提示原声有较强飞机噪声。

实际下载结果：官方 1080p MP4 与 540p WebM 均返回 HTTP 403，未取得可用视频。因此没有引入其他未知来源视频，当前首屏仍使用 Phase 02.6 已核验的真实高清照片。assets-manifest.json 的 media 字段明确记录 blocked 状态和原始 URL。不存在“已使用 NASA 视频”的暗示。

OpeningMedia 已提供后续本地 videoSrc、poster、muted、playsInline、loop、preload=none、播放失败保留照片、暂停按钮及后台暂停。移动端、reduced-motion、Save-Data 和浏览器报告的 2G/3G 连接不加载视频。照片永远先展示，不等待视频。未来视频必须先通过许可与转码验收再设置 verified 及 src。

AmbientSound 支持显式点击开关与卸载暂停。当前没有合格音频，默认关且不创建 audio 请求，按钮禁用并显示待补充状态。风声、海浪、冰裂声与原创配乐需要来源、授权、署名、版本和本地文件；不会使用 NASA 飞机噪声冒充极地环境音。

## 性能与可访问性

复用现有 WebP、地图与静态导出，没有新增前端运行时依赖。媒体接口不会自动请求大文件。scroll + requestAnimationFrame 只在尺度变化时更新状态，无 wheel 拦截。reduced-motion 将 sticky 长轨道还原为普通文档流、取消文字/照片动画，并保留蒙太奇和地图按钮。GSAP context、matchMedia、ScrollTrigger、视图动画和监听均有清理。

弱网络检查以图像请求延迟 1.8 秒模拟，确认正文和立即进入链接可操作；不是完整蜂窝网络或真实用户性能测试。已有响应式图片检查、本地加载数据沿用。视频未取得，所以实际视频解码、压缩码率与视频弱网播放不能宣称已验收。

## 交付

截图：docs/screenshots/phase-02-7/。单幕截图为镜头停留状态的实际视口；完整长页截图不能表达时间上的连续镜头，移动 reduced-motion 全页截图展示静态可访问替代布局。

录屏：docs/recordings/phase-02-7/opening-scroll.webm，由 research/scripts/record-opening.mjs 在真实 headless Edge 页面中录制约 30 秒滚动。不是剪辑合成；首屏到入口的滚动由 requestAnimationFrame 驱动。播放流畅性仍需真实设备复核。

另提供同一实际录屏的 30 秒 H.264 MP4：opening-scroll.mp4。WebM 为 Playwright 原始录制，MP4 仅转码/限长，无内容合成。可选转换工具锁定于 research/recording-requirements.txt；原生录制需 Playwright 官方 FFmpeg helper，安装在忽略的 .tools/pw-browsers/。

验收结果：ESLint、strict TypeScript、production build 通过；核心测试 3/3、生产浏览器测试 8/8。包含静音默认、延迟图片下入口可操作、蒙太奇手动切换、滚动地理尺度，以及既有双语/投影/图层/时间轴/图片回退/reduced-motion。由于没有下载成功的视频，本阶段没有实测视频解码或码率；Save-Data 判断依赖浏览器是否暴露连接信息。

仍缺少：可实际下载的许可明确南极高清视频、许可明确环境音/原创配乐、更多已核验历史照片、实际移动设备与屏幕阅读器审阅。无 Phase 03、复杂科学模型或部署。

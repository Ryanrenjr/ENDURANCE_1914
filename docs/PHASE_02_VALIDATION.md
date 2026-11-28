# Phase 02 交付与验证

2026-11-28。首页实现五幕：The Unknown、The Edge of the World、The Ship、The Human Story、Begin the Expedition。既有 Story/Explore 与统一地图状态保持可用。

组件：CinematicHome、CinematicScene、ScrollSequence、TextReveal、ChapterProgress、FilmGrain、ScrollIndicator。camera-plane 承担视差图层，archive-plate 承担档案遮罩；没有为了满足名称而拆分空组件。

动画：GSAP + ScrollTrigger scrub 控制镜头缩放与垂直视差、文字裁切和档案揭示。遵循自然滚动，无滚轮劫持、加载屏或自动音频。matchMedia/context 在路由卸载和偏好变化时清理。章节导航使用可聚焦锚点；减少动态效果直接显示全部内容。

素材：原创 SVG 景观非历史摄影；船舶示意明确为待核验历史照片的占位；Natural Earth 地理背景为公有领域现代概化地理；28 人数量来自 RGS 资料。逐项清单及原数据校验和见 public/data/assets.json。不展示未经核验历史路线或 1915 年海冰。

性能：静态导出不变；正文服务器渲染；地图保留动态加载边界；本地小型矢量资源复用，无外部字体/视频/瓦片请求。无数据库、独立后端或新增 npm 依赖。尚未做 Lighthouse 定量测量。

验证结果：

- ESLint、TypeScript、production build 通过。
- 前端核心测试 3/3，Python 测试 3/3。
- 生产静态服务 Playwright 4/4，通过桌面/移动五幕、中英切换、地图画布、投影切换、图层、时间轴、Story 滚动、reduced-motion、横向溢出检查。
- Windows 沙箱无法读取用户信息的测试运行器问题，通过正常进程环境执行解决；浏览器并发就绪不稳定，最终测试固定单 worker 并等待地图 hydration。
- 调整根布局边界，语言入口与双语页面各自持有有效 html/body。

截图（已目视检查）：docs/screenshots/desktop-full.png、mobile-full.png；desktop-scene-1.png 至 desktop-scene-5.png；mobile-scene-1.png 至 mobile-scene-5.png，共 12 张。截图测试等待地图就绪后再截图。

限制与后续建议：当前为原创矢量视觉研究，尚非真实极地摄影体验；历史照片占位需继续核验版权和原件。字体仍使用系统回退。移动为 Edge 视口模拟，需真实设备及屏幕阅读器审计。未来如获授权，可增加真实且许可明确的摄影、字体自托管和更细致的跨幕镜头衔接。没有进入 Phase 03。

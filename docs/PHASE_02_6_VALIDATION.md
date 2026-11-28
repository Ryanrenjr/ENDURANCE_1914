# Phase 02.6 · 摄影整合验收

四类真实素材已接入：现代南极景观、1994 年 NASA/JPL 伪彩色雷达、1915 年坚忍号彩色摄影、1916 年象岛队员黑白摄影。Natural Earth 地图、投影和交互保持不变。遥感图不作无配准地图叠加，也不作为 1915 年海冰。

原件与许可依据见 PHOTOGRAPHY_SOURCES.md，最终配置见 public/data/assets-manifest.json，尺寸/字节数/校验和见 photography-files.json。全部优化版本本地加载。现代自然照片只有发布日可核实，不将其当作拍摄日。

保留大标题、慢推进、轻微视差和 reduced-motion；减轻遮罩与颗粒，档案图去掉装饰画框。船舶完整展示并保留原始彩色；人物不作个人身份猜测。移动端保留完整摄影主体，使用适配构图而非强行裁掉冰山/桅杆。

截图：docs/screenshots/phase-02-6/desktop-full.png、mobile-full.png；desktop-scene-1.png 至 5、mobile-scene-1.png 至 5；另含 hero-alternatives.jpg。截图等待地图稳定及当前场景照片 decode。首屏性能检查输出 loading-check.json：本地、无网络限速的 headless Edge 记录，不是 Lighthouse 或真实用户指标。

首屏图片 1000px 约 41 KB、1600px 约 96 KB、2400px 约 234 KB；根据视口加载，首屏 eager/high，其余 lazy。新测试校验图片解码、本地响应式源、现代影像日期及原有图片失败回退。

限制：象岛原件只有 1348px，不做虚假放大；LOC/HRC 和 Landsat 下载问题均记录。真实设备触控和帧率分析尚未执行；字体仍沿用系统回退。本阶段无复杂科学模型，无 Phase 03。

最终验证：ESLint、strict TypeScript、Production Build 通过；前端核心测试 3/3、Python 3/3、生产静态服务 Playwright 6/6。包含图片解码、响应式加载、失败回退、章节同步、溢出检查、中英切换、reduced-motion 与地图投影回归。截图已目视审阅，历史图保留原始色彩和主体。

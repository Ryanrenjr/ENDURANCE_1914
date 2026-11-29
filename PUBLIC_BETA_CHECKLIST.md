# ENDURANCE 1914 · Public Beta Checklist

版本：1.0.0-beta.1（本地RC）。日期：2026-11-29。尚未部署或推送；科研路线继续暂停。首页与现有交互架构不再扩大。

## 代码与素材

- [x] Explore初始HTML提供真实现代地理预览与加载反馈；8秒超时、来源失败与手动重试有明确状态。
- [x] 下潜滑块使用1米步长，终点3,008米；只有抵达终点才触发发现文案，历史事件保持2022。
- [x] 六份目标地区转载权利未确认的历史图片不进入public/或out/；保留来源档案链接与本地原件。
- [x] 逐项记录摄影、卫星、地图、字体、原创图形与依赖许可；未使用无授权现代沉船影像或音轨。
- [x] 旧截图／录屏仅在本地保留，Git提交与Vercel上传排除二进制；原始科研数据不发布。
- [x] 已执行Notebook保留本地原件，RC仅带无输出模板；未执行新科研分析。
- [x] Lint、TypeScript、15项单元、35项浏览器、16项Python与生产构建全部通过，结果见验收报告。
- [x] 中文9类镜头×横竖屏共18段已生成并抽帧复核；下潜终帧为3,008米，原件与转码均本地保留。

## 发布配置

- [x] Node.js 24.x、Next.js静态导出、out/、根路径静态资源及真实404文档。
- [x] 中英标题、描述与1200×630分享图；无确认域名时不输出虚构canonical，sitemap不编造URL。
- [x] Beta默认noindex；robots禁止抓取。生产构建没有SITE_URL会直接失败。
- [x] vercel.json声明静态缓存与安全头，git.deploymentEnabled=false，防止未经确认的Git自动部署。
- [ ] 项目负责人确认目标Vercel账户／团队、项目及环境。
- [ ] 确认真实HTTPS origin，设置SITE_URL；Beta保持SITE_INDEXING=disabled，重建并核对canonical／sitemap／OG绝对URL。
- [ ] 审核当前版权隔离后的视觉版本及宣传文件，确认部署。
- [ ] 获准部署后核对真实HTTP状态、缓存、压缩、移动网络与社交抓取结果。
- [ ] 完成[真实设备清单](docs/REAL_DEVICE_TEST_MATRIX.md)；模拟视口不冒充真机验收。

## 资料

[测试报告](docs/PHASE_07_VALIDATION.md) · [最终版权报告](docs/FINAL_COPYRIGHT_REVIEW.md) · [部署说明](docs/DEPLOYMENT_CONFIGURATION.md) · [宣传素材](docs/PROMOTION_ASSETS.md) · [版本说明](RELEASE_NOTES.md)

现有Git历史没有重写，其中仍可能含早期历史摄影、截图和执行输出；不得因当前树已经隔离，就未经审查把整个仓库改为公开。当前任务只准备本地RC，等待部署确认。

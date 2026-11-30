# ENDURANCE 1914 · Public Beta Checklist

> Phase 07.5本地编辑修订：部署暂停，本轮未推送。当前验收见docs/PHASE_07_5_VALIDATION.md；下方保留上次发布记录，不自动批准本地十二章版本。

版本：1.0.0-beta.1 Public Beta。日期：2026-11-29。RC与必要的部署配置修正已推送，已在https://endurance-1914.vercel.app上线；科研路线继续暂停。首页与现有交互架构不再扩大。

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
- [x] 负责人批准部署，使用唯一已连接的Ryan’s projects团队／endurance-1914项目／Production。
- [x] Vercel确认分配https://endurance-1914.vercel.app，已设置SITE_URL并核对canonical／12项sitemap／OG，Beta保持SITE_INDEXING=disabled。
- [x] 负责人批准以现有版权隔离版本部署；历史图片未恢复。
- [x] 已核对真实HTTP状态、缓存、Brotli与模拟弱网；21组生产检查及49项文件检查通过。
- [ ] 实际社交平台抓取／分享预览（现仅验证公开OG元数据和图片HTTP可达）。
- [ ] 完成[真实设备清单](docs/REAL_DEVICE_TEST_MATRIX.md)；模拟视口不冒充真机验收。

## 资料

[测试报告](docs/PHASE_07_VALIDATION.md) · [最终版权报告](docs/FINAL_COPYRIGHT_REVIEW.md) · [部署说明](docs/DEPLOYMENT_CONFIGURATION.md) · [宣传素材](docs/PROMOTION_ASSETS.md) · [版本说明](RELEASE_NOTES.md)

GitHub实际返回仓库为public。历史中确认仍有15份受限历史影像衍生对象和1份执行Notebook对象；当前版本删除不清除历史。未更改可见性或重写历史，需负责人另行决定处理方式。详见[部署验收](docs/PUBLIC_BETA_DEPLOYMENT.md)。

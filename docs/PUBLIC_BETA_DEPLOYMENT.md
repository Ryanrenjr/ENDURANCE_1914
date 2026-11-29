# Public Beta · 实际部署验收

日期：2026-11-29（Europe/London）。负责人本次明确批准推送和公众测试部署。网站功能与首页架构冻结，科研路线仍暂停。

## 实际入口与提交

- [中文首页](https://endurance-1914.vercel.app/zh/) · [English](https://endurance-1914.vercel.app/en/) · [中文故事](https://endurance-1914.vercel.app/zh/story/) · [公众地图](https://endurance-1914.vercel.app/zh/explore/)
- Vercel：Ryan’s projects / endurance-1914；Production，状态READY；Node24.x。只使用Vercel分配的测试域名，没有购买域名。
- 部署ID：dpl_6ziJQy3uaW87HMCzhEUogjQ5VuFi。
- 原审核RC：89df97c46a4f5b66cfd42300bd91c7ffe6adf01d。推送前远程main为319d123d5267027480af3c611db48255d46eb8f8，相差1次提交，已确认RC推送成功。
- 实际部署：e738ed32c6ca3c0d7bf1b37259aac7f08f77d943。仅移除Vercel outputDirectory: out错误覆盖并更新授权／架构文档；src、public、依赖、next.config均与审核RC一致。后续报告提交不自动触发部署。
- 首次云构建因NEXT_NO_ROUTES_MANIFEST失败；应用已编译，适配器误在out寻找内部清单。清空覆盖后云构建33秒成功，Next.js output: export仍保留。构建到READY约40秒；未添加后端。

## 发布前与线上检查

推送前Lint、TypeScript、15项单元测试与本地Production Build通过；RC既有35项浏览器与16项Python回归记录保留。没有重新执行科研Notebook。线上匿名Edge检查包含中英文12页、页面标题／canonical／noindex、摄影解码、事件选择、前进后退、Story与Explore往返、语言切换保持事件、精确3007／3008米、移动视口、reduced-motion、WebGL失败二维回退。没有使用登录态或绕过保护来声称公众可达。

线上21组检查全部通过；另有49项公开文件／素材检查全部通过。原始结果：[production-verification.json](performance/public-beta/production-verification.json)、[public-files.json](performance/public-beta/public-files.json)。

robots继续Disallow: /，页面noindex/nofollow；12条中英sitemap及canonical／OG使用已确认HTTPS origin，无localhost。两张1200×630分享图可匿名访问。404返回真实404；15份已隔离历史影像及检查的.env／.git／科研路径返回404；28个已登记资源路径可访问。未实际向社交平台发帖或测试其专有缓存抓取。

真实响应确认图片／字体缓存头、/data重新验证及GeoJSON Brotli压缩。新项目的主生产域名匿名开放；唯一部署URL和预览继续Vercel Authentication保护，未开启收费密码保护或自动Git部署。

## 地图加载与海岸线优先方案

生产域名、Edge390×844移动视口模拟；弱网4×CPU／1.5Mbps／150ms，冷浏览器缓存，CDN可能已热。mapReady表示任一真实地理来源可用，不等于所有请求完成；这是单次抽样，不能当作真机P75或Lighthouse认证。LCP与地图可用时间是不同指标。

| 场景 | 地图可用ms | LCP ms | CLS | 结果 |
| --- | --- | --- | --- | --- |
| cold-cdn | 546 | 232 | 0.0000 | 可用；地形ready |
| weak-mobile | 7288 | 1504 | 0.0000 | 可用；地形ready |
| coast-only | 477 | 208 | 0.0000 | 可用；地形failed |
| cold-default | 595 | 264 | 0.0000 | 可用；地形ready |
| weak-default | 6889 | 1492 | 0.0000 | 可用；地形ready |

五次抽样均无页面异常、横向溢出或事件丢失；地形故障场景为主动阻断，海岸线独立绘制且提示地形不可用。原始时序及传输字节：[map-loading.json](performance/public-beta/map-loading.json)。

当前方案已并行加载地形与海岸线，任一成功即可提供真实地理参照。南极海岸线230,984原始bytes，经Brotli实际57,511bytes；极地地形81,748bytes。区域海岸线适合作为先到先绘的回退；但全球海岸线压缩后596,267bytes，比226,096bytes全球地形更大，强制所有视角先海岸线再地形反而可能拖慢默认入口。因此本次不改架构、不强制串行，保留现有独立加载、8秒状态反馈及重试。弱网默认入口在抽样时地形已可用，全球海岸请求仍可能未完成。

后续若开展有界的性能修复，可先评估小型总览海岸与加载预览图优先级，再按视口加载50m细节；当前世界预览图226KB、JS启动及字体仍与网络竞争。任何简化需保留真实轮廓、来源和投影，不为缩小文件改变历史坐标。这里仅评估，不新增数据产品或功能。

## Git历史与素材风险

GitHub API实际返回Ryanrenjr/ENDURANCE_1914为public，与早期私有记录不同。可达历史确认仍有15份历史摄影衍生文件对象和1份执行Notebook对象；当前树删除不会撤回这些旧对象。没有更改可见性、强推或重写历史。负责人需单独决定可见性、授权或历史清理处理；本次不擅自执行。逐路径记录：[history-review.json](performance/public-beta/history-review.json)。

当前发布文件继续隔离六份地区权利未确认的历史照片；未使用现代沉船影像或第三方音轨。来源档案外链保留，现代摄影、NASA、Natural Earth、字体与依赖许可不变。扫描未发现所检查的敏感令牌模式／禁入科研路径，但它不是完整安全审计，也不证明历史已清除。部署后的源码公开问题与静态网站资源隔离是两个独立问题。

## 已知问题与停止边界

- 真实iPhone Safari、Android Chrome、macOS Safari及实际移动网络尚未人工验收；Edge模拟不冒充真机。[设备清单](REAL_DEVICE_TEST_MATRIX.md)。
- 模拟弱网地图约6.9–7.3秒才可用，初屏有加载反馈；仍需持续观察。全球海岸大文件可能晚于地形。
- 历史摄影使用来源卡片，视觉与早期摄影版不同；授权未确认不恢复。
- 社交平台的真实分享预览缓存未验证，当前只确认元数据与图片公开可达。Beta不索引是有意配置，不是访问控制。
- 初始15分钟窗口的Vercel函数／daemon error/fatal查询未返回日志；静态网站没有持久客户端错误监测，drains=0。没有新装监测SDK或付费服务，不能据此保证用户端无错误。
- 后续文档／测试报告提交可领先实际部署SHA；git.deploymentEnabled=false保持受控发布，不自动重建已验收网站。

截图与生产复现脚本：[截图索引](screenshots/public-beta/README.md)、tests/verify-public-beta.mjs、tests/measure-public-beta.mjs、tests/audit-production-files.mjs。设置BETA_URL为已确认origin后运行；测量与录屏不要并行。截图二进制仅本地保留，结果JSON与脚本可入Git。

Public Beta已发布并停止开发；没有新增核心功能、恢复科研、购买域名、恢复受限摄影或发布社交内容。

# Public Beta · Vercel部署准备

已获批准并完成Vercel Public Beta生产部署，使用平台提供的endurance-1914.vercel.app，没有购买域名。实际SHA、检查及风险见[部署验收](PUBLIC_BETA_DEPLOYMENT.md)。以下保留配置依据与复现步骤。引用：[官方项目配置](https://vercel.com/docs/project-configuration)、[Git部署开关](https://vercel.com/docs/project-configuration/git-configuration)、[Node版本](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)、[缓存头](https://vercel.com/docs/caching/cache-control-headers)。Next.js API另按本地安装版本的static-exports、metadata、robots、sitemap与global-not-found文档核对。

| 项目 | 当前配置 |
| --- | --- |
| Node | 24.x；本机24.22.3 / npm11.19.1 |
| Framework | Next.js App Router；静态export，无API／数据库／独立后端 |
| Install / build | npm ci / npm run build |
| 输出 | Next.js适配器默认内部构建目录；next.config.ts的output: export继续生成out/；不手动覆盖Vercel Output Directory；trailingSlash=true，不使用SPA catch-all重写 |
| 素材门禁 | prebuild检查public，postbuild检查out；受限历史图片出现即失败 |
| 404 | Next.js global-not-found，适用于现有多root layout；输出out/404.html |
| 自动部署 | git.deploymentEnabled=false；本地提交不发布，之后推送也不应自动部署 |
| 上传范围 | .vercelignore排除docs、科研、原件、录屏、环境文件、运行时与Git目录 |

## Origin与索引

不设置虚构正式域名。SITE_URL必须为确认后的HTTP(S) origin，无路径、用户名、查询或fragment；Vercel Production要求真实HTTPS origin，缺失或使用本地／保留测试域名时构建失败。Preview可使用Vercel实际提供的VERCEL_URL，并保持noindex。

本地尚无SITE_URL：canonical／语言alternate不输出，sitemap为空；OG仅用localhost作本地预览基址，不能宣传成发布URL。取得真实origin后重建，生成12个中英页面URL及hreflang alternates。Beta保留SITE_INDEXING=disabled，robots Disallow: /、页面noindex/nofollow；只有后续明确批准公开索引才启用。noindex不是访问控制。

## 缓存与资源路径

图片和字体为非哈希命名：浏览器max-age=3600，CDN s-maxage=86400并声明stale-while-revalidate；不标immutable。/data需重新验证，避免许可／事实长期陈旧。/_next/static内容哈希资源沿用框架策略。nosniff及strict-origin-when-cross-origin已声明。当前配置通过Vercel官方JSON Schema实例验证（0项配置错误）；上游schema包含一个未用实验分支的元schema告警，已在验证JSON单独记录，不将其称为完整平台验收。配置声明不等于真实CDN已经测试，部署后需检查响应头、Brotli/gzip与更新一致性。

所有资源以站点根路径开头；当前不是GitHub Pages仓库子路径构建。静态图像、地图和字体均本地自托管，无付费影像API。源码包含已生成资源，Vercel构建不需要Python、原始大图或科研文件。

## 后续受控发布与复现顺序

1. 核对Vercel账户／团队、项目、RC提交SHA和环境。
2. 配置真实origin与Beta索引策略；不要把令牌或.env内容发到聊天或Git。
3. 负责人明确确认后才能创建／运行部署；首次导入项目本身可能产生部署，不属于当前已执行工作。
4. 检查/en/、/zh/、八章深链接、Explore、404、robots、sitemap和OG，验证真实缓存／压缩与真机。
5. 不自动开启Git持续部署、绑定域名、提升生产或推送版本。

本地复核：npm run build；.venv/Scripts/python.exe scripts/serve-static.py --port 8080。该脚本仅为127.0.0.1静态预览，使用真实404文档，不是产品后端，也不模拟认证或声称验证Vercel CDN。

## 2026-11-29 · 实际部署修正

负责人已明确批准推送与Public Beta部署。RC 89df97c已推送。Vercel确认分配endurance-1914.vercel.app，Production的SITE_URL使用该真实origin，SITE_INDEXING保持disabled。公众主域名开放，唯一部署URL和预览仍使用Vercel认证保护；没有购买域名或添加密码保护付费项目。

首次云构建应用成功但适配器报NEXT_NO_ROUTES_MANIFEST：原outputDirectory: out覆盖导致Next.js适配器在out/寻找内部routes-manifest.json。修正仅移除vercel.json中的outputDirectory并将项目覆盖清空；保留framework: nextjs和Next.js静态export。Vercel适配器负责读取.next内部清单及发布导出的静态页面。后续云构建与匿名生产测试才能确认修复，不以本地构建替代云端验收。

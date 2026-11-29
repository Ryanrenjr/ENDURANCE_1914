# Phase 07 · 移动端加载性能

本机Edge模拟390×844、DPR2冷浏览器上下文；并非真实iPhone／Android，也不是公网或Vercel CDN认证。未开启服务器压缩。

| 页面 | 配置 | h1 DOM可见检查ms | FCP ms | LCP ms | CLS | 已完成传输bytes | 横向溢出 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /zh/ | local unthrottled | 394 | 412 | 412 | 0.0000 | 4604093 | false |
| /zh/story/ | local unthrottled | 527 | 484 | 484 | 0.0000 | 4572461 | false |
| /zh/explore/ | local unthrottled | 213 | 228 | 244 | 0.0000 | 4258110 | false |
| /zh/ | 4x CPU / 1.5Mbps / 150ms RTT | 2441 | 2372 | 2372 | 0.0007 | 1751309 | false |
| /zh/story/ | 4x CPU / 1.5Mbps / 150ms RTT | 2879 | 2816 | 2816 | 0.0848 | 1719677 | false |
| /zh/explore/ | 4x CPU / 1.5Mbps / 150ms RTT | 2408 | 2332 | 9348 | 0.0000 | 1945054 | false |

截图与抽样时点包含字体就绪后的2.5秒停留，resource transfer只统计当时已经完成的请求，不是整站总字节。h1 DOM可见检查不是肉眼可读或首次绘制指标；LCP/FCP另由浏览器观察。真实移动网络、GPU、Safari和压缩／缓存需按REAL_DEVICE_TEST_MATRIX.md在获准部署后验证。地图加载说明与8秒超时不阻断叙事文字。

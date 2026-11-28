# Phase 01 验证记录

日期：2026-11-28。环境：Windows / Git 2.55.0 / 项目内 Node.js 24.22.3 / npm 11.19.1 / Python 3.13.7。

| 检查 | 结果 |
|---|---|
| npm run lint | 通过，无 lint 警告或错误 |
| npm run typecheck | 通过，strict TypeScript |
| npm test | 3/3：投影注册、参考点与回转、时钟控制权与钳制、来源门禁 |
| npm run build | 通过：语言入口、12 个双语内容页面与框架错误页面，out/ 静态导出 |
| Playwright 开发环境 | 3/3：桌面双语与地图交互；移动/减少动态效果；Story 滚动时钟 |
| Playwright 生产静态环境 | 3/3：通过本地 Python HTTP 服务验证 out/；双语操作流监听 HTTP 失败，无失败响应 |
| Python unittest | 3/3：来源拒绝/接受；pyproj EPSG:3031 独立参考点 |
| 科学包导入 | NumPy 2.5.5、pandas 3.1.1、pyproj 3.8.0、Matplotlib 3.11.2、JupyterLab 4.6.6、SSL 均通过 |
| npm audit（安装时） | 0 个已知漏洞 |

修复：OpenLayers 自定义投影缺少 worldExtent 导致经纬网异常；静态服务器上的分段预取 404，通过关闭 Link speculative prefetch 避免；Windows Python SSL DLL 策略问题，通过官方运行时解决；React effect 与链接 lint 错误已修复。

生产测试复现（先 npm run build）：

```powershell
$env:FOUNDATION_STATIC = '1'
npx.cmd playwright test
Remove-Item Env:FOUNDATION_STATIC
```

截图：test-results/desktop-map.png、test-results/mobile-story.png，已目视检查，生成物不提交。

限制：自动测试使用本机 Edge，移动为视口模拟，不是真实设备；未做屏幕阅读器全面审计；字体尚为系统回退；无历史数据可核验。ESLint 9 有维护状态警告，保留原因见架构文档。

本地 Git 已初始化，无提交、无远程。由于沙箱账户与桌面账户不同，桌面 Git 可能提示 dubious ownership；可仅对当前命令声明信任：`git -c safe.directory=C:/Users/RyanR/Documents/Personal/ENDURANCE_1914 status`。未修改全局 Git 安全设置。

# CesiumJS 与 OpenLayers 协同：Phase 03A 可行性评估

留档说明（2026-11-29）：本文件记录 03A 当时的评估，不代表当前禁止三维。负责人在 Phase 05 已授权实际地球体验，现采用按需加载 Three.js 真实纹理椭球与 OpenLayers 回退，见 ARCHITECTURE.md 的 ADR-010、PHASE_05_VALIDATION.md。Cesium 仍未安装，专业研究仍暂停。

结论：静态网站中按需加入三维上下文在架构上可行，但目前没有数据和设备验证理由替换 OpenLayers。建议保留 OL 为主要科学地图，未来只在全球定位场景评估 CesiumJS。本阶段没有安装、导入或实现 CesiumJS。

## 已核验的事实与推断

- CesiumJS 引擎使用 [Apache 2.0 许可](https://github.com/CesiumGS/cesium/blob/main/LICENSE.md)。引擎许可不授予卫星影像、地形或第三方数据的使用权，依赖还包含独立许可。
- [官方 Quickstart](https://cesium.com/learn/cesiumjs-learn/cesiumjs-quickstart/)要求正确部署 Workers、ThirdParty、Assets、Widgets 等静态资源并设置 CESIUM_BASE_URL。其示例使用 ion token 与托管地形；不能由此推断所有可视化都必须使用 ion，或把公开 token 当服务器秘密。
- 架构推断：浏览器动态加载组件、将必需资源复制进静态目录，可与 Next.js `output:export` 协同。需验证 basePath、资源 MIME、worker 加载和 CSP；目前未做 Cesium 构建实验，不能宣称已验证静态导出。
- 官方 [Scene 文档](https://cesium.com/learn/cesiumjs/ref-doc/Scene.html)提供 requestRenderMode，可在需要时请求绘制。它可降低静止视图的渲染开销，但不是移动性能保证。

## 建议的协同边界（尚未实现）

统一使用项目历史时间与证据模型，地理数据在完成核验后以 WGS84 经／纬度及可选高度进入适配器。OL 负责 EPSG:3031 科学量测／图层，Cesium 负责地球尺度空间关系与相机。两者读取同一 ExpeditionStore 的时间、图层和选择；禁止三维组件启动独立自动时钟。主页 JourneyMap 的展示镜头仍不改变历史时间。

不要在两引擎间逐帧同步投影米坐标。未来切换时传递 geographic focus（经纬度、尺度范围、选择 ID），分别转换为 OL view 或 Cesium camera；防止互相触发循环。OL 的极地投影不直接等同 Cesium 地球相机，全球平面图也不冒充三维地球。

建议同一时刻只激活一个重渲染引擎，三维不可用时回退现有二维；卸载时 destroy viewer、移除监听和缓存引用。先做空白椭球或许可明确的低分辨率地理数据，不默认引入高分辨率影像／地形订阅，也不申请 ion 账户。

## 准入条件与待实测项

| 维度 | 后续实验与门槛 |
|---|---|
| 静态导出 | 静态服务器直接访问双语路由；worker／图标无 404，base path 正确；无后端依赖 |
| 授权 | 每层数据有版本、来源、许可、署名；核查服务条款、缓存与再分发条件；无默认版权未知图层 |
| 桌面 | 对比二维基线的加载字节、首屏时间、稳定帧时间、显存趋势；避免与 OL 同时占用重渲染 |
| 移动 | 实体 iOS Safari／Android Chrome 检查 WebGL 能力、内存、触控、后台恢复；差设备／弱网优先二维 |
| 动画与无障碍 | reduced-motion 无强制相机飞行；键盘可到达地图和退出按钮；DOM 提供日期、地名和证据替代文本 |
| 历史真实性 | 现代地形／卫星图有明确年代；没有覆盖整个 1915 南极的“实测卫星底图”；轨迹与时间源通过数据审查 |

以上是实验计划，不是已测得的 FPS、内存或流量结论。是否采用 Cesium 需要后续单独授权；本阶段保留现有架构并停止于数据审查。

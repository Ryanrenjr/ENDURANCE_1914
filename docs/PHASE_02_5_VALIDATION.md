# Phase 02.5 · 验收与限制

本阶段完成接口、视觉修整与交互验证；**不宣称已完成电影级真实摄影升级**。

- Scene 01：移除旧几何山峰与放射冰面，建立空气/海平线占位、前景雾层和船影预留位置，保留 ENDURANCE 标题及独立移动素材接口。
- Scene 02：真实 OpenLayers 地理镜头，世界平面图 EPSG:3857、南极/威德尔海 EPSG:3031；改善英文断行，无伪三维地球。历史航线尺度没有数据，保留为后续能力。
- Scene 03：照片组件支持响应式高分辨率本地资源、档案遮罩、来源/馆藏/日期/许可详情和失败回退。仍无经核验历史照片，因此为文字占位，未使用旧船舶线稿。
- Scene 04：独立档案背景与高对比 28 人符号，未添加人物姓名、角色或肖像。
- Scene 05：首页隐藏主要技术控件，接入可识别南极轮廓；Explore 保留既有科学功能。

清单：public/data/assets-manifest.json。正式素材构图、尺寸、主体位置、色调、授权要求与字体方案见 ASSET_REQUIREMENTS.md。旧 assets.json 仅作为 Phase 02 历史记录。

截图：docs/screenshots/phase-02-5/ 下 desktop-full.png、mobile-full.png，及 desktop-scene-1.png 至 desktop-scene-5.png、mobile-scene-1.png 至 mobile-scene-5.png。测试等待画布、章节同步和地理镜头停止后截图；完整页面截图用于检查内容边界。

测试覆盖：原有核心测试、双语路由、Story 时钟、Explore 投影/图层/时间轴；新增章节同步、桌面/移动溢出、现代地理尺度、首页控件分离、图片网络失败回退、reduced-motion。截图目视检查发现并修复了极地全世界几何范围导致的空白渲染；画布存在不代表数据正确可见。

最终结果：Lint、严格 TypeScript、production build 通过；核心测试 3/3、Python 3/3、生产静态服务浏览器 5/5。保留既有测试能力，投影和时间轴断言转移到 Explore，以适配首页简化。首页地理镜头与地图预览禁用滚轮缩放，保持页面自然滚动；Explore 仍支持完整交互。没有新增 npm 依赖。

仍需正式摄影与历史档案原件、真实设备动态地址栏/触控验证、屏幕阅读器审计。Natural Earth 1:110m 为概化背景，不用于导航或严谨区域分析；世界平面图有极区限制。无历史海冰、卫星图或航线数据，无部署，无 Phase 03。

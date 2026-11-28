# Phase 02 Final UI Validation

日期：2026-11-28。范围：修复 Phase 02.7，冻结首页架构。没有重新初始化，也没有加入新场景或三维引擎。

## 问题、原因与修复

| 审查项 | 原因 | 最终处理 |
|---|---|---|
| 长页暗场、大量空白 | 180–260svh 自然滚动轨道含 sticky 停留空间；旧整幕 opacity 退场在滚过后仍保持 0.12，截图在终点采集不能表示所有时刻 | 删除 sticky 容器自身的 opacity/scale 动画；保留内部摄影运动，普通轨道缩至 145svh、地理轨道 210svh；去除负 margin 重叠 |
| 标题裁切 | 文字容器的 clip-path 与滚动状态、移动端导航覆盖叠加 | 标题不再进行裁切；仅保留小幅文字移动；移动锚点留 52px 导航间距 |
| 移动照片呈横向图板 | 旧移动样式覆盖了 object-fit:cover，使用 contain 留下上下空带 | 恢复 cover，独立 object-position:45% center；画面高度为 100svh 减去章节导航高度 |
| 桌面标题过大 | 12.1vw、最高 210px 挤占摄影 | 改为 10.2vw、最高 168px；保留移动端单行标题 |
| 无音频仍有声音按钮 | 占位按钮无实际媒体 | 未提供 verified 且有效 src 时组件返回 null，既不显示按钮也不创建 audio |
| 开发阶段混入叙事 | 首页末尾与全站页脚显示 Phase 编号 | 移除首页／页脚编号，阶段状态只出现在 About 与开发文档；入口元数据移除 Phase 01 |
| Photograph unavailable 误提示 | 正常照片详情 summary 使用失败文案；加载完成与失败状态没有分离 | 正常详情使用中性标题；区分 loading/ready/placeholder；仅真实 onError 或 hydration 前 complete 且 naturalWidth=0 显示失败 status；未核验素材单独显示 pending |
| 蒙太奇信息错配 | 当前照片切换，但左侧标题和 1915 年份不变 | 当前 asset index 同时驱动照片、叙事标题、说明、日期、摄影师、馆藏详情和按钮状态 |
| 象岛照片重复 | 蒙太奇与相邻人物场景使用同一照片 | 象岛照片仅保留在蒙太奇；人物场景保留 28 个明确标记为集体示意的符号，不添加虚构肖像 |

科学真实性和版权说明仍在首页地图、现代遥感图、摄影详情及 `PHOTOGRAPHY_SOURCES.md` 中。没有新增未经授权的音视频。28 个符号不是对每位人物的史实识别。

## 截图与动画状态

目录：`docs/screenshots/phase-02-final/`。

- `desktop-scene-1.png` 至 `desktop-scene-5.png`：正常动态模式，滚动至镜头停留位置、等待图片 decode 和短动画完成后的实际视口。
- `mobile-opening-motion.png`：390×844、正常动态模式、首屏全画幅裁切。
- `mobile-compact-human.png`：375×667、正常动态模式，检查人物符号与说明在小高度屏幕内没有被裁切。
- `mobile-scene-1.png` 至 `mobile-scene-5.png`：中文 reduced-motion 静态可访问布局。
- `desktop-full.png`、`mobile-full.png`：实际 reduced-motion 模式的可读全页截图，明确不作为动态镜头的时间合成图。
- `desktop-native-full.png`：保留正常 sticky 模式的原生全页截图，供排查轨道空间；长页截图无法将 sticky 在多个滚动时刻的画面同时展开。这里仍会出现轨道空间，不能据此宣称视口有空白或将其当作已修好的叙事总览。
- `loading-check.json`：本地资源加载记录，不是生产网络性能评分。

没有通过删除测试中的空白、拼贴图片或临时隐藏错误来伪装验收。可读长页使用网站本来支持的 reduced-motion 模式；正常滚动另外用逐幕视口与自动化检查验收。

## 验证

现有全部测试保留，并更新与明确需求冲突的旧断言（无音频按钮隐藏、真实失败文案、人物幕不重复照片）。新增自然滚动多位置透明度／transform／横向溢出检查、移动画面与导航高度检查、蒙太奇标题与日期同步断言，以及按钮／人物符号底部边界断言。375×667 实测发现人物幕底部超出约 11px，已通过小高度屏幕的间距调整修复。覆盖 1440×900、390×844、375×667 的布局采样，截图桌面为 1440×1000。切换 reduced-motion 后等待地图尺寸更新与栅格绘制完成再采集全页。

ESLint、strict TypeScript、production static build、前端核心测试 3 项、Python 测试 6 项和 Playwright 浏览器测试 10 项通过。浏览器覆盖双语导航、EPSG:3031/3857、图层与时间轴、延迟图片、失败回退、正常动态与 reduced-motion；未声称覆盖所有真实浏览器或实体设备。

首页架构现已冻结：后续工作以数据、核验和必要缺陷修复为主。任何大规模视觉改版需另行授权。

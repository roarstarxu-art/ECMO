# 修改记录

本文档记录 ECMO 培训系统的重要修改，便于后续追踪教学产品迭代。

格式参考：

```text
## YYYY-MM-DD

### Added
- 新增内容。

### Changed
- 调整内容。

### Fixed
- 修复内容。

### Notes
- 其他说明。
```

## 2026-05-01

### Added

- 新增抢救现场推进式病例组件：
  - `components/case/CaseSimulationPage.tsx`
  - `components/case/CaseScenarioHeader.tsx`
  - `components/case/PatientInfoPanel.tsx`
  - `components/case/VitalSignsMonitor.tsx`
  - `components/case/AbnormalValue.tsx`
  - `components/case/AlarmBanner.tsx`
  - `components/case/DecisionPanel.tsx`
  - `components/case/OptionButton.tsx`
  - `components/case/StateChangeSummary.tsx`
  - `components/case/EventLogPanel.tsx`
  - `components/case/EcmoRevealPanel.tsx`
  - `components/case/CaseEndingPanel.tsx`
  - `components/case/caseSimulationUtils.ts`
- 新增异常值分级与趋势展示逻辑，支持 `normal / warning / critical` 三档视觉反馈。
- 新增病例页顶部抢救报警横幅，按 ARDS、心源性休克、差异性低氧三个病例分别突出关键异常。

### Changed

- 病例训练页由旧的同屏问答布局改为“先看病情 → 已阅读进入决策 → 选择后病情变化 → 下一轮复评”的现场推进流程。
- 问题选项不再默认显示，必须点击“已阅读，进入决策”后才出现。
- ECMO 图示不再开场展示，只有建立、纠正或升级 ECMO 相关操作触发后才展开。
- 选择选项后直接调用 `simulationEngine.applyAction`，并在下一屏展示更新后的生命体征、血气、乳酸、尿量、ECMO 状态、风险标签和事件日志。

### Fixed

- 修复病例页一开始就出现 ECMO 教学图、区域氧供图和问题选项导致提前提示答案的问题。
- 修复部分异常指标在病例页视觉权重不足、不便于手机端快速识别的问题。

### Added

- 新增 `public/assets/ecmo-knowledge/`，整理 7 张知识学习素材：
  - `body_reference.jpg`
  - `normal_circulation.png`
  - `va_connection.png`
  - `va_circulation.png`
  - `vav_connection.png`
  - `vv_connection.png`
  - `vv_circulation.png`
- 新增知识学习页组件：
  - `components/knowledge/EcmoKnowledgePage.tsx`
  - `components/knowledge/CirculationIntroCard.tsx`
  - `components/knowledge/ModeTransitionCard.tsx`
  - `components/knowledge/ModeStaticCard.tsx`
  - `components/knowledge/ModeInfoPanel.tsx`
  - `components/knowledge/EcmoSummaryCards.tsx`
  - `components/knowledge/ImageZoomModal.tsx`
- 新增 `README.md`，整理项目总说明、目标、使用场景、用户角色、核心功能、页面结构、当前完成状态、已知问题和继续执行提示词。
- 新增 `TODO.md`，按 P0 / P1 / P2 整理后续开发任务。
- 新增 `DESIGN.md`，沉淀视觉风格、交互规范、移动端布局、ECMO 图层顺序和动画规则。
- 新增 `MEDICAL_RULES.md`，明确 ECMO 模式、差异性低氧、三大病例、动画素材和模拟引擎的医学准确性约束。
- 新增 `CHANGELOG.md`，作为后续修改记录入口。
- 在 `README.md` 中新增“文档结构”索引，说明每份文档的用途。

### Changed

- 新增 `/knowledge` 知识学习页面，不再使用旧版几何人偶素材。
- 恢复 `/theory` 原理论速览页面，避免覆盖原有学习内容。
- 首页“知识学习 / 理论知识”入口改为跳转 `/knowledge`。
- 知识学习页改为“正常循环 → VA ECMO → VV ECMO → VAV ECMO → 总结对比”的教学结构。
- VA / VV 模块新增“连接方式”到“循环效果”的独立滑块渐变。
- 所有主图支持点击放大查看，适配手机端学习。

### Current State

- 项目已具备 Next.js 14 + TypeScript + Tailwind CSS 基础结构。
- 已有首页、理论页、病例列表页、病例训练页、记录页和独立 ECMO 动画页。
- 已有三个动态病例：
  - 重度 ARDS。
  - 急性心源性休克。
  - VA 运行中上半身低氧。
- 已有统一 simulation engine，支持 `applyAction`、`autoProgress`、`checkEndCondition`、评分、事件日志和本地训练记录。
- 已接入 `public/assets/ecmo-layers-v4/` 分层素材，并在理论页 / 独立动画页使用 `ecmo_flow_paths.svg` 做血流路径动画。

### Known Issues

- 病例训练页仍需进一步把 v4 分层动画与 `PatientState` 深度绑定。
- 旧版素材目录仍保留，后续确认无依赖后可归档。
- 当前模拟引擎是教学规则模型，不是临床生理模型。
- 医学内容正式用于培训前仍需 ECMO 医生和 ICU 护理专家复核。

### Notes

- 本次病例页升级保留原有 simulation engine 与三例病例逻辑，仅重构前端交互流程和可视化呈现。
- 当前修改尚未自动生成 Git 提交记录。

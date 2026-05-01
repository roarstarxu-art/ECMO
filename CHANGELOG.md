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

- 新增 `README.md`，整理项目总说明、目标、使用场景、用户角色、核心功能、页面结构、当前完成状态、已知问题和继续执行提示词。
- 新增 `TODO.md`，按 P0 / P1 / P2 整理后续开发任务。
- 新增 `DESIGN.md`，沉淀视觉风格、交互规范、移动端布局、ECMO 图层顺序和动画规则。
- 新增 `MEDICAL_RULES.md`，明确 ECMO 模式、差异性低氧、三大病例、动画素材和模拟引擎的医学准确性约束。
- 新增 `CHANGELOG.md`，作为后续修改记录入口。
- 在 `README.md` 中新增“文档结构”索引，说明每份文档的用途。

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

- 本次为文档整理与项目规范化，不涉及业务逻辑变更。
- 当前目录未检测到 Git 仓库，因此未生成 Git 提交记录。


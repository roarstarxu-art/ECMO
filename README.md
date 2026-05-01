# 基于虚拟患者交互的 ECMO 模式选择培训系统

> VV / VA / VAV 模式识别、应用与护理观察训练平台

本项目是面向 ICU 护理教学的网页训练系统，用虚拟患者状态变化、ECMO 模式选择、区域氧供动画和监护仪反馈，训练护士识别 ECMO 模式适配问题。系统用于科室内部教学、模拟训练与带教复盘，不是临床自动决策系统，不替代医生、ECMO 团队或医院制度流程。

## 文档结构

| 文档 | 用途 |
| --- | --- |
| [README.md](./README.md) | 项目总说明、功能范围、页面结构、运行方式和交接提示词。 |
| [TODO.md](./TODO.md) | 下一步任务清单，按 P0 / P1 / P2 优先级推进。 |
| [DESIGN.md](./DESIGN.md) | 视觉风格、交互规范、移动端布局和动画规则。 |
| [MEDICAL_RULES.md](./MEDICAL_RULES.md) | ECMO 医学准确性约束、病例边界和禁止修改项。 |
| [CHANGELOG.md](./CHANGELOG.md) | 每次修改记录，便于教学产品迭代追踪。 |

## 项目目标

- 帮助学员识别当前主要矛盾：呼吸衰竭、循环衰竭，或两者并存。
- 训练 VV、VA、VAV ECMO 的模式选择与复评思路。
- 在虚拟患者运行过程中识别模式失配和错误后果。
- 重点呈现 VA ECMO 下差异性低氧，以及评估升级 VAV 的理由。
- 强化不同模式下的护理观察重点：血气、灌注、脉压差、分支流量、膜肺、管路和肢体血运。
- 通过动态生命体征、血气、乳酸、尿量和区域氧供变化，让错误和正确选择都产生可见反馈。

## 使用场景

- 科室授课演示。
- ICU 护士规范化培训。
- 床旁带教前后的快速模拟。
- 每周一刻钟延伸学习。
- ECMO 护理观察重点复盘。
- 科室内部试用和教学产品迭代。

## 用户角色

- **ICU 护士学员**：完成病例训练，学习主矛盾识别、模式选择和护理观察。
- **带教老师 / 护理教学老师**：用病例进行授课、提问、复盘和错误路径讲解。
- **科室管理员 / 教学负责人**：查看本地训练记录，评估高频错误节点和后续教学重点。
- **前端开发 / AI agent**：继续扩展病例、动画联动和移动端体验。

## 核心功能列表

- **动态模拟病人引擎**：每个选项绑定 `actionType`，会实时改变 `PatientState`。
- **三套核心病例**：
  - 重度 ARDS：识别严重呼吸衰竭，训练 VV ECMO 选择与护理观察。
  - 急性心源性休克：识别严重循环衰竭，训练 VA ECMO 选择与循环灌注观察。
  - VA 运行中上半身低氧：识别差异性低氧，训练评估升级 VAV ECMO。
- **实时监护仪面板**：HR、MAP、SpO2 / upperSpO2 / lowerSpO2、尿量、乳酸、pH、PaO2、PaCO2、ECMO flow / sweep / mode 随状态刷新。
- **ECMO 分层动画模块**：基于透明 PNG 图层和 `ecmo_flow_paths.svg` 路径显示 VV / VA / VAV 管路、氧供热力层、混合区和血流粒子。
- **VA 到 VAV 教学滑块**：展示 VAV 分支逐渐出现、差异性低氧减轻、混合区下移和右上肢氧供改善。
- **事件日志**：记录时间、操作、生理变化、风险提示和决策路径。
- **评分与结局**：根据错误次数、生理恶化、死亡 / 成功条件生成得分和等级。
- **本地训练记录**：使用 `localStorage` 保存完成病例、得分、通过情况、错误高发节点和最后训练时间。
- **理论速览与病例列表**：提供模式理解、病例入口和教学说明。

## 页面结构

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `/` | 首页 | 蓝白医学风格首页，医院品牌、项目入口、训练入口和记录入口。 |
| `/theory` | 理论速览页 | VV / VA / VAV 速览，嵌入 ECMO 分层动画演示。 |
| `/ecmo-animation` | ECMO 分层动画页 | 独立展示 VV / VA / VAV 图层切换、VA 到 VAV 滑块和监护指标联动。 |
| `/cases` | 病例列表页 | 3 个经典病例入口，列表中避免提前暴露推荐 ECMO 模式。 |
| `/cases/[id]` | 病例训练页 | 动态模拟病人训练主流程。 |
| `/records` | 我的训练记录 | 本地训练记录、得分和完成情况。 |

## 已确定的设计风格

- 主视觉：蓝白医学网页风，适配深圳市第三人民医院重症医学科教学场景。
- 色彩：白底、医院蓝、医学蓝、少量红色用于血流和风险提示；首页避免红色大面积使用。
- 信息层级：标题简洁，重要指标数字突出，模块顺序以训练直觉为主。
- 页面密度：移动端优先压缩浏览长度，桌面端支持授课演示。
- 图像标准：ECMO 医学连接关系以用户提供的参考图和分层素材为准，不自行改变管路连接。
- 动画原则：动画必须服务教学理解，包括血流方向、氧供差异、模式升级、监护波形和状态恶化 / 改善。

## 医学 / 专业内容约束

- 本系统仅用于护理教学模拟，不用于临床自动决策。
- VA ECMO = 静脉引流 + 动脉回输，提供循环支持。
- VV ECMO = 静脉引流 + 静脉回输，支持氧合和 CO2 清除，不直接提供循环支持。
- VAV ECMO = 在 VA 基础上增加静脉回输分支，用于兼顾循环支持与上半身氧供改善。
- 不允许把 VV 回输端接到动脉。
- 不允许互换 VA 的股动脉和股静脉连接关系。
- 不允许把 ECMO 管路连接到监护仪、按钮、标签或非血管结构。
- 差异性低氧重点表现为右上肢 / 右桡动脉、脑部和冠脉供氧风险。
- 所有病例内容上线授课前应由 ECMO 医生、ICU 护理专家或科室教学负责人复核。

## 当前已完成内容

- 已搭建 Next.js 14 + TypeScript + Tailwind CSS 项目。
- 已实现首页、理论页、病例列表页、病例训练页、训练记录页和 ECMO 动画页。
- 已建立统一模拟数据结构：
  - `PatientState`
  - `Vitals`
  - `ABG`
  - `Hemodynamics`
  - `RespSupport`
  - `EcmoState`
  - `RegionPerfusion`
  - `SimulationCase`
  - `SimulationNode`
  - `ActionOption`
- 已实现 `simulationEngine`：
  - `applyAction`
  - `autoProgress`
  - `checkEndCondition`
  - `clampState`
  - `getPatientStatus`
  - `getMonitorTrend`
  - `gradeFromScore`
- 已完成 3 个动态病例配置，选项均绑定 `actionType`。
- 已实现监护仪数值、风险标签、事件日志、反馈解释、评分和结局保存。
- 已接入 v4 ECMO 分层素材目录：`public/assets/ecmo-layers-v4/`。
- 已使用 `ecmo_flow_paths.svg` 的路径实现轻量血流粒子动画。
- 已在理论页和独立动画页嵌入 ECMO 分层动画模块。

## 当前存在的问题

- 病例训练页仍需要进一步把 v4 分层动画与 `PatientState` 深度绑定，做到每个病例中的 ECMO 图示完全由当前模式、区域氧供和风险状态驱动。
- 旧素材目录仍保留在 `public/assets/ecmo-layers/` 与 `public/assets/ecmo-layers-v3/`，后续确认无依赖后可归档或删除。
- 当前模拟引擎是教学用确定性规则模型，不是生理模型，不能用于真实临床推演。
- 病例数据目前以 TypeScript 配置维护，后续可扩展为 JSON 数据源和可视化病例编辑器。
- 移动端训练页虽然已压缩结构，但仍需继续做真机截图检查，减少长页面滚动负担。
- 本地训练记录仅保存在浏览器 `localStorage`，不支持多设备同步。
- 内容仍需科室专家复核措辞、数值范围和教学结论。

## 下一步开发任务

优先级最高的下一步是：把 `EcmoLayeredAnimation` 接入病例训练页，让病例 1 / 2 / 3 的实时 `PatientState` 直接驱动 ECMO 图层、氧供热力层、混合区、VAV 分支和监护指标变化。

建议按以下顺序推进：

1. 将 v4 分层动画替换病例训练页中的旧图示模块。
2. 为 `EcmoLayeredAnimation` 增加受控模式：接受 `patientState`、`caseId`、`showTeachingControls` 等参数。
3. 病例 3 中实现 VA 初始差异性低氧、单纯升流量无效、升级 VAV 后上半身氧供改善的完整动画联动。
4. 优化移动端病例训练页顺序和折叠策略：患者信息、监护仪、血气、问题选项、时间线、ECMO 图示、护理重点、风险提醒。
5. 补充端到端测试：三个病例正确路径、错误复评路径、死亡 / 失败路径、记录保存。
6. 增加教学者模式：可显示答案、暂停自动推进、重放事件日志、导出复盘。

更多任务见 [TODO.md](./TODO.md)。

## 技术栈

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- SVG / PNG 分层动画
- 本地数据配置
- localStorage 本地记录

## 本地运行

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

常用检查：

```bash
npm run lint
npm run build
```

## 主要目录

```text
app/
  page.tsx
  theory/page.tsx
  ecmo-animation/page.tsx
  cases/page.tsx
  cases/[id]/page.tsx
  records/page.tsx
components/
  TrainingSimulator.tsx
  EcmoLayeredAnimation.tsx
  EcmoMonitorCard.tsx
  EcmoModeTabs.tsx
data/
  simulationCases.ts
  ecmoAnimationData.ts
lib/
  simulationTypes.ts
  simulationEngine.ts
public/assets/
  ecmo-layers-v4/
```

## 给前端开发 / AI agent 继续执行的任务提示词

```text
你是资深全栈工程师、医学可视化交互设计师、护理教学产品工程师。请在当前 Next.js 14 + TypeScript + Tailwind CSS 项目中继续开发“基于虚拟患者交互的 ECMO 模式选择培训系统”。

必须遵守：
1. 保留现有 simulation engine，不破坏三个病例的动态状态逻辑。
2. 不改变用户提供的 ECMO 医学连接关系。
3. 当前有效素材目录为 public/assets/ecmo-layers-v4/，图层顺序以 layer_manifest.json 为准。
4. 血流粒子优先使用 ecmo_flow_paths.svg 中的路径，不要从 PNG 自动识别。
5. 系统用于护理教学模拟，不替代临床决策，页面中保留教育用途说明。

优先任务：
1. 将 components/EcmoLayeredAnimation.tsx 深度接入 components/TrainingSimulator.tsx。
2. 让动画由 patientState.ecmo.mode、patientState.regionPerfusion、patientState.status、caseId 驱动。
3. 病例 1：VV 后体现全身氧合和 CO2 清除逐步改善；延误时胸肺低氧和报警增强。
4. 病例 2：VA 后体现循环灌注恢复、MAP 上升、乳酸下降、尿量恢复；错误 VV 时突出氧合改善不能替代循环支持。
5. 病例 3：VA 初始显示上半身低氧、下半身氧合好、混合区高位；升级 VAV 后显示分支出现、上半身转红、混合区下移。
6. 优化移动端病例训练页，减少长滚动，保持顺序：患者基本信息、心电监护与生命体征、当前血气、问题选项、动态时间轴、ECMO 图示、护理重点、风险提醒。
7. 运行 npm run lint 和 npm run build，并用浏览器检查 /cases/ECMO_CASE_01、/cases/ECMO_CASE_02、/cases/ECMO_CASE_03、/theory、/ecmo-animation。

验收标准：
- 三个病例正确路径、错误路径、复评路径、死亡/失败/成功结局均可运行。
- 每个选项都改变 patientState。
- 监护仪、事件日志、风险标签、区域氧供和 ECMO 模式动画同步变化。
- 页面保持蓝白医学风格，移动端可直观看懂，不出现明显字体颜色不可读或内容遮挡。
```

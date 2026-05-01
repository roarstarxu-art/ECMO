# ECMO 前端动画医学插画风素材包 v4

画布：1024 × 1536，所有 PNG 图层尺寸完全一致，可直接用 `absolute inset-0 object-contain` 叠加。

## 本版修正重点
- 使用医学插画级人体底图，不再使用几何人偶。
- 基础血管层体现心脏、肺循环、体循环连接关系。
- VA / VV / VAV 管路分别独立分层。
- 提供 `ecmo_flow_paths.svg`，便于 Codex 做流动粒子、stroke-dashoffset 或 motionPath 动画。

## 推荐叠层顺序
1. body_base.png
2. vessels_base.png
3. oxygen overlay
4. ecmo_device_base.png
5. circuit layer
6. vav branch
7. hypoxia warning
8. mixing zone
9. HTML/CSS labels

## 模式显示
- VV：body_base + vessels_base + ecmo_device_base + ecmo_vv_circuit
- VA：body_base + vessels_base + oxygen_va_overlay + ecmo_device_base + ecmo_va_circuit + hypoxia_brain_right_arm + mixing_zone_high
- VAV：body_base + vessels_base + oxygen_vav_overlay + ecmo_device_base + ecmo_va_circuit + ecmo_vav_branch + mixing_zone_low

## 注意
文字标签建议由前端 HTML/CSS 实现，不建议作为图片固定写死。

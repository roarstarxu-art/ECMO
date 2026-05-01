ECMO 前端动画分层素材包
========================

画布规格
- 宽度：1024px
- 高度：1536px
- 背景：透明 PNG；预览图使用白底合成
- 风格：蓝白红医学教学网页风格，适合手机竖版页面

推荐图层顺序
1. body_base.png
2. vessels_base.png
3. oxygen_va_overlay.png 或 oxygen_vav_overlay.png
4. ecmo_device_base.png
5. ecmo_va_circuit.png / ecmo_vv_circuit.png
6. ecmo_vav_branch.png
7. mixing_zone_high.png / mixing_zone_low.png
8. hypoxia_brain_right_arm.png
9. 前端 SVG/Canvas 粒子流动层
10. UI 标签与交互控件

文件说明
- body_base.png：人体底图
- vessels_base.png：基础血管定位层
- ecmo_device_base.png：泵与膜肺共用设备层
- ecmo_va_circuit.png：VA 模式管路层
- ecmo_vv_circuit.png：VV 模式管路层
- ecmo_vav_branch.png：VAV 新增静脉回输分支层
- oxygen_va_overlay.png：VA 差异性低氧热力层
- oxygen_vav_overlay.png：VAV 后氧供改善热力层
- hypoxia_brain_right_arm.png：脑部/右上肢低氧警示层
- mixing_zone_high.png：主动脉弓高位混合区
- mixing_zone_low.png：降主动脉/腹主动脉低位混合区
- layer_manifest.json：给 Codex 使用的图层、路径和动画逻辑说明
- preview_va.png / preview_vv.png / preview_vav.png：合成预览图
- contact_sheet.png：全部素材总览

Codex 实现建议
- 所有 PNG 使用绝对定位叠加：position:absolute; inset:0; width:100%; height:100%; object-fit:contain;
- 不要裁剪单个素材，不要重新识别医学结构。
- VA → VAV 动画：ecmo_vav_branch.png 由 opacity:0 逐渐到 1；oxygen_va_overlay.png 逐渐淡出，oxygen_vav_overlay.png 逐渐淡入；mixing_zone_high.png 淡出，mixing_zone_low.png 淡入。
- 流动粒子建议读取 layer_manifest.json 内 flowPaths 坐标，用 SVG motionPath 或 Canvas 粒子沿路径运动。
- 当 patientState.upperSpO2 或 rightRadialPaO2 下降时，让 hypoxia_brain_right_arm.png 闪烁。
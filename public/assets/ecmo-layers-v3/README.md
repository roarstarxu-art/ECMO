# ECMO 前端动画分层素材 v3

本包用于替换原先过于扁平、人体不够医学插画化的前端素材。

## 关键修正

1. 人体底图改为半透明医学插画风，不再使用过于简化的圆柱人形。
2. vessels_base 显示基础体循环与肺循环闭环：体静脉回右心、右心入肺、肺静脉回左心、左心入主动脉及全身体循环。
3. VA / VV / VAV 管路与基础血管分层，便于前端用 opacity、clip-path、mask、motion path 做动画。
4. 同时提供 PNG 和 SVG。建议 Codex 优先用 SVG 做血流粒子路径，PNG 用于静态叠层。

## 推荐叠层顺序

1. body_base
2. vessels_base
3. oxygen overlay
4. ecmo_device_base
5. ecmo circuit
6. ecmo_vav_branch
7. hypoxia warning
8. mixing zone

## 医学逻辑

- VV ECMO：静脉引流 → 泵 → 膜肺 → 静脉回输；用于氧合/CO2清除，不直接提供循环支持。
- VA ECMO：静脉引流 → 泵 → 膜肺 → 动脉回输；提供循环支持。
- VAV ECMO：VA基础上增加氧合后血的静脉回输分支，用于改善上半身低氧。
- 差异性低氧：股动脉VA时，ECMO逆行灌注与自身心输出形成混合区；当肺氧合差且心脏射血恢复，上半身尤其脑/右上肢可出现低氧，下半身氧供较好。

## 给 Codex 的使用建议

- 将整个目录复制到 /public/assets/ecmo-layers-v3/
- 图片使用 absolute inset-0 w-full h-full object-contain pointer-events-none
- 不要拉伸单层图片，不要改变宽高比
- 先实现模式切换，再实现 VA→VAV slider 过渡
- 如需要血流粒子，优先读取 SVG path，而不是从 PNG 自动识别路径

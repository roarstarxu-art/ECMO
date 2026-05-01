import type { AnimationState } from "@/lib/types";

export const animationStateCopy: Record<AnimationState, { title: string; tone: "neutral" | "info" | "success" | "warning" | "danger" }> = {
  idle: { title: "待选择模式", tone: "neutral" },
  evaluating: { title: "正在评估主矛盾", tone: "info" },
  vv_selected: { title: "VV 支持：氧合/脱碳主线", tone: "success" },
  va_selected: { title: "VA 支持：循环灌注主线", tone: "success" },
  vav_selected: { title: "VAV 支持：循环与上半身氧合兼顾", tone: "success" },
  respiratory_failure_worsening: { title: "呼吸衰竭加重", tone: "warning" },
  circulatory_failure_worsening: { title: "循环衰竭加重", tone: "danger" },
  differential_hypoxia: { title: "差异性低氧", tone: "warning" },
  upper_body_hypoxia_worsening: { title: "上半身氧供恶化", tone: "danger" },
  recovery: { title: "指标改善", tone: "success" },
  critical: { title: "危重报警", tone: "danger" },
  death: { title: "不可逆损害 / 死亡结局", tone: "danger" }
};

export const modeLabels = {
  NONE: "待选择",
  VV: "VV ECMO",
  VA: "VA ECMO",
  VAV: "VAV ECMO"
} as const;

export const metricLabels: Record<string, string> = {
  HR: "HR",
  BP: "BP",
  MAP: "MAP",
  SpO2: "SpO₂",
  upperSpO2: "右手 SpO₂",
  lowerSpO2: "下肢 SpO₂",
  rightHandSpO2: "右手 SpO₂",
  leftLegSpO2: "左下肢 SpO₂",
  urine: "尿量",
  urineOutput: "尿量",
  lactate: "乳酸",
  pH: "pH",
  PaO2: "PaO₂",
  PaCO2: "PaCO₂",
  rightRadialPaO2: "右桡 PaO₂",
  lowerLimbPaO2: "下肢 PaO₂",
  HCO3: "HCO₃⁻",
  PF: "P/F",
  ecmoFlow: "ECMO 流量",
  sweep: "Sweep",
  gasFiO2: "气体 FiO₂",
  ventilator: "呼吸机",
  VT: "VT",
  PEEP: "PEEP",
  FiO2: "FiO₂",
  norepinephrine: "去甲肾上腺素",
  epinephrine: "肾上腺素",
  pulsePressure: "脉压差",
  ABP: "ABP 波形",
  ecmoMode: "ECMO 模式"
};

export const metricUnits: Record<string, string> = {
  HR: "次/分",
  MAP: "mmHg",
  SpO2: "%",
  upperSpO2: "%",
  lowerSpO2: "%",
  rightHandSpO2: "%",
  leftLegSpO2: "%",
  urine: "mL/h",
  urineOutput: "mL/h",
  lactate: "mmol/L",
  PaO2: "mmHg",
  PaCO2: "mmHg",
  rightRadialPaO2: "mmHg",
  lowerLimbPaO2: "mmHg",
  HCO3: "mmol/L",
  PF: "",
  ecmoFlow: "L/min",
  sweep: "L/min",
  gasFiO2: "%",
  VT: "mL",
  PEEP: "cmH₂O",
  FiO2: "%",
  norepinephrine: "μg/kg/min",
  epinephrine: "μg/kg/min",
  pulsePressure: "mmHg"
};

import type { AnimationState, DecisionPathItem, EcmoMode as VisualEcmoMode } from "@/lib/types";
import type { ActionOption, PatientState, RegionPerfusion, SimulationNode, SimulationPathItem } from "@/lib/simulationTypes";

export function cloneState(state: PatientState): PatientState {
  return JSON.parse(JSON.stringify(state)) as PatientState;
}

export function getSimulationNode(nodes: SimulationNode[], id: string) {
  return nodes.find((node) => node.id === id) ?? nodes[0];
}

export function resolveNextNodeId(nodes: SimulationNode[], node: SimulationNode, option: ActionOption) {
  const nextNodeId = option.nextNodeId;
  if (nextNodeId && nodes.some((item) => item.id === nextNodeId)) return nextNodeId;
  if (nextNodeId?.endsWith("_RETRY")) return node.id;
  return node.id;
}

export function shouldRevealEcmo(caseId: string, actionType: string) {
  const revealActions = new Set([
    "C1_START_VV",
    "C1_START_VA_WRONG",
    "C1_START_VAV_WRONG",
    "C1_CORRECT_TO_VV",
    "C2_START_VA",
    "C2_START_VV_WRONG",
    "C2_START_VAV_OVERUSE",
    "C2_CORRECT_TO_VA",
    "C3_IDENTIFY_DIFFERENTIAL_HYPOXIA",
    "C3_REASSESS_DIFFERENTIAL_HYPOXIA",
    "C3_ADD_VAV",
    "C3_CORRECT_TO_VAV",
    "C3_DIRECT_VV_WRONG",
    "C3_CONTINUE_VA_WRONG",
    "C3_INCREASE_FLOW_ONLY"
  ]);
  return revealActions.has(actionType);
}

export function getAnimationState(caseId: string, state: PatientState): AnimationState {
  if (state.status === "death") return "death";
  if (state.status === "near_death") return "critical";
  if (state.status === "success") return "recovery";
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VA") {
    return state.status === "critical" || state.status === "worsening" ? "upper_body_hypoxia_worsening" : "differential_hypoxia";
  }
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VAV") return "vav_selected";
  if (state.status === "critical") return caseId === "ECMO_CASE_02" ? "circulatory_failure_worsening" : "critical";
  if (state.status === "worsening") return caseId === "ECMO_CASE_02" ? "circulatory_failure_worsening" : "respiratory_failure_worsening";
  if (state.ecmo.mode === "VV") return "vv_selected";
  if (state.ecmo.mode === "VA") return "va_selected";
  if (state.ecmo.mode === "VAV") return "vav_selected";
  return "idle";
}

export function statusLabel(status: PatientState["status"]) {
  const labels: Record<PatientState["status"], string> = {
    initial: "待评估",
    stable: "稳定",
    watch: "观察",
    worsening: "恶化",
    critical: "危重",
    near_death: "濒危",
    death: "抢救失败",
    success: "通过"
  };
  return labels[status];
}

export function statusPillClass(status: PatientState["status"]) {
  if (status === "success" || status === "stable") return "border-teal-200 bg-teal-50 text-teal-800";
  if (status === "watch" || status === "initial") return "border-blue-200 bg-blue-50 text-blue-800";
  if (status === "worsening") return "border-orange-200 bg-orange-50 text-orange-800";
  if (status === "critical" || status === "near_death") return "border-red-200 bg-red-50 text-red-800";
  return "border-slate-200 bg-slate-100 text-slate-700";
}

export function perfusionLabel(value?: string) {
  if (!value) return "未记录";
  const labels: Record<string, string> = {
    normal: "正常",
    low: "偏低",
    recovering: "恢复中",
    poor: "差",
    good: "良好",
    acceptable: "尚可",
    cold: "湿冷",
    watch: "需观察",
    ischemia: "缺血风险"
  };
  return labels[value] ?? value;
}

export function mixingZoneLabel(zone: RegionPerfusion["mixingZone"]) {
  if (zone === "aortic_arch") return "主动脉弓高位混合区";
  if (zone === "descending_aorta") return "降主动脉混合区";
  if (zone === "abdominal_aorta") return "腹主动脉低位混合区";
  return "未形成明显混合区";
}

export function getNursingFocus(caseId: string, state: PatientState) {
  if (state.status === "death" || state.status === "near_death") {
    return ["立即识别恶化趋势并报告团队", "复核氧源、电源、气源与管路通畅", "连续观察脑/心/肢体灌注信号", "记录错误操作后的关键生理变化"];
  }
  if (caseId === "ECMO_CASE_01" && state.ecmo.mode === "VV") {
    return ["血气趋势与 CO2 清除", "再循环观察", "膜肺前后压差", "管路固定、抗凝与穿刺点出血"];
  }
  if (caseId === "ECMO_CASE_02" && state.ecmo.mode === "VA") {
    return ["MAP、脉压差、乳酸、尿量连续复评", "双下肢灌注与插管侧皮温", "氧源/电源/气源与膜肺状态", "ABP 波形结合心功能恢复判断"];
  }
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VAV") {
    return ["右桡动脉血气与右上肢氧合", "动脉支/静脉支分支流量平衡", "下肢灌注与管路位置", "膜肺、管路、抗凝与报警联动观察"];
  }
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VA") {
    return ["右上肢/右桡动脉作为关键观察窗口", "上半身与下半身氧供差异", "混合区位置与心肺恢复趋势", "警惕冠脑供氧不足"];
  }
  return ["先识别主矛盾，再选择支持方式", "不要只看单一指标", "每次错误后必须复评趋势", "同步关注血气、灌注、管路与报警"];
}

export function toTrainingRecordPath(path: SimulationPathItem[]): DecisionPathItem[] {
  return path.map((item) => ({
    nodeId: item.nodeId,
    question: item.question,
    selectedKey: item.selectedKey,
    selectedLabel: item.selectedLabel,
    correctKey: item.isCorrect ? item.selectedKey : "",
    isCorrect: item.isCorrect,
    feedback: item.feedback,
    timestamp: item.timestamp
  }));
}

export function toVisualMode(mode: PatientState["ecmo"]["mode"]): VisualEcmoMode {
  return mode as VisualEcmoMode;
}

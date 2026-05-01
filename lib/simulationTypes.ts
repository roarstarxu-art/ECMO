export type EcmoMode = "NONE" | "VV" | "VA" | "VAV";

export type PatientStatus = "initial" | "stable" | "watch" | "worsening" | "critical" | "near_death" | "death" | "success";

export interface Vitals {
  HR: number;
  SBP?: number;
  DBP?: number;
  MAP: number;
  SpO2?: number;
  upperSpO2?: number;
  lowerSpO2?: number;
  RR?: number;
  Temp?: number;
  urineOutput: number;
}

export interface ABG {
  pH: number;
  PaO2: number;
  PaCO2: number;
  HCO3?: number;
  PF?: number;
  rightRadialPaO2?: number;
  lowerLimbPaO2?: number;
}

export interface Hemodynamics {
  lactate: number;
  LVEF?: number;
  pulsePressure?: number;
  cardiacOutputLevel?: "normal" | "low" | "recovering" | "poor";
  peripheralPerfusion?: "good" | "acceptable" | "poor" | "cold";
  lowerLimbPerfusion?: "good" | "watch" | "poor" | "ischemia";
  vasoactiveSupport?: string;
}

export interface RespSupport {
  airway: string;
  ventilatorMode?: string;
  VT?: number;
  PEEP?: number;
  FiO2?: number;
}

export interface EcmoState {
  mode: EcmoMode;
  flow: number;
  sweep?: number;
  gasFiO2?: number;
  branchFlowArterial?: number;
  branchFlowVenous?: number;
  oxygenatorStatus?: "normal" | "watch" | "failure";
  circuitStatus?: "normal" | "risk_of_kink" | "kinked";
  cannulaRisk?: "none" | "bleeding" | "limb_ischemia" | "malposition";
}

export interface RegionPerfusion {
  brain: "low" | "mixed" | "good";
  rightArm: "low" | "mixed" | "good";
  leftArm: "low" | "mixed" | "good";
  lowerBody: "low" | "mixed" | "good";
  lowerLimbs: "low" | "mixed" | "good";
  mixingZone: "none" | "aortic_arch" | "descending_aorta" | "abdominal_aorta";
}

export interface PatientState {
  caseId: string;
  elapsedMinutes: number;
  status: PatientStatus;
  vitals: Vitals;
  abg: ABG;
  hemodynamics: Hemodynamics;
  respSupport: RespSupport;
  ecmo: EcmoState;
  regionPerfusion: RegionPerfusion;
  riskFlags: string[];
  score: number;
  wrongCount: number;
  eventLog: string[];
}

export interface Action {
  nodeId: string;
  optionId: string;
  label: string;
  actionType: string;
}

export interface StateEffect {
  description: string;
  changedMetrics: string[];
  riskFlags: string[];
}

export interface ActionOption {
  id: string;
  label: string;
  actionType: string;
  isCorrect: boolean;
  feedback: string;
  nextNodeId?: string;
}

export interface SimulationNode {
  id: string;
  question: string;
  options: ActionOption[];
  teachingPoint?: string;
}

export interface SimulationCase {
  id: string;
  title: string;
  subtitle: string;
  learningGoals: string[];
  initialState: PatientState;
  nodes: SimulationNode[];
}

export interface EndCondition {
  type: "continue" | "success" | "failure" | "death";
  title: string;
  description: string;
  grade: string;
  coreMemory: string[];
}

export interface SimulationActionResult {
  state: PatientState;
  event: string;
  effect: StateEffect;
  endCondition: EndCondition;
}

export type MetricTrend = "up" | "down" | "stable";
export type MonitorTrend = Record<string, MetricTrend>;

export interface SimulationPathItem {
  nodeId: string;
  question: string;
  selectedKey: string;
  selectedLabel: string;
  actionType: string;
  isCorrect: boolean;
  feedback: string;
  event: string;
  timestamp: string;
}

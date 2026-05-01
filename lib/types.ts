export type AnimationState =
  | "idle"
  | "evaluating"
  | "vv_selected"
  | "va_selected"
  | "vav_selected"
  | "respiratory_failure_worsening"
  | "circulatory_failure_worsening"
  | "differential_hypoxia"
  | "upper_body_hypoxia_worsening"
  | "recovery"
  | "critical"
  | "death";

export type EcmoMode = "NONE" | "VV" | "VA" | "VAV";

export type PatientStatus = "待评估" | "稳定" | "改善" | "恶化" | "危重" | "死亡";

export type MetricValue = number | string;
export type MetricValues = Record<string, MetricValue>;

export interface CaseOption {
  key: string;
  label: string;
}

export interface CaseFeedback {
  correct: string;
  wrong: Partial<Record<string, string>>;
  keySignals: string[];
  nextThinking: string;
  nursingFocus: string[];
}

export interface NodeOutcome {
  next?: string;
  ending?: string;
  mode?: EcmoMode;
  animationState?: AnimationState;
  status?: PatientStatus;
  vitals?: MetricValues;
  abg?: MetricValues;
  support?: MetricValues;
  riskTags?: string[];
  nursingFocus?: string[];
  timelineNote?: string;
  resultSummary?: string;
}

export interface DecisionNode {
  id: string;
  type: "single_choice";
  question: string;
  options: CaseOption[];
  correct: string;
  feedback: CaseFeedback;
  next?: Record<string, string | undefined>;
  outcomes: Record<string, NodeOutcome>;
  animationState: AnimationState;
  mode?: EcmoMode;
  status?: PatientStatus;
  nursingFocus: string[];
  riskTags: string[];
}

export interface CaseBaseline {
  patientInfo: MetricValues;
  support: MetricValues;
  vitals: MetricValues;
  abg: MetricValues;
  extra: MetricValues;
}

export interface CaseEnding {
  id: string;
  type: "success" | "failure" | "death";
  title: string;
  description: string;
  coreMemory: string[];
  animationState: AnimationState;
  mode?: EcmoMode;
  status: PatientStatus;
  vitals?: MetricValues;
  abg?: MetricValues;
  riskTags?: string[];
}

export interface CaseConfig {
  case_id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  teachingGoal: string;
  learningGoals: string[];
  tags: string[];
  difficulty: string;
  recommendedMode: "VV" | "VA" | "VAV";
  baseline: CaseBaseline;
  nodes: DecisionNode[];
  startNodeId: string;
  successEnding: CaseEnding;
  failureEndings: CaseEnding[];
  keyMemoryPoint: string;
}

export interface SimulationSnapshot {
  mode: EcmoMode;
  animationState: AnimationState;
  status: PatientStatus;
  vitals: MetricValues;
  abg: MetricValues;
  support: MetricValues;
  riskTags: string[];
  nursingFocus: string[];
}

export interface DecisionPathItem {
  nodeId: string;
  question: string;
  selectedKey: string;
  selectedLabel: string;
  correctKey: string;
  isCorrect: boolean;
  feedback: string;
  timestamp: string;
}

export interface TrainingRecord {
  id: string;
  caseId: string;
  caseTitle: string;
  score: number;
  passed: boolean;
  endingType: CaseEnding["type"];
  endingTitle: string;
  errors: string[];
  path: DecisionPathItem[];
  completedAt: string;
}

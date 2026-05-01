import { cases } from "@/data/cases";
import type {
  CaseConfig,
  CaseEnding,
  DecisionNode,
  DecisionPathItem,
  EcmoMode,
  MetricValues,
  NodeOutcome,
  PatientStatus,
  SimulationSnapshot
} from "@/lib/types";

export function getAllCases() {
  return cases;
}

export function getCaseById(id: string): CaseConfig | undefined {
  return cases.find((item) => item.case_id === id || item.slug === id);
}

export function getNode(caseConfig: CaseConfig, nodeId: string): DecisionNode {
  const node = caseConfig.nodes.find((item) => item.id === nodeId);
  if (!node) {
    throw new Error(`Node ${nodeId} not found in ${caseConfig.case_id}`);
  }
  return node;
}

export function getEnding(caseConfig: CaseConfig, endingId: string): CaseEnding {
  if (caseConfig.successEnding.id === endingId) {
    return caseConfig.successEnding;
  }
  const ending = caseConfig.failureEndings.find((item) => item.id === endingId);
  if (!ending) {
    throw new Error(`Ending ${endingId} not found in ${caseConfig.case_id}`);
  }
  return ending;
}

export function getInitialSnapshot(caseConfig: CaseConfig): SimulationSnapshot {
  const startNode = getNode(caseConfig, caseConfig.startNodeId);
  return {
    mode: startNode.mode ?? "NONE",
    animationState: startNode.animationState,
    status: startNode.status ?? "待评估",
    vitals: { ...caseConfig.baseline.vitals },
    abg: { ...caseConfig.baseline.abg },
    support: { ...caseConfig.baseline.support },
    riskTags: [...startNode.riskTags],
    nursingFocus: [...startNode.nursingFocus]
  };
}

export function applyOutcome(snapshot: SimulationSnapshot, outcome: NodeOutcome): SimulationSnapshot {
  return {
    mode: outcome.mode ?? snapshot.mode,
    animationState: outcome.animationState ?? snapshot.animationState,
    status: outcome.status ?? snapshot.status,
    vitals: mergeMetrics(snapshot.vitals, outcome.vitals),
    abg: mergeMetrics(snapshot.abg, outcome.abg),
    support: mergeMetrics(snapshot.support, outcome.support),
    riskTags: outcome.riskTags ?? snapshot.riskTags,
    nursingFocus: outcome.nursingFocus ?? snapshot.nursingFocus
  };
}

export function applyEnding(snapshot: SimulationSnapshot, ending: CaseEnding): SimulationSnapshot {
  return {
    mode: ending.mode ?? snapshot.mode,
    animationState: ending.animationState,
    status: ending.status,
    vitals: mergeMetrics(snapshot.vitals, ending.vitals),
    abg: mergeMetrics(snapshot.abg, ending.abg),
    support: { ...snapshot.support },
    riskTags: ending.riskTags ?? snapshot.riskTags,
    nursingFocus: ending.coreMemory
  };
}

export function evaluateAnswer(node: DecisionNode, selectedKey: string) {
  const outcome = node.outcomes[selectedKey] ?? {};
  const isCorrect = selectedKey === node.correct;
  const feedback = isCorrect ? node.feedback.correct : node.feedback.wrong[selectedKey] ?? "此选择未匹配当前病例主线，需要重新复评关键指标。";
  return { isCorrect, outcome, feedback };
}

export function makePathItem(node: DecisionNode, selectedKey: string, isCorrect: boolean, feedback: string): DecisionPathItem {
  const option = node.options.find((item) => item.key === selectedKey);
  return {
    nodeId: node.id,
    question: node.question,
    selectedKey,
    selectedLabel: option?.label ?? selectedKey,
    correctKey: node.correct,
    isCorrect,
    feedback,
    timestamp: new Date().toISOString()
  };
}

export function calculateScore(path: DecisionPathItem[], ending: CaseEnding): { score: number; passed: boolean; errors: string[] } {
  const errors = path.filter((item) => !item.isCorrect).map((item) => `${item.nodeId}：${item.selectedLabel}`);
  const wrongCount = errors.length;
  let score = Math.max(0, 100 - wrongCount * 18);

  if (ending.type === "failure") {
    score = Math.min(score, 58);
  }

  if (ending.type === "death") {
    score = Math.min(score, 35);
  }

  return {
    score,
    passed: ending.type === "success" && score >= 70,
    errors
  };
}

export function createRecordId(caseId: string) {
  return `${caseId}_${Date.now()}`;
}

function mergeMetrics(base: MetricValues, patch?: MetricValues): MetricValues {
  if (!patch) {
    return { ...base };
  }
  return { ...base, ...patch };
}

export function statusTone(status: PatientStatus) {
  if (status === "改善" || status === "稳定") return "success";
  if (status === "恶化" || status === "危重") return "danger";
  if (status === "死亡") return "death";
  return "neutral";
}

export function deriveModeFromState(mode: EcmoMode, fallback: EcmoMode = "NONE") {
  return mode === "NONE" ? fallback : mode;
}

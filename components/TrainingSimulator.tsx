"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, AlertTriangle, ArrowLeft, CheckCircle2, Clock3, LockKeyhole, ShieldAlert, TimerReset, XCircle } from "lucide-react";
import type { AnimationState, CaseConfig, DecisionNode, DecisionPathItem, EcmoMode as VisualEcmoMode, MetricValues } from "@/lib/types";
import type { ActionOption, EndCondition, PatientState, SimulationActionResult, SimulationNode, SimulationPathItem } from "@/lib/simulationTypes";
import { modeLabels } from "@/lib/animationStates";
import { applyAction, autoProgress, getMonitorTrend, gradeFromScore } from "@/lib/simulationEngine";
import { getSimulationCase } from "@/data/simulationCases";
import { saveTrainingRecord } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { PatientPanel } from "@/components/PatientPanel";
import { VitalSignsPanel } from "@/components/VitalSignsPanel";
import { ABGPanel } from "@/components/ABGPanel";
import { DecisionPanel } from "@/components/DecisionPanel";
import { ProgressTimeline } from "@/components/ProgressTimeline";
import { ModeSelector } from "@/components/ModeSelector";
import { ECMOScene } from "@/components/ECMOScene";
import { HumanBodyPerfusionMap } from "@/components/HumanBodyPerfusionMap";
import { SimulationTrainingSummary } from "@/components/SimulationTrainingSummary";

interface TrainingSimulatorProps {
  caseConfig: CaseConfig;
}

interface PendingFeedback {
  node: SimulationNode;
  option: ActionOption;
  result: SimulationActionResult;
  pathAfterAction: SimulationPathItem[];
}

interface FinalResult {
  ending: EndCondition;
  finalState: PatientState;
  path: SimulationPathItem[];
}

export function TrainingSimulator({ caseConfig }: TrainingSimulatorProps) {
  const simulationCase = useMemo(() => {
    const found = getSimulationCase(caseConfig.case_id);
    if (!found) throw new Error(`Simulation case not found: ${caseConfig.case_id}`);
    return found;
  }, [caseConfig.case_id]);

  const [currentNodeId, setCurrentNodeId] = useState(simulationCase.nodes[0]?.id ?? "");
  const [patientState, setPatientState] = useState<PatientState>(() => cloneState(simulationCase.initialState));
  const [previousState, setPreviousState] = useState<PatientState>(() => cloneState(simulationCase.initialState));
  const [selectedKey, setSelectedKey] = useState("");
  const [pendingFeedback, setPendingFeedback] = useState<PendingFeedback | null>(null);
  const [path, setPath] = useState<SimulationPathItem[]>([]);
  const [flowPreviewMode, setFlowPreviewMode] = useState<VisualEcmoMode | "CASE">("CASE");
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);

  const currentNode = useMemo(() => getSimulationNode(simulationCase.nodes, currentNodeId), [simulationCase.nodes, currentNodeId]);
  const trend = useMemo(() => getMonitorTrend(previousState, patientState), [previousState, patientState]);
  const animationState = getAnimationState(simulationCase.id, patientState);
  const showEcmoVisual = patientState.ecmo.mode !== "NONE";
  const diagramMode = (flowPreviewMode === "CASE" ? patientState.ecmo.mode : flowPreviewMode) as VisualEcmoMode;
  const diagramState = flowPreviewMode === "CASE" ? animationState : getPreviewState(flowPreviewMode);

  const decisionNode = useMemo<DecisionNode>(() => toDecisionNode(currentNode), [currentNode]);
  const patientExtra = useMemo(() => toPatientExtra(caseConfig.baseline.extra, patientState), [caseConfig.baseline.extra, patientState]);
  const monitorMetrics = useMemo(() => toMonitorMetrics(patientState), [patientState]);
  const abgMetrics = useMemo(() => toAbgMetrics(patientState), [patientState]);
  const timeline = patientState.eventLog.length ? patientState.eventLog : [`[0 min] 病例开始：${simulationCase.title}`, "[0 min] 请先完成当前问题判断。"];

  const handleSubmit = () => {
    if (!selectedKey || pendingFeedback || finalResult) return;
    const option = currentNode.options.find((item) => item.id === selectedKey);
    if (!option) return;

    const result = applyAction(simulationCase.id, patientState, option.actionType, option.label);
    const nextPathItem: SimulationPathItem = {
      nodeId: currentNode.id,
      question: currentNode.question,
      selectedKey: option.id,
      selectedLabel: option.label,
      actionType: option.actionType,
      isCorrect: option.isCorrect,
      feedback: option.feedback,
      event: result.event,
      timestamp: new Date().toISOString()
    };
    const nextPath = [...path, nextPathItem];

    setPreviousState(patientState);
    setPatientState(result.state);
    setPath(nextPath);
    setFlowPreviewMode("CASE");
    setPendingFeedback({ node: currentNode, option, result, pathAfterAction: nextPath });
  };

  const handleContinue = () => {
    if (!pendingFeedback) return;

    const { option, result, pathAfterAction, node } = pendingFeedback;
    if (result.endCondition.type !== "continue") {
      finishTraining(result.endCondition, result.state, pathAfterAction);
      setPendingFeedback(null);
      setSelectedKey("");
      return;
    }

    setCurrentNodeId(resolveNextNodeId(simulationCase.nodes, node, option));
    setPendingFeedback(null);
    setSelectedKey("");
  };

  const handleAdvanceTime = () => {
    if (pendingFeedback || finalResult) return;
    const result = autoProgress(simulationCase.id, patientState);
    setPreviousState(patientState);
    setPatientState(result.state);
    setFlowPreviewMode("CASE");
    if (result.endCondition.type !== "continue") {
      finishTraining(result.endCondition, result.state, path);
    }
  };

  const finishTraining = (ending: EndCondition, finalState: PatientState, finalPath: SimulationPathItem[]) => {
    saveTrainingRecord({
      id: `${simulationCase.id}-${Date.now()}`,
      caseId: simulationCase.id,
      caseTitle: simulationCase.title,
      score: finalState.score,
      passed: ending.type === "success" && finalState.score >= 60,
      endingType: ending.type === "death" ? "death" : ending.type === "success" ? "success" : "failure",
      endingTitle: ending.title,
      errors: finalPath.filter((item) => !item.isCorrect).map((item) => `${item.nodeId}：${item.selectedLabel}`),
      path: toTrainingRecordPath(finalPath),
      completedAt: new Date().toISOString()
    });
    setFinalResult({ ending: { ...ending, grade: gradeFromScore(finalState.score, ending.type) }, finalState, path: finalPath });
  };

  const restart = () => {
    const initial = cloneState(simulationCase.initialState);
    setCurrentNodeId(simulationCase.nodes[0]?.id ?? "");
    setPatientState(initial);
    setPreviousState(cloneState(initial));
    setSelectedKey("");
    setPendingFeedback(null);
    setPath([]);
    setFlowPreviewMode("CASE");
    setFinalResult(null);
  };

  if (finalResult) {
    return <SimulationTrainingSummary simulationCase={simulationCase} ending={finalResult.ending} finalState={finalResult.finalState} path={finalResult.path} onRestart={restart} />;
  }

  return (
    <main className="page-shell">
      <div className="content-wrap">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Link href="/cases" className="secondary-button mb-4">
              <ArrowLeft className="h-4 w-4" />
              返回病例列表
            </Link>
            <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Dynamic Patient Simulation</p>
            <h1 className="mt-1 text-3xl font-bold text-blue-950">{simulationCase.title}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-blue-800/65">本系统用于护理教学模拟，不替代临床决策。每次选择都会改变虚拟患者状态，请结合动态趋势复评。</p>
          </div>
          <SimulationStatusStrip state={patientState} />
        </div>

        <div className="mx-auto max-w-5xl space-y-4">
          <PatientPanel patientInfo={caseConfig.baseline.patientInfo} extra={patientExtra} />
          <VitalSignsPanel vitals={monitorMetrics} state={animationState} patientStatus={patientState.status} trend={trend} />
          <ABGPanel abg={abgMetrics} trend={trend} />
          <DecisionPanel node={decisionNode} selectedKey={selectedKey} locked={Boolean(pendingFeedback)} onSelect={setSelectedKey} onSubmit={handleSubmit} />
          <ProgressTimeline items={timeline} />

          <section className="glass-panel rounded-lg p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-blue-700">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-blue-950">时间推进机制</p>
                  <p className="mt-1 text-sm leading-6 text-blue-800/70">点击后按当前支持策略推进10分钟，数值会继续改善或恶化。</p>
                </div>
              </div>
              <button type="button" className="secondary-button" onClick={handleAdvanceTime} disabled={Boolean(pendingFeedback)}>
                <TimerReset className="h-4 w-4" />
                推进10分钟
              </button>
            </div>
          </section>

          {showEcmoVisual ? (
            <>
              <ModeSelector value={flowPreviewMode} onChange={setFlowPreviewMode} />
              <ECMOScene mode={diagramMode} state={diagramState} />
              <HumanBodyPerfusionMap state={diagramState} patientState={patientState} />
            </>
          ) : (
            <EcmoSceneLockedPanel />
          )}

          <section className="glass-panel rounded-lg p-4">
            <div className="mb-3 flex items-center gap-2 text-blue-800">
              <ShieldAlert className="h-4 w-4" />
              <h2 className="font-semibold">当前护理重点提示</h2>
            </div>
            <ul className="grid gap-2 text-sm leading-6 text-blue-900/75 sm:grid-cols-2">
              {getNursingFocus(simulationCase.id, patientState).map((item) => (
                <li key={item} className="rounded-md border border-blue-100 bg-white px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-blue-100 bg-white p-4 text-blue-900 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              <h2 className="font-semibold text-blue-950">风险提醒</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {patientState.riskFlags.map((flag) => (
                <span key={flag} className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  {flag}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm leading-6 text-blue-800/70">所有变化仅用于护理教学模拟。真实患者需由 ECMO 团队结合血气、血流动力学、影像、抗凝和管路状态持续复评。</p>
          </section>
        </div>
      </div>

      <SimulationFeedbackPanel feedback={pendingFeedback} onContinue={handleContinue} />
    </main>
  );
}

function SimulationStatusStrip({ state }: { state: PatientState }) {
  return (
    <div className="grid grid-cols-3 gap-2 rounded-2xl border border-blue-100 bg-white p-2 shadow-[0_14px_34px_rgba(30,96,190,0.12)]">
      <StatusTile label="状态" value={statusLabel(state.status)} className={statusPillClass(state.status)} />
      <StatusTile label="时间" value={`${state.elapsedMinutes} min`} />
      <StatusTile label="得分" value={String(state.score)} />
    </div>
  );
}

function StatusTile({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn("min-w-[6rem] rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-center", className)}>
      <p className="text-[11px] font-semibold text-blue-700/65">{label}</p>
      <p className="mt-1 text-sm font-black tabular-nums text-blue-950">{value}</p>
    </div>
  );
}

function SimulationFeedbackPanel({ feedback, onContinue }: { feedback: PendingFeedback | null; onContinue: () => void }) {
  if (!feedback) return null;
  const finalType = feedback.result.endCondition.type;
  const final = finalType !== "continue";
  const Icon = feedback.option.isCorrect ? CheckCircle2 : XCircle;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-blue-950/25 px-3 py-4 backdrop-blur-sm sm:items-center sm:justify-center">
      <section className="w-full max-w-2xl rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_28px_80px_rgba(10,52,113,0.24)]">
        <div className="flex items-start gap-3">
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border", feedback.option.isCorrect ? "border-blue-100 bg-blue-50 text-blue-700" : "border-orange-100 bg-orange-50 text-orange-600")}>
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Node Feedback</p>
            <h2 className="mt-1 text-xl font-bold text-blue-950">{feedback.option.isCorrect ? "判断正确" : "需要复评纠正"}</h2>
            <p className="mt-2 text-sm leading-6 text-blue-900/75">{feedback.option.feedback}</p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-blue-100 bg-blue-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700/65">生理变化</p>
            <p className="mt-2 text-sm leading-6 text-blue-950">{feedback.result.effect.description}</p>
            {feedback.result.effect.changedMetrics.length ? (
              <ul className="mt-2 space-y-1 text-sm leading-6 text-blue-900/75">
                {feedback.result.effect.changedMetrics.slice(0, 6).map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-blue-800/65">生命体征暂无明显数值跳变，仍需继续观察趋势。</p>
            )}
          </div>
          <div className="rounded-lg border border-orange-100 bg-orange-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-700/75">风险提示</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {feedback.result.effect.riskFlags.slice(-6).map((flag) => (
                <span key={flag} className="rounded-md border border-orange-200 bg-white/80 px-2 py-1 text-xs font-semibold text-orange-800">
                  {flag}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm leading-6 text-orange-900/80">{feedback.result.event}</p>
          </div>
        </div>

        {feedback.node.teachingPoint ? (
          <div className="mt-3 rounded-lg border border-blue-100 bg-white p-3 text-sm leading-6 text-blue-900/75">
            <span className="font-semibold text-blue-950">下一步思路：</span>
            {feedback.node.teachingPoint}
          </div>
        ) : null}

        {final ? (
          <div className={cn("mt-3 rounded-lg border p-3 text-sm leading-6", finalType === "success" ? "success-band" : finalType === "death" ? "danger-band" : "warning-band")}>
            {feedback.result.endCondition.title}：{feedback.result.endCondition.description}
          </div>
        ) : null}

        <button type="button" className="primary-button mt-4 w-full" onClick={onContinue}>
          {final ? "查看结局复盘" : "继续下一步"}
        </button>
      </section>
    </div>
  );
}

function EcmoSceneLockedPanel() {
  return (
    <section className="glass-panel rounded-xl p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-blue-700">
          <LockKeyhole className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">ECMO Scene Locked</p>
          <h2 className="mt-1 text-xl font-bold text-blue-950">ECMO 图示暂不显示</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-800/75">当前尚未建立体外支持。请先根据患者资料完成判断；一旦建立或已有支持模式，图示会随患者状态显示血流与区域氧供变化。</p>
        </div>
      </div>
    </section>
  );
}

function toDecisionNode(node: SimulationNode): DecisionNode {
  const correct = node.options.find((item) => item.isCorrect)?.id ?? "";
  return {
    id: node.id,
    type: "single_choice",
    question: node.question,
    options: node.options.map((item) => ({ key: item.id, label: item.label })),
    correct,
    feedback: { correct: "", wrong: {}, keySignals: [], nextThinking: "", nursingFocus: [] },
    outcomes: {},
    animationState: "evaluating",
    nursingFocus: [],
    riskTags: []
  };
}

function getSimulationNode(nodes: SimulationNode[], id: string) {
  return nodes.find((node) => node.id === id) ?? nodes[0];
}

function resolveNextNodeId(nodes: SimulationNode[], node: SimulationNode, option: ActionOption) {
  const nextNodeId = option.nextNodeId;
  if (nextNodeId && nodes.some((item) => item.id === nextNodeId)) return nextNodeId;
  if (nextNodeId?.endsWith("_RETRY")) return node.id;
  return node.id;
}

function toMonitorMetrics(state: PatientState): MetricValues {
  const values: MetricValues = {
    HR: state.vitals.HR,
    MAP: state.vitals.MAP,
    urineOutput: state.vitals.urineOutput,
    lactate: state.hemodynamics.lactate,
    ecmoMode: modeLabels[state.ecmo.mode],
    ecmoFlow: state.ecmo.flow,
    sweep: state.ecmo.sweep ?? 0
  };
  if (typeof state.vitals.SpO2 === "number") {
    values.SpO2 = state.vitals.SpO2;
  }
  if (typeof state.vitals.upperSpO2 === "number") {
    values.upperSpO2 = state.vitals.upperSpO2;
  }
  if (typeof state.vitals.lowerSpO2 === "number") {
    values.lowerSpO2 = state.vitals.lowerSpO2;
  }
  if (typeof state.hemodynamics.pulsePressure === "number") {
    values.pulsePressure = state.hemodynamics.pulsePressure;
  }
  if (typeof state.vitals.SBP === "number" && typeof state.vitals.DBP === "number") {
    values.BP = `${state.vitals.SBP}/${state.vitals.DBP}`;
  }
  return values;
}

function toAbgMetrics(state: PatientState): MetricValues {
  const values: MetricValues = {
    pH: state.abg.pH,
    PaO2: state.abg.PaO2,
    PaCO2: state.abg.PaCO2
  };
  if (typeof state.abg.HCO3 === "number") values.HCO3 = state.abg.HCO3;
  if (typeof state.abg.PF === "number") values.PF = state.abg.PF;
  if (typeof state.abg.rightRadialPaO2 === "number") values.rightRadialPaO2 = state.abg.rightRadialPaO2;
  if (typeof state.abg.lowerLimbPaO2 === "number") values.lowerLimbPaO2 = state.abg.lowerLimbPaO2;
  return values;
}

function toPatientExtra(baseExtra: MetricValues, state: PatientState): MetricValues {
  const extra: MetricValues = {
    ...baseExtra,
    呼吸支持: [state.respSupport.airway, state.respSupport.ventilatorMode].filter(Boolean).join(" / "),
    FiO2: typeof state.respSupport.FiO2 === "number" ? `${state.respSupport.FiO2}%` : "未记录",
    血管活性支持: state.hemodynamics.vasoactiveSupport ?? "无",
    末梢灌注: perfusionLabel(state.hemodynamics.peripheralPerfusion),
    下肢灌注: perfusionLabel(state.hemodynamics.lowerLimbPerfusion),
    当前支持: state.ecmo.mode === "NONE" ? "未建立" : `${modeLabels[state.ecmo.mode]} / ${state.ecmo.flow} L/min`
  };
  if (typeof state.respSupport.PEEP === "number") extra.PEEP = `${state.respSupport.PEEP} cmH₂O`;
  if (typeof state.respSupport.VT === "number") extra.VT = `${state.respSupport.VT} mL`;
  if (typeof state.hemodynamics.LVEF === "number") extra.LVEF = `${state.hemodynamics.LVEF}%`;
  return extra;
}

function getNursingFocus(caseId: string, state: PatientState) {
  if (state.status === "death" || state.status === "near_death") {
    return ["立即识别恶化趋势并报告团队", "复核氧源、电源、气源与管路通畅", "连续观察脑/心/肢体灌注信号", "记录错误操作后的关键生理变化"];
  }
  if (caseId === "ECMO_CASE_01" && state.ecmo.mode === "VV") {
    return ["血气趋势与CO2清除", "再循环观察", "膜肺前后压差", "管路固定、抗凝与穿刺点出血"];
  }
  if (caseId === "ECMO_CASE_02" && state.ecmo.mode === "VA") {
    return ["MAP、脉压差、乳酸、尿量连续复评", "双下肢灌注与插管侧皮温", "氧源/电源/气源与膜肺状态", "ABP波形结合心功能恢复判断"];
  }
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VAV") {
    return ["右桡动脉血气与右上肢氧合", "动脉支/静脉支分支流量平衡", "下肢灌注与管路位置", "膜肺、管路、抗凝与报警联动观察"];
  }
  if (caseId === "ECMO_CASE_03" && state.ecmo.mode === "VA") {
    return ["右上肢/右桡动脉作为关键观察窗口", "上半身与下半身氧供差异", "混合区位置与心肺恢复趋势", "警惕冠脑供氧不足"];
  }
  return ["先识别主矛盾，再选择支持方式", "不要只看单一指标", "每次错误后必须复评趋势", "同步关注血气、灌注、管路与报警"];
}

function getAnimationState(caseId: string, state: PatientState): AnimationState {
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

function getPreviewState(mode: VisualEcmoMode | "CASE"): AnimationState {
  if (mode === "VV") return "vv_selected";
  if (mode === "VA") return "va_selected";
  if (mode === "VAV") return "vav_selected";
  return "idle";
}

function statusLabel(status: PatientState["status"]) {
  const labels: Record<PatientState["status"], string> = {
    initial: "待评估",
    stable: "稳定",
    watch: "观察",
    worsening: "恶化",
    critical: "危重",
    near_death: "濒危",
    death: "死亡",
    success: "通过"
  };
  return labels[status];
}

function statusPillClass(status: PatientState["status"]) {
  if (status === "success" || status === "stable") return "border-teal-100 bg-teal-50";
  if (status === "watch" || status === "initial") return "border-blue-100 bg-blue-50";
  if (status === "worsening") return "border-orange-100 bg-orange-50";
  if (status === "critical" || status === "near_death") return "border-red-100 bg-red-50";
  return "border-slate-200 bg-slate-100";
}

function perfusionLabel(value?: string) {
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

function toTrainingRecordPath(path: SimulationPathItem[]): DecisionPathItem[] {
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

function cloneState(state: PatientState): PatientState {
  return JSON.parse(JSON.stringify(state)) as PatientState;
}

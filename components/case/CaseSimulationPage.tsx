"use client";

import { useMemo, useState } from "react";
import { ShieldAlert } from "lucide-react";
import type { CaseConfig } from "@/lib/types";
import type { ActionOption, EndCondition, PatientState, SimulationActionResult, SimulationCase, SimulationPathItem } from "@/lib/simulationTypes";
import { getSimulationCase } from "@/data/simulationCases";
import { applyAction, gradeFromScore } from "@/lib/simulationEngine";
import { saveTrainingRecord } from "@/lib/storage";
import { CaseEndingPanel } from "@/components/case/CaseEndingPanel";
import { CaseScenarioHeader } from "@/components/case/CaseScenarioHeader";
import { CaseTimeline } from "@/components/case/CaseTimeline";
import { DecisionPanel } from "@/components/case/DecisionPanel";
import { DecisionFeedbackGlow } from "@/components/case/DecisionFeedbackGlow";
import { EcmoRevealPanel } from "@/components/case/EcmoRevealPanel";
import { PatientInfoPanel } from "@/components/case/PatientInfoPanel";
import { StateChangeSummary } from "@/components/case/StateChangeSummary";
import { VitalSignsMonitor } from "@/components/case/VitalSignsMonitor";
import { cloneState, getAnimationState, getNursingFocus, getSimulationNode, resolveNextNodeId, shouldRevealEcmo, toTrainingRecordPath } from "@/components/case/caseSimulationUtils";

interface CaseSimulationPageProps {
  caseConfig: CaseConfig;
}

interface PendingSceneChange {
  option: ActionOption;
  result: SimulationActionResult;
  pathAfterAction: SimulationPathItem[];
}

interface FinalResult {
  ending: EndCondition;
  finalState: PatientState;
  path: SimulationPathItem[];
}

export interface DecisionHistoryItem {
  nodeId: string;
  question: string;
  optionLabel: string;
  isCorrect: boolean;
  elapsedMinutes: number;
  status: PatientState["status"];
}

export function CaseSimulationPage({ caseConfig }: CaseSimulationPageProps) {
  const simulationCase = useMemo(() => {
    const found = getSimulationCase(caseConfig.case_id);
    if (!found) throw new Error(`Simulation case not found: ${caseConfig.case_id}`);
    return found;
  }, [caseConfig.case_id]);

  const [currentNodeId, setCurrentNodeId] = useState(simulationCase.nodes[0]?.id ?? "");
  const [patientState, setPatientState] = useState<PatientState>(() => cloneState(simulationCase.initialState));
  const [previousState, setPreviousState] = useState<PatientState>(() => cloneState(simulationCase.initialState));
  const [selectedOption, setSelectedOption] = useState<ActionOption | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showEcmoPanel, setShowEcmoPanel] = useState(false);
  const [pendingSceneChange, setPendingSceneChange] = useState<PendingSceneChange | null>(null);
  const [path, setPath] = useState<SimulationPathItem[]>([]);
  const [decisionHistory, setDecisionHistory] = useState<DecisionHistoryItem[]>([]);
  const [sceneNote, setSceneNote] = useState("");
  const [finalResult, setFinalResult] = useState<FinalResult | null>(null);
  const [feedbackGlow, setFeedbackGlow] = useState<"correct" | "wrong" | null>(null);

  const currentNode = getSimulationNode(simulationCase.nodes, currentNodeId);
  const animationState = getAnimationState(simulationCase.id, patientState);

  const handleSelectOption = (option: ActionOption) => {
    if (isTransitioning || pendingSceneChange || finalResult) return;
    setSelectedOption(option);
    setIsTransitioning(true);
    setFeedbackGlow(option.isCorrect ? "correct" : "wrong");
    window.setTimeout(() => setFeedbackGlow(null), 3000);

    window.setTimeout(() => {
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
      setDecisionHistory((history) => [
        ...history,
        {
          nodeId: currentNode.id,
          question: currentNode.question,
          optionLabel: option.label,
          isCorrect: option.isCorrect,
          elapsedMinutes: result.state.elapsedMinutes,
          status: result.state.status
        }
      ]);
      setShowEcmoPanel((current) => current || shouldRevealEcmo(simulationCase.id, option.actionType));
      setPendingSceneChange({ option, result, pathAfterAction: nextPath });
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 650);
  };

  const handleContinueAfterChange = () => {
    if (!pendingSceneChange) return;

    const { option, result, pathAfterAction } = pendingSceneChange;
    if (result.endCondition.type !== "continue") {
      finishTraining(simulationCase, result.endCondition, result.state, pathAfterAction);
      setPendingSceneChange(null);
      return;
    }

    const nextNodeId = resolveNextNodeId(simulationCase.nodes, currentNode, option);
    setCurrentNodeId(nextNodeId);
    setSelectedOption(null);
    setSceneNote(result.event);
    setPendingSceneChange(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finishTraining = (simCase: SimulationCase, ending: EndCondition, finalState: PatientState, finalPath: SimulationPathItem[]) => {
    const finalEnding = { ...ending, grade: gradeFromScore(finalState.score, ending.type) };
    saveTrainingRecord({
      id: `${simCase.id}-${Date.now()}`,
      caseId: simCase.id,
      caseTitle: simCase.title,
      score: finalState.score,
      passed: ending.type === "success" && finalState.score >= 60,
      endingType: ending.type === "death" ? "death" : ending.type === "success" ? "success" : "failure",
      endingTitle: ending.title,
      errors: finalPath.filter((item) => !item.isCorrect).map((item) => `${item.nodeId}：${item.selectedLabel}`),
      path: toTrainingRecordPath(finalPath),
      completedAt: new Date().toISOString()
    });
    setFinalResult({ ending: finalEnding, finalState, path: finalPath });
  };

  const restart = () => {
    const initial = cloneState(simulationCase.initialState);
    setCurrentNodeId(simulationCase.nodes[0]?.id ?? "");
    setPatientState(initial);
    setPreviousState(cloneState(initial));
    setSelectedOption(null);
    setIsTransitioning(false);
    setShowEcmoPanel(false);
    setPendingSceneChange(null);
    setPath([]);
    setDecisionHistory([]);
    setSceneNote("");
    setFinalResult(null);
    setFeedbackGlow(null);
  };

  if (finalResult) {
    return (
      <>
        <DecisionFeedbackGlow type={feedbackGlow} />
        <CaseEndingPanel simulationCase={simulationCase} ending={finalResult.ending} finalState={finalResult.finalState} path={finalResult.path} onRestart={restart} />
      </>
    );
  }

  if (pendingSceneChange) {
    return (
      <main className="page-shell">
        <DecisionFeedbackGlow type={feedbackGlow} />
        <div className="content-wrap">
          <StateChangeSummary option={pendingSceneChange.option} result={pendingSceneChange.result} currentState={pendingSceneChange.result.state} onContinue={handleContinueAfterChange} />
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <DecisionFeedbackGlow type={feedbackGlow} />
      <div className="content-wrap space-y-3">
        <CaseScenarioHeader simulationCase={simulationCase} state={patientState} />

        <CaseTimeline simulationCase={simulationCase} currentNodeId={currentNodeId} state={patientState} decisionHistory={decisionHistory} />
        <PatientInfoPanel caseConfig={caseConfig} state={patientState} previousState={previousState} sceneNote={sceneNote} />
        <VitalSignsMonitor caseId={simulationCase.id} state={patientState} previousState={previousState} animationState={animationState} />
        <NursingFocusPanel simulationCase={simulationCase} state={patientState} />

        <div className="scroll-mt-5">
          <DecisionPanel node={currentNode} selectedOptionId={selectedOption?.id} isTransitioning={isTransitioning} onSelect={handleSelectOption} />
        </div>
        <EcmoRevealPanel state={patientState} animationState={animationState} showEcmoPanel={showEcmoPanel} />
      </div>
    </main>
  );
}

function NursingFocusPanel({ simulationCase, state }: { simulationCase: SimulationCase; state: PatientState }) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-blue-900">
        <ShieldAlert className="h-5 w-5 text-blue-700" />
        <h2 className="text-base font-black">当前护理观察重点</h2>
      </div>
      <ul className="grid grid-cols-1 gap-2 text-sm leading-5 text-blue-900/75 sm:grid-cols-2">
        {getNursingFocus(simulationCase.id, state).slice(0, 5).map((item) => (
          <li key={item} className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 font-semibold">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

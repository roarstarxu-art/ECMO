"use client";

import { LockKeyhole, Route, ShieldAlert } from "lucide-react";
import { ECMOScene } from "@/components/ECMOScene";
import { HumanBodyPerfusionMap } from "@/components/HumanBodyPerfusionMap";
import { VaEcmoCaseDiagram } from "@/components/case/VaEcmoCaseDiagram";
import { VvEcmoCaseDiagram } from "@/components/case/VvEcmoCaseDiagram";
import type { AnimationState } from "@/lib/types";
import type { PatientState } from "@/lib/simulationTypes";
import { modeLabels } from "@/lib/animationStates";
import { toVisualMode } from "@/components/case/caseSimulationUtils";

interface EcmoRevealPanelProps {
  state: PatientState;
  animationState: AnimationState;
  showEcmoPanel: boolean;
}

export function EcmoRevealPanel({ state, animationState, showEcmoPanel }: EcmoRevealPanelProps) {
  if (!showEcmoPanel) {
    return <EcmoHiddenState state={state} />;
  }

  if (state.ecmo.mode === "NONE") {
    return <EcmoNoneState />;
  }

  return (
    <section className="space-y-4">
      {state.ecmo.mode === "VV" ? (
        <VvEcmoCaseDiagram />
      ) : state.ecmo.mode === "VA" ? (
        <VaEcmoCaseDiagram />
      ) : (
        <ECMOScene mode={toVisualMode(state.ecmo.mode)} state={animationState} title={`${modeLabels[state.ecmo.mode]}：当前支持路径`} compact />
      )}
      <HumanBodyPerfusionMap state={animationState} patientState={state} />
    </section>
  );
}

function EcmoHiddenState({ state }: { state: PatientState }) {
  const isCase3Va = state.caseId === "ECMO_CASE_03" && state.ecmo.mode === "VA";
  return (
    <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          {isCase3Va ? <ShieldAlert className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />}
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700/65">ECMO 图示</p>
          <h2 className="mt-1 text-xl font-black text-blue-950">{isCase3Va ? "当前已连接 VA ECMO，区域氧供图暂不展开" : "暂未建立 ECMO 支持"}</h2>
          <p className="mt-2 text-sm leading-6 text-blue-800/70">
            {isCase3Va
              ? "本例开场先观察右上肢、下肢和右桡动脉血气差异；当完成差异性低氧相关判断后，再展示 VA 区域氧供或 VA → VAV 过渡动画。"
              : "请先根据患者资料完成主矛盾判断。只有当建立或调整 ECMO 的操作发生后，系统才展开图示和区域氧供变化。"}
          </p>
        </div>
      </div>
    </section>
  );
}

function EcmoNoneState() {
  return (
    <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <Route className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700/65">ECMO 图示</p>
          <h2 className="mt-1 text-xl font-black text-blue-950">当前仍未建立 ECMO 支持</h2>
          <p className="mt-2 text-sm leading-6 text-blue-800/70">患者状态会继续依据现有支持策略变化，请结合异常指标复评下一步方向。</p>
        </div>
      </div>
    </section>
  );
}

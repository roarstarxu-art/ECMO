"use client";

import { Activity, RadioTower } from "lucide-react";
import { MonitorWave } from "@/components/MonitorWave";
import type { AnimationState } from "@/lib/types";
import type { PatientState } from "@/lib/simulationTypes";
import { AbnormalValue } from "@/components/case/AbnormalValue";

interface VitalSignsMonitorProps {
  caseId: string;
  state: PatientState;
  previousState: PatientState;
  animationState: AnimationState;
}

export function VitalSignsMonitor({ caseId, state, previousState, animationState }: VitalSignsMonitorProps) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-[0_12px_30px_rgba(30,96,190,0.08)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-700 text-white">
            <RadioTower className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700/65">Patient Monitor</p>
            <h2 className="text-base font-black text-blue-950">心电监护与生命体征</h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800">
          <Activity className="h-3.5 w-3.5" />
          实时读取模拟患者状态
        </span>
      </div>
      <div className="grid gap-2 lg:grid-cols-[1.05fr_1fr]">
        <MonitorWave state={animationState} />
        <div className="grid grid-cols-2 gap-2">
          <AbnormalValue metricName="HR" value={state.vitals.HR} previousValue={previousState.vitals.HR} caseId={caseId} compact />
          <AbnormalValue metricName="MAP" value={state.vitals.MAP} previousValue={previousState.vitals.MAP} caseId={caseId} compact />
          {typeof state.vitals.SpO2 === "number" ? <AbnormalValue metricName="SpO2" value={state.vitals.SpO2} previousValue={previousState.vitals.SpO2} caseId={caseId} compact /> : null}
          {typeof state.vitals.upperSpO2 === "number" ? <AbnormalValue metricName="upperSpO2" value={state.vitals.upperSpO2} previousValue={previousState.vitals.upperSpO2} caseId={caseId} compact /> : null}
          {typeof state.vitals.lowerSpO2 === "number" ? <AbnormalValue metricName="lowerSpO2" value={state.vitals.lowerSpO2} previousValue={previousState.vitals.lowerSpO2} caseId={caseId} compact /> : null}
          <AbnormalValue metricName="urineOutput" value={state.vitals.urineOutput} previousValue={previousState.vitals.urineOutput} caseId={caseId} compact />
        </div>
      </div>
    </section>
  );
}

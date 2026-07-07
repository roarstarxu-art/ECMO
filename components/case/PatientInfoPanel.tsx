"use client";

import { HeartPulse, Stethoscope, Syringe, Waves, Wind } from "lucide-react";
import type { ReactNode } from "react";
import type { CaseConfig, MetricValues } from "@/lib/types";
import type { PatientState } from "@/lib/simulationTypes";
import { modeLabels } from "@/lib/animationStates";
import { cn } from "@/lib/utils";
import { AbnormalValue } from "@/components/case/AbnormalValue";
import { mixingZoneLabel, perfusionLabel } from "@/components/case/caseSimulationUtils";

interface PatientInfoPanelProps {
  caseConfig: CaseConfig;
  state: PatientState;
  previousState: PatientState;
  sceneNote?: string;
}

export function PatientInfoPanel({ caseConfig, state, previousState, sceneNote }: PatientInfoPanelProps) {
  return (
    <section className="space-y-3">
      {sceneNote ? (
        <div className="rounded-2xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-blue-900 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700/70">抢救现场变化</p>
          <p className="mt-1 text-sm leading-6">{sceneNote}</p>
        </div>
      ) : null}

      <InfoSection icon={<Stethoscope className="h-5 w-5" />} title="患者基本信息">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {Object.entries(caseConfig.baseline.patientInfo).map(([label, value]) => (
            <TextInfoTile key={label} label={label} value={value} />
          ))}
          {state.caseId === "ECMO_CASE_03" ? <TextInfoTile label="当前支持" value="已建立股静脉-股动脉 VA ECMO 10小时" tone="warning" /> : null}
        </div>
      </InfoSection>

      <InfoSection icon={<Wind className="h-5 w-5" />} title="呼吸支持">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          <TextInfoTile label="气道" value={state.respSupport.airway} />
          <TextInfoTile label="呼吸机模式" value={state.respSupport.ventilatorMode ?? "未记录"} />
          <AbnormalValue metricName="VT" label="VT" value={state.respSupport.VT ?? "-"} unit="mL" caseId={state.caseId} compact />
          <AbnormalValue metricName="PEEP" label="PEEP" value={state.respSupport.PEEP ?? "-"} unit="cmH₂O" caseId={state.caseId} compact />
          <AbnormalValue metricName="FiO2" label="FiO₂" value={state.respSupport.FiO2 ?? "-"} unit="%" caseId={state.caseId} compact />
        </div>
      </InfoSection>

      <InfoSection icon={<HeartPulse className="h-5 w-5" />} title="循环状态与生命体征">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          <AbnormalValue metricName="HR" value={state.vitals.HR} previousValue={previousState.vitals.HR} caseId={state.caseId} compact />
          <TextInfoTile
            label="BP"
            value={typeof state.vitals.SBP === "number" && typeof state.vitals.DBP === "number" ? `${state.vitals.SBP}/${state.vitals.DBP} mmHg` : "未记录"}
            tone={bpTone(state.vitals.SBP, state.vitals.DBP)}
          />
          <AbnormalValue metricName="MAP" value={state.vitals.MAP} previousValue={previousState.vitals.MAP} caseId={state.caseId} compact />
          {typeof state.vitals.SpO2 === "number" ? <AbnormalValue metricName="SpO2" value={state.vitals.SpO2} previousValue={previousState.vitals.SpO2} caseId={state.caseId} compact /> : null}
          {typeof state.vitals.upperSpO2 === "number" ? <AbnormalValue metricName="upperSpO2" value={state.vitals.upperSpO2} previousValue={previousState.vitals.upperSpO2} caseId={state.caseId} compact /> : null}
          {typeof state.vitals.lowerSpO2 === "number" ? <AbnormalValue metricName="lowerSpO2" value={state.vitals.lowerSpO2} previousValue={previousState.vitals.lowerSpO2} caseId={state.caseId} compact /> : null}
          <AbnormalValue metricName="urineOutput" value={state.vitals.urineOutput} previousValue={previousState.vitals.urineOutput} caseId={state.caseId} compact />
          <AbnormalValue metricName="lactate" value={state.hemodynamics.lactate} previousValue={previousState.hemodynamics.lactate} caseId={state.caseId} compact />
          <TextInfoTile label="血管活性药" value={state.hemodynamics.vasoactiveSupport ?? "未记录"} span />
          <TextInfoTile label="末梢灌注" value={perfusionLabel(state.hemodynamics.peripheralPerfusion)} tone={state.hemodynamics.peripheralPerfusion === "poor" || state.hemodynamics.peripheralPerfusion === "cold" ? "warning" : "normal"} />
          <TextInfoTile label="下肢灌注" value={perfusionLabel(state.hemodynamics.lowerLimbPerfusion)} tone={state.hemodynamics.lowerLimbPerfusion === "poor" || state.hemodynamics.lowerLimbPerfusion === "ischemia" ? "warning" : "normal"} />
        </div>
      </InfoSection>

      <InfoSection icon={<Waves className="h-5 w-5" />} title="当前血气与氧供窗口">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          <AbnormalValue metricName="pH" value={state.abg.pH} previousValue={previousState.abg.pH} caseId={state.caseId} compact />
          <AbnormalValue metricName="PaO2" value={state.abg.PaO2} previousValue={previousState.abg.PaO2} caseId={state.caseId} compact />
          <AbnormalValue metricName="PaCO2" value={state.abg.PaCO2} previousValue={previousState.abg.PaCO2} caseId={state.caseId} compact />
          {typeof state.abg.HCO3 === "number" ? <AbnormalValue metricName="HCO3" value={state.abg.HCO3} previousValue={previousState.abg.HCO3} caseId={state.caseId} compact /> : null}
          {typeof state.abg.PF === "number" ? <AbnormalValue metricName="PF" value={state.abg.PF} previousValue={previousState.abg.PF} caseId={state.caseId} compact /> : null}
          {typeof state.abg.rightRadialPaO2 === "number" ? <AbnormalValue metricName="rightRadialPaO2" value={state.abg.rightRadialPaO2} previousValue={previousState.abg.rightRadialPaO2} caseId={state.caseId} compact /> : null}
          {typeof state.abg.lowerLimbPaO2 === "number" ? <AbnormalValue metricName="lowerLimbPaO2" value={state.abg.lowerLimbPaO2} previousValue={previousState.abg.lowerLimbPaO2} caseId={state.caseId} compact /> : null}
        </div>
      </InfoSection>

      <InfoSection icon={<Syringe className="h-5 w-5" />} title="辅助检查与 ECMO 状态">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
          {typeof state.hemodynamics.LVEF === "number" ? <AbnormalValue metricName="LVEF" value={state.hemodynamics.LVEF} previousValue={previousState.hemodynamics.LVEF} caseId={state.caseId} unit="%" compact /> : null}
          {typeof state.hemodynamics.pulsePressure === "number" ? <TextInfoTile label="脉压差" value={`${state.hemodynamics.pulsePressure} mmHg`} tone={state.hemodynamics.pulsePressure <= 10 ? "warning" : "normal"} /> : null}
          <TextInfoTile label="心输出状态" value={cardiacOutputLabel(state.hemodynamics.cardiacOutputLevel)} />
          <TextInfoTile label="混合区" value={mixingZoneLabel(state.regionPerfusion.mixingZone)} tone={state.regionPerfusion.mixingZone === "aortic_arch" ? "warning" : "normal"} />
          <TextInfoTile label="ECMO 模式" value={modeLabels[state.ecmo.mode]} tone={state.ecmo.mode === "NONE" ? "muted" : "normal"} />
          <TextInfoTile label="ECMO 流量" value={`${state.ecmo.flow.toFixed(1)} L/min`} />
          <TextInfoTile label="Sweep" value={`${(state.ecmo.sweep ?? 0).toFixed(1)} L/min`} />
          <TextInfoTile label="管路风险" value={cannulaRiskLabel(state.ecmo.cannulaRisk)} tone={state.ecmo.cannulaRisk && state.ecmo.cannulaRisk !== "none" ? "warning" : "normal"} />
        </div>
      </InfoSection>
    </section>
  );
}

function InfoSection({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-[0_12px_28px_rgba(30,96,190,0.07)]">
      <div className="mb-2.5 flex items-center gap-2 text-blue-900">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-700">{icon}</span>
        <h2 className="text-base font-black">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TextInfoTile({ label, value, tone = "normal", span = false }: { label: string; value: MetricValues[string] | undefined; tone?: "normal" | "warning" | "danger" | "muted"; span?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-xl border px-2.5 py-2 shadow-sm",
        span && "col-span-2",
        tone === "normal" && "border-blue-100 bg-white",
        tone === "warning" && "border-orange-200 bg-orange-50",
        tone === "danger" && "border-red-200 bg-red-50",
        tone === "muted" && "border-slate-200 bg-slate-50"
      )}
    >
      <p className={cn("text-xs font-bold uppercase tracking-[0.12em]", tone === "danger" ? "text-red-700" : tone === "warning" ? "text-orange-700" : "text-blue-700/65")}>{label}</p>
      <p className={cn("mt-1 text-sm font-bold leading-5", tone === "danger" ? "text-red-800" : tone === "warning" ? "text-orange-900" : "text-blue-950")}>{String(value ?? "未记录")}</p>
    </div>
  );
}

function bpTone(sbp?: number, dbp?: number) {
  if (typeof sbp !== "number" || typeof dbp !== "number") return "normal";
  if (sbp < 80 || dbp < 45) return "danger";
  if (sbp < 90 || dbp < 55 || sbp > 160) return "warning";
  return "normal";
}

function cardiacOutputLabel(value?: string) {
  if (!value) return "未记录";
  const labels: Record<string, string> = {
    normal: "正常",
    low: "偏低",
    recovering: "恢复中",
    poor: "差"
  };
  return labels[value] ?? value;
}

function cannulaRiskLabel(value?: string) {
  if (!value || value === "none") return "未见明确置管风险";
  const labels: Record<string, string> = {
    bleeding: "出血风险",
    limb_ischemia: "肢体缺血风险",
    malposition: "位置异常风险"
  };
  return labels[value] ?? value;
}

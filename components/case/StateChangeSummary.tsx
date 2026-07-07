"use client";

import { ArrowRight, CheckCircle2, FileWarning, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import type { ActionOption, EndCondition, PatientState, SimulationActionResult } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";
import { statusLabel, statusPillClass } from "@/components/case/caseSimulationUtils";

interface StateChangeSummaryProps {
  option: ActionOption;
  result: SimulationActionResult;
  currentState: PatientState;
  onContinue: () => void;
}

export function StateChangeSummary({ option, result, currentState, onContinue }: StateChangeSummaryProps) {
  const isFinal = result.endCondition.type !== "continue";
  const Icon = option.isCorrect ? CheckCircle2 : XCircle;

  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(30,96,190,0.14)] sm:p-6">
      <div className="flex items-start gap-3">
        <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border", option.isCorrect ? "border-blue-100 bg-blue-50 text-blue-700" : "border-orange-200 bg-orange-50 text-orange-700")}>
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700/65">抢救现场变化</p>
          <h2 className="mt-1 text-2xl font-black text-blue-950">{option.isCorrect ? "判断有效，患者进入下一轮复评" : "判断偏离，患者状态发生不良变化"}</h2>
          <p className="mt-2 text-sm leading-6 text-blue-900/75">你选择了：{option.label}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <SummaryBlock title="系统反馈" tone={option.isCorrect ? "info" : "warning"}>
          <p>{option.feedback}</p>
        </SummaryBlock>
        <SummaryBlock title="当前状态" tone={currentState.status === "critical" || currentState.status === "near_death" || currentState.status === "death" ? "danger" : "info"}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded-full border px-3 py-1 text-sm font-bold", statusPillClass(currentState.status))}>状态：{statusLabel(currentState.status)}</span>
            <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-bold text-blue-800">得分：{currentState.score}</span>
            <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-sm font-bold text-blue-800">时间：{currentState.elapsedMinutes} min</span>
          </div>
        </SummaryBlock>
      </div>

      <SummaryBlock title="生理变化" className="mt-4">
        {result.effect.changedMetrics.length ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {result.effect.changedMetrics.map((item) => (
              <div key={item} className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-950">
                {item}
              </div>
            ))}
          </div>
        ) : (
          <p>生命体征暂无明显数值跳变，但仍需结合趋势继续观察。</p>
        )}
      </SummaryBlock>

      <SummaryBlock title="风险提示" className="mt-4" tone="warning">
        <div className="flex flex-wrap gap-2">
          {result.effect.riskFlags.slice(-8).map((flag) => (
            <span key={flag} className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-bold text-orange-800">
              {flag}
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm leading-6">{result.event}</p>
      </SummaryBlock>

      {isFinal ? <EndingNotice ending={result.endCondition} /> : null}

      <button type="button" className="primary-button mt-5 w-full py-3 text-base" onClick={onContinue}>
        {isFinal ? "查看结局复盘" : "查看当前病情"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </section>
  );
}

function SummaryBlock({ title, children, tone = "info", className }: { title: string; children: ReactNode; tone?: "info" | "warning" | "danger"; className?: string }) {
  return (
    <div className={cn("rounded-2xl border p-4 text-sm leading-6", tone === "info" && "border-blue-100 bg-blue-50 text-blue-900", tone === "warning" && "border-orange-200 bg-orange-50 text-orange-900", tone === "danger" && "border-red-200 bg-red-50 text-red-800", className)}>
      <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] opacity-70">{title}</p>
      {children}
    </div>
  );
}

function EndingNotice({ ending }: { ending: EndCondition }) {
  return (
    <div className={cn("mt-4 rounded-2xl border p-4 text-sm leading-6", ending.type === "success" ? "border-teal-200 bg-teal-50 text-teal-800" : ending.type === "death" ? "border-red-200 bg-red-50 text-red-800" : "border-orange-200 bg-orange-50 text-orange-900")}>
      <div className="flex gap-2">
        <FileWarning className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <span className="font-bold">{ending.title}：</span>
          {ending.description}
        </p>
      </div>
    </div>
  );
}

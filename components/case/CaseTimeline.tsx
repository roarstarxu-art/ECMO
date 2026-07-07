"use client";

import { CheckCircle2, CircleDot, XCircle } from "lucide-react";
import type { PatientState, SimulationCase } from "@/lib/simulationTypes";
import type { DecisionHistoryItem } from "@/components/case/CaseSimulationPage";
import { cn } from "@/lib/utils";
import { statusLabel } from "@/components/case/caseSimulationUtils";

interface CaseTimelineProps {
  simulationCase: SimulationCase;
  currentNodeId: string;
  state: PatientState;
  decisionHistory: DecisionHistoryItem[];
}

type TimelineTone = "start" | "current" | "correct" | "wrong" | "danger";

export function CaseTimeline({ simulationCase, currentNodeId, state, decisionHistory }: CaseTimelineProps) {
  const currentNode = simulationCase.nodes.find((node) => node.id === currentNodeId);
  const items = [
    {
      id: "start",
      index: 1,
      title: "初始评估",
      subtitle: "病例开始",
      time: "0 min",
      status: statusLabel(decisionHistory[0]?.status ?? "initial"),
      tone: "start" as TimelineTone
    },
    ...decisionHistory.map((item, index) => ({
      id: `${item.nodeId}-${index}`,
      index: index + 2,
      title: shortTitle(item.question),
      subtitle: item.optionLabel,
      time: `${item.elapsedMinutes} min`,
      status: statusLabel(item.status),
      tone: getTone(item.isCorrect, item.status)
    })),
    {
      id: `current-${currentNodeId}`,
      index: decisionHistory.length + 2,
      title: currentNode ? shortTitle(currentNode.question) : "当前节点",
      subtitle: "等待决策",
      time: `${state.elapsedMinutes} min`,
      status: statusLabel(state.status),
      tone: "current" as TimelineTone
    }
  ];

  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700/60">Timeline</p>
          <h2 className="text-base font-black text-blue-950">动态时间轴</h2>
        </div>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-black text-blue-800">{state.elapsedMinutes} min</span>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="relative flex min-w-max items-stretch gap-3 px-1 pt-2">
          <div className="absolute left-5 right-5 top-[1.55rem] h-0.5 bg-blue-100" />
          {items.map((item) => (
            <div key={item.id} className="relative z-10 w-40 shrink-0">
              <div className="flex items-center gap-2">
                <span className={cn("flex h-7 w-7 items-center justify-center rounded-full border-4 border-white shadow-sm", dotClass(item.tone))}>
                  {item.tone === "wrong" || item.tone === "danger" ? <XCircle className="h-3.5 w-3.5" /> : item.tone === "correct" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleDot className="h-3.5 w-3.5" />}
                </span>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-black text-blue-800">节点 {String(item.index).padStart(2, "0")}</span>
              </div>
              <div className={cn("mt-2 rounded-xl border px-2.5 py-2", cardClass(item.tone))}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black text-blue-700/65">{item.time}</span>
                  <span className="text-[11px] font-black">{item.status}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs font-black leading-4 text-blue-950">{item.title}</p>
                <p className="mt-1 line-clamp-1 text-[11px] font-semibold text-blue-900/58">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function shortTitle(question: string) {
  return question.replace(/\s+/g, "").slice(0, 22);
}

function getTone(isCorrect: boolean, status: PatientState["status"]): TimelineTone {
  if (status === "death" || status === "near_death" || status === "critical") return "danger";
  return isCorrect ? "correct" : "wrong";
}

function dotClass(tone: TimelineTone) {
  if (tone === "correct") return "bg-teal-500 text-white";
  if (tone === "wrong") return "bg-orange-500 text-white";
  if (tone === "danger") return "bg-red-700 text-white";
  if (tone === "current") return "bg-blue-700 text-white ring-4 ring-blue-100";
  return "bg-blue-100 text-blue-700";
}

function cardClass(tone: TimelineTone) {
  if (tone === "correct") return "border-teal-200 bg-teal-50";
  if (tone === "wrong") return "border-orange-200 bg-orange-50";
  if (tone === "danger") return "border-red-200 bg-red-50";
  if (tone === "current") return "border-blue-300 bg-blue-50 shadow-[0_10px_26px_rgba(37,99,235,0.12)]";
  return "border-blue-100 bg-blue-50/60";
}

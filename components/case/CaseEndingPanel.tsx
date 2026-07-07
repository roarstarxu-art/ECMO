"use client";

import Link from "next/link";
import { RotateCcw, Rows3, Trophy } from "lucide-react";
import type { EndCondition, PatientState, SimulationCase, SimulationPathItem } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";
import { statusLabel } from "@/components/case/caseSimulationUtils";

interface CaseEndingPanelProps {
  simulationCase: SimulationCase;
  ending: EndCondition;
  finalState: PatientState;
  path: SimulationPathItem[];
  onRestart: () => void;
}

export function CaseEndingPanel({ simulationCase, ending, finalState, path, onRestart }: CaseEndingPanelProps) {
  const wrongItems = path.filter((item) => !item.isCorrect);

  return (
    <main className="page-shell">
      <div className="content-wrap">
        <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_24px_70px_rgba(30,96,190,0.14)] sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <span className={cn("inline-flex rounded-full border px-3 py-1 text-sm font-bold", ending.type === "success" ? "border-teal-200 bg-teal-50 text-teal-800" : ending.type === "death" ? "border-red-200 bg-red-50 text-red-800" : "border-orange-200 bg-orange-50 text-orange-900")}>
                {ending.grade}
              </span>
              <h1 className="mt-4 text-3xl font-black text-blue-950">{ending.title}</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-blue-900/75">{ending.description}</p>
            </div>
            <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5 text-center shadow-sm">
              <p className="text-sm font-bold text-blue-800/70">最终得分</p>
              <p className="mt-2 text-5xl font-black tabular-nums text-blue-950">{finalState.score}</p>
              <p className="mt-1 text-xs text-blue-700/65">最终状态：{statusLabel(finalState.status)}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-sm lg:col-span-2">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Rows3 className="h-4 w-4" />
                <h2 className="font-black text-blue-950">决策路径与生理变化</h2>
              </div>
              <div className="space-y-3">
                {path.map((item, index) => (
                  <div key={`${item.nodeId}-${index}`} className="rounded-2xl border border-blue-100 bg-blue-50/65 p-3">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="font-bold text-blue-700/70">{item.nodeId}</span>
                      <span className={cn("rounded-full border px-2 py-0.5 text-xs font-bold", item.isCorrect ? "border-teal-200 bg-teal-50 text-teal-800" : "border-orange-200 bg-orange-50 text-orange-900")}>{item.isCorrect ? "正确" : "需复盘"}</span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-blue-950">{item.question}</p>
                    <p className="mt-1 text-sm text-blue-800/75">选择：{item.selectedKey}. {item.selectedLabel}</p>
                    <p className="mt-2 text-sm leading-6 text-blue-900/75">{item.event}</p>
                  </div>
                ))}
                {!path.length ? <p className="text-sm text-blue-800/65">本次未产生决策节点记录。</p> : null}
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-blue-800">
                  <Trophy className="h-4 w-4" />
                  <h2 className="font-black text-blue-950">核心复盘点</h2>
                </div>
                <ul className="space-y-2 text-sm leading-6 text-blue-900/75">
                  {ending.coreMemory.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-sm">
                <h2 className="font-black text-blue-950">错误节点总结</h2>
                {wrongItems.length ? (
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-blue-900/75">
                    {wrongItems.map((item) => (
                      <li key={`${item.nodeId}-${item.selectedKey}`}>- {item.nodeId}：{item.selectedLabel}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-blue-800/65">本次没有错误节点。</p>
                )}
              </div>
            </aside>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="primary-button" onClick={onRestart}>
              <RotateCcw className="h-4 w-4" />
              重新训练
            </button>
            <Link href="/cases" className="secondary-button">
              返回病例列表
            </Link>
            <Link href="/records" className="secondary-button">
              查看训练记录
            </Link>
          </div>
          <p className="mt-4 text-sm text-blue-700/60">病例：{simulationCase.title}。本系统用于护理教学模拟，不替代临床决策。</p>
        </section>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { RotateCcw, Rows3, Trophy } from "lucide-react";
import type { EndCondition, PatientState, SimulationCase, SimulationPathItem } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";

interface SimulationTrainingSummaryProps {
  simulationCase: SimulationCase;
  ending: EndCondition;
  finalState: PatientState;
  path: SimulationPathItem[];
  onRestart: () => void;
}

export function SimulationTrainingSummary({ simulationCase, ending, finalState, path, onRestart }: SimulationTrainingSummaryProps) {
  const wrongItems = path.filter((item) => !item.isCorrect);

  return (
    <main className="page-shell">
      <div className="content-wrap">
        <section className="glass-panel rounded-lg p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className={cn("inline-flex rounded-md border px-3 py-1 text-sm", ending.type === "success" ? "success-band" : ending.type === "death" ? "danger-band" : "warning-band")}>
                {ending.grade}
              </p>
              <h1 className="mt-4 text-3xl font-semibold text-blue-950">{ending.title}</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-blue-900/75">{ending.description}</p>
            </div>
            <div className="rounded-lg border border-blue-100 bg-white p-5 text-center shadow-sm">
              <p className="text-sm text-blue-800/65">最终得分</p>
              <p className="mt-2 text-5xl font-semibold tabular-nums text-blue-950">{finalState.score}</p>
              <p className="mt-1 text-xs text-blue-700/60">最终状态：{statusLabel(finalState.status)}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm lg:col-span-2">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Rows3 className="h-4 w-4" />
                <h2 className="font-semibold">决策路径与事件日志</h2>
              </div>
              <div className="space-y-3">
                {path.map((item, index) => (
                  <div key={`${item.nodeId}-${index}`} className="rounded-md border border-blue-100 bg-blue-50/50 p-3">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-blue-700/65">{item.nodeId}</span>
                      <span className={cn("rounded-md border px-2 py-0.5 text-xs", item.isCorrect ? "success-band" : "warning-band")}>{item.isCorrect ? "正确" : "需纠正"}</span>
                    </div>
                    <p className="mt-2 text-sm text-blue-950">{item.question}</p>
                    <p className="mt-1 text-sm text-blue-800/70">选择：{item.selectedKey}. {item.selectedLabel}</p>
                    <p className="mt-2 text-sm leading-6 text-blue-900/75">{item.event}</p>
                  </div>
                ))}
                {!path.length ? <p className="text-sm text-blue-800/65">本次未产生决策节点记录。</p> : null}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                <h2 className="font-semibold text-blue-950">完整事件日志</h2>
                <div className="mt-3 max-h-72 space-y-2 overflow-auto pr-1 text-sm leading-6 text-blue-900/75">
                  {finalState.eventLog.map((event, index) => (
                    <p key={`${event}-${index}`} className="rounded-md bg-blue-50 px-3 py-2">
                      {event}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-blue-800">
                  <Trophy className="h-4 w-4" />
                  <h2 className="font-semibold">关键复盘点</h2>
                </div>
                <ul className="space-y-2 text-sm leading-6 text-blue-900/75">
                  {ending.coreMemory.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                <h2 className="font-semibold text-blue-950">错误节点总结</h2>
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
            </div>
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

function statusLabel(status: PatientState["status"]) {
  const labels: Record<PatientState["status"], string> = {
    initial: "待评估",
    stable: "稳定",
    watch: "观察",
    worsening: "恶化",
    critical: "危重",
    near_death: "濒危",
    death: "抢救失败",
    success: "通过"
  };
  return labels[status];
}

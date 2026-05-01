"use client";

import Link from "next/link";
import { RotateCcw, Rows3, Trophy } from "lucide-react";
import type { CaseConfig, CaseEnding, DecisionPathItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TrainingSummaryProps {
  caseConfig: CaseConfig;
  ending: CaseEnding;
  path: DecisionPathItem[];
  score: number;
  passed: boolean;
  onRestart: () => void;
}

export function TrainingSummary({ caseConfig, ending, path, score, passed, onRestart }: TrainingSummaryProps) {
  const wrongItems = path.filter((item) => !item.isCorrect);

  return (
    <main className="page-shell">
      <div className="content-wrap">
        <section className="glass-panel rounded-lg p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className={cn("inline-flex rounded-md border px-3 py-1 text-sm", passed ? "success-band" : ending.type === "death" ? "danger-band" : "warning-band")}>
                {passed ? "通过" : ending.type === "death" ? "死亡结局" : "未通过"}
              </p>
              <h1 className="mt-4 text-3xl font-semibold text-blue-950">{ending.title}</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-blue-900/75">{ending.description}</p>
            </div>
            <div className="rounded-lg border border-blue-100 bg-white p-5 text-center shadow-sm">
              <p className="text-sm text-blue-800/65">本次得分</p>
              <p className="mt-2 text-5xl font-semibold tabular-nums text-blue-950">{score}</p>
              <p className="mt-1 text-xs text-blue-700/60">满分 100</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm lg:col-span-2">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <Rows3 className="h-4 w-4" />
                <h2 className="font-semibold">你的决策路径</h2>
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
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-blue-800">
                  <Trophy className="h-4 w-4" />
                  <h2 className="font-semibold">核心记忆点</h2>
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
          <p className="mt-4 text-sm text-blue-700/60">病例：{caseConfig.title}</p>
        </section>
      </div>
    </main>
  );
}

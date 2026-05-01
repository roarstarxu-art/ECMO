"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, ClipboardList, RotateCcw, Trash2 } from "lucide-react";
import { getAllCases } from "@/lib/caseEngine";
import { clearTrainingRecords, getTrainingRecords } from "@/lib/storage";
import type { TrainingRecord } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";

export function RecordsDashboard() {
  const [records, setRecords] = useState<TrainingRecord[]>([]);

  useEffect(() => {
    setRecords(getTrainingRecords());
  }, []);

  const stats = useMemo(() => {
    const attempts = records.length;
    const passed = records.filter((item) => item.passed).length;
    const avgScore = attempts ? Math.round(records.reduce((sum, item) => sum + item.score, 0) / attempts) : 0;
    const errorMap = new Map<string, number>();
    records.forEach((record) => {
      record.errors.forEach((error) => errorMap.set(error, (errorMap.get(error) ?? 0) + 1));
    });
    return {
      attempts,
      passed,
      avgScore,
      topErrors: [...errorMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
    };
  }, [records]);

  const cases = getAllCases();

  const handleClear = () => {
    clearTrainingRecords();
    setRecords([]);
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard title="完成次数" value={stats.attempts} caption="本机训练记录" />
        <StatCard title="通过次数" value={stats.passed} caption="成功结局且得分达标" />
        <StatCard title="平均分" value={stats.avgScore} caption="最近 80 条记录" />
      </section>

      <section className="glass-panel rounded-lg p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Local Records</p>
            <h1 className="mt-1 text-3xl font-semibold text-blue-950">我的训练记录</h1>
          </div>
          <button type="button" className="secondary-button" onClick={handleClear} disabled={!records.length}>
            <Trash2 className="h-4 w-4" />
            清空记录
          </button>
        </div>

        {records.length ? (
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-3">
              {cases.map((caseConfig) => {
                const caseRecords = records.filter((item) => item.caseId === caseConfig.case_id);
                const best = caseRecords.length ? Math.max(...caseRecords.map((item) => item.score)) : 0;
                const pass = caseRecords.some((item) => item.passed);
                return (
                  <div key={caseConfig.case_id} className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-semibold text-blue-950">{caseConfig.title}</h2>
                        <p className="mt-1 text-sm text-blue-800/65">训练 {caseRecords.length} 次，最高分 {best}</p>
                      </div>
                      <span className={cn("rounded-md border px-2 py-1 text-xs", pass ? "success-band" : "warning-band")}>{pass ? "已通过" : "待通过"}</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-blue-50">
                      <div className="h-full rounded-full bg-blue-600" style={{ width: `${best}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <BarChart3 className="h-4 w-4" />
                <h2 className="font-semibold">错误高发节点</h2>
              </div>
              {stats.topErrors.length ? (
                <div className="space-y-3">
                  {stats.topErrors.map(([label, count]) => {
                    const width = Math.min(100, count * 28);
                    return (
                      <div key={label}>
                        <div className="mb-1 flex justify-between gap-3 text-sm">
                          <span className="text-blue-900">{label}</span>
                          <span className="text-blue-700/60">{count} 次</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-orange-50">
                          <div className="h-full rounded-full bg-orange-400" style={{ width: `${width}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-blue-800/65">暂无错误节点记录。</p>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-blue-100 bg-white p-8 text-center shadow-sm">
            <ClipboardList className="mx-auto h-10 w-10 text-blue-700" />
            <h2 className="mt-4 text-xl font-semibold text-blue-950">还没有训练记录</h2>
            <p className="mt-2 text-sm text-blue-800/65">完成任意病例后，这里会显示得分、通过情况和错误高发节点。</p>
            <Link href="/cases" className="primary-button mt-5">
              开始第一例训练
            </Link>
          </div>
        )}
      </section>

      {records.length ? (
        <section className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-semibold text-blue-950">最近训练</h2>
          <div className="mt-4 overflow-hidden rounded-lg border border-blue-100">
            <div className="grid grid-cols-[1.4fr_0.5fr_0.5fr_0.9fr] bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800">
              <span>病例</span>
              <span>得分</span>
              <span>结果</span>
              <span>时间</span>
            </div>
            {records.slice(0, 10).map((record) => (
              <div key={record.id} className="grid grid-cols-[1.4fr_0.5fr_0.5fr_0.9fr] border-t border-blue-100 px-3 py-3 text-sm text-blue-900">
                <span className="truncate pr-2">{record.caseTitle}</span>
                <span>{record.score}</span>
                <span className={record.passed ? "font-semibold text-teal-700" : "font-semibold text-orange-700"}>{record.passed ? "通过" : "未通过"}</span>
                <span className="truncate">{formatDateTime(record.completedAt)}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function StatCard({ title, value, caption }: { title: string; value: number; caption: string }) {
  return (
    <div className="glass-panel rounded-lg p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-blue-800/65">{title}</p>
        <RotateCcw className="h-4 w-4 text-blue-700" />
      </div>
      <p className="text-4xl font-semibold tabular-nums text-blue-950">{value}</p>
      <p className="mt-2 text-sm text-blue-700/60">{caption}</p>
    </div>
  );
}

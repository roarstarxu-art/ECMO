"use client";

import type { AnimationState } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MonitorWaveProps {
  state: AnimationState;
}

export function MonitorWave({ state }: MonitorWaveProps) {
  const danger = state === "death" || state === "critical" || state === "upper_body_hypoxia_worsening" || state === "circulatory_failure_worsening";
  const warning = state === "respiratory_failure_worsening" || state === "differential_hypoxia";
  const flatline = state === "death";
  const stroke = danger ? "#ef4444" : warning ? "#f59e0b" : "#2dd4bf";
  const path = flatline
    ? "M0 72 H340"
    : danger
      ? "M0 72 H22 L30 42 L38 106 L50 68 H70 L78 54 L86 88 L96 72 H116 L124 24 L132 118 L144 70 H170 L178 56 L188 86 L200 72 H224 L232 32 L240 112 L252 70 H340"
      : "M0 72 H28 L34 58 L42 88 L54 70 H90 L98 48 L106 94 L118 70 H170 L178 58 L188 86 L200 70 H246 L254 50 L262 92 L274 70 H340";

  return (
    <section className="glass-panel rounded-lg p-3">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-blue-700/70">Monitor</p>
          <h2 className="text-base font-semibold text-blue-950">监护波形</h2>
        </div>
        <span
          className={cn(
            "rounded-md border px-2 py-1 text-xs",
            danger && "border-red-200 bg-red-50 text-red-700",
            warning && !danger && "border-orange-200 bg-orange-50 text-orange-700",
            !danger && !warning && "border-teal-200 bg-teal-50 text-teal-700"
          )}
        >
          {flatline ? "无有效波形" : danger ? "高危报警" : warning ? "异常趋势" : "连续监测"}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-md border border-cyan-200/10 bg-slate-950/50">
        <svg viewBox="0 0 340 140" className="h-20 w-full">
          <defs>
            <pattern id="monitor-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="340" height="140" fill="url(#monitor-grid)" />
          <path d={path} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={flatline ? "" : "monitor-trace"} />
          {danger && !flatline ? <circle cx="300" cy="28" r="6" fill="#ef4444" className="animate-pulse" /> : null}
          {flatline ? <text x="172" y="54" textAnchor="middle" fill="#ef4444" fontSize="13" fontWeight="700">抢救失败 / 死亡结局</text> : null}
        </svg>
      </div>
    </section>
  );
}

"use client";

import { Activity, Droplets, HeartPulse, ThermometerSun } from "lucide-react";
import type { AnimationState, MetricValues } from "@/lib/types";
import type { MonitorTrend, PatientStatus } from "@/lib/simulationTypes";
import { metricLabels, metricUnits } from "@/lib/animationStates";
import { isNumberLike } from "@/lib/utils";
import { AnimatedNumber } from "@/components/AnimatedNumber";

const importantMetrics = ["HR", "MAP", "SpO2", "upperSpO2", "lowerSpO2", "urineOutput", "lactate", "ecmoMode", "ecmoFlow", "sweep", "pulsePressure"];

const iconMap = {
  HR: HeartPulse,
  MAP: Activity,
  SpO2: Droplets,
  upperSpO2: Droplets,
  lowerSpO2: Droplets,
  rightHandSpO2: Droplets,
  leftLegSpO2: Droplets,
  urine: ThermometerSun,
  urineOutput: ThermometerSun,
  lactate: Activity,
  ecmoMode: Activity,
  ecmoFlow: Activity,
  sweep: Activity,
  pulsePressure: Activity
};

interface VitalSignsPanelProps {
  vitals: MetricValues;
  state?: AnimationState;
  patientStatus?: PatientStatus;
  trend?: MonitorTrend;
}

export function VitalSignsPanel({ vitals, state = "idle", patientStatus, trend = {} }: VitalSignsPanelProps) {
  const entries = Object.entries(vitals).sort(([a], [b]) => {
    const ai = importantMetrics.indexOf(a);
    const bi = importantMetrics.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  const danger = patientStatus === "death" || patientStatus === "near_death" || patientStatus === "critical" || state === "death" || state === "critical" || state === "upper_body_hypoxia_worsening" || state === "circulatory_failure_worsening";
  const warning = patientStatus === "worsening" || state === "respiratory_failure_worsening" || state === "differential_hypoxia";
  const stroke = danger ? "#ef4444" : warning ? "#f59e0b" : "#35e1b9";
  const path =
    state === "death"
      ? "M0 70 H360"
      : danger
        ? "M0 72 H24 L32 38 L40 108 L52 68 H76 L86 52 L94 88 L108 72 H128 L138 22 L148 120 L162 70 H190 L202 54 L212 88 L226 72 H250 L260 30 L270 116 L286 70 H360"
        : "M0 72 H30 L38 56 L48 88 L62 70 H102 L112 42 L122 98 L138 70 H190 L202 56 L214 88 L230 70 H278 L288 48 L298 94 L314 70 H360";

  return (
    <section className="overflow-hidden rounded-2xl border border-blue-100 bg-[#edf4ff] shadow-[0_18px_48px_rgba(30,96,190,0.14)]">
      <div className="flex items-center justify-between border-b border-blue-100 bg-white px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Bedside Monitor</p>
          <h2 className="text-lg font-bold text-blue-950">心电监护与生命体征</h2>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${danger ? "bg-red-50 text-red-700" : warning ? "bg-orange-50 text-orange-700" : "bg-teal-50 text-teal-700"}`}>
          {patientStatus === "death" ? "抢救失败" : danger ? "高危报警" : warning ? "异常趋势" : "连续监测"}
        </span>
      </div>

      <div className="grid gap-3 p-3 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-xl border border-slate-700 bg-slate-950 p-3 shadow-inner">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-[0.18em] text-cyan-200">ECG</span>
            <span className={danger ? "text-red-300" : warning ? "text-orange-300" : "text-teal-300"}>{danger ? "Alarm" : warning ? "Trend" : "Stable"}</span>
          </div>
          <svg viewBox="0 0 360 140" className="h-28 w-full">
            <defs>
              <pattern id="monitor-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,0.08)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="360" height="140" fill="url(#monitor-grid)" />
            <path d={path} fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className={state === "death" ? "" : "monitor-trace"} />
            {danger && state !== "death" ? <circle cx="324" cy="26" r="6" fill="#ef4444" className="animate-pulse" /> : null}
            {patientStatus === "death" || state === "death" ? <text x="180" y="52" textAnchor="middle" fill="#ef4444" fontSize="13" fontWeight="700">抢救失败 / 死亡结局</text> : null}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {entries.map(([key, value]) => {
            const Icon = iconMap[key as keyof typeof iconMap] ?? Activity;
            const precision = key === "lactate" ? 1 : 0;
            return (
              <div key={key} className="rounded-xl border border-blue-100 bg-white px-3 py-2 shadow-sm">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-blue-700/70">
                  <Icon className="h-3.5 w-3.5 text-blue-700" />
                  {metricLabels[key] ?? key}
                  <TrendMark value={trend[key]} />
                </div>
                <div className="flex items-end gap-1">
                  <span className="text-2xl font-black tabular-nums text-blue-950">
                    {isNumberLike(value) ? <AnimatedNumber value={value} precision={precision} /> : value}
                  </span>
                  <span className="pb-1 text-xs text-blue-700/65">{metricUnits[key]}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrendMark({ value }: { value?: "up" | "down" | "stable" }) {
  if (!value || value === "stable") return <span className="text-blue-300">→</span>;
  return <span className={value === "up" ? "text-orange-500" : "text-teal-600"}>{value === "up" ? "↑" : "↓"}</span>;
}

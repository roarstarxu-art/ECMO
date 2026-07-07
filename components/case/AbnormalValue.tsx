"use client";

import { AlertTriangle, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { metricLabels, metricUnits } from "@/lib/animationStates";
import { cn, isNumberLike } from "@/lib/utils";

export type AbnormalLevel = "normal" | "warning" | "critical";
type TrendTone = "improve" | "worsen" | "neutral";

interface AbnormalValueProps {
  metricName: string;
  label?: string;
  value: number | string | undefined;
  previousValue?: number | string | undefined;
  unit?: string;
  caseId: string;
  compact?: boolean;
}

export function AbnormalValue({ metricName, label, value, previousValue, unit, caseId, compact = false }: AbnormalValueProps) {
  const level = getAbnormalLevel(metricName, value, caseId);
  const trend = getTrend(metricName, previousValue, value);
  const Unit = unit ?? metricUnits[metricName] ?? "";
  const precision = getPrecision(metricName);
  const TrendIcon = trend.direction === "up" ? TrendingUp : trend.direction === "down" ? TrendingDown : Minus;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border px-2.5 py-2 shadow-sm transition",
        compact ? "min-h-[64px]" : "min-h-[78px]",
        level === "normal" && "border-blue-100 bg-white text-blue-950",
        level === "warning" && "border-orange-200 bg-orange-50 text-orange-900",
        level === "critical" && "border-red-200 bg-red-50 text-red-800 shadow-[0_0_0_1px_rgba(239,68,68,0.08),0_12px_30px_rgba(239,68,68,0.12)]"
      )}
    >
      {level === "critical" ? (
        <span className="absolute right-3 top-3 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
        </span>
      ) : null}
      <div className="flex items-center justify-between gap-3">
        <p className={cn("text-xs font-bold uppercase tracking-[0.12em]", level === "normal" ? "text-blue-700/65" : level === "warning" ? "text-orange-700" : "text-red-700")}>
          {label ?? metricLabels[metricName] ?? metricName}
        </p>
        {level !== "normal" ? <AlertTriangle className={cn("h-4 w-4 shrink-0", level === "critical" ? "text-red-600" : "text-orange-600")} /> : null}
      </div>
      <div className="mt-2 flex items-end gap-1.5">
        <p className={cn("font-black tabular-nums", compact ? "text-xl" : "text-2xl")}>
          {isNumberLike(value) ? <AnimatedNumber value={value} precision={precision} /> : value ?? "-"}
        </p>
        {Unit ? <span className="pb-0.5 text-xs font-semibold opacity-70">{Unit}</span> : null}
      </div>
      {trend.direction !== "stable" ? (
        <p className={cn("mt-1 inline-flex items-center gap-1 text-xs font-semibold", trend.tone === "improve" && "text-teal-700", trend.tone === "worsen" && "text-red-700", trend.tone === "neutral" && "text-blue-700")}>
          <TrendIcon className="h-3.5 w-3.5" />
          {trend.label}
        </p>
      ) : (
        <p className="mt-1 text-xs font-semibold text-blue-700/45">趋势稳定</p>
      )}
    </div>
  );
}

export function getAbnormalLevel(metricName: string, value: unknown, _caseId?: string): AbnormalLevel {
  if (!isNumberLike(value)) return "normal";

  switch (metricName) {
    case "HR":
      if (value > 130 || value < 50) return "critical";
      if (value > 100 || value < 60) return "warning";
      return "normal";
    case "MAP":
      if (value < 55) return "critical";
      if (value < 65 || value > 100) return "warning";
      return "normal";
    case "SpO2":
    case "upperSpO2":
    case "lowerSpO2":
      if (value < 85) return "critical";
      if (value < 92) return "warning";
      return "normal";
    case "PaO2":
    case "rightRadialPaO2":
      if (value < 55) return "critical";
      if (value < 70) return "warning";
      return "normal";
    case "PaCO2":
      if (value > 65) return "critical";
      if (value > 50 || value < 35) return "warning";
      return "normal";
    case "pH":
      if (value < 7.2) return "critical";
      if (value < 7.35 || value > 7.5) return "warning";
      return "normal";
    case "lactate":
      if (value > 4) return "critical";
      if (value >= 2) return "warning";
      return "normal";
    case "urineOutput":
      if (value < 10) return "critical";
      if (value < 30) return "warning";
      return "normal";
    case "LVEF":
      if (value < 30) return "critical";
      if (value < 50) return "warning";
      return "normal";
    case "PF":
      if (value < 80) return "critical";
      if (value < 150) return "warning";
      return "normal";
    default:
      return "normal";
  }
}

export function getPrecision(metricName: string) {
  if (metricName === "pH") return 2;
  if (metricName === "lactate" || metricName === "ecmoFlow" || metricName === "sweep") return 1;
  return 0;
}

function getTrend(metricName: string, previousValue: unknown, value: unknown): { direction: "up" | "down" | "stable"; tone: TrendTone; label: string } {
  if (!isNumberLike(previousValue) || !isNumberLike(value)) {
    return { direction: "stable", tone: "neutral", label: "趋势稳定" };
  }
  const diff = value - previousValue;
  const threshold = metricName === "pH" || metricName === "lactate" ? 0.04 : 0.2;
  if (Math.abs(diff) <= threshold) return { direction: "stable", tone: "neutral", label: "趋势稳定" };

  const direction = diff > 0 ? "up" : "down";
  return {
    direction,
    tone: interpretTrend(metricName, previousValue, value),
    label: `${diff > 0 ? "上升" : "下降"} ${formatDiff(metricName, Math.abs(diff))}`
  };
}

function interpretTrend(metricName: string, previous: number, current: number): TrendTone {
  if (metricName === "PaCO2" || metricName === "lactate" || metricName === "HR") {
    return current > previous ? "worsen" : "improve";
  }
  if (metricName === "pH") {
    return Math.abs(current - 7.4) < Math.abs(previous - 7.4) ? "improve" : "worsen";
  }
  if (["MAP", "SpO2", "upperSpO2", "lowerSpO2", "PaO2", "rightRadialPaO2", "urineOutput", "LVEF", "PF"].includes(metricName)) {
    return current > previous ? "improve" : "worsen";
  }
  return "neutral";
}

function formatDiff(metricName: string, value: number) {
  const precision = getPrecision(metricName);
  return value.toFixed(precision);
}

"use client";

import { FlaskConical } from "lucide-react";
import type { MetricValues } from "@/lib/types";
import type { MonitorTrend } from "@/lib/simulationTypes";
import { metricLabels, metricUnits } from "@/lib/animationStates";
import { isNumberLike } from "@/lib/utils";
import { AnimatedNumber } from "@/components/AnimatedNumber";

interface ABGPanelProps {
  abg: MetricValues;
  trend?: MonitorTrend;
}

export function ABGPanel({ abg, trend = {} }: ABGPanelProps) {
  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="mb-3 flex items-center gap-2">
        <FlaskConical className="h-5 w-5 text-blue-700" />
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">ABG</p>
          <h2 className="text-lg font-semibold text-blue-950">当前血气</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {Object.entries(abg).map(([key, value]) => (
          <div key={key} className="metric-tile">
            <p className="flex items-center gap-1 text-xs text-blue-700/65">
              {metricLabels[key] ?? key}
              <TrendMark value={trend[key]} />
            </p>
            <div className="mt-1 flex items-end gap-1">
              <span className="text-xl font-semibold tabular-nums text-blue-950">
                {isNumberLike(value) ? <AnimatedNumber value={value} precision={key === "pH" ? 2 : 0} /> : value}
              </span>
              <span className="pb-0.5 text-xs text-blue-700/65">{metricUnits[key]}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrendMark({ value }: { value?: "up" | "down" | "stable" }) {
  if (!value || value === "stable") return <span className="text-blue-300">→</span>;
  return <span className={value === "up" ? "text-orange-500" : "text-teal-600"}>{value === "up" ? "↑" : "↓"}</span>;
}

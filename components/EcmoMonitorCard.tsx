"use client";

import { Activity, Droplets, HeartPulse, Waves } from "lucide-react";
import type { EcmoLayerMode } from "@/data/ecmoAnimationData";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { cn } from "@/lib/utils";

interface EcmoMonitorCardProps {
  mode: EcmoLayerMode;
  progress: number;
}

export function EcmoMonitorCard({ mode, progress }: EcmoMonitorCardProps) {
  const normalized = mode === "VV" ? 1 : progress;
  const monitor = mode === "VV" ? vvMonitor : interpolateVaToVav(normalized);
  const rhythmTone = monitor.rhythm === "stable" ? "text-blue-700 bg-blue-50 border-blue-100" : monitor.rhythm === "improving" ? "text-blue-800 bg-blue-50 border-blue-100" : "text-red-700 bg-red-50 border-red-100";

  return (
    <aside className="rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_18px_46px_rgba(30,96,190,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Patient Monitor</p>
          <h2 className="mt-1 text-xl font-black text-blue-950">区域氧供联动</h2>
        </div>
        <span className={cn("rounded-full border px-3 py-1 text-xs font-black", rhythmTone)}>{rhythmLabel(monitor.rhythm)}</span>
      </div>

      <div className="rounded-xl border border-blue-100 bg-[#f6fbff] p-3">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-blue-700/75">
          <span>ECG / ABP</span>
          <span>{mode === "VV" ? "Oxygenation support" : normalized > 0.7 ? "VAV improving" : "VA differential hypoxia"}</span>
        </div>
        <svg viewBox="0 0 320 82" className="h-20 w-full" aria-hidden="true">
          <defs>
            <pattern id="ecmo-monitor-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" fill="none" stroke="rgba(30,96,190,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="82" rx="12" fill="url(#ecmo-monitor-grid)" />
          <path
            d={monitor.rhythm === "unstable" ? "M0 48 H25 L33 24 L42 68 L54 46 H82 L90 28 L100 64 L112 46 H146 L154 18 L164 72 L176 46 H214 L224 34 L234 62 L248 46 H320" : "M0 48 H36 L44 34 L53 62 L66 46 H112 L122 26 L132 68 L146 46 H196 L207 34 L218 60 L232 46 H320"}
            fill="none"
            stroke={monitor.rhythm === "unstable" ? "#dc2626" : "#1d4ed8"}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ecmo-monitor-line"
          />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <MetricTile icon={Droplets} label="Right hand SpO₂" value={monitor.rightHandSpO2} unit="%" />
        <MetricTile icon={Droplets} label="Lower limb SpO₂" value={monitor.lowerLimbSpO2} unit="%" />
        <MetricTile icon={Waves} label="Right radial PaO₂" value={monitor.rightRadialPaO2} unit="mmHg" />
        <MetricTile icon={Activity} label="MAP" value={monitor.map} unit="mmHg" />
        <MetricTile icon={Activity} label="Lactate" value={monitor.lactate} unit="mmol/L" precision={1} />
        <MetricTile icon={HeartPulse} label="Rhythm" text={rhythmLabel(monitor.rhythm)} />
      </div>
    </aside>
  );
}

function MetricTile({ icon: Icon, label, value, unit, precision = 0, text }: { icon: typeof Activity; label: string; value?: number; unit?: string; precision?: number; text?: string }) {
  return (
    <div className="rounded-xl border border-blue-100 bg-white px-3 py-2 shadow-sm">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-blue-700/70">
        <Icon className="h-3.5 w-3.5 text-blue-700" />
        <span className="truncate">{label}</span>
      </div>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-black tabular-nums text-blue-950">{typeof value === "number" ? <AnimatedNumber value={value} precision={precision} /> : text}</span>
        {unit ? <span className="pb-1 text-[11px] text-blue-700/65">{unit}</span> : null}
      </div>
    </div>
  );
}

function interpolateVaToVav(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  return {
    rightHandSpO2: 78 + p * (93 - 78),
    lowerLimbSpO2: 98 + p * (97 - 98),
    rightRadialPaO2: 48 + p * (86 - 48),
    map: 72 + p * (70 - 72),
    lactate: 2.2 + p * (2.0 - 2.2),
    rhythm: p > 0.76 ? "stable" : p > 0.38 ? "improving" : "unstable"
  } as const;
}

const vvMonitor = {
  rightHandSpO2: 90,
  lowerLimbSpO2: 90,
  rightRadialPaO2: 72,
  map: 74,
  lactate: 1.6,
  rhythm: "stable"
} as const;

function rhythmLabel(value: "unstable" | "improving" | "stable") {
  if (value === "stable") return "stable";
  if (value === "improving") return "improving";
  return "unstable risk";
}

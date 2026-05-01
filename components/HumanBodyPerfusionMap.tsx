import type { AnimationState } from "@/lib/types";
import type { PatientState, RegionPerfusion } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";

interface HumanBodyPerfusionMapProps {
  state: AnimationState;
  patientState?: PatientState;
}

export function HumanBodyPerfusionMap({ state, patientState }: HumanBodyPerfusionMapProps) {
  const perfusion = patientState?.regionPerfusion;
  const upperWarning =
    perfusion?.brain === "low" ||
    perfusion?.rightArm === "low" ||
    state === "differential_hypoxia" ||
    state === "upper_body_hypoxia_worsening";
  const perfusionFailure = patientState?.status === "critical" || patientState?.status === "near_death" || patientState?.status === "death" || state === "circulatory_failure_worsening" || state === "critical" || state === "death";
  const recovery = patientState?.status === "success" || perfusion?.brain === "good" || state === "recovery" || state === "vav_selected" || state === "vv_selected" || state === "va_selected";
  const label = patientState ? mixingZoneLabel(perfusion?.mixingZone ?? "none") : "";

  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-blue-950">区域氧供 / 灌注</h2>
        <span className={cn("rounded-md border px-2 py-1 text-xs", upperWarning ? "warning-band" : perfusionFailure ? "danger-band" : "success-band")}>
          {upperWarning ? "上半身低氧" : perfusionFailure ? "灌注不足" : recovery ? "改善中" : "待评估"}
        </span>
      </div>
      <svg viewBox="0 0 220 180" className="h-44 w-full">
        <defs>
          <linearGradient id="body-ok" x1="0" x2="1">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="body-low" x1="0" x2="1">
            <stop offset="0%" stopColor="#312e81" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <rect x="24" y="16" width="172" height="148" rx="8" fill="rgba(15,23,42,0.45)" stroke="rgba(125,211,252,0.16)" />
        <circle cx="110" cy="42" r="19" fill={regionFill(perfusion?.brain, upperWarning, recovery)} className={perfusion?.brain === "low" ? "perf-warning" : ""} />
        <path d="M83 72 Q110 58 137 72 V118 Q110 132 83 118 Z" fill={regionFill(perfusion?.lowerBody, upperWarning, recovery)} />
        <path d="M78 78 L43 112" stroke={regionStroke(perfusion?.leftArm, perfusionFailure)} strokeWidth="12" strokeLinecap="round" opacity="0.72" />
        <path d="M142 78 L177 112" stroke={regionStroke(perfusion?.rightArm, perfusionFailure)} strokeWidth="12" strokeLinecap="round" opacity="0.72" className={perfusion?.rightArm === "low" ? "perf-warning" : ""} />
        <path d="M94 119 L78 156" stroke={regionStroke(perfusion?.lowerLimbs, perfusionFailure)} strokeWidth="13" strokeLinecap="round" opacity="0.72" />
        <path d="M126 119 L142 156" stroke={regionStroke(perfusion?.lowerLimbs, perfusionFailure)} strokeWidth="13" strokeLinecap="round" opacity="0.72" />
        {perfusion?.mixingZone && perfusion.mixingZone !== "none" ? (
          <line x1="56" x2="164" y1={mixingZoneY(perfusion.mixingZone)} y2={mixingZoneY(perfusion.mixingZone)} stroke="#1d4ed8" strokeWidth="2" strokeDasharray="6 5" />
        ) : null}
        <text x="110" y="166" fill="#1d4ed8" fontSize="10" fontWeight="700" textAnchor="middle">{label}</text>
        <text x="110" y="178" fill="#48648e" fontSize="9" textAnchor="middle">颜色提示用于教学模拟，不代表临床判读</text>
      </svg>
    </section>
  );
}

function regionFill(value: RegionPerfusion[keyof RegionPerfusion] | undefined, upperWarning: boolean, recovery: boolean) {
  if (value === "low") return "url(#body-low)";
  if (value === "mixed") return "#7aa7e8";
  if (value === "good") return "url(#body-ok)";
  return upperWarning ? "url(#body-low)" : recovery ? "url(#body-ok)" : "rgba(51,65,85,0.75)";
}

function regionStroke(value: RegionPerfusion[keyof RegionPerfusion] | undefined, failure: boolean) {
  if (failure) return "#ef4444";
  if (value === "low") return "#4f46e5";
  if (value === "mixed") return "#7aa7e8";
  if (value === "good") return "#ef4444";
  return "#38bdf8";
}

function mixingZoneY(zone: RegionPerfusion["mixingZone"]) {
  if (zone === "aortic_arch") return 56;
  if (zone === "descending_aorta") return 94;
  if (zone === "abdominal_aorta") return 124;
  return 0;
}

function mixingZoneLabel(zone: RegionPerfusion["mixingZone"]) {
  if (zone === "aortic_arch") return "混合区：主动脉弓";
  if (zone === "descending_aorta") return "混合区：降主动脉";
  if (zone === "abdominal_aorta") return "混合区：腹主动脉";
  return "";
}

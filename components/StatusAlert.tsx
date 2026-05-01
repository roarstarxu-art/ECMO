import { AlertTriangle, CheckCircle2, Siren, Stethoscope } from "lucide-react";
import type { AnimationState, PatientStatus } from "@/lib/types";
import { animationStateCopy } from "@/lib/animationStates";
import { cn } from "@/lib/utils";

interface StatusAlertProps {
  status: PatientStatus;
  animationState: AnimationState;
  riskTags: string[];
}

export function StatusAlert({ status, animationState, riskTags }: StatusAlertProps) {
  const state = animationStateCopy[animationState];
  const danger = state.tone === "danger" || status === "危重" || status === "死亡";
  const warning = state.tone === "warning" || status === "恶化";
  const success = state.tone === "success" || status === "改善" || status === "稳定";
  const Icon = danger ? Siren : success ? CheckCircle2 : warning ? AlertTriangle : Stethoscope;

  return (
    <section
      className={cn(
        "rounded-lg border p-4",
        danger && "danger-band animate-alertPulse",
        warning && !danger && "warning-band",
        success && !danger && !warning && "success-band",
        !danger && !warning && !success && "thin-panel"
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-semibold">患者状态：{status}</p>
          <p className="mt-1 text-sm opacity-90">{state.title}</p>
          {riskTags.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {riskTags.map((tag) => (
                <span key={tag} className="rounded-md border border-current/20 bg-black/15 px-2 py-1 text-xs">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

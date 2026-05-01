"use client";

import type { EcmoLayerMode } from "@/data/ecmoAnimationData";
import { ecmoModeCopy } from "@/data/ecmoAnimationData";
import { cn } from "@/lib/utils";

interface EcmoModeTabsProps {
  value: EcmoLayerMode;
  onChange: (mode: EcmoLayerMode) => void;
}

const modes: EcmoLayerMode[] = ["VV", "VA", "VAV"];

export function EcmoModeTabs({ value, onChange }: EcmoModeTabsProps) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-full border border-blue-100 bg-white p-1 shadow-sm">
      {modes.map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          className={cn(
            "rounded-full px-3 py-2 text-sm font-black transition",
            value === mode ? "ecmo-mode-tab-active bg-blue-700 text-white shadow-[0_10px_22px_rgba(30,96,190,0.24)]" : "text-blue-800 hover:bg-blue-50"
          )}
          aria-pressed={value === mode}
          title={ecmoModeCopy[mode].subtitle}
        >
          {mode}
        </button>
      ))}
    </div>
  );
}

"use client";

import { Loader2 } from "lucide-react";
import type { ActionOption } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";

interface OptionButtonProps {
  option: ActionOption;
  selected: boolean;
  disabled: boolean;
  processing: boolean;
  onClick: (option: ActionOption) => void;
}

export function OptionButton({ option, selected, disabled, processing, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onClick(option)}
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left shadow-sm transition",
        selected ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200" : "border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/60",
        disabled && "cursor-not-allowed opacity-75"
      )}
    >
      <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-sm font-black", selected ? "border-blue-600 bg-blue-700 text-white" : "border-blue-100 bg-blue-50 text-blue-800")}>
        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : option.id}
      </span>
      <span className="flex-1 text-sm font-bold leading-5 text-blue-950">{option.label}</span>
    </button>
  );
}

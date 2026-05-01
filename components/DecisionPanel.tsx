"use client";

import { CheckCircle2, Circle, Send } from "lucide-react";
import type { DecisionNode } from "@/lib/types";
import { cn } from "@/lib/utils";

interface DecisionPanelProps {
  node: DecisionNode;
  selectedKey: string;
  locked: boolean;
  onSelect: (key: string) => void;
  onSubmit: () => void;
}

export function DecisionPanel({ node, selectedKey, locked, onSelect, onSubmit }: DecisionPanelProps) {
  return (
    <section className="glass-panel rounded-lg p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Decision Node</p>
      <h2 className="mt-1 text-xl font-semibold leading-8 text-blue-950">{node.question}</h2>
      <div className="mt-4 space-y-2">
        {node.options.map((option) => {
          const active = selectedKey === option.key;
          return (
            <button
              key={option.key}
              type="button"
              disabled={locked}
              onClick={() => onSelect(option.key)}
              className={cn(
                "flex w-full items-start gap-3 rounded-md border px-3 py-3 text-left transition",
                active ? "border-blue-300 bg-blue-50 text-blue-950 shadow-[0_10px_24px_rgba(30,96,190,0.12)]" : "border-blue-100 bg-white text-blue-900 hover:border-blue-200 hover:bg-blue-50",
                locked && "cursor-not-allowed opacity-80"
              )}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-semibold">
                {option.key}
              </span>
              <span className="flex-1 text-sm leading-6">{option.label}</span>
              {active ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" /> : <Circle className="mt-1 h-4 w-4 shrink-0 text-blue-400" />}
            </button>
          );
        })}
      </div>
      <button type="button" className="primary-button mt-4 w-full" onClick={onSubmit} disabled={!selectedKey || locked}>
        <Send className="h-4 w-4" />
        提交判断
      </button>
    </section>
  );
}

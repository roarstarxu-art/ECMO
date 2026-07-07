"use client";

import { ClipboardCheck } from "lucide-react";
import type { ActionOption, SimulationNode } from "@/lib/simulationTypes";
import { OptionButton } from "@/components/case/OptionButton";

interface DecisionPanelProps {
  node: SimulationNode;
  selectedOptionId?: string;
  isTransitioning: boolean;
  onSelect: (option: ActionOption) => void;
}

export function DecisionPanel({ node, selectedOptionId, isTransitioning, onSelect }: DecisionPanelProps) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-[0_16px_40px_rgba(30,96,190,0.12)]">
      <div className="mb-3 flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
          <ClipboardCheck className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700/65">当前决策节点</p>
          <h2 className="mt-1 text-lg font-black leading-6 text-blue-950">{node.question}</h2>
          <p className="mt-1 text-xs font-semibold leading-5 text-blue-800/65">选择后将立即更新模拟患者状态。</p>
        </div>
      </div>
      <div className="grid gap-2">
        {node.options.map((option) => (
          <OptionButton key={option.id} option={option} selected={selectedOptionId === option.id} disabled={isTransitioning} processing={isTransitioning && selectedOptionId === option.id} onClick={onSelect} />
        ))}
      </div>
    </section>
  );
}

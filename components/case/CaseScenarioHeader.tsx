"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Activity, ArrowLeft, Clock3, ShieldAlert } from "lucide-react";
import type { PatientState, SimulationCase } from "@/lib/simulationTypes";
import { cn } from "@/lib/utils";
import { statusLabel, statusPillClass } from "@/components/case/caseSimulationUtils";

interface CaseScenarioHeaderProps {
  simulationCase: SimulationCase;
  state: PatientState;
}

export function CaseScenarioHeader({ simulationCase, state }: CaseScenarioHeaderProps) {
  return (
    <header className="space-y-2">
      <Link href="/cases" className="secondary-button w-fit px-3 py-1.5 text-xs">
        <ArrowLeft className="h-4 w-4" />
        返回病例列表
      </Link>
      <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-[0_14px_34px_rgba(30,96,190,0.1)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700">
              <Activity className="h-3.5 w-3.5" />
              ICU Simulation
            </p>
            <h1 className="mt-2 text-xl font-black leading-tight text-blue-950 sm:text-2xl">{simulationCase.title}</h1>
            <p className="mt-1 max-w-3xl text-xs font-semibold leading-5 text-blue-800/65">
              护理教学模拟，不替代临床决策。请结合当前状态直接完成本轮判断。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:min-w-[300px]">
            <HeaderTile label="状态" value={statusLabel(state.status)} className={statusPillClass(state.status)} />
            <HeaderTile label="时间" value={`${state.elapsedMinutes} min`} icon={<Clock3 className="h-3.5 w-3.5" />} />
            <HeaderTile label="得分" value={String(state.score)} icon={<ShieldAlert className="h-3.5 w-3.5" />} />
          </div>
        </div>
      </section>
    </header>
  );
}

function HeaderTile({ label, value, className, icon }: { label: string; value: string; className?: string; icon?: ReactNode }) {
  return (
    <div className={cn("rounded-xl border border-blue-100 bg-blue-50 px-2 py-2 text-center", className)}>
      <p className="flex items-center justify-center gap-1 text-[11px] font-bold text-blue-700/65">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm font-black tabular-nums text-blue-950">{value}</p>
    </div>
  );
}

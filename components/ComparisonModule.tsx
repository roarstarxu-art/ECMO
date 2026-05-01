import Image from "next/image";
import type { AnimationState } from "@/lib/types";
import { BloodFlowLayer } from "@/components/BloodFlowLayer";

interface ComparisonModuleProps {
  state?: AnimationState;
}

export function ComparisonModule({ state = "differential_hypoxia" }: ComparisonModuleProps) {
  return (
    <section className="glass-panel overflow-hidden rounded-xl p-4">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Comparison</p>
          <h2 className="mt-1 text-xl font-bold text-blue-950">差异性低氧：VA 与 VAV 对比教学模块</h2>
        </div>
        <p className="rounded-full border border-red-100 bg-red-50 px-3 py-1 text-sm font-semibold text-red-700">上半身偏蓝，下半身偏红；VAV 后恢复</p>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_18px_45px_rgba(18,76,160,0.12)]">
        <Image src="/ecmo-assets/differential-vav-standard.png" alt="股动脉 VA ECMO 下差异性低氧与升级 VAV 对比图" width={1536} height={1024} className="h-auto w-full object-contain" />
        <BloodFlowLayer scene="comparison" state={state} />
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { Activity } from "lucide-react";
import { VaStaticArrowOverlay } from "@/components/knowledge/VaStaticArrowOverlay";

export function VaEcmoCaseDiagram() {
  return (
    <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_14px_38px_rgba(30,96,190,0.10)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700">
            <Activity className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-red-700/65">VA ECMO Flow</p>
            <h2 className="mt-1 text-lg font-black text-blue-950">VA ECMO：静脉引流，动脉回输</h2>
            <p className="mt-1 text-sm leading-6 text-blue-800/70">静脉血经 ECMO 泵与膜肺氧合后回输至动脉系统，用于提供循环灌注支持。</p>
          </div>
        </div>
        <span className="rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-black text-red-700">当前显示：VA</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/35 p-2">
        <div className="relative w-full" style={{ aspectRatio: "1473 / 1068" }}>
          <Image
            src="/assets/ecmo-knowledge/va_circulation.png"
            alt="VA ECMO 循环动态图"
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="absolute inset-0 h-full w-full object-contain"
            priority={false}
          />
          <VaStaticArrowOverlay opacity={1} />
        </div>
      </div>

      <div className="mt-3 grid gap-2 text-sm text-blue-900 md:grid-cols-3">
        <p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">蓝色箭头：静脉缺氧血引流至泵与膜肺。</p>
        <p className="rounded-xl border border-red-100 bg-red-50 px-3 py-2">红色箭头：膜肺氧合后经动脉回输并向体循环灌注。</p>
        <p className="rounded-xl border border-blue-100 bg-white px-3 py-2">护理观察：MAP、乳酸、尿量、脉压差和下肢灌注。</p>
      </div>
    </section>
  );
}

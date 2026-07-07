"use client";

import Image from "next/image";
import { Activity } from "lucide-react";
import { VvStaticArrowOverlay } from "@/components/knowledge/VvStaticArrowOverlay";

export function VvEcmoCaseDiagram() {
  return (
    <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_14px_38px_rgba(30,96,190,0.10)]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <Activity className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700/65">VV ECMO Flow</p>
            <h2 className="mt-1 text-lg font-black text-blue-950">VV ECMO：静脉引流，静脉回输</h2>
            <p className="mt-1 text-sm leading-6 text-blue-800/70">静脉血经 ECMO 泵与膜肺氧合后回输至静脉系统，支持氧合与 CO2 清除，不直接提供动脉端循环支持。</p>
          </div>
        </div>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">当前显示：VV</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/35 p-2">
        <div className="relative w-full" style={{ aspectRatio: "1514 / 1039" }}>
          <Image
            src="/assets/ecmo-knowledge/vv_circulation.png"
            alt="VV ECMO 循环动态图"
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="absolute inset-0 h-full w-full object-contain"
            priority={false}
          />
          <VvStaticArrowOverlay opacity={1} />
        </div>
      </div>

      <div className="mt-3 grid gap-2 text-sm text-blue-900 md:grid-cols-3">
        <p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">蓝色箭头：静脉缺氧血引流至泵与膜肺。</p>
        <p className="rounded-xl border border-red-100 bg-red-50 px-3 py-2">红色箭头：膜肺氧合后回输并进入肺循环与体循环。</p>
        <p className="rounded-xl border border-blue-100 bg-white px-3 py-2">护理观察：血气趋势、再循环、膜肺状态与管路固定。</p>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ImageZoomModal } from "./ImageZoomModal";

const imageSrc = "/assets/ecmo-knowledge/normal_circulation.png";

export function CirculationIntroCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="rounded-[1.5rem] border border-blue-100 bg-white p-4 shadow-[0_18px_48px_rgba(30,96,190,0.10)] sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-blue-700/70">Normal Circulation</p>
        <h2 className="mt-2 text-2xl font-black tracking-normal text-blue-950 sm:text-3xl">正常体循环与肺循环</h2>
      </div>

      <button
        type="button"
        aria-label="放大查看正常体循环与肺循环示意图"
        onClick={() => setIsOpen(true)}
        className="group relative block w-full overflow-hidden rounded-[1.25rem] border border-blue-100 bg-blue-50/35 p-2 transition hover:border-blue-200 hover:bg-blue-50"
      >
        <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-blue-800 shadow-sm">
          <Maximize2 className="h-3.5 w-3.5" />
          点击放大
        </span>
        <span className="relative block w-full" style={{ aspectRatio: "3 / 2" }}>
          <Image
            src={imageSrc}
            alt="正常体循环与肺循环示意图"
            width={1536}
            height={1024}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.01]"
          />
        </span>
      </button>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <article className="rounded-[1.25rem] border border-blue-100 bg-blue-50/45 p-4">
          <h3 className="text-lg font-black text-blue-950">正常循环基础</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-blue-900/80">
            体循环：左心室 → 主动脉 → 全身组织 → 上/下腔静脉 → 右心房。
          </p>
          <p className="mt-2 text-sm font-medium leading-7 text-blue-900/80">
            肺循环：右心室 → 肺动脉 → 肺毛细血管气体交换 → 肺静脉 → 左心房。
          </p>
        </article>
        <article className="rounded-[1.25rem] border border-blue-100 bg-white p-4 shadow-sm">
          <h3 className="text-lg font-black text-blue-950">学习重点</h3>
          <p className="mt-3 text-sm font-medium leading-7 text-blue-900/80">
            理解 ECMO 模式前，应先理解血液在心脏、肺和全身之间的正常流动路径。ECMO 的不同模式，本质上是从不同血管引流，并将氧合后的血液回输到静脉系统或动脉系统。
          </p>
        </article>
      </div>

      {isOpen ? <ImageZoomModal src={imageSrc} alt="正常体循环与肺循环示意图" onClose={() => setIsOpen(false)} /> : null}
    </section>
  );
}

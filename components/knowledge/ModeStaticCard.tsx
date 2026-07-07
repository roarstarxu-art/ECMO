"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ImageZoomModal } from "./ImageZoomModal";
import { ModeInfoPanel, type ModeInfoSection } from "./ModeInfoPanel";

interface ModeStaticCardProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  sections: ModeInfoSection[];
  reminder: string;
}

export function ModeStaticCard({ title, subtitle, imageSrc, imageAlt, sections, reminder }: ModeStaticCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="rounded-[1.5rem] border border-blue-100 bg-white p-4 shadow-[0_18px_48px_rgba(30,96,190,0.10)] sm:p-6">
      <div className="mb-5">
        <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{subtitle}</span>
        <h2 className="mt-3 text-2xl font-black tracking-normal text-blue-950 sm:text-3xl">{title}</h2>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <button
          type="button"
          aria-label={`放大查看${imageAlt}`}
          onClick={() => setIsOpen(true)}
          className="group relative block w-full overflow-hidden rounded-[1.25rem] border border-blue-100 bg-blue-50/35 p-2 transition hover:border-blue-200 hover:bg-blue-50"
        >
          <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-blue-800 shadow-sm">
            <Maximize2 className="h-3.5 w-3.5" />
            点击放大
          </span>
          <span className="relative block w-full" style={{ aspectRatio: "1473 / 1068" }}>
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={1473}
              height={1068}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.01]"
            />
          </span>
        </button>

        <ModeInfoPanel sections={sections} reminder={reminder} />
      </div>

      {isOpen ? <ImageZoomModal src={imageSrc} alt={imageAlt} onClose={() => setIsOpen(false)} /> : null}
    </section>
  );
}

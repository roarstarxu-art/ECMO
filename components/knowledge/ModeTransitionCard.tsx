"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ImageZoomModal } from "./ImageZoomModal";
import { ModeInfoPanel, type ModeInfoSection } from "./ModeInfoPanel";
import { VaStaticArrowOverlay } from "./VaStaticArrowOverlay";
import { VvStaticArrowOverlay } from "./VvStaticArrowOverlay";

interface ModeTransitionCardProps {
  accent: "red" | "blue";
  title: string;
  subtitle: string;
  aspectRatio: string;
  connectionSrc: string;
  circulationSrc: string;
  connectionAlt: string;
  circulationAlt: string;
  sections: ModeInfoSection[];
  reminder: string;
  showVaCirculationArrows?: boolean;
  showVvCirculationArrows?: boolean;
}

const accentStyles = {
  red: {
    badge: "bg-red-50 text-red-700 border-red-100",
    slider: "accent-red-600",
    bar: "from-red-500 to-blue-600"
  },
  blue: {
    badge: "bg-blue-50 text-blue-700 border-blue-100",
    slider: "accent-blue-700",
    bar: "from-blue-600 to-red-500"
  }
};

export function ModeTransitionCard({
  accent,
  title,
  subtitle,
  aspectRatio,
  connectionSrc,
  circulationSrc,
  connectionAlt,
  circulationAlt,
  sections,
  reminder,
  showVaCirculationArrows = false,
  showVvCirculationArrows = false
}: ModeTransitionCardProps) {
  const [slider, setSlider] = useState(0);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const progress = slider / 100;
  const circulationArrowOpacity = Math.max(0, Math.min(1, (progress - 0.5) / 0.5));
  const styles = accentStyles[accent];

  return (
    <section className="rounded-[1.5rem] border border-blue-100 bg-white p-4 shadow-[0_18px_48px_rgba(30,96,190,0.10)] sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-black ${styles.badge}`}>{subtitle}</span>
          <h2 className="mt-3 text-2xl font-black tracking-normal text-blue-950 sm:text-3xl">{title}</h2>
        </div>
        <div className="rounded-[1rem] border border-blue-100 bg-blue-50/45 px-4 py-3">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700/70">Transition</p>
          <p className="mt-1 whitespace-nowrap text-sm font-bold text-blue-950">从“连接方式”过渡到“循环效果”</p>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <button
            type="button"
            aria-label={`放大查看${slider < 50 ? connectionAlt : circulationAlt}`}
            onClick={() => setZoomSrc(slider < 50 ? connectionSrc : circulationSrc)}
            className="group relative block w-full overflow-hidden rounded-[1.25rem] border border-blue-100 bg-blue-50/35 p-2 transition hover:border-blue-200 hover:bg-blue-50"
          >
            <span className="absolute right-4 top-4 z-20 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-xs font-bold text-blue-800 shadow-sm">
              <Maximize2 className="h-3.5 w-3.5" />
              点击放大
            </span>
            <span className="relative block w-full" style={{ aspectRatio }}>
              <Image
                src={connectionSrc}
                alt={connectionAlt}
                fill
                sizes="(min-width: 1280px) 56vw, 100vw"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-out"
                style={{ opacity: 1 - progress }}
              />
              <Image
                src={circulationSrc}
                alt={circulationAlt}
                fill
                sizes="(min-width: 1280px) 56vw, 100vw"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-out"
                style={{ opacity: progress }}
              />
              {showVaCirculationArrows && progress > 0.5 ? <VaStaticArrowOverlay opacity={circulationArrowOpacity} /> : null}
              {showVvCirculationArrows && progress > 0.5 ? <VvStaticArrowOverlay opacity={circulationArrowOpacity} /> : null}
            </span>
          </button>

          <div className="rounded-[1.25rem] border border-blue-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-black text-blue-950">连接方式</span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">{slider}%</span>
              <span className="text-sm font-black text-blue-950">循环效果</span>
            </div>
            <div className={`mt-3 h-1.5 rounded-full bg-gradient-to-r ${styles.bar}`} />
            <input
              aria-label={`${title} 连接方式到循环效果过渡滑块`}
              className={`mt-4 w-full ${styles.slider}`}
              type="range"
              min={0}
              max={100}
              value={slider}
              onChange={(event) => setSlider(Number(event.target.value))}
            />
          </div>
        </div>

        <ModeInfoPanel sections={sections} reminder={reminder} />
      </div>

      {zoomSrc ? (
        <ImageZoomModal src={zoomSrc} alt={zoomSrc === connectionSrc ? connectionAlt : circulationAlt} onClose={() => setZoomSrc(null)} />
      ) : null}
    </section>
  );
}

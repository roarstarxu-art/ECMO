"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Layers3 } from "lucide-react";
import type { CSSProperties } from "react";
import type { EcmoLayerMode, FlowPathConfig } from "@/data/ecmoAnimationData";
import {
  ecmoFlowConfigs,
  ecmoFlowPathAsset,
  ecmoLayerAssetBase,
  ecmoLayerAssets,
  ecmoLayerManifest,
  ecmoModeCopy
} from "@/data/ecmoAnimationData";
import { cn } from "@/lib/utils";
import { EcmoModeTabs } from "@/components/EcmoModeTabs";
import { EcmoMonitorCard } from "@/components/EcmoMonitorCard";

interface EcmoLayeredAnimationProps {
  initialMode?: EcmoLayerMode;
  title?: string;
}

export function EcmoLayeredAnimation({ initialMode = "VA", title = "ECMO 模式动态演示" }: EcmoLayeredAnimationProps) {
  const [mode, setMode] = useState<EcmoLayerMode>(initialMode);
  const [upgradeValue, setUpgradeValue] = useState(initialMode === "VAV" ? 100 : 0);
  const progress = mode === "VV" ? 0 : upgradeValue / 100;
  const layerState = getLayerState(mode, progress);
  const teaching = getTeachingText(mode, progress);

  const handleModeChange = (nextMode: EcmoLayerMode) => {
    setMode(nextMode);
    setUpgradeValue(nextMode === "VAV" ? 100 : 0);
  };

  const handleSliderChange = (value: number) => {
    const next = Math.max(0, Math.min(100, value));
    if (mode === "VV") setMode("VA");
    if (next === 0) setMode("VA");
    if (next === 100) setMode("VAV");
    setUpgradeValue(next);
  };

  return (
    <section className="rounded-[1.75rem] border border-blue-100 bg-white p-4 shadow-[0_24px_70px_rgba(30,96,190,0.14)] sm:p-5">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Layered ECMO Animation</p>
          <h1 className="mt-1 text-2xl font-black text-blue-950 sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-blue-900/68">使用同一透明画布分层叠加，血流路径读取素材清单坐标，仅高亮已有 ECMO 管路连接。</p>
        </div>
        <EcmoModeTabs value={mode} onChange={handleModeChange} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start">
        <div className="space-y-4">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[560px] overflow-hidden rounded-[1.5rem] border border-blue-100 bg-gradient-to-b from-white to-blue-50/40 shadow-inner">
            <LayerImage file={ecmoLayerAssets.body} />
            <LayerImage file={ecmoLayerAssets.vessels} />
            <LayerImage file={ecmoLayerAssets.oxygenVa} opacity={layerState.oxygenVaOpacity} />
            <LayerImage file={ecmoLayerAssets.oxygenVav} opacity={layerState.oxygenVavOpacity} />
            <LayerImage file={ecmoLayerAssets.device} />
            <LayerImage file={ecmoLayerAssets.vvCircuit} opacity={layerState.vvCircuitOpacity} />
            <LayerImage file={ecmoLayerAssets.vaCircuit} opacity={layerState.vaCircuitOpacity} />
            <LayerImage file={ecmoLayerAssets.vavBranch} opacity={layerState.vavBranchOpacity} />
            <LayerImage file={ecmoLayerAssets.hypoxia} opacity={layerState.hypoxiaOpacity} className={layerState.hypoxiaOpacity > 0.25 ? "ecmo-hypoxia-blink" : ""} />
            <LayerImage file={ecmoLayerAssets.mixingHigh} opacity={layerState.mixingHighOpacity} />
            <LayerImage file={ecmoLayerAssets.mixingLow} opacity={layerState.mixingLowOpacity} />
            <FlowOverlay mode={mode} progress={progress} />
            <LayerLabels mode={mode} progress={progress} />
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                  <Layers3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-black text-blue-950">升级为 VAV</p>
                  <p className="mt-1 text-sm leading-6 text-blue-900/68">拖动滑块观察新增静脉回输分支、混合区下移与上半身氧供改善。</p>
                </div>
              </div>
              <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-sm font-black text-blue-800">{upgradeValue}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={upgradeValue}
              disabled={mode === "VV"}
              onChange={(event) => handleSliderChange(Number(event.target.value))}
              className="mt-4 h-2 w-full accent-blue-700 disabled:opacity-45"
              aria-label="升级为 VAV"
            />
            {mode === "VV" ? <p className="mt-2 text-xs font-semibold text-blue-700/70">VV 模式用于氧合/脱碳教学；VA → VAV 滑块在 VA/VAV 模式下启用。</p> : null}
          </div>
        </div>

        <div className="space-y-4">
          <EcmoMonitorCard mode={mode} progress={progress} />
          <article className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Teaching Point</p>
            <h2 className="mt-1 text-xl font-black text-blue-950">{ecmoModeCopy[mode].title}</h2>
            <p className="mt-1 text-sm font-bold text-blue-700">{ecmoModeCopy[mode].subtitle}</p>
            <p className="mt-3 text-sm leading-7 text-blue-900/75">{teaching}</p>
          </article>
          <article className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
            <h2 className="text-sm font-black text-blue-950">血流颜色规则</h2>
            <div className="mt-3 space-y-2 text-sm text-blue-900/75">
              <Legend color="bg-blue-700" label="蓝色：静脉缺氧血，流向泵与膜肺" />
              <Legend color="bg-red-600" label="红色：膜肺后氧合血，回输至动脉或静脉" />
              <Legend color="bg-purple-600" label="紫色：混合区位置，用于差异性低氧教学" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function LayerImage({ file, opacity = 1, className }: { file: string; opacity?: number; className?: string }) {
  return (
    <Image
      src={`${ecmoLayerAssetBase}/${file}`}
      alt=""
      fill
      sizes="(max-width: 768px) 100vw, 560px"
      priority={file === ecmoLayerAssets.body}
      unoptimized
      className={cn("ecmo-layer-image absolute inset-0 h-full w-full object-contain pointer-events-none", className)}
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}

function FlowOverlay({ mode, progress }: { mode: EcmoLayerMode; progress: number }) {
  const [svgPaths, setSvgPaths] = useState<Record<string, string>>({});
  const paths = useMemo(() => {
    if (mode === "VV") return ecmoFlowConfigs.filter((path) => path.visibleIn.includes("VV"));
    return ecmoFlowConfigs.filter((path) => path.visibleIn.includes("VA") || path.id === "VAV_red_added_branch_to_jugular_svc_ra");
  }, [mode]);

  useEffect(() => {
    let cancelled = false;

    async function loadPaths() {
      const next: Record<string, string> = {};
      try {
        const response = await fetch(`${ecmoLayerAssetBase}/${ecmoFlowPathAsset}`);
        const svgText = await response.text();
        ecmoFlowConfigs.forEach((flow) => {
          const path = extractPathById(svgText, flow.source.pathId);
          if (path) next[flow.id] = path;
        });
      } catch {
        // If the SVG path file cannot be parsed, the static PNG layers remain visible.
      }
      if (!cancelled) setSvgPaths(next);
    }

    loadPaths();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`0 0 ${ecmoLayerManifest.canvas.width} ${ecmoLayerManifest.canvas.height}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <filter id="ecmo-flow-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.map((flow, index) => (
        <FlowPath key={flow.id} flow={flow} index={index} progress={progress} d={svgPaths[flow.id]} />
      ))}
    </svg>
  );
}

function FlowPath({ flow, index, progress, d }: { flow: FlowPathConfig; index: number; progress: number; d?: string }) {
  const isBranch = flow.id === "VAV_red_added_branch_to_jugular_svc_ra";
  const opacity = isBranch ? progress : (flow.opacity ?? 0.78);
  if (!d || opacity <= 0.02) return null;
  const color = flow.tone === "blue" ? "#1d4ed8" : flow.tone === "red" ? "#dc2626" : "#7e22ce";
  const duration = flow.tone === "blue" ? 4.2 : 3.4;

  return (
    <g opacity={opacity} filter="url(#ecmo-flow-glow)">
      <path d={d} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18 24" className="ecmo-flow-dash" style={{ "--flow-duration": `${duration}s`, "--flow-delay": `${index * 0.18}s` } as CSSProperties} />
      <path d={d} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 46" className="ecmo-flow-dash" style={{ "--flow-duration": `${duration * 0.86}s`, "--flow-delay": `${0.15 + index * 0.18}s` } as CSSProperties} opacity="0.78" />
      <circle r="6" fill={color} opacity="0.9">
        <animateMotion dur={`${duration * 1.35}s`} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

function LayerLabels({ mode, progress }: { mode: EcmoLayerMode; progress: number }) {
  if (mode === "VV") {
    return (
      <div className="pointer-events-none absolute inset-0 text-xs font-black text-blue-900">
        <Label className="left-[14%] top-[65%]" text="静脉引流" tone="blue" />
        <Label className="left-[12%] top-[79%]" text="泵 → 膜肺" tone="blue" />
        <Label className="right-[15%] top-[26%]" text="静脉回输" tone="red" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 text-xs font-black text-blue-900">
      <Label className="left-[58%] top-[75%]" text="静脉引流" tone="blue" />
      <Label className="left-[10%] top-[79%]" text="膜肺氧合" tone="blue" />
      <Label className="left-[26%] top-[67%]" text="动脉回输" tone="red" />
      <Label className="right-[14%] top-[25%]" text="上半身氧供" tone={progress > 0.62 ? "red" : "purple"} />
      {progress > 0.08 ? <Label className="right-[9%] top-[35%]" text="新增静脉回输" tone="red" style={{ opacity: progress }} /> : null}
    </div>
  );
}

function Label({ text, tone, className, style }: { text: string; tone: "blue" | "red" | "purple"; className: string; style?: CSSProperties }) {
  const toneClass = tone === "blue" ? "border-blue-100 bg-blue-50 text-blue-800" : tone === "red" ? "border-red-100 bg-red-50 text-red-700" : "border-purple-100 bg-purple-50 text-purple-700";
  return (
    <span className={cn("absolute rounded-full border px-2 py-1 shadow-sm", toneClass, className)} style={style}>
      {text}
    </span>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-2.5 w-8 rounded-full", color)} />
      <span>{label}</span>
    </div>
  );
}

function getLayerState(mode: EcmoLayerMode, progress: number) {
  if (mode === "VV") {
    return {
      vvCircuitOpacity: 1,
      vaCircuitOpacity: 0,
      vavBranchOpacity: 0,
      oxygenVaOpacity: 0,
      oxygenVavOpacity: 0,
      hypoxiaOpacity: 0,
      mixingHighOpacity: 0,
      mixingLowOpacity: 0
    };
  }

  const p = Math.min(1, Math.max(0, progress));
  return {
    vvCircuitOpacity: 0,
    vaCircuitOpacity: 1,
    vavBranchOpacity: p,
    oxygenVaOpacity: 1 - p,
    oxygenVavOpacity: p,
    hypoxiaOpacity: Math.max(0, 1 - p * 1.12),
    mixingHighOpacity: 1 - p,
    mixingLowOpacity: p
  };
}

function getTeachingText(mode: EcmoLayerMode, progress: number) {
  if (mode === "VV") return ecmoModeCopy.VV.teaching;
  if (progress <= 0.02) return ecmoModeCopy.VA.teaching;
  if (progress >= 0.98) return ecmoModeCopy.VAV.teaching;
  return "随着静脉回输分支逐渐建立，右上肢与脑部低氧警示减弱，混合区从高位逐步下移，提示上半身氧供改善。";
}

function extractPathById(svgText: string, pathId: string) {
  if (typeof window === "undefined") return "";
  const document = new DOMParser().parseFromString(svgText, "image/svg+xml");
  return document.getElementById(pathId)?.getAttribute("d") ?? "";
}

import Image from "next/image";
import type { AnimationState, EcmoMode } from "@/lib/types";
import { modeLabels } from "@/lib/animationStates";
import { getSceneKind, sceneAssets } from "@/lib/ecmoVisuals";
import { BloodFlowLayer } from "@/components/BloodFlowLayer";

interface ECMOSceneProps {
  mode: EcmoMode;
  state: AnimationState;
  title?: string;
  compact?: boolean;
}

export function ECMOScene({ mode, state, title = "ECMO 血流路径教学图", compact = false }: ECMOSceneProps) {
  const scene = getSceneKind(mode, state);
  const asset = sceneAssets[scene];

  return (
    <section className="glass-panel overflow-hidden rounded-xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">ECMO Flow Scene</p>
          <h2 className="mt-1 text-lg font-bold text-blue-950">{title}</h2>
          <p className="mt-1 text-sm text-blue-800/75">{asset.subtitle}</p>
        </div>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-800">
          当前显示：{modeLabels[mode]}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_18px_45px_rgba(18,76,160,0.12)]">
        <Image src={asset.src} alt={asset.title} width={asset.width} height={asset.height} priority className={`h-auto w-full object-contain ${compact ? "max-h-[520px]" : "max-h-[72vh]"}`} />
        <BloodFlowLayer scene={scene} state={state} />
      </div>
      <div className="mt-3 grid gap-2 text-sm text-blue-900 md:grid-cols-3">
        <p className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2">蓝色：仅沿原图已有静脉管路高亮流动。</p>
        <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2">红色：仅沿原图已有动脉/氧合血管路高亮流动。</p>
        <p className="rounded-lg border border-blue-100 bg-white px-3 py-2">膜肺：蓝到红渐变提示氧合过程，不改变连接关系。</p>
      </div>
    </section>
  );
}

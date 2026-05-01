import type { AnimationState } from "@/lib/types";
import { isRecoveryState, isUpperBodyHypoxia, sceneAssets, sceneFlowPaths, type SceneKind } from "@/lib/ecmoVisuals";

interface BloodFlowLayerProps {
  scene: SceneKind;
  state: AnimationState;
  showFlows?: boolean;
}

export function BloodFlowLayer({ scene, state, showFlows = true }: BloodFlowLayerProps) {
  const asset = sceneAssets[scene];
  const flows = sceneFlowPaths[scene];
  const upperHypoxia = isUpperBodyHypoxia(state);
  const recovered = isRecoveryState(state);

  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${asset.width} ${asset.height}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id={`oxygenator-${scene}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1f63c7" stopOpacity="0.8" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e23838" stopOpacity="0.82" />
        </linearGradient>
        <filter id={`flow-glow-${scene}`}>
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {scene === "vv" ? <rect x="782" y="520" width="98" height="180" rx="42" fill={`url(#oxygenator-${scene})`} opacity="0.28" /> : null}
      {scene === "va" ? <rect x="135" y="1034" width="98" height="194" rx="42" fill={`url(#oxygenator-${scene})`} opacity="0.28" /> : null}
      {scene === "comparison" ? (
        <>
          <rect x="487" y="458" width="62" height="130" rx="26" fill={`url(#oxygenator-${scene})`} opacity="0.24" />
          <rect x="1257" y="458" width="62" height="130" rx="26" fill={`url(#oxygenator-${scene})`} opacity="0.24" />
        </>
      ) : null}

      {scene === "comparison" && upperHypoxia ? (
        <>
          <path d="M275 145 C315 126 386 124 421 155 C460 190 452 260 407 292 C354 331 282 302 261 242 C248 201 251 164 275 145Z" fill="#1f63c7" opacity="0.22" className="perf-warning" />
          <path d="M232 228 C280 196 380 190 446 230 C494 260 505 341 460 394 C392 470 266 430 227 348 C205 302 203 250 232 228Z" fill="#1f63c7" opacity="0.18" className="perf-warning" />
          <path d="M250 676 C292 702 388 720 438 707 C446 758 411 839 329 854 C257 831 225 756 250 676Z" fill="#e23838" opacity="0.18" />
        </>
      ) : null}

      {scene === "comparison" && recovered ? (
        <path d="M936 150 C1012 126 1110 130 1168 196 C1245 283 1188 434 1064 460 C946 484 872 394 880 285 C884 223 898 171 936 150Z" fill="#e23838" opacity="0.16" />
      ) : null}

      {showFlows
        ? flows.map((flow) => {
            const color = flow.color === "blue" ? "#1f63c7" : flow.color === "red" ? "#e23838" : "#9fb9e8";
            const dash = flow.color === "blue" ? "18 22" : "20 20";
            return (
              <g key={flow.id} filter={`url(#flow-glow-${scene})`} opacity={flow.opacity ?? 0.78}>
                <path
                  d={flow.d}
                  fill="none"
                  stroke={color}
                  strokeWidth={Math.max(3, flow.width - 1)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dash}
                  className="reference-flow"
                  style={{ animationDuration: `${flow.speed ?? 3}s`, animationDelay: `${flow.delay ?? 0}s` }}
                />
                <path
                  d={flow.d}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={Math.max(1.5, flow.width - 4)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="3 42"
                  className="reference-flow"
                  style={{ animationDuration: `${(flow.speed ?? 3) * 0.82}s`, animationDelay: `${(flow.delay ?? 0) + 0.15}s` }}
                  opacity="0.7"
                />
              </g>
            );
          })
        : null}
    </svg>
  );
}

"use client";

import type { CSSProperties } from "react";

type FlowColor = "red" | "blue" | "transition";

type StaticFlowArrow = {
  id: string;
  color: FlowColor;
  x: number;
  y: number;
  rotation: number;
  delay: number;
  scale?: number;
  travel?: number;
  transition?: "blueToRed" | "redToBlue";
};

interface VvStaticArrowOverlayProps {
  opacity?: number;
}

const vvStaticArrows: Record<Exclude<FlowColor, "transition">, StaticFlowArrow[]> = {
  red: [
    { id: "red_ecmo_return_bottom", color: "red", x: 370, y: 928, rotation: 180, delay: 0, scale: 0.82 },
    { id: "red_external_left_lower_up", color: "red", x: 150, y: 800, rotation: -90, delay: 0.12, scale: 0.82 },
    { id: "red_external_left_upper_up", color: "red", x: 150, y: 555, rotation: -90, delay: 0.24, scale: 0.82 },
    { id: "red_return_to_venous", color: "red", x: 300, y: 590, rotation: 55, delay: 0.36, scale: 0.75 },
    { id: "red_left_lung_oxygenation", color: "red", x: 385, y: 455, rotation: -90, delay: 0.48, scale: 0.78, travel: 15 },
    { id: "red_center_return_flow", color: "red", x: 540, y: 650, rotation: 180, delay: 0.96, scale: 0.72 },
    { id: "red_right_heart_to_pulmonary", color: "red", x: 850, y: 505, rotation: -18, delay: 1.09, scale: 0.74 },
    { id: "red_return_internal_right", color: "red", x: 560, y: 716, rotation: 0, delay: 0.6, scale: 0.78 },
    { id: "red_left_heart_to_aorta", color: "red", x: 760, y: 270, rotation: 45, delay: 0.84, scale: 0.74 },
    { id: "red_aortic_arch_up", color: "red", x: 640, y: 300, rotation: -90, delay: 0.96, scale: 0.75 },
    { id: "red_aortic_arch_left_branch", color: "red", x: 535, y: 230, rotation: 0, delay: 1.08, scale: 0.74 },
    { id: "red_top_main", color: "red", x: 880, y: 170, rotation: 0, delay: 1.2, scale: 0.92, travel: 16 }
  ],
  blue: [
    { id: "blue_right_venous_return", color: "blue", x: 1245, y: 520, rotation: 0, delay: 0.18, scale: 0.86 },
    { id: "blue_to_pump", color: "blue", x: 1335, y: 690, rotation: 90, delay: 0.31, scale: 0.92, travel: 16 },
    { id: "blue_pump_to_oxygenator_1", color: "blue", x: 1080, y: 928, rotation: 180, delay: 0.44, scale: 0.92, travel: 16 },
    { id: "blue_pump_to_oxygenator_2", color: "blue", x: 790, y: 928, rotation: 180, delay: 0.57, scale: 0.92, travel: 16 },
    { id: "blue_oxygenator_inlet", color: "blue", x: 610, y: 928, rotation: 180, delay: 0.7, scale: 0.7 }
  ]
};

const vvTransitionArrows: StaticFlowArrow[] = [
  { id: "transition_right_capillary_exchange", color: "transition", x: 1215, y: 395, rotation: 90, delay: 0.05, scale: 0.86, travel: 15, transition: "redToBlue" }
];

const arrowStyle = {
  red: {
    fill: "rgba(239, 68, 68, 0.82)",
    stroke: "rgba(185, 28, 28, 0.9)",
    filter: "drop-shadow(0 0 4px rgba(239,68,68,0.35))"
  },
  blue: {
    fill: "rgba(37, 99, 235, 0.82)",
    stroke: "rgba(30, 64, 175, 0.9)",
    filter: "drop-shadow(0 0 4px rgba(37,99,235,0.35))"
  }
};

function FlowArrow({ arrow }: { arrow: StaticFlowArrow }) {
  const style = arrow.color === "transition" ? null : arrowStyle[arrow.color];
  const renderedScale = (arrow.scale ?? 1) * 2.4;
  const motionStyle = {
    "--travel": `${arrow.travel ?? 13}px`,
    animationDelay: `${arrow.delay}s`
  } as CSSProperties;

  return (
    <g transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.rotation}) scale(${renderedScale})`}>
      <g className="vv-arrow-motion" style={motionStyle}>
        <use
          href="#vv-flow-arrow"
          width="48"
          height="28"
          transform="translate(-24 -14)"
          className={arrow.color === "transition" ? "vv-transition-arrow" : undefined}
          fill={style?.fill}
          stroke={style?.stroke}
          strokeWidth="1.5"
          style={{
            filter: style?.filter ?? "drop-shadow(0 0 4px rgba(99,102,241,0.35))",
            animationDelay: arrow.color === "transition" ? `${arrow.delay}s` : undefined,
            animationName:
              arrow.color === "transition" && arrow.transition === "redToBlue"
                ? "vvArrowColorShiftRedToBlue"
                : arrow.color === "transition"
                  ? "vvArrowColorShiftBlueToRed"
                  : undefined
          }}
        />
      </g>
    </g>
  );
}

export function VvStaticArrowOverlay({ opacity = 1 }: VvStaticArrowOverlayProps) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      viewBox="0 0 1514 1039"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <symbol id="vv-flow-arrow" viewBox="0 0 48 28">
          <path d="M2 8 H30 V2 L46 14 L30 26 V20 H2 Z" />
        </symbol>
      </defs>
      <style>
        {`
          .vv-arrow-motion {
            animation: vvArrowFlow 1.45s ease-in-out infinite both;
            transform-box: fill-box;
            transform-origin: center;
          }

          .vv-transition-arrow {
            animation: vvArrowColorShift 1.45s ease-in-out infinite both;
          }

          @keyframes vvArrowFlow {
            0% {
              transform: translateX(calc(var(--travel) * -0.65));
              opacity: 0;
            }
            18% {
              opacity: 0.72;
            }
            55% {
              opacity: 0.95;
            }
            82% {
              opacity: 0.72;
            }
            99% {
              transform: translateX(var(--travel));
              opacity: 0;
            }
            100% {
              transform: translateX(calc(var(--travel) * -0.65));
              opacity: 0;
            }
          }

          @keyframes vvArrowColorShiftBlueToRed {
            0% {
              fill: rgba(37, 99, 235, 0.86);
              stroke: rgba(30, 64, 175, 0.92);
            }
            48% {
              fill: rgba(14, 165, 233, 0.80);
              stroke: rgba(37, 99, 235, 0.82);
            }
            72% {
              fill: rgba(248, 113, 113, 0.82);
              stroke: rgba(220, 38, 38, 0.86);
            }
            100% {
              fill: rgba(239, 68, 68, 0.86);
              stroke: rgba(185, 28, 28, 0.92);
            }
          }

          @keyframes vvArrowColorShiftRedToBlue {
            0% {
              fill: rgba(239, 68, 68, 0.86);
              stroke: rgba(185, 28, 28, 0.92);
            }
            48% {
              fill: rgba(248, 113, 113, 0.82);
              stroke: rgba(220, 38, 38, 0.86);
            }
            72% {
              fill: rgba(14, 165, 233, 0.80);
              stroke: rgba(37, 99, 235, 0.82);
            }
            100% {
              fill: rgba(37, 99, 235, 0.86);
              stroke: rgba(30, 64, 175, 0.92);
            }
          }
        `}
      </style>
      {vvStaticArrows.red.map((arrow) => (
        <FlowArrow key={arrow.id} arrow={arrow} />
      ))}
      {vvTransitionArrows.map((arrow) => (
        <FlowArrow key={arrow.id} arrow={arrow} />
      ))}
      {vvStaticArrows.blue.map((arrow) => (
        <FlowArrow key={arrow.id} arrow={arrow} />
      ))}
    </svg>
  );
}

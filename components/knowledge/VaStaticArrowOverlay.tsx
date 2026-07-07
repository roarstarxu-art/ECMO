"use client";

import type { CSSProperties } from "react";

type FlowColor = "red" | "blue";

type StaticFlowArrow = {
  id: string;
  color: FlowColor;
  x: number;
  y: number;
  rotation: number;
  delay: number;
  scale?: number;
  travel?: number;
};

interface VaStaticArrowOverlayProps {
  opacity?: number;
}

const vaStaticArrows: Record<FlowColor, StaticFlowArrow[]> = {
  red: [
    { id: "red_top_systemic_left", color: "red", x: 905, y: 205, rotation: 180, delay: 0, scale: 1.02, travel: 17 },
    { id: "red_right_capillary_entry", color: "red", x: 1265, y: 330, rotation: 180, delay: 0.18, scale: 1.0, travel: 16 },
    { id: "red_right_capillary_down", color: "red", x: 1150, y: 475, rotation: 90, delay: 0.36, scale: 0.92, travel: 15 },
    { id: "red_external_return_up", color: "red", x: 1337, y: 680, rotation: -90, delay: 0.54, scale: 0.98, travel: 17 },
    { id: "red_oxygenator_outlet", color: "red", x: 1240, y: 952, rotation: 0, delay: 0.72, scale: 1.0, travel: 17 }
  ],
  blue: [
    { id: "blue_right_venous_down", color: "blue", x: 1148, y: 600, rotation: 90, delay: 0.08, scale: 0.84, travel: 15 },
    { id: "blue_to_pump", color: "blue", x: 850, y: 760, rotation: 90, delay: 0.26, scale: 0.86, travel: 15 },
    { id: "blue_pump_to_oxygenator", color: "blue", x: 1018, y: 950, rotation: 0, delay: 0.44, scale: 0.86, travel: 16 }
  ]
};

const arrowStyle = {
  red: {
    fill: "rgba(239, 68, 68, 0.84)",
    stroke: "rgba(185, 28, 28, 0.9)",
    filter: "drop-shadow(0 0 4px rgba(239,68,68,0.34))"
  },
  blue: {
    fill: "rgba(14, 116, 184, 0.86)",
    stroke: "rgba(12, 74, 110, 0.88)",
    filter: "drop-shadow(0 0 4px rgba(14,116,184,0.34))"
  }
};

function FlowArrow({ arrow }: { arrow: StaticFlowArrow }) {
  const style = arrowStyle[arrow.color];
  const renderedScale = (arrow.scale ?? 1) * 2.15;
  const motionStyle = {
    "--travel": `${arrow.travel ?? 14}px`,
    animationDelay: `${arrow.delay}s`
  } as CSSProperties;

  return (
    <g transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.rotation}) scale(${renderedScale})`}>
      <g className="va-arrow-motion" style={motionStyle}>
        <use
          href="#va-flow-arrow"
          width="48"
          height="28"
          transform="translate(-24 -14)"
          fill={style.fill}
          stroke={style.stroke}
          strokeWidth="1.5"
          style={{ filter: style.filter }}
        />
      </g>
    </g>
  );
}

export function VaStaticArrowOverlay({ opacity = 1 }: VaStaticArrowOverlayProps) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      viewBox="0 0 1473 1068"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{ opacity }}
    >
      <defs>
        <symbol id="va-flow-arrow" viewBox="0 0 48 28">
          <path d="M2 8 H30 V2 L46 14 L30 26 V20 H2 Z" />
        </symbol>
      </defs>
      <style>
        {`
          .va-arrow-motion {
            animation: vaArrowFlow 1.45s ease-in-out infinite both;
            transform-box: fill-box;
            transform-origin: center;
          }

          @keyframes vaArrowFlow {
            0% {
              transform: translateX(calc(var(--travel) * -0.62));
              opacity: 0;
            }
            18% {
              opacity: 0.72;
            }
            56% {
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
              transform: translateX(calc(var(--travel) * -0.62));
              opacity: 0;
            }
          }
        `}
      </style>
      {vaStaticArrows.red.map((arrow) => (
        <FlowArrow key={arrow.id} arrow={arrow} />
      ))}
      {vaStaticArrows.blue.map((arrow) => (
        <FlowArrow key={arrow.id} arrow={arrow} />
      ))}
    </svg>
  );
}

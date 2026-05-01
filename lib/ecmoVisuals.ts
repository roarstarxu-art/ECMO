import type { AnimationState, EcmoMode } from "@/lib/types";

export type SceneKind = "vv" | "va" | "comparison";
export type FlowColor = "blue" | "red" | "mixed";

export interface SceneAsset {
  kind: SceneKind;
  src: string;
  width: number;
  height: number;
  title: string;
  subtitle: string;
}

export interface FlowPath {
  id: string;
  d: string;
  color: FlowColor;
  width: number;
  speed?: number;
  delay?: number;
  opacity?: number;
}

export const sceneAssets: Record<SceneKind, SceneAsset> = {
  vv: {
    kind: "vv",
    src: "/ecmo-assets/vv-standard.png",
    width: 1086,
    height: 1448,
    title: "VV ECMO 模式",
    subtitle: "静脉引流 → 膜肺 → 静脉回输"
  },
  va: {
    kind: "va",
    src: "/ecmo-assets/va-standard.png",
    width: 1024,
    height: 1536,
    title: "VA ECMO 模式",
    subtitle: "静脉引流 → 膜肺 → 动脉回输"
  },
  comparison: {
    kind: "comparison",
    src: "/ecmo-assets/differential-vav-standard.png",
    width: 1536,
    height: 1024,
    title: "差异性低氧与 VAV 升级",
    subtitle: "VA 上半身低氧 → 升级 VAV 后氧供改善"
  }
};

export const sceneFlowPaths: Record<SceneKind, FlowPath[]> = {
  vv: [
    {
      id: "vv-blue-drainage",
      color: "blue",
      width: 7,
      speed: 3.8,
      d: "M522 958 C518 1050 535 1150 675 1190 C760 1215 835 1185 856 1080 C872 1010 850 970 827 940"
    },
    {
      id: "vv-blue-pump-to-oxygenator",
      color: "blue",
      width: 6,
      speed: 3.2,
      delay: 0.5,
      d: "M827 940 C838 835 835 705 824 602"
    },
    {
      id: "vv-red-return",
      color: "red",
      width: 7,
      speed: 3.4,
      delay: 0.25,
      d: "M812 490 C800 420 755 325 667 322 C612 321 569 342 546 390"
    }
  ],
  va: [
    {
      id: "va-blue-drainage",
      color: "blue",
      width: 7,
      speed: 3.8,
      d: "M720 900 C755 1040 812 1150 845 1248"
    },
    {
      id: "va-blue-pump-to-oxygenator",
      color: "blue",
      width: 6,
      speed: 3.2,
      delay: 0.55,
      d: "M815 1320 C700 1356 496 1366 312 1328 C232 1312 185 1260 184 1175"
    },
    {
      id: "va-red-arterial-return",
      color: "red",
      width: 7,
      speed: 3,
      delay: 0.2,
      d: "M185 1048 C206 969 318 1002 453 1012 C493 1008 509 960 515 885"
    }
  ],
  comparison: [
    {
      id: "comparison-left-blue-drainage",
      color: "blue",
      width: 6,
      speed: 3.7,
      d: "M382 722 C410 805 455 853 526 858 C558 860 574 820 568 761"
    },
    {
      id: "comparison-left-red-lower",
      color: "red",
      width: 6,
      speed: 3,
      delay: 0.2,
      d: "M510 325 C440 360 358 430 340 557 C332 628 343 687 375 735"
    },
    {
      id: "comparison-right-blue-drainage",
      color: "blue",
      width: 6,
      speed: 3.7,
      d: "M1052 823 C1128 875 1263 874 1297 746 C1314 671 1278 609 1261 559"
    },
    {
      id: "comparison-right-red-arterial",
      color: "red",
      width: 6,
      speed: 3,
      delay: 0.25,
      d: "M1261 350 C1256 287 1182 286 1128 292 C1066 299 1036 346 1001 390"
    },
    {
      id: "comparison-right-red-venous-branch",
      color: "red",
      width: 5,
      speed: 3,
      delay: 0.7,
      d: "M1248 348 C1164 322 1089 322 1052 356 C1022 383 1004 413 979 443"
    }
  ]
};

export function getSceneKind(mode: EcmoMode, state: AnimationState): SceneKind {
  if (mode === "VV") return "vv";
  if (mode === "VA" && (state === "differential_hypoxia" || state === "upper_body_hypoxia_worsening")) return "comparison";
  if (mode === "VAV") return "comparison";
  if (mode === "VA") return "va";
  if (state === "differential_hypoxia" || state === "upper_body_hypoxia_worsening") return "comparison";
  if (state === "circulatory_failure_worsening") return "va";
  return "vv";
}

export function getModeSceneKind(mode: EcmoMode): SceneKind {
  if (mode === "VA") return "va";
  if (mode === "VAV") return "comparison";
  return "vv";
}

export function isUpperBodyHypoxia(state: AnimationState) {
  return state === "differential_hypoxia" || state === "upper_body_hypoxia_worsening";
}

export function isRecoveryState(state: AnimationState) {
  return state === "recovery" || state === "vav_selected";
}

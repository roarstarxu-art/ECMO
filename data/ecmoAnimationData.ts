import layerManifest from "@/public/assets/ecmo-layers-v4/layer_manifest.json";

export type EcmoLayerMode = "VV" | "VA" | "VAV";
export type FlowTone = "blue" | "red" | "purple";

export interface FlowPathConfig {
  id: string;
  label: string;
  tone: FlowTone;
  visibleIn: EcmoLayerMode[];
  source: {
    pathId: string;
  };
  opacity?: number;
}

export interface EcmoLayerManifest {
  canvas: {
    width: number;
    height: number;
    ratio?: string;
    background?: string;
  };
}

export const ecmoLayerManifest = layerManifest as unknown as EcmoLayerManifest;

export const ecmoLayerAssetBase = "/assets/ecmo-layers-v4";
export const ecmoFlowPathAsset = "ecmo_flow_paths.svg";

export const ecmoLayerAssets = {
  body: "body_base.png",
  vessels: "vessels_base.png",
  device: "ecmo_device_base.png",
  vaCircuit: "ecmo_va_circuit.png",
  vvCircuit: "ecmo_vv_circuit.png",
  vavBranch: "ecmo_vav_branch.png",
  oxygenVa: "oxygen_va_overlay.png",
  oxygenVav: "oxygen_vav_overlay.png",
  hypoxia: "hypoxia_brain_right_arm.png",
  mixingHigh: "mixing_zone_high.png",
  mixingLow: "mixing_zone_low.png"
} as const;

export const ecmoModeCopy: Record<EcmoLayerMode, { title: string; subtitle: string; teaching: string }> = {
  VV: {
    title: "VV ECMO",
    subtitle: "静脉引流 + 静脉回输",
    teaching: "VV ECMO 支持氧合与 CO2 清除，不直接提供循环支持。"
  },
  VA: {
    title: "VA ECMO",
    subtitle: "静脉引流 + 动脉回输",
    teaching: "股动脉 VA ECMO 可提供循环支持，但心肺恢复不均衡时可能出现差异性低氧。"
  },
  VAV: {
    title: "VAV ECMO",
    subtitle: "VA 基础上增加静脉回输分支",
    teaching: "VAV ECMO 在 VA 基础上增加静脉回输分支，改善上半身尤其脑部与右上肢氧供。"
  }
};

export const ecmoFlowConfigs: FlowPathConfig[] = [
  {
    id: "VV_blue_drain_to_pump",
    label: "VV 静脉引流至泵与膜肺",
    tone: "blue",
    visibleIn: ["VV"],
    source: { pathId: "vv_blue_drainage" }
  },
  {
    id: "VV_red_oxygenator_to_svc_ra",
    label: "VV 氧合血静脉回输",
    tone: "red",
    visibleIn: ["VV"],
    source: { pathId: "vv_red_return" }
  },
  {
    id: "VA_blue_drain_to_pump",
    label: "VA 静脉引流至泵与膜肺",
    tone: "blue",
    visibleIn: ["VA", "VAV"],
    source: { pathId: "va_blue_drainage" }
  },
  {
    id: "VA_red_oxygenator_to_femoral_artery",
    label: "VA 氧合血动脉回输",
    tone: "red",
    visibleIn: ["VA", "VAV"],
    source: { pathId: "va_red_return" }
  },
  {
    id: "VAV_red_added_branch_to_jugular_svc_ra",
    label: "VAV 新增静脉回输分支",
    tone: "red",
    visibleIn: ["VAV"],
    source: { pathId: "vav_red_branch" }
  }
];

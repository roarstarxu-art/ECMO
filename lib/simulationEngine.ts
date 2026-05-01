import type { EndCondition, MetricTrend, MonitorTrend, PatientState, PatientStatus, SimulationActionResult, StateEffect } from "@/lib/simulationTypes";

type PatientStateDraft = PatientState;

const CONTINUE: EndCondition = {
  type: "continue",
  title: "继续观察",
  description: "模拟仍在进行，请继续完成下一步判断。",
  grade: "进行中",
  coreMemory: []
};

export function applyAction(caseId: string, state: PatientState, actionType: string, optionLabel = "操作"): SimulationActionResult {
  const previous = cloneState(state);
  const next = cloneState(state);
  let description = "已执行操作，患者状态发生变化。";

  switch (actionType) {
    case "C1_IDENTIFY_RESP_FAILURE":
      description = "正确识别主矛盾：呼吸衰竭。";
      next.status = "watch";
      break;
    case "C1_MISIDENTIFY_CIRC_FAILURE":
      description = "主矛盾误判，低氧和CO2潴留继续加重。";
      penalize(next, 10);
      next.elapsedMinutes += 10;
      addVitals(next, { HR: 4, MAP: -2, SpO2: -3 });
      addAbg(next, { PaO2: -4, PaCO2: 5, pH: -0.05 });
      next.hemodynamics.lactate += 0.2;
      addRisk(next, "识别延误");
      next.status = "worsening";
      break;
    case "C1_OVERSTATE_DUAL_FAILURE":
      description = "主矛盾不够聚焦，呼吸衰竭处理被延迟。";
      penalize(next, 5);
      next.elapsedMinutes += 5;
      addVitals(next, { SpO2: -2 });
      addAbg(next, { PaO2: -2, PaCO2: 3, pH: -0.03 });
      addRisk(next, "主矛盾判断不清");
      next.status = "worsening";
      break;
    case "C1_REASSESS_RESP_FAILURE":
      description = "复评后纠正判断，重新回到氧合/脱碳主线。";
      reward(next, 5);
      next.status = "watch";
      break;
    case "C1_REPEAT_WRONG_CIRC_FAILURE":
      description = "持续误判导致重度低氧、酸中毒和心律失常风险。";
      penalize(next, 30);
      next.elapsedMinutes += 15;
      setVitals(next, { HR: 160, MAP: 52, SpO2: 58 });
      setAbg(next, { PaO2: 35, PaCO2: 88, pH: 6.98 });
      next.hemodynamics.lactate = 6.2;
      addRisk(next, "重度酸中毒", "室性心律失常风险");
      next.status = "near_death";
      break;
    case "C1_START_VV":
      description = "启动VV支持，氧合与CO2清除开始改善。";
      reward(next, 10);
      next.elapsedMinutes += 30;
      next.ecmo = { ...next.ecmo, mode: "VV", flow: 3.5, sweep: 4, gasFiO2: 1, branchFlowArterial: 0, branchFlowVenous: 0 };
      addVitals(next, { HR: -8, SpO2: 6 });
      addAbg(next, { PaO2: 16, PaCO2: -14, pH: 0.06 });
      next.hemodynamics.lactate -= 0.2;
      next.regionPerfusion = { brain: "mixed", rightArm: "mixed", leftArm: "mixed", lowerBody: "mixed", lowerLimbs: "mixed", mixingZone: "none" };
      removeRisk(next, "重度低氧");
      addRisk(next, "VV运行观察");
      next.status = "watch";
      break;
    case "C1_START_VA_WRONG":
      description = "错误建立动脉端支持，氧合轻度改善但出现不必要动脉置管风险。";
      penalize(next, 15);
      next.elapsedMinutes += 20;
      next.ecmo = { ...next.ecmo, mode: "VA", flow: 3.2, sweep: 3, gasFiO2: 1, cannulaRisk: "limb_ischemia" };
      addVitals(next, { MAP: 4, SpO2: 2 });
      addAbg(next, { PaO2: 4, PaCO2: -3 });
      next.hemodynamics.lowerLimbPerfusion = "watch";
      addRisk(next, "模式过度", "动脉置管风险", "穿刺点出血风险");
      next.status = "watch";
      break;
    case "C1_START_VAV_WRONG":
      description = "过早复杂化支持方式，氧合改善有限但增加分支管理风险。";
      penalize(next, 15);
      next.elapsedMinutes += 20;
      next.ecmo = { ...next.ecmo, mode: "VAV", flow: 3.5, branchFlowArterial: 1.5, branchFlowVenous: 2, sweep: 3.5, gasFiO2: 1 };
      addVitals(next, { SpO2: 4 });
      addAbg(next, { PaO2: 8, PaCO2: -5 });
      addRisk(next, "模式复杂化", "分支流量管理风险");
      next.status = "watch";
      break;
    case "C1_CORRECT_TO_VV":
      description = "纠正为VV支持，氧合和CO2清除转入改善轨道。";
      reward(next, 5);
      next.ecmo = { ...next.ecmo, mode: "VV", flow: 3.5, sweep: 4, branchFlowArterial: 0, branchFlowVenous: 0, gasFiO2: 1, cannulaRisk: "none" };
      next.hemodynamics.lowerLimbPerfusion = "good";
      next.vitals.SpO2 = Math.max(next.vitals.SpO2 ?? 0, 88);
      next.abg.PaO2 = Math.max(next.abg.PaO2, 68);
      next.abg.PaCO2 = Math.min(next.abg.PaCO2, 46);
      next.abg.pH = Math.max(next.abg.pH, 7.3);
      addRisk(next, "已纠正为VV");
      next.status = "watch";
      break;
    case "C1_MAINTAIN_WRONG_MODE":
      description = "错误模式未纠正，治疗方向持续偏离。";
      penalize(next, 25);
      addRisk(next, "模式失配未纠正");
      next.status = "critical";
      break;
    case "C1_CORRECT_NURSING_FOCUS_VV":
      description = "护理观察重点正确，VV运行进入稳定复评。";
      reward(next, 10);
      addRisk(next, "护理观察正确");
      next.status = "success";
      break;
    case "C1_WRONG_NURSING_FOCUS_VA":
      description = "护理观察重点偏离VV运行风险。";
      penalize(next, 8);
      addRisk(next, "护理观察重点偏离");
      next.status = "watch";
      break;
    case "C1_WRONG_SPO2_TARGET":
      description = "单一追求SpO2，忽略脱碳、再循环和肺保护。";
      penalize(next, 8);
      addRisk(next, "单一SpO2判断风险");
      next.status = "watch";
      break;

    case "C2_IDENTIFY_CIRC_FAILURE":
      description = "正确识别主矛盾：循环衰竭。";
      next.status = "watch";
      break;
    case "C2_MISIDENTIFY_RESP_FAILURE":
      description = "误判为呼吸主线，循环支持被延误。";
      penalize(next, 10);
      next.elapsedMinutes += 10;
      addVitals(next, { HR: 6, MAP: -6, SBP: -8, DBP: -4, urineOutput: -8 });
      next.hemodynamics.lactate += 0.8;
      addRisk(next, "循环支持延误", "室性心律失常风险");
      next.status = "worsening";
      break;
    case "C2_OVERSTATE_DUAL_FAILURE":
      description = "主矛盾不够聚焦，低灌注继续进展。";
      penalize(next, 5);
      next.elapsedMinutes += 5;
      addVitals(next, { MAP: -4, urineOutput: -5 });
      next.hemodynamics.lactate += 0.5;
      addRisk(next, "主矛盾判断不清");
      next.status = "worsening";
      break;
    case "C2_REASSESS_CIRC_SUPPORT":
      description = "复评后确认应建立循环支持。";
      reward(next, 5);
      next.status = "watch";
      break;
    case "C2_REPEAT_WRONG_RESP_FAILURE":
      description = "持续延误循环支持，患者进入PEA风险状态。";
      penalize(next, 35);
      next.elapsedMinutes += 15;
      setVitals(next, { MAP: 38, SBP: 58, DBP: 34, HR: 156, urineOutput: 0 });
      next.hemodynamics.lactate = 9;
      next.hemodynamics.peripheralPerfusion = "poor";
      addRisk(next, "PEA风险", "严重低灌注", "无尿");
      next.status = "near_death";
      break;
    case "C2_START_VA":
      description = "启动VA支持，MAP、尿量和末梢灌注开始改善。";
      reward(next, 10);
      next.elapsedMinutes += 30;
      next.ecmo = { ...next.ecmo, mode: "VA", flow: 4, sweep: 3, gasFiO2: 1, branchFlowArterial: 4, branchFlowVenous: 0 };
      addVitals(next, { HR: -8, MAP: 10, SBP: 8, DBP: 8, urineOutput: 10 });
      next.hemodynamics.lactate -= 0.3;
      next.hemodynamics.pulsePressure = 6;
      next.hemodynamics.peripheralPerfusion = "acceptable";
      next.hemodynamics.lowerLimbPerfusion = "watch";
      next.regionPerfusion.lowerBody = "good";
      next.regionPerfusion.lowerLimbs = "mixed";
      addRisk(next, "VA运行观察", "脉压差小", "下肢灌注观察");
      next.status = "watch";
      break;
    case "C2_START_VV_WRONG":
      description = "错误选择VV，氧合略改善但循环灌注继续恶化。";
      penalize(next, 20);
      next.elapsedMinutes += 20;
      next.ecmo = { ...next.ecmo, mode: "VV", flow: 3.5, sweep: 3 };
      addVitals(next, { SpO2: 2, MAP: -8, SBP: -10, urineOutput: -10 });
      addAbg(next, { PaO2: 4 });
      next.hemodynamics.lactate += 1.4;
      next.hemodynamics.peripheralPerfusion = "poor";
      addRisk(next, "循环支持不足", "错误选择VV");
      next.status = "critical";
      break;
    case "C2_START_VAV_OVERUSE":
      description = "支持方式过度复杂化，缺乏明确指征。";
      penalize(next, 10);
      next.elapsedMinutes += 20;
      next.ecmo = { ...next.ecmo, mode: "VAV", flow: 4, branchFlowArterial: 2.8, branchFlowVenous: 1.2 };
      addVitals(next, { MAP: 6 });
      next.hemodynamics.lactate -= 0.2;
      addRisk(next, "模式复杂化", "无明确VAV指征");
      next.status = "watch";
      break;
    case "C2_CORRECT_TO_VA":
      description = "纠正为VA支持，循环灌注开始改善。";
      reward(next, 5);
      next.ecmo = { ...next.ecmo, mode: "VA", flow: 4, branchFlowArterial: 0, branchFlowVenous: 0 };
      next.vitals.MAP = Math.max(next.vitals.MAP, 66);
      next.hemodynamics.lactate = Math.min(next.hemodynamics.lactate, 6.1);
      next.vitals.urineOutput = Math.max(next.vitals.urineOutput, 20);
      next.hemodynamics.peripheralPerfusion = "acceptable";
      next.hemodynamics.lowerLimbPerfusion = "watch";
      addRisk(next, "已纠正为VA");
      next.status = "watch";
      break;
    case "C2_MAINTAIN_WRONG_MODE":
      description = "循环支持不足未纠正，患者进入崩溃边缘。";
      penalize(next, 30);
      setVitals(next, { MAP: 35, HR: 165, urineOutput: 0 });
      next.hemodynamics.lactate = 10;
      addRisk(next, "循环崩溃", "PEA风险");
      next.status = "near_death";
      break;
    case "C2_CORRECT_ABP_UNDERSTANDING":
      description = "正确理解VA早期ABP波形和脉压差。";
      reward(next, 10);
      next.status = "watch";
      break;
    case "C2_WRONG_ABP_STOP":
      description = "误判设备异常，循环灌注再次恶化。";
      penalize(next, 10);
      addVitals(next, { MAP: -8, urineOutput: -5 });
      next.hemodynamics.lactate += 0.8;
      addRisk(next, "错误判断ECMO异常");
      next.status = "worsening";
      break;
    case "C2_WRONG_ABP_IGNORE":
      description = "过早放松监测，低灌注风险被低估。";
      penalize(next, 10);
      next.hemodynamics.lactate += 0.6;
      addRisk(next, "监测不足");
      next.status = "worsening";
      break;
    case "C2_CORRECT_NURSING_FOCUS_VA":
      description = "护理观察重点正确，循环支持复评达标。";
      reward(next, 10);
      addRisk(next, "护理观察正确");
      next.status = "success";
      break;
    case "C2_WRONG_ONLY_SPO2":
      description = "只看SpO2，低灌注评估不足。";
      penalize(next, 8);
      next.hemodynamics.lactate += 0.4;
      addRisk(next, "低灌注评估不足");
      next.status = "watch";
      break;
    case "C2_WRONG_ONLY_HR":
      description = "只看心率，循环评估不完整。";
      penalize(next, 8);
      addRisk(next, "循环评估不完整");
      next.status = "watch";
      break;

    case "C3_IDENTIFY_DIFFERENTIAL_HYPOXIA":
      description = "正确识别差异性低氧。";
      reward(next, 10);
      next.status = "watch";
      break;
    case "C3_MISIDENTIFY_LOW_FLOW":
      description = "误判为总流量不足，下半身氧供维持但右上肢继续下降。";
      penalize(next, 10);
      next.elapsedMinutes += 10;
      next.ecmo.flow += 0.3;
      addVitals(next, { HR: 5, upperSpO2: -4, lowerSpO2: 1 });
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) - 6;
      addRisk(next, "误判为流量不足", "右上肢氧合继续下降");
      next.regionPerfusion.brain = "low";
      next.regionPerfusion.rightArm = "low";
      next.status = "worsening";
      break;
    case "C3_MISIDENTIFY_LIMB_ISCHEMIA":
      description = "监测窗口错误，上半身低氧处理被延误。";
      penalize(next, 10);
      next.elapsedMinutes += 10;
      addVitals(next, { upperSpO2: -3 });
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) - 5;
      next.hemodynamics.lactate += 0.4;
      addRisk(next, "监测窗口错误", "上半身低氧延误");
      next.status = "worsening";
      break;
    case "C3_REASSESS_DIFFERENTIAL_HYPOXIA":
      description = "复评后确认右上肢/右桡动脉为关键窗口。";
      reward(next, 5);
      next.status = "watch";
      break;
    case "C3_REPEAT_WRONG_MECHANISM":
      description = "持续误判导致冠脑供氧进一步下降。";
      penalize(next, 35);
      next.elapsedMinutes += 15;
      setVitals(next, { upperSpO2: 58, HR: 158, MAP: 58 });
      next.abg.rightRadialPaO2 = 35;
      next.hemodynamics.lactate = 5.5;
      addRisk(next, "冠脑供氧不足", "恶性心律失常风险", "脑损伤风险");
      next.status = "near_death";
      break;
    case "C3_ADD_VAV":
      description = "升级VAV，静脉分支改善上半身氧供，同时保留动脉端循环支持。";
      reward(next, 15);
      next.elapsedMinutes += 30;
      next.ecmo = { ...next.ecmo, mode: "VAV", flow: 4.5, branchFlowArterial: 3, branchFlowVenous: 1.5 };
      addVitals(next, { upperSpO2: 15, HR: -8 });
      next.vitals.MAP = Math.max(next.vitals.MAP, 70);
      addAbg(next, { PaO2: 20, PaCO2: -5 });
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) + 38;
      next.hemodynamics.lactate -= 0.2;
      next.regionPerfusion = { brain: "good", rightArm: "good", leftArm: "good", lowerBody: "good", lowerLimbs: "good", mixingZone: "abdominal_aorta" };
      removeRisk(next, "上半身低氧");
      addRisk(next, "VAV运行观察", "分支流量平衡观察");
      next.status = "watch";
      break;
    case "C3_CONTINUE_VA_WRONG":
      description = "继续原支持策略，上半身氧供不足继续加重。";
      penalize(next, 15);
      next.elapsedMinutes += 10;
      addVitals(next, { upperSpO2: -6, HR: 8 });
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) - 8;
      next.hemodynamics.lactate += 0.7;
      addRisk(next, "差异性低氧未处理", "ST段改变风险");
      next.status = "critical";
      break;
    case "C3_DIRECT_VV_WRONG":
      description = "直接改为VV导致动脉端循环支持丢失，灌注快速恶化。";
      penalize(next, 20);
      next.elapsedMinutes += 10;
      next.ecmo = { ...next.ecmo, mode: "VV", flow: 3.5, branchFlowArterial: 0, branchFlowVenous: 3.5 };
      addVitals(next, { MAP: -18, urineOutput: -20, lowerSpO2: -8 });
      next.hemodynamics.lactate += 2;
      next.hemodynamics.peripheralPerfusion = "poor";
      next.hemodynamics.lowerLimbPerfusion = "poor";
      addRisk(next, "动脉端循环支持丢失", "低灌注");
      next.status = "critical";
      break;
    case "C3_INCREASE_FLOW_ONLY":
      description = "单纯升高流量，下半身维持但上半身低氧未解决。";
      penalize(next, 8);
      next.elapsedMinutes += 10;
      next.ecmo.flow += 0.5;
      addVitals(next, { lowerSpO2: 1, upperSpO2: -2, MAP: 2 });
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) - 4;
      addRisk(next, "单纯升流量无效", "混合平面问题未解决");
      next.status = "worsening";
      break;
    case "C3_CORRECT_TO_VAV":
      description = "纠正为VAV，上半身氧供开始恢复。";
      reward(next, 8);
      next.ecmo = { ...next.ecmo, mode: "VAV", flow: 4.5, branchFlowArterial: 3, branchFlowVenous: 1.5 };
      next.vitals.upperSpO2 = Math.max(next.vitals.upperSpO2 ?? 0, 92);
      next.abg.rightRadialPaO2 = Math.max(next.abg.rightRadialPaO2 ?? 0, 86);
      next.vitals.MAP = Math.max(next.vitals.MAP, 70);
      next.hemodynamics.lactate = Math.min(next.hemodynamics.lactate, 2.2);
      next.regionPerfusion.brain = "good";
      next.regionPerfusion.rightArm = "good";
      next.regionPerfusion.mixingZone = "abdominal_aorta";
      addRisk(next, "已纠正为VAV");
      next.status = "watch";
      break;
    case "C3_MAINTAIN_WRONG_STRATEGY":
      description = "持续未纠正上半身低氧或循环支持不足。";
      penalize(next, 30);
      setVitals(next, { upperSpO2: 55, MAP: 48, HR: 165 });
      next.abg.rightRadialPaO2 = 32;
      next.hemodynamics.lactate = 6.8;
      addRisk(next, "持续冠脑低氧", "室速/脑损伤风险");
      next.status = "near_death";
      break;
    case "C3_CORRECT_NURSING_FOCUS_VAV":
      description = "护理观察重点正确，VAV运行复评达标。";
      reward(next, 10);
      addRisk(next, "护理观察正确");
      next.status = "success";
      break;
    case "C3_WRONG_ONLY_TOTAL_FLOW":
      description = "只看总流量，忽略分支流量和区域氧供。";
      penalize(next, 8);
      addRisk(next, "忽略分支流量");
      next.status = "watch";
      break;
    case "C3_WRONG_IGNORE_BRANCH_FLOW":
      description = "右手血氧恢复后过早放松分支管理。";
      penalize(next, 8);
      addRisk(next, "分支流量管理不足");
      next.status = "watch";
      break;
  }

  return finalizeResult(caseId, previous, next, optionLabel, description);
}

export function autoProgress(caseId: string, state: PatientState): SimulationActionResult {
  const previous = cloneState(state);
  const next = cloneState(state);
  next.elapsedMinutes += 10;
  let description = "时间推进10分钟，患者状态随当前支持策略变化。";

  if (caseId === "ECMO_CASE_01") {
    if (next.ecmo.mode === "NONE") {
      description = "未建立有效支持，低氧、CO2潴留和酸中毒继续进展。";
      addVitals(next, { HR: 3, SpO2: -2 });
      addAbg(next, { PaO2: -3, PaCO2: 4, pH: -0.03 });
      next.hemodynamics.lactate += 0.3;
      next.status = "worsening";
    } else if (next.ecmo.mode === "VV") {
      description = "VV运行中，氧合与脱碳逐步改善。";
      approachVitals(next, { SpO2: 90, HR: 100 }, { SpO2: 1, HR: 2 });
      approachAbg(next, { PaO2: 76, PaCO2: 44, pH: 7.35 }, { PaO2: 3, PaCO2: 3, pH: 0.02 });
      next.regionPerfusion.brain = "mixed";
      next.regionPerfusion.rightArm = "mixed";
      next.regionPerfusion.leftArm = "mixed";
      next.status = "watch";
    } else {
      description = "错误或过度模式下氧合仅轻度改善，相关管路风险仍需警惕。";
      addVitals(next, { SpO2: 1 });
      addAbg(next, { PaO2: 2, PaCO2: -1 });
      addRisk(next, "模式风险需复评");
      next.status = "watch";
    }
  }

  if (caseId === "ECMO_CASE_02") {
    if (next.ecmo.mode === "NONE") {
      description = "循环支持未建立，低灌注继续恶化。";
      addVitals(next, { HR: 4, MAP: -4, urineOutput: -5 });
      next.hemodynamics.lactate += 0.7;
      next.hemodynamics.peripheralPerfusion = "poor";
      next.status = "worsening";
    } else if (next.ecmo.mode === "VV") {
      description = "氧合略改善，但循环支持不足，MAP下降、乳酸升高。";
      addVitals(next, { SpO2: 1, MAP: -4, urineOutput: -5 });
      next.hemodynamics.lactate += 0.5;
      next.status = "critical";
    } else if (next.ecmo.mode === "VA") {
      description = "VA运行中，灌注逐步改善但脉压差仍需持续复评。";
      approachVitals(next, { MAP: 70, HR: 105, urineOutput: 35 }, { MAP: 3, HR: 2, urineOutput: 5 });
      approachLactate(next, 3.5, 0.4);
      next.hemodynamics.peripheralPerfusion = "acceptable";
      next.regionPerfusion.lowerBody = "good";
      next.status = "watch";
    } else {
      description = "复杂模式下有一定循环改善，但管理风险增加。";
      approachVitals(next, { MAP: 68 }, { MAP: 2 });
      approachLactate(next, 5.5, 0.2);
      addRisk(next, "复杂模式管理风险");
      next.status = "watch";
    }
  }

  if (caseId === "ECMO_CASE_03") {
    if (next.ecmo.mode === "VA") {
      description = "VA下混合区仍偏高，上半身氧供继续下降，下半身氧合维持。";
      addVitals(next, { upperSpO2: -2, HR: 2 });
      next.vitals.lowerSpO2 = clamp((next.vitals.lowerSpO2 ?? 98), 96, 100);
      next.abg.rightRadialPaO2 = (next.abg.rightRadialPaO2 ?? 0) - 3;
      next.hemodynamics.lactate += 0.2;
      next.regionPerfusion.mixingZone = "aortic_arch";
      next.status = "worsening";
    } else if (next.ecmo.mode === "VAV") {
      description = "VAV运行中，上半身氧供逐步改善，混合区下移。";
      approachVitals(next, { upperSpO2: 94, HR: 98 }, { upperSpO2: 2, HR: 2 });
      approachRightRadial(next, 90, 4);
      approachLactate(next, 1.8, 0.2);
      next.regionPerfusion.brain = "good";
      next.regionPerfusion.rightArm = "good";
      next.regionPerfusion.mixingZone = "abdominal_aorta";
      next.status = "watch";
    } else if (next.ecmo.mode === "VV") {
      description = "误改VV后动脉端循环支持不足，灌注继续恶化。";
      addVitals(next, { MAP: -4, urineOutput: -5 });
      next.hemodynamics.lactate += 0.5;
      next.status = "critical";
    }
  }

  return finalizeResult(caseId, previous, next, "推进10分钟", description);
}

export function checkEndCondition(caseId: string, state: PatientState): EndCondition {
  if (isDeathState(state)) {
    return {
      type: "death",
      title: "抢救失败",
      description: "关键生理指标已进入不可逆风险区间，模拟判定为死亡结局。",
      grade: "抢救失败",
      coreMemory: ["持续低氧、严重低灌注或重度酸中毒必须在恶化前纠正。", "错误方向持续推进会快速压缩复评窗口。"]
    };
  }

  if (caseId === "ECMO_CASE_01" && state.status === "success" && state.ecmo.mode === "VV") {
    return successEnding("病例通过：呼吸主矛盾识别与VV运行观察正确", ["重度ARDS且循环尚可时，先看氧合/脱碳主线。", "VV运行中要看血气趋势、再循环、膜肺压差与管路固定。"], state.score);
  }
  if (caseId === "ECMO_CASE_02" && state.status === "success" && state.ecmo.mode === "VA") {
    return successEnding("病例通过：循环主矛盾识别与VA运行观察正确", ["低MAP、高乳酸、少尿和LVEF低提示循环衰竭主线。", "VA早期脉压差小不等于设备异常，要结合MAP、乳酸、尿量和心功能复评。"], state.score);
  }
  if (caseId === "ECMO_CASE_03" && state.status === "success" && state.ecmo.mode === "VAV" && (state.vitals.upperSpO2 ?? 0) >= 90) {
    return successEnding("病例通过：差异性低氧识别与VAV升级正确", ["股动脉VA下右上肢低氧要想到差异性低氧。", "VAV后仍需看右桡动脉血气、分支流量、下肢灌注和管路状态。"], state.score);
  }

  if (state.wrongCount >= 3 || state.riskFlags.includes("模式失配未纠正")) {
    return {
      type: "failure",
      title: "病例未通过：需复盘关键节点",
      description: "错误操作已经造成明显风险积累，尚未达到死亡阈值，但训练目标未达标。",
      grade: gradeFromScore(state.score),
      coreMemory: ["先识别主矛盾，再选择最匹配支持方式。", "错误后必须及时复评并纠正。"]
    };
  }

  return CONTINUE;
}

export function clampState(state: PatientState): PatientState {
  const next = cloneState(state);
  next.vitals.HR = clamp(next.vitals.HR, 20, 180);
  next.vitals.MAP = clamp(next.vitals.MAP, 20, 110);
  next.vitals.SBP = clampOptional(next.vitals.SBP, 40, 220);
  next.vitals.DBP = clampOptional(next.vitals.DBP, 20, 140);
  next.vitals.SpO2 = clampOptional(next.vitals.SpO2, 30, 100);
  next.vitals.upperSpO2 = clampOptional(next.vitals.upperSpO2, 30, 100);
  next.vitals.lowerSpO2 = clampOptional(next.vitals.lowerSpO2, 30, 100);
  next.vitals.urineOutput = clamp(next.vitals.urineOutput, 0, 100);
  next.abg.PaO2 = clamp(next.abg.PaO2, 20, 200);
  next.abg.PaCO2 = clamp(next.abg.PaCO2, 20, 120);
  next.abg.pH = round(clamp(next.abg.pH, 6.8, 7.55), 2);
  next.abg.rightRadialPaO2 = clampOptional(next.abg.rightRadialPaO2, 20, 200);
  next.abg.lowerLimbPaO2 = clampOptional(next.abg.lowerLimbPaO2, 20, 220);
  next.hemodynamics.lactate = round(clamp(next.hemodynamics.lactate, 0.5, 15), 1);
  next.score = clamp(Math.round(next.score), 0, 100);
  next.score = Math.min(next.score, Math.max(0, 100 - next.wrongCount * 10));
  if (next.status === "near_death") next.score = Math.min(next.score, 40);
  if (next.status === "death") next.score = 0;
  return next;
}

export function getPatientStatus(state: PatientState): PatientStatus {
  if (state.status === "death" || isDeathState(state)) return "death";
  if (state.status === "success") return "success";
  if ((state.vitals.SpO2 ?? state.vitals.upperSpO2 ?? 100) < 65 || state.vitals.MAP < 45 || state.abg.pH < 7.05 || state.hemodynamics.lactate > 8) return "near_death";
  if ((state.vitals.SpO2 ?? state.vitals.upperSpO2 ?? 100) < 75 || state.vitals.MAP < 55 || state.abg.pH < 7.15 || state.hemodynamics.lactate > 6) return "critical";
  if ((state.vitals.SpO2 ?? state.vitals.upperSpO2 ?? 100) < 88 || state.vitals.MAP < 65 || state.abg.PaCO2 > 55 || state.hemodynamics.lactate > 3) return "worsening";
  if (state.status === "initial") return "initial";
  return "stable";
}

export function getMonitorTrend(previousState: PatientState, currentState: PatientState): MonitorTrend {
  const previous = flattenMetrics(previousState);
  const current = flattenMetrics(currentState);
  const trend: MonitorTrend = {};
  Object.keys(current).forEach((key) => {
    if (typeof current[key] !== "number" || typeof previous[key] !== "number") {
      trend[key] = "stable";
      return;
    }
    const diff = current[key] - previous[key];
    const threshold = key === "pH" ? 0.01 : 0.2;
    trend[key] = Math.abs(diff) <= threshold ? "stable" : diff > 0 ? "up" : "down";
  });
  return trend;
}

export function gradeFromScore(score: number, type: EndCondition["type"] = "continue") {
  if (type === "death") return "抢救失败";
  if (score >= 90) return "优秀";
  if (score >= 75) return "通过";
  if (score >= 60) return "勉强通过，需复盘";
  return "未通过";
}

function finalizeResult(caseId: string, previous: PatientState, draft: PatientState, optionLabel: string, description: string): SimulationActionResult {
  let next = clampState(draft);
  if (next.status !== "success" && next.status !== "death") {
    const derived = getPatientStatus(next);
    if (statusRank(derived) > statusRank(next.status)) next.status = derived;
  }
  if (isDeathState(next)) {
    next.status = "death";
    next.score = 0;
  }
  next = clampState(next);
  const changedMetrics = summarizeChanges(previous, next);
  const event = `[${next.elapsedMinutes} min] 选择“${optionLabel}” → ${description}${changedMetrics.length ? ` 生理变化：${changedMetrics.join("，")}。` : ""}${next.riskFlags.length ? ` 风险提示：${next.riskFlags.slice(-3).join("、")}。` : ""}`;
  next.eventLog = [...next.eventLog, event].slice(-24);
  const effect: StateEffect = { description, changedMetrics, riskFlags: next.riskFlags };
  return { state: next, event, effect, endCondition: checkEndCondition(caseId, next) };
}

function successEnding(title: string, coreMemory: string[], score: number): EndCondition {
  return {
    type: "success",
    title,
    description: "关键判断与运行期护理观察达标，模拟患者进入改善通道。",
    grade: gradeFromScore(score),
    coreMemory
  };
}

function cloneState(state: PatientState): PatientState {
  return JSON.parse(JSON.stringify(state)) as PatientState;
}

function penalize(state: PatientState, amount: number) {
  state.score -= amount;
  state.wrongCount += 1;
}

function reward(state: PatientState, amount: number) {
  state.score += amount;
}

function addRisk(state: PatientState, ...risks: string[]) {
  state.riskFlags = Array.from(new Set([...state.riskFlags, ...risks]));
}

function removeRisk(state: PatientState, risk: string) {
  state.riskFlags = state.riskFlags.filter((item) => item !== risk);
}

function addVitals(state: PatientStateDraft, patch: Partial<Record<keyof PatientState["vitals"], number>>) {
  Object.entries(patch).forEach(([key, value]) => {
    if (typeof value !== "number") return;
    const metric = key as keyof PatientState["vitals"];
    const current = state.vitals[metric];
    if (typeof current === "number") {
      state.vitals = { ...state.vitals, [metric]: current + value };
    }
  });
}

function setVitals(state: PatientStateDraft, patch: Partial<PatientState["vitals"]>) {
  state.vitals = { ...state.vitals, ...patch };
}

function addAbg(state: PatientStateDraft, patch: Partial<Record<keyof PatientState["abg"], number>>) {
  Object.entries(patch).forEach(([key, value]) => {
    if (typeof value !== "number") return;
    const metric = key as keyof PatientState["abg"];
    const current = state.abg[metric];
    if (typeof current === "number") {
      state.abg = { ...state.abg, [metric]: current + value };
    }
  });
}

function setAbg(state: PatientStateDraft, patch: Partial<PatientState["abg"]>) {
  state.abg = { ...state.abg, ...patch };
}

function approachVitals(state: PatientStateDraft, targets: Partial<Record<keyof PatientState["vitals"], number>>, steps: Partial<Record<keyof PatientState["vitals"], number>>) {
  Object.entries(targets).forEach(([key, target]) => {
    if (typeof target !== "number") return;
    const metric = key as keyof PatientState["vitals"];
    const current = state.vitals[metric];
    if (typeof current !== "number") return;
    const step = steps[metric] ?? 1;
    state.vitals = { ...state.vitals, [metric]: approach(current, target, step) };
  });
}

function approachAbg(state: PatientStateDraft, targets: Partial<Record<keyof PatientState["abg"], number>>, steps: Partial<Record<keyof PatientState["abg"], number>>) {
  Object.entries(targets).forEach(([key, target]) => {
    if (typeof target !== "number") return;
    const metric = key as keyof PatientState["abg"];
    const current = state.abg[metric];
    if (typeof current !== "number") return;
    const step = steps[metric] ?? 1;
    state.abg = { ...state.abg, [metric]: approach(current, target, step) };
  });
}

function approachLactate(state: PatientStateDraft, target: number, step: number) {
  state.hemodynamics.lactate = approach(state.hemodynamics.lactate, target, step);
}

function approachRightRadial(state: PatientStateDraft, target: number, step: number) {
  state.abg.rightRadialPaO2 = approach(state.abg.rightRadialPaO2 ?? target, target, step);
}

function approach(current: number, target: number, step: number) {
  if (current < target) return Math.min(target, current + step);
  if (current > target) return Math.max(target, current - step);
  return current;
}

function summarizeChanges(previous: PatientState, current: PatientState) {
  const metrics: Array<[string, number | undefined, number | undefined, string]> = [
    ["SpO2", previous.vitals.SpO2, current.vitals.SpO2, "%"],
    ["右手SpO2", previous.vitals.upperSpO2, current.vitals.upperSpO2, "%"],
    ["下肢SpO2", previous.vitals.lowerSpO2, current.vitals.lowerSpO2, "%"],
    ["MAP", previous.vitals.MAP, current.vitals.MAP, ""],
    ["HR", previous.vitals.HR, current.vitals.HR, ""],
    ["尿量", previous.vitals.urineOutput, current.vitals.urineOutput, ""],
    ["PaO2", previous.abg.PaO2, current.abg.PaO2, ""],
    ["PaCO2", previous.abg.PaCO2, current.abg.PaCO2, ""],
    ["pH", previous.abg.pH, current.abg.pH, ""],
    ["右桡PaO2", previous.abg.rightRadialPaO2, current.abg.rightRadialPaO2, ""],
    ["乳酸", previous.hemodynamics.lactate, current.hemodynamics.lactate, ""],
    ["ECMO流量", previous.ecmo.flow, current.ecmo.flow, " L/min"]
  ];
  return metrics
    .filter(([, before, after]) => typeof before === "number" && typeof after === "number" && Math.abs((after ?? 0) - (before ?? 0)) > 0.01)
    .map(([label, before, after, unit]) => `${label} ${formatMetric(before)}→${formatMetric(after)}${unit}`);
}

function flattenMetrics(state: PatientState): Record<string, number> {
  return {
    HR: state.vitals.HR,
    MAP: state.vitals.MAP,
    SpO2: state.vitals.SpO2 ?? 0,
    upperSpO2: state.vitals.upperSpO2 ?? 0,
    lowerSpO2: state.vitals.lowerSpO2 ?? 0,
    urineOutput: state.vitals.urineOutput,
    lactate: state.hemodynamics.lactate,
    pH: state.abg.pH,
    PaO2: state.abg.PaO2,
    PaCO2: state.abg.PaCO2,
    rightRadialPaO2: state.abg.rightRadialPaO2 ?? 0,
    ecmoFlow: state.ecmo.flow,
    sweep: state.ecmo.sweep ?? 0
  };
}

function isDeathState(state: PatientState) {
  const spo2 = state.vitals.SpO2 ?? state.vitals.upperSpO2 ?? 100;
  return spo2 < 60 || state.abg.pH < 7 || state.abg.PaCO2 > 90 || state.vitals.MAP < 40 || state.hemodynamics.lactate > 10 || (state.abg.rightRadialPaO2 ?? 200) < 35;
}

function statusRank(status: PatientStatus) {
  const rank: Record<PatientStatus, number> = {
    initial: 0,
    stable: 1,
    watch: 2,
    worsening: 3,
    critical: 4,
    near_death: 5,
    death: 6,
    success: 0
  };
  return rank[status];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clampOptional(value: number | undefined, min: number, max: number) {
  return typeof value === "number" ? clamp(value, min, max) : value;
}

function round(value: number, precision: number) {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
}

function formatMetric(value: number | undefined) {
  if (typeof value !== "number") return "-";
  return Number.isInteger(value) ? String(value) : String(round(value, 2));
}

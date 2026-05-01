import type { SimulationCase } from "@/lib/simulationTypes";

export const simulationCases: SimulationCase[] = [
  {
    id: "ECMO_CASE_01",
    title: "重度 ARDS：以严重呼吸衰竭为主",
    subtitle: "识别主要矛盾，选择合适体外支持方式",
    learningGoals: ["识别主要矛盾为呼吸衰竭", "正确选择 VV ECMO", "掌握 VV ECMO 运行中的护理观察重点"],
    initialState: {
      caseId: "ECMO_CASE_01",
      elapsedMinutes: 0,
      status: "initial",
      vitals: { HR: 126, SBP: 104, DBP: 62, MAP: 76, SpO2: 82, RR: 30, Temp: 37.8, urineOutput: 45 },
      abg: { pH: 7.24, PaO2: 52, PaCO2: 63, HCO3: 22, PF: 52 },
      hemodynamics: {
        lactate: 1.8,
        LVEF: 60,
        pulsePressure: 42,
        cardiacOutputLevel: "normal",
        peripheralPerfusion: "acceptable",
        lowerLimbPerfusion: "good",
        vasoactiveSupport: "去甲肾上腺素 0.05 μg/kg/min"
      },
      respSupport: { airway: "气管插管", ventilatorMode: "A/C", VT: 360, PEEP: 14, FiO2: 100 },
      ecmo: { mode: "NONE", flow: 0, sweep: 0, gasFiO2: 0, oxygenatorStatus: "normal", circuitStatus: "normal", cannulaRisk: "none" },
      regionPerfusion: { brain: "low", rightArm: "low", leftArm: "low", lowerBody: "mixed", lowerLimbs: "mixed", mixingZone: "none" },
      riskFlags: ["重度低氧", "CO2潴留", "酸中毒", "ARDS"],
      score: 100,
      wrongCount: 0,
      eventLog: []
    },
    nodes: [
      {
        id: "C1_N1",
        question: "当前主要矛盾是什么？",
        options: [
          {
            id: "A",
            label: "严重呼吸衰竭",
            actionType: "C1_IDENTIFY_RESP_FAILURE",
            isCorrect: true,
            feedback: "判断正确。当前最突出问题是氧合失败和CO2潴留，循环尚可，应围绕呼吸支持选择ECMO模式。",
            nextNodeId: "C1_N2"
          },
          {
            id: "B",
            label: "严重循环衰竭",
            actionType: "C1_MISIDENTIFY_CIRC_FAILURE",
            isCorrect: false,
            feedback: "判断偏离主矛盾。患者虽然使用少量血管活性药物，但MAP、乳酸、尿量尚可，主要危险来自持续低氧和CO2潴留。",
            nextNodeId: "C1_N1_REASSESS"
          },
          {
            id: "C",
            label: "呼吸与循环均为主要矛盾",
            actionType: "C1_OVERSTATE_DUAL_FAILURE",
            isCorrect: false,
            feedback: "判断不够聚焦。当前存在轻度循环支持，但核心仍是严重呼吸衰竭。",
            nextNodeId: "C1_N1_REASSESS"
          }
        ],
        teachingPoint: "ARDS患者选择ECMO模式时，应先判断主矛盾是氧合/脱碳失败还是循环崩溃。"
      },
      {
        id: "C1_N1_REASSESS",
        question: "病情持续恶化后，现阶段应重新识别的主要矛盾是什么？",
        options: [
          { id: "A", label: "严重呼吸衰竭", actionType: "C1_REASSESS_RESP_FAILURE", isCorrect: true, feedback: "纠正及时。持续低氧和CO2潴留提示仍应优先解决呼吸衰竭。", nextNodeId: "C1_N2" },
          { id: "B", label: "严重循环衰竭", actionType: "C1_REPEAT_WRONG_CIRC_FAILURE", isCorrect: false, feedback: "持续误判导致低氧和酸中毒进一步加重，患者进入危重状态。", nextNodeId: "C1_DEATH_CHECK" }
        ]
      },
      {
        id: "C1_N2",
        question: "当前最匹配的 ECMO 模式是？",
        options: [
          { id: "A", label: "VV ECMO", actionType: "C1_START_VV", isCorrect: true, feedback: "选择正确。VV ECMO可提供氧合与CO2清除支持，符合本例主矛盾。", nextNodeId: "C1_N3" },
          { id: "B", label: "VA ECMO", actionType: "C1_START_VA_WRONG", isCorrect: false, feedback: "VA ECMO主要用于循环支持，本例循环尚可，直接选择VA属于模式过度，并增加动脉置管相关风险。", nextNodeId: "C1_N2_REASSESS" },
          { id: "C", label: "VAV ECMO", actionType: "C1_START_VAV_WRONG", isCorrect: false, feedback: "当前无明确双重失配证据，直接选择VAV会增加复杂性和管路管理风险。", nextNodeId: "C1_N2_REASSESS" }
        ]
      },
      {
        id: "C1_N2_REASSESS",
        question: "当前更合理的调整方向是？",
        options: [
          { id: "A", label: "纠正为 VV ECMO", actionType: "C1_CORRECT_TO_VV", isCorrect: true, feedback: "已纠正为VV ECMO，氧合和CO2清除开始改善。", nextNodeId: "C1_N3" },
          { id: "B", label: "维持当前错误模式，不做调整", actionType: "C1_MAINTAIN_WRONG_MODE", isCorrect: false, feedback: "未纠正模式失配，患者治疗方向错误，病例判定失败。", nextNodeId: "C1_FAILURE_CHECK" }
        ]
      },
      {
        id: "C1_N3",
        question: "VV ECMO 建立后，此时最关键的护理观察重点组合是？",
        options: [
          { id: "A", label: "右上肢氧合、双下肢灌注、脉压差", actionType: "C1_WRONG_NURSING_FOCUS_VA", isCorrect: false, feedback: "这些更偏VA或差异性低氧观察重点。本例VV运行中应重点关注血气趋势、再循环、膜肺和管路。", nextNodeId: "C1_N3_RETRY" },
          { id: "B", label: "血气趋势、再循环、膜肺前后压差、管路固定", actionType: "C1_CORRECT_NURSING_FOCUS_VV", isCorrect: true, feedback: "正确。VV运行中需关注氧合/脱碳趋势、再循环、管路固定、膜肺状态和抗凝相关风险。", nextNodeId: "C1_SUCCESS_CHECK" },
          { id: "C", label: "只要 SpO2 升到95%以上即可判断治疗成功", actionType: "C1_WRONG_SPO2_TARGET", isCorrect: false, feedback: "判断过于单一。VV ECMO后SpO2不一定达到正常高值，应结合血气、CO2清除、氧供氧耗和临床灌注综合判断。", nextNodeId: "C1_N3_RETRY" }
        ]
      }
    ]
  },
  {
    id: "ECMO_CASE_02",
    title: "急性心源性休克：以严重循环衰竭为主",
    subtitle: "识别低灌注，选择合适循环支持方式",
    learningGoals: ["识别主要矛盾为循环衰竭", "正确选择 VA ECMO", "掌握 VA ECMO 运行中的护理观察重点"],
    initialState: {
      caseId: "ECMO_CASE_02",
      elapsedMinutes: 0,
      status: "initial",
      vitals: { HR: 138, SBP: 76, DBP: 48, MAP: 56, SpO2: 95, RR: 24, Temp: 36.2, urineOutput: 10 },
      abg: { pH: 7.19, PaO2: 88, PaCO2: 35 },
      hemodynamics: { lactate: 6.4, LVEF: 18, pulsePressure: 28, cardiacOutputLevel: "poor", peripheralPerfusion: "cold", lowerLimbPerfusion: "good", vasoactiveSupport: "去甲肾上腺素0.45 μg/kg/min + 肾上腺素0.08 μg/kg/min" },
      respSupport: { airway: "气管插管", ventilatorMode: "有创机械通气", FiO2: 50 },
      ecmo: { mode: "NONE", flow: 0, sweep: 0, gasFiO2: 0, oxygenatorStatus: "normal", circuitStatus: "normal", cannulaRisk: "none" },
      regionPerfusion: { brain: "mixed", rightArm: "mixed", leftArm: "mixed", lowerBody: "low", lowerLimbs: "low", mixingZone: "none" },
      riskFlags: ["心源性休克", "高乳酸", "少尿", "低灌注", "高剂量血管活性药"],
      score: 100,
      wrongCount: 0,
      eventLog: []
    },
    nodes: [
      {
        id: "C2_N1",
        question: "该患者当前最主要的问题是什么？",
        options: [
          { id: "A", label: "严重呼吸衰竭", actionType: "C2_MISIDENTIFY_RESP_FAILURE", isCorrect: false, feedback: "当前PaO2尚可，氧合并非主要矛盾。误将重点放在呼吸支持会延误循环支持时机。", nextNodeId: "C2_N1_REASSESS" },
          { id: "B", label: "严重循环衰竭", actionType: "C2_IDENTIFY_CIRC_FAILURE", isCorrect: true, feedback: "判断正确。患者存在低MAP、高乳酸、少尿、四肢湿冷和LVEF显著下降，主要矛盾是循环衰竭。", nextNodeId: "C2_N2" },
          { id: "C", label: "呼吸与循环同等为主要矛盾", actionType: "C2_OVERSTATE_DUAL_FAILURE", isCorrect: false, feedback: "判断不够聚焦。本例核心致命问题是循环崩溃，不是原发性氧合障碍。", nextNodeId: "C2_N1_REASSESS" }
        ]
      },
      {
        id: "C2_N1_REASSESS",
        question: "病情继续恶化后，此时最应立即纠正的方向是？",
        options: [
          { id: "A", label: "建立循环支持", actionType: "C2_REASSESS_CIRC_SUPPORT", isCorrect: true, feedback: "纠正及时。当前应优先恢复循环灌注。", nextNodeId: "C2_N2" },
          { id: "B", label: "继续按呼吸衰竭思路处理", actionType: "C2_REPEAT_WRONG_RESP_FAILURE", isCorrect: false, feedback: "持续延误循环支持，患者进入心搏骤停风险状态。", nextNodeId: "C2_DEATH_CHECK" }
        ]
      },
      {
        id: "C2_N2",
        question: "当前最匹配的 ECMO 模式是？",
        options: [
          { id: "A", label: "VV ECMO", actionType: "C2_START_VV_WRONG", isCorrect: false, feedback: "VV ECMO不直接提供循环支持，无法解决低灌注主矛盾。", nextNodeId: "C2_N2_REASSESS" },
          { id: "B", label: "VA ECMO", actionType: "C2_START_VA", isCorrect: true, feedback: "选择正确。VA ECMO可提供循环支持，适合难治性心源性休克。", nextNodeId: "C2_N3" },
          { id: "C", label: "VAV ECMO", actionType: "C2_START_VAV_OVERUSE", isCorrect: false, feedback: "本例无明显上半身低氧或双重失配证据，首选仍应是VA ECMO。", nextNodeId: "C2_N2_REASSESS" }
        ]
      },
      {
        id: "C2_N2_REASSESS",
        question: "当前最应立即升级或纠正的 ECMO 方向是？",
        options: [
          { id: "A", label: "改为 VA ECMO", actionType: "C2_CORRECT_TO_VA", isCorrect: true, feedback: "已纠正为VA ECMO，循环灌注开始改善。", nextNodeId: "C2_N3" },
          { id: "B", label: "继续错误模式或不处理", actionType: "C2_MAINTAIN_WRONG_MODE", isCorrect: false, feedback: "循环支持不足未纠正，患者进入心搏骤停风险。", nextNodeId: "C2_DEATH_CHECK" }
        ]
      },
      {
        id: "C2_N3",
        question: "VA ECMO 建立后，ABP波形平缓、脉压差小，此时理解最正确的是？",
        options: [
          { id: "A", label: "说明 ECMO 一定运行异常，应立即停机", actionType: "C2_WRONG_ABP_STOP", isCorrect: false, feedback: "判断错误。VA早期可因自身射血弱出现ABP波形平缓和脉压差小，不能据此直接判断ECMO异常。", nextNodeId: "C2_N3_RETRY" },
          { id: "B", label: "结合 MAP、乳酸、尿量、脉压差和心功能恢复综合评估", actionType: "C2_CORRECT_ABP_UNDERSTANDING", isCorrect: true, feedback: "正确。VA运行中应综合MAP、乳酸、尿量、ABP波形、脉压差及心功能恢复判断循环灌注。", nextNodeId: "C2_N4" },
          { id: "C", label: "说明患者已经完全恢复，不需要继续监测", actionType: "C2_WRONG_ABP_IGNORE", isCorrect: false, feedback: "判断错误。VA建立后仍需严密监测循环灌注、心功能恢复、膜肺、管路和肢体灌注。", nextNodeId: "C2_N3_RETRY" }
        ]
      },
      {
        id: "C2_N4",
        question: "此阶段最关键的护理观察重点组合是？",
        options: [
          { id: "A", label: "MAP、脉压差、乳酸、尿量、双下肢灌注，同时检查氧源/电源/气源与膜肺、管路状态", actionType: "C2_CORRECT_NURSING_FOCUS_VA", isCorrect: true, feedback: "正确。VA运行中应重点评估循环灌注、脉压差、乳酸、尿量、双下肢血运及ECMO系统安全。", nextNodeId: "C2_SUCCESS_CHECK" },
          { id: "B", label: "只要 SpO2 正常即可", actionType: "C2_WRONG_ONLY_SPO2", isCorrect: false, feedback: "错误。心源性休克重点不是单看SpO2，而是评估循环灌注是否恢复。", nextNodeId: "C2_N4_RETRY" },
          { id: "C", label: "只关注心率变化即可", actionType: "C2_WRONG_ONLY_HR", isCorrect: false, feedback: "错误。心率只是其中一项，必须结合MAP、尿量、乳酸、脉压差和末梢灌注。", nextNodeId: "C2_N4_RETRY" }
        ]
      }
    ]
  },
  {
    id: "ECMO_CASE_03",
    title: "VA运行中上半身低氧：识别差异性低氧并评估升级VAV",
    subtitle: "识别上半身氧供不足并评估支持策略升级",
    learningGoals: ["识别差异性低氧", "识别右上肢/右桡动脉为关键观察窗口", "正确选择升级 VAV ECMO", "掌握 VAV 运行后的护理观察重点"],
    initialState: {
      caseId: "ECMO_CASE_03",
      elapsedMinutes: 0,
      status: "initial",
      vitals: { HR: 112, MAP: 72, upperSpO2: 78, lowerSpO2: 98, RR: 20, Temp: 36.8, urineOutput: 40 },
      abg: { pH: 7.33, PaO2: 60, PaCO2: 50, rightRadialPaO2: 48, lowerLimbPaO2: 160 },
      hemodynamics: { lactate: 2.2, LVEF: 35, pulsePressure: 18, cardiacOutputLevel: "recovering", peripheralPerfusion: "acceptable", lowerLimbPerfusion: "good", vasoactiveSupport: "低剂量血管活性药物维持" },
      respSupport: { airway: "气管插管", ventilatorMode: "肺保护通气", FiO2: 60, PEEP: 10 },
      ecmo: { mode: "VA", flow: 4.3, sweep: 4, gasFiO2: 1, branchFlowArterial: 4.3, branchFlowVenous: 0, oxygenatorStatus: "normal", circuitStatus: "normal", cannulaRisk: "none" },
      regionPerfusion: { brain: "low", rightArm: "low", leftArm: "mixed", lowerBody: "good", lowerLimbs: "good", mixingZone: "aortic_arch" },
      riskFlags: ["VA运行中", "上半身低氧", "右桡动脉PaO2低", "差异性低氧风险", "肺氧合差", "心脏射血恢复"],
      score: 100,
      wrongCount: 0,
      eventLog: []
    },
    nodes: [
      {
        id: "C3_N1",
        question: "该患者当前最可能存在的核心问题是？",
        options: [
          { id: "A", label: "ECMO总流量不足", actionType: "C3_MISIDENTIFY_LOW_FLOW", isCorrect: false, feedback: "判断不准确。当前膜后氧合良好、下半身氧合好，核心不是总流量不足，而是上半身由低氧自身心肺输出供血。", nextNodeId: "C3_N1_REASSESS" },
          { id: "B", label: "差异性低氧 / 上半身氧供不足", actionType: "C3_IDENTIFY_DIFFERENTIAL_HYPOXIA", isCorrect: true, feedback: "判断正确。右手SpO2低、右桡动脉PaO2低、下肢氧合好，符合股动脉VA下差异性低氧表现。", nextNodeId: "C3_N2" },
          { id: "C", label: "单纯下肢灌注不足", actionType: "C3_MISIDENTIFY_LIMB_ISCHEMIA", isCorrect: false, feedback: "判断不准确。本例下肢氧合和灌注并无首发表现异常，核心问题在上半身低氧。", nextNodeId: "C3_N1_REASSESS" }
        ]
      },
      {
        id: "C3_N1_REASSESS",
        question: "此时最应重新识别的关键机制或观察窗口是什么？",
        options: [
          { id: "A", label: "差异性低氧，重点观察右上肢/右桡动脉", actionType: "C3_REASSESS_DIFFERENTIAL_HYPOXIA", isCorrect: true, feedback: "纠正及时。右上肢/右桡动脉是识别上半身供氧的重要窗口。", nextNodeId: "C3_N2" },
          { id: "B", label: "继续按总流量不足或下肢问题处理", actionType: "C3_REPEAT_WRONG_MECHANISM", isCorrect: false, feedback: "持续误判导致冠脑供氧进一步下降，患者进入严重风险状态。", nextNodeId: "C3_DEATH_CHECK" }
        ]
      },
      {
        id: "C3_N2",
        question: "当前最合理的处理方向是？",
        options: [
          { id: "A", label: "继续维持VA ECMO，不做调整", actionType: "C3_CONTINUE_VA_WRONG", isCorrect: false, feedback: "未针对差异性低氧核心机制处理，上半身氧供不足可继续加重。", nextNodeId: "C3_N2_REASSESS" },
          { id: "B", label: "评估升级为VAV ECMO", actionType: "C3_ADD_VAV", isCorrect: true, feedback: "处理方向正确。VAV通过增加静脉回输，改善肺循环氧合和心脏输出含氧量，同时保留动脉端循环支持。", nextNodeId: "C3_N3" },
          { id: "C", label: "直接改为VV ECMO", actionType: "C3_DIRECT_VV_WRONG", isCorrect: false, feedback: "处理错误。患者仍需要循环支持，直接改VV会丢失动脉端灌注，导致低灌注。", nextNodeId: "C3_N2_REASSESS" },
          { id: "D", label: "单纯上调ECMO流量", actionType: "C3_INCREASE_FLOW_ONLY", isCorrect: false, feedback: "单纯上调流量不一定能解决上半身低氧，可能加重对冲关系或仍无法改善自身心肺输出的低氧问题。", nextNodeId: "C3_N2_REASSESS" }
        ]
      },
      {
        id: "C3_N2_REASSESS",
        question: "病情变化后，此时最应立即调整的方向是？",
        options: [
          { id: "A", label: "升级或恢复并评估VAV ECMO", actionType: "C3_CORRECT_TO_VAV", isCorrect: true, feedback: "纠正及时。已启动VAV方向，上半身氧供开始改善。", nextNodeId: "C3_N3" },
          { id: "B", label: "继续观察或继续错误模式", actionType: "C3_MAINTAIN_WRONG_STRATEGY", isCorrect: false, feedback: "持续未纠正上半身低氧或循环支持不足，患者进入危重结局。", nextNodeId: "C3_DEATH_CHECK" }
        ]
      },
      {
        id: "C3_N3",
        question: "升级VAV后，最关键的护理观察重点组合是？",
        options: [
          { id: "A", label: "右桡动脉血气/右上肢氧合、分支流量平衡、下肢灌注、膜肺与管路检查", actionType: "C3_CORRECT_NURSING_FOCUS_VAV", isCorrect: true, feedback: "正确。VAV运行后应同时关注右上肢氧合、分支流量平衡、下肢灌注和膜肺/管路状态。", nextNodeId: "C3_SUCCESS_CHECK" },
          { id: "B", label: "只看ECMO总流量", actionType: "C3_WRONG_ONLY_TOTAL_FLOW", isCorrect: false, feedback: "错误。VAV不能只看总流量，必须关注动脉支与静脉支分配及区域氧供。", nextNodeId: "C3_N3_RETRY" },
          { id: "C", label: "只要右手血氧恢复，就无需再管分支流量", actionType: "C3_WRONG_IGNORE_BRANCH_FLOW", isCorrect: false, feedback: "错误。右手血氧恢复不代表VAV已稳定，仍需持续观察分支流量、下肢灌注和管路状态。", nextNodeId: "C3_N3_RETRY" }
        ]
      }
    ]
  }
];

export function getSimulationCase(id: string) {
  return simulationCases.find((item) => item.id === id);
}

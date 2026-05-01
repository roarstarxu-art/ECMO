import type { CaseConfig } from "@/lib/types";

export const cases: CaseConfig[] = [
  {
    case_id: "ECMO_CASE_01",
    slug: "ards-vv",
    title: "重度 ARDS：以严重呼吸衰竭为主",
    subtitle: "循环尚可，先看肺，优先 VV ECMO",
    summary: "重度病毒性肺炎 ARDS，机械通气 FiO₂ 100% 下仍严重低氧并 CO₂ 潴留，循环支持需求轻。",
    teachingGoal: "识别主要矛盾为呼吸衰竭，并掌握 VV ECMO 建立后的护理观察重点。",
    learningGoals: ["识别主要矛盾为呼吸衰竭", "正确选择 VV ECMO", "掌握 VV 运行中的护理观察重点"],
    tags: ["重度 ARDS", "呼吸衰竭", "VV", "血气复评"],
    difficulty: "核心必学",
    recommendedMode: "VV",
    startNodeId: "N1",
    baseline: {
      patientInfo: {
        年龄性别: "男，46 岁",
        诊断: "重度病毒性肺炎，重度 ARDS",
        当前状态: "已气管插管，有创机械通气",
        超声: "LVEF 60%",
        心律: "无明显恶性心律失常",
        末梢灌注: "可"
      },
      support: {
        ventilator: "A/C",
        VT: 360,
        PEEP: 14,
        FiO2: 100,
        norepinephrine: 0.05
      },
      vitals: {
        HR: 126,
        BP: "104/62",
        MAP: 76,
        SpO2: 82,
        urine: 45,
        lactate: 1.8
      },
      abg: {
        pH: 7.24,
        PaO2: 52,
        PaCO2: 63,
        HCO3: 22,
        PF: 52
      },
      extra: {
        主线提示: "氧合与脱碳严重失败，循环暂可维持",
        风险: "持续低氧、CO₂ 潴留、酸中毒"
      }
    },
    nodes: [
      {
        id: "N1",
        type: "single_choice",
        question: "当前主要矛盾是什么？",
        options: [
          { key: "A", label: "严重呼吸衰竭" },
          { key: "B", label: "严重循环衰竭" },
          { key: "C", label: "呼吸与循环均为主要矛盾" }
        ],
        correct: "A",
        animationState: "respiratory_failure_worsening",
        status: "危重",
        mode: "NONE",
        nursingFocus: ["连续观察 SpO₂ 与动脉血气趋势", "评估 CO₂ 潴留和酸中毒", "确认循环是否仍可维持"],
        riskTags: ["FiO₂ 100% 仍低氧", "PaCO₂ 升高", "P/F 52"],
        feedback: {
          correct: "判断正确。本例低氧、CO₂ 潴留和 P/F 52 是核心矛盾，血压与乳酸尚未提示严重循环崩溃。",
          wrong: {
            B: "误将重点放在循环支持，会延误对主要呼吸衰竭问题的处理。",
            C: "当前虽有轻度血流动力学支持，但核心仍是呼吸衰竭。"
          },
          keySignals: ["FiO₂ 100% 下 SpO₂ 82%", "PaO₂ 52 mmHg、PaCO₂ 63 mmHg", "LVEF 60%、乳酸 1.8 mmol/L、尿量尚可"],
          nextThinking: "先围绕氧合/脱碳选择 ECMO 模式，再在运行中复评是否出现新的循环问题。",
          nursingFocus: ["严密复测血气", "观察呼吸机参数与平台压趋势", "记录低氧持续时间与意识/心律变化"]
        },
        outcomes: {
          A: {
            next: "N2",
            animationState: "evaluating",
            timelineNote: "识别主矛盾：严重呼吸衰竭。"
          },
          B: {
            next: "N1_B_REVIEW",
            animationState: "respiratory_failure_worsening",
            status: "恶化",
            vitals: { SpO2: 79, MAP: 74, lactate: 2.0 },
            abg: { pH: 7.19, PaO2: 48, PaCO2: 68 },
            riskTags: ["低氧加重", "CO₂ 潴留加重", "酸中毒进展"],
            timelineNote: "误判为循环衰竭，氧合与脱碳问题继续恶化。"
          },
          C: {
            next: "N1_C_REVIEW",
            animationState: "respiratory_failure_worsening",
            status: "恶化",
            riskTags: ["主线不清", "模式选择可能过度复杂"],
            timelineNote: "未能抓住呼吸衰竭主线，进入复评。"
          }
        }
      },
      {
        id: "N1_B_REVIEW",
        type: "single_choice",
        question: "病情持续恶化后，现阶段应重新识别的主要矛盾是什么？",
        options: [
          { key: "A", label: "严重呼吸衰竭" },
          { key: "B", label: "严重循环衰竭" }
        ],
        correct: "A",
        animationState: "respiratory_failure_worsening",
        status: "恶化",
        nursingFocus: ["复评血气恶化速度", "避免被轻度升压药使用误导", "准备呼吸支持路径"],
        riskTags: ["SpO₂ 79%", "pH 7.19", "PaCO₂ 68"],
        feedback: {
          correct: "复评正确。恶化仍集中在低氧和 CO₂ 潴留，应回到呼吸衰竭主线。",
          wrong: {
            B: "仍坚持循环衰竭判断，会继续延误氧合与脱碳支持。"
          },
          keySignals: ["MAP 仍 74 mmHg", "乳酸仅 2.0 mmol/L", "SpO₂、PaO₂、PaCO₂ 与 pH 持续恶化"],
          nextThinking: "需要尽快选择能改善氧合/脱碳的模式。",
          nursingFocus: ["报告持续低氧和酸中毒", "准备 VV 建立后的管路固定与血气复查"]
        },
        outcomes: {
          A: { next: "N2", animationState: "evaluating", timelineNote: "复评后纠正主线：呼吸衰竭。" },
          B: {
            ending: "death_respiratory_acidosis",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 38, MAP: 32, SpO2: 52, lactate: 8.6 },
            abg: { pH: 6.98, PaO2: 34, PaCO2: 92 },
            riskTags: ["持续低氧", "重度酸中毒", "室性心律失常"],
            timelineNote: "持续低氧与 CO₂ 潴留未被有效处理，出现重度酸中毒与室性心律失常。"
          }
        }
      },
      {
        id: "N1_C_REVIEW",
        type: "single_choice",
        question: "该患者当前应优先围绕哪条主线进行 ECMO 选择？",
        options: [
          { key: "A", label: "氧合/脱碳" },
          { key: "B", label: "循环灌注" }
        ],
        correct: "A",
        animationState: "respiratory_failure_worsening",
        status: "恶化",
        nursingFocus: ["抓住氧合/脱碳主线", "持续复评循环是否出现新问题", "避免模式过度复杂化"],
        riskTags: ["主矛盾识别延迟"],
        feedback: {
          correct: "复评正确。本例优先满足氧合/脱碳支持目标。",
          wrong: {
            B: "继续按循环灌注主线处理，会遗漏最致命的呼吸衰竭。"
          },
          keySignals: ["LVEF 60%", "尿量 45 mL/h", "P/F 52 且 PaCO₂ 63 mmHg"],
          nextThinking: "选择最匹配呼吸衰竭的 ECMO 模式。",
          nursingFocus: ["记录血气趋势", "关注机械通气损伤风险", "建立 VV 后观察再循环"]
        },
        outcomes: {
          A: { next: "N2", animationState: "evaluating", timelineNote: "复评后回到氧合/脱碳主线。" },
          B: {
            ending: "death_respiratory_acidosis",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 42, MAP: 35, SpO2: 54, lactate: 8.1 },
            abg: { pH: 7.01, PaO2: 35, PaCO2: 90 },
            riskTags: ["低氧未纠正", "酸中毒加重", "恶性心律失常"],
            timelineNote: "主线持续错误，患者进入不可逆损害。"
          }
        }
      },
      {
        id: "N2",
        type: "single_choice",
        question: "当前最匹配的 ECMO 模式是？",
        options: [
          { key: "A", label: "VV ECMO" },
          { key: "B", label: "VA ECMO" },
          { key: "C", label: "VAV ECMO" }
        ],
        correct: "A",
        animationState: "evaluating",
        status: "危重",
        nursingFocus: ["确认 VV 引流与回输位置", "准备血气复查", "关注管路固定和抗凝"],
        riskTags: ["需快速建立氧合/脱碳支持"],
        feedback: {
          correct: "选择正确。VV ECMO 符合本例呼吸衰竭主矛盾，可改善氧合并清除 CO₂。",
          wrong: {
            B: "VA ECMO 主要提供循环支持，对本例而言属于模式过度。",
            C: "当前无明确证据提示需同时处理双重失配，直接选 VAV 过度复杂化。"
          },
          keySignals: ["循环尚可", "氧合/脱碳严重失败", "无明确上半身低氧与循环崩溃并存证据"],
          nextThinking: "建立 VV 后不能只看 SpO₂，要同步观察血气趋势、再循环和管路状态。",
          nursingFocus: ["膜肺前后压差", "再循环风险", "穿刺点与管路固定", "抗凝相关出血"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VV",
            animationState: "vv_selected",
            status: "改善",
            vitals: { SpO2: 88, MAP: 74, lactate: 1.6 },
            abg: { PaO2: 68, PaCO2: 46 },
            support: { ecmoFlow: 3.8, sweep: 4 },
            riskTags: ["VV 已建立", "需观察再循环", "血气改善中"],
            nursingFocus: ["血气趋势", "再循环", "膜肺前后压差", "管路固定"],
            timelineNote: "VV 建立后 30 分钟：氧合与 CO₂ 潴留改善。"
          },
          B: {
            next: "N2_B_REVIEW",
            mode: "VA",
            animationState: "va_selected",
            status: "恶化",
            vitals: { MAP: 80, SpO2: 84 },
            abg: { PaO2: 56 },
            riskTags: ["模式过度", "插管侧下肢皮温下降", "穿刺点渗血增加"],
            nursingFocus: ["复评主矛盾", "观察下肢灌注", "警惕不必要动脉端风险"],
            timelineNote: "误选 VA：循环指标略上升，但呼吸主矛盾未被充分匹配，动脉端并发风险增加。"
          },
          C: {
            next: "N2_C_REVIEW",
            mode: "VAV",
            animationState: "vav_selected",
            status: "恶化",
            riskTags: ["模式过度复杂", "分支管理负担增加", "主线仍是氧合/脱碳"],
            nursingFocus: ["复评是否真有双重失配", "避免不必要分支复杂度", "回到 VV 目标"],
            timelineNote: "误选 VAV：无双重失配证据，训练进入复评。"
          }
        }
      },
      {
        id: "N2_B_REVIEW",
        type: "single_choice",
        question: "当前更合理的调整方向是？",
        options: [
          { key: "A", label: "改回更匹配呼吸衰竭主矛盾的模式" },
          { key: "B", label: "继续维持 VA，不做调整" }
        ],
        correct: "A",
        animationState: "va_selected",
        status: "恶化",
        nursingFocus: ["复评模式是否解决主矛盾", "观察插管侧肢体灌注", "准备改回 VV"],
        riskTags: ["插管侧下肢皮温下降", "穿刺点渗血增加"],
        feedback: {
          correct: "纠正正确。系统已将训练模式纠正为 VV，继续观察 VV 运行重点。",
          wrong: {
            B: "继续维持不匹配的 VA 会增加动脉端并发风险，且未围绕呼吸衰竭主线优化。"
          },
          keySignals: ["核心问题仍是氧合/脱碳", "下肢灌注和出血风险增加", "无严重循环崩溃证据"],
          nextThinking: "回到 VV 后，重点转入血气趋势、再循环和管路固定。",
          nursingFocus: ["管路固定", "膜肺压差", "再循环评估", "穿刺点观察"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VV",
            animationState: "vv_selected",
            status: "改善",
            vitals: { SpO2: 88, MAP: 74, lactate: 1.6 },
            abg: { PaO2: 68, PaCO2: 46 },
            support: { ecmoFlow: 3.8, sweep: 4 },
            riskTags: ["已纠正为 VV", "血气改善中"],
            nursingFocus: ["血气趋势", "再循环", "膜肺前后压差", "管路固定"],
            timelineNote: "模式纠正为 VV：氧合与脱碳改善。"
          },
          B: {
            ending: "failure_mode_mismatch",
            animationState: "critical",
            status: "危重",
            vitals: { SpO2: 80, MAP: 78, lactate: 3.4 },
            riskTags: ["模式错误未纠正", "动脉端并发风险", "呼吸衰竭未充分处理"],
            timelineNote: "继续维持不匹配模式，病例失败。"
          }
        }
      },
      {
        id: "N2_C_REVIEW",
        type: "single_choice",
        question: "在本例中最应优先满足的支持目标是？",
        options: [
          { key: "A", label: "氧合/脱碳支持" },
          { key: "B", label: "同时处理上半身低氧与循环崩溃" }
        ],
        correct: "A",
        animationState: "vav_selected",
        status: "恶化",
        nursingFocus: ["避免把复杂模式当作默认答案", "回到氧合/脱碳目标", "建立后密切复评"],
        riskTags: ["过度复杂化"],
        feedback: {
          correct: "纠正正确。当前首要目标仍是氧合/脱碳，系统已纠正为 VV。",
          wrong: {
            B: "本例没有上半身低氧与循环崩溃并存证据，继续 VAV 会偏离主线。"
          },
          keySignals: ["LVEF 60%", "乳酸 1.8 mmol/L", "P/F 52 与 PaCO₂ 63 mmHg"],
          nextThinking: "进入 VV 建立后的护理观察。",
          nursingFocus: ["血气趋势", "再循环", "膜肺压差", "管路固定"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VV",
            animationState: "vv_selected",
            status: "改善",
            vitals: { SpO2: 88, MAP: 74, lactate: 1.6 },
            abg: { PaO2: 68, PaCO2: 46 },
            support: { ecmoFlow: 3.8, sweep: 4 },
            riskTags: ["已纠正为 VV", "血气改善中"],
            nursingFocus: ["血气趋势", "再循环", "膜肺前后压差", "管路固定"],
            timelineNote: "模式纠正为 VV：进入运行观察阶段。"
          },
          B: {
            ending: "failure_mode_mismatch",
            animationState: "critical",
            status: "危重",
            vitals: { SpO2: 81, lactate: 3.2 },
            riskTags: ["模式错误未纠正", "主矛盾处理延迟"],
            timelineNote: "继续复杂化处理，病例失败。"
          }
        }
      },
      {
        id: "N3",
        type: "single_choice",
        question: "VV 建立后 30 分钟，此时最关键的护理观察重点组合是？",
        options: [
          { key: "A", label: "右上肢氧合、双下肢灌注、脉压差" },
          { key: "B", label: "血气趋势、再循环、膜肺前后压差、管路固定" },
          { key: "C", label: "只要 SpO₂ 升到 95% 以上即可判断治疗成功" }
        ],
        correct: "B",
        animationState: "vv_selected",
        status: "改善",
        mode: "VV",
        nursingFocus: ["血气趋势", "再循环", "膜肺前后压差", "管路固定"],
        riskTags: ["VV 运行期", "再循环风险", "管路固定风险"],
        feedback: {
          correct: "判断正确。VV 运行后要看氧合/脱碳是否持续改善，并警惕再循环、膜肺阻力变化和管路问题。",
          wrong: {
            A: "这是 VA/VAV 场景中更常被强调的观察组合，不能替代 VV 的血气、再循环和管路重点。",
            C: "SpO₂ 不是唯一成功标准，过度追求 95% 可能忽略肺保护和 ECMO 运行风险。"
          },
          keySignals: ["PaCO₂ 已由 63 降至 46", "SpO₂ 由 82% 升至 88%", "VV 不直接提供循环灌注"],
          nextThinking: "继续以血气趋势和管路安全为核心复评。",
          nursingFocus: ["血气趋势", "再循环", "膜肺前后压差", "管路固定"]
        },
        outcomes: {
          A: {
            ending: "failure_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["护理重点偏离", "再循环可能被漏识别"],
            timelineNote: "观察重点偏离 VV 运行风险，病例失败。"
          },
          B: {
            ending: "success",
            animationState: "recovery",
            status: "改善",
            riskTags: ["氧合改善", "脱碳改善", "护理重点正确"],
            timelineNote: "正确识别 VV 运行护理重点，病例通过。"
          },
          C: {
            ending: "failure_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["单一指标误判", "肺保护风险", "管路风险被忽略"],
            timelineNote: "以单一 SpO₂ 判断成功，病例失败。"
          }
        }
      }
    ],
    successEnding: {
      id: "success",
      type: "success",
      title: "病例通过：VV 模式选择与护理观察正确",
      description: "你正确识别主要矛盾为呼吸衰竭，选择 VV ECMO，并抓住 VV 运行中的血气、再循环、膜肺压差和管路固定重点。",
      coreMemory: ["重度 ARDS，循环尚可，先看肺，优先 VV。", "VV 支持氧合/脱碳，不直接提供循环支持。", "VV 建立后重点看血气趋势、再循环、膜肺压差和管路安全。"],
      animationState: "recovery",
      mode: "VV",
      status: "改善",
      vitals: { SpO2: 91, MAP: 76, lactate: 1.5 },
      abg: { pH: 7.34, PaO2: 74, PaCO2: 42 },
      riskTags: ["报警解除", "氧合改善", "脱碳改善"]
    },
    failureEndings: [
      {
        id: "death_respiratory_acidosis",
        type: "death",
        title: "死亡结局：低氧与酸中毒未被有效纠正",
        description: "持续低氧与 CO₂ 潴留未被有效处理，出现重度酸中毒、室性心律失常，抢救失败。",
        coreMemory: ["主矛盾识别延迟会让正确模式也来不及发挥作用。", "重度 ARDS 且循环尚可时，应尽快回到氧合/脱碳主线。"],
        animationState: "death",
        mode: "NONE",
        status: "死亡",
        vitals: { HR: 0, MAP: 0, SpO2: 0, lactate: 10.2 },
        abg: { pH: 6.92, PaO2: 28, PaCO2: 104 },
        riskTags: ["不可逆损害", "抢救失败"]
      },
      {
        id: "failure_mode_mismatch",
        type: "failure",
        title: "病例失败：模式与主矛盾不匹配",
        description: "模式选择未围绕呼吸衰竭主矛盾，导致支持目标偏离并增加不必要风险。",
        coreMemory: ["ECMO 模式不是越复杂越好。", "先识别主矛盾，再选择最简洁匹配的支持方式。"],
        animationState: "critical",
        status: "危重",
        riskTags: ["模式失配", "风险增加"]
      },
      {
        id: "failure_observation_gap",
        type: "failure",
        title: "病例失败：VV 运行护理重点遗漏",
        description: "建立 VV 后未抓住血气趋势、再循环、膜肺压差和管路安全，无法形成完整护理观察闭环。",
        coreMemory: ["VV 建立不是结束，而是进入连续复评。", "只看 SpO₂ 会漏掉再循环、膜肺阻力和管路问题。"],
        animationState: "critical",
        mode: "VV",
        status: "危重",
        riskTags: ["护理观察不足", "复评缺口"]
      }
    ],
    keyMemoryPoint: "重度 ARDS，循环尚可，先看肺，优先 VV。"
  },
  {
    case_id: "ECMO_CASE_02",
    slug: "cardiogenic-shock-va",
    title: "急性心源性休克：以严重循环衰竭为主",
    subtitle: "低灌注、乳酸高、尿量少，优先 VA ECMO",
    summary: "急性广泛前壁心肌梗死 PCI 后难治性心源性休克，氧合尚可但循环灌注严重不足。",
    teachingGoal: "识别主要矛盾为循环衰竭，选择 VA ECMO，并理解 VA 早期 ABP 波形与护理观察重点。",
    learningGoals: ["识别主要矛盾为循环衰竭", "正确选择 VA ECMO", "掌握 VA 运行中的护理观察重点"],
    tags: ["心源性休克", "循环衰竭", "VA", "低灌注"],
    difficulty: "核心必学",
    recommendedMode: "VA",
    startNodeId: "N1",
    baseline: {
      patientInfo: {
        年龄性别: "女，58 岁",
        诊断: "急性广泛前壁心肌梗死，经 PCI 后",
        当前状态: "难治性心源性休克，有创机械通气",
        超声: "LVEF 18%",
        肺部氧合: "无明显严重肺部氧合问题",
        末梢灌注: "四肢湿冷，毛细血管再充盈延长"
      },
      support: {
        ventilator: "有创机械通气",
        norepinephrine: 0.45,
        epinephrine: 0.08
      },
      vitals: {
        HR: 138,
        BP: "76/48",
        MAP: 56,
        SpO2: 95,
        urine: 10,
        lactate: 6.4
      },
      abg: {
        pH: 7.19,
        PaO2: 88,
        PaCO2: 35
      },
      extra: {
        主线提示: "氧合尚可，但灌注严重不足",
        风险: "休克进展、恶性心律失常、肾灌注不足"
      }
    },
    nodes: [
      {
        id: "N1",
        type: "single_choice",
        question: "该患者当前最主要的问题是什么？",
        options: [
          { key: "A", label: "严重呼吸衰竭" },
          { key: "B", label: "严重循环衰竭" },
          { key: "C", label: "呼吸与循环同等为主要矛盾" }
        ],
        correct: "B",
        animationState: "circulatory_failure_worsening",
        status: "危重",
        mode: "NONE",
        nursingFocus: ["持续监测 MAP 与乳酸", "记录尿量与末梢灌注", "警惕恶性心律失常"],
        riskTags: ["MAP 56", "乳酸 6.4", "尿量 10 mL/h", "LVEF 18%"],
        feedback: {
          correct: "判断正确。本例氧合尚可，但低血压、乳酸升高、尿量少、四肢湿冷与 LVEF 18% 指向严重循环衰竭。",
          wrong: {
            A: "当前 PaO₂ 尚可，氧合并非主要矛盾，误把重点放在呼吸支持会延误循环支持时机。",
            C: "本例核心致命问题是循环崩溃，不是原发性氧合障碍。"
          },
          keySignals: ["MAP 56 mmHg", "乳酸 6.4 mmol/L", "尿量 10 mL/h", "LVEF 18%"],
          nextThinking: "优先选择能提供循环灌注支持的 ECMO 模式。",
          nursingFocus: ["观察低灌注指标", "记录升压药剂量变化", "准备 VA 相关肢体灌注观察"]
        },
        outcomes: {
          A: {
            next: "N1_A_REVIEW",
            animationState: "circulatory_failure_worsening",
            status: "恶化",
            vitals: { MAP: 50, lactate: 7.2, urine: 0 },
            riskTags: ["MAP 下降", "乳酸上升", "尿量消失", "室性早搏增多"],
            timelineNote: "误按呼吸衰竭处理，循环灌注继续恶化。"
          },
          B: {
            next: "N2",
            animationState: "evaluating",
            timelineNote: "识别主矛盾：严重循环衰竭。"
          },
          C: {
            next: "N1_C_REVIEW",
            animationState: "circulatory_failure_worsening",
            status: "恶化",
            riskTags: ["主线不清", "循环支持延迟"],
            timelineNote: "未抓住循环崩溃主线，进入复评。"
          }
        }
      },
      {
        id: "N1_A_REVIEW",
        type: "single_choice",
        question: "此时最应立即纠正的方向是？",
        options: [
          { key: "A", label: "建立循环支持" },
          { key: "B", label: "继续按呼吸衰竭思路处理" }
        ],
        correct: "A",
        animationState: "circulatory_failure_worsening",
        status: "恶化",
        nursingFocus: ["快速汇报循环恶化", "准备 VA 建立", "监测室性心律失常"],
        riskTags: ["尿量 0", "MAP 50", "室性早搏增多"],
        feedback: {
          correct: "复评正确。当前最需要建立循环支持，避免休克进一步进展。",
          wrong: {
            B: "继续按呼吸衰竭处理会使低灌注持续恶化，可能迅速进入 PEA 心搏骤停。"
          },
          keySignals: ["PaO₂ 尚可", "MAP 与尿量持续恶化", "乳酸继续升高"],
          nextThinking: "选择以循环灌注为核心的 ECMO 模式。",
          nursingFocus: ["观察 MAP、乳酸、尿量", "同步准备除颤与抢救设备", "评估下肢灌注基础状态"]
        },
        outcomes: {
          A: { next: "N2", animationState: "evaluating", timelineNote: "复评后纠正为循环支持主线。" },
          B: {
            ending: "death_pea",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 0, MAP: 0, SpO2: 76, lactate: 11.4, urine: 0 },
            riskTags: ["PEA 心搏骤停", "低灌注未纠正"],
            timelineNote: "循环崩溃持续进展，PEA 心搏骤停，抢救失败。"
          }
        }
      },
      {
        id: "N1_C_REVIEW",
        type: "single_choice",
        question: "当前 ECMO 模式选择首先要解决哪一条主线？",
        options: [
          { key: "A", label: "循环灌注" },
          { key: "B", label: "氧合/脱碳" }
        ],
        correct: "A",
        animationState: "circulatory_failure_worsening",
        status: "恶化",
        nursingFocus: ["回到循环灌注主线", "持续监测乳酸与尿量", "准备 VA 场景观察"],
        riskTags: ["循环崩溃风险"],
        feedback: {
          correct: "复评正确。当前 ECMO 选择首先要解决循环灌注问题。",
          wrong: {
            B: "继续按氧合/脱碳主线会延误最致命的休克处理。"
          },
          keySignals: ["SpO₂ 95%", "LVEF 18%", "乳酸 6.4 mmol/L 与尿量 10 mL/h"],
          nextThinking: "选择能把氧合血回输到动脉端、支持灌注的模式。",
          nursingFocus: ["MAP", "乳酸", "尿量", "肢体灌注"]
        },
        outcomes: {
          A: { next: "N2", animationState: "evaluating", timelineNote: "复评后回到循环灌注主线。" },
          B: {
            ending: "death_pea",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 0, MAP: 0, lactate: 10.8, urine: 0 },
            riskTags: ["休克进展", "心搏骤停"],
            timelineNote: "主线持续错误，患者进入 PEA 心搏骤停。"
          }
        }
      },
      {
        id: "N2",
        type: "single_choice",
        question: "当前最匹配的 ECMO 模式是？",
        options: [
          { key: "A", label: "VV ECMO" },
          { key: "B", label: "VA ECMO" },
          { key: "C", label: "VAV ECMO" }
        ],
        correct: "B",
        animationState: "evaluating",
        status: "危重",
        nursingFocus: ["准备 VA 建立", "评估下肢灌注", "记录低灌注基线"],
        riskTags: ["循环支持迫切"],
        feedback: {
          correct: "选择正确。VA ECMO 能将氧合血回输到动脉端，支持低灌注状态。",
          wrong: {
            A: "VV ECMO 不直接提供循环支持，无法解决低灌注这一主矛盾。",
            C: "VAV 虽可兼顾氧合与循环，但本例无明显上半身低氧或双重失配证据，首选仍应是 VA。"
          },
          keySignals: ["MAP 56", "乳酸 6.4", "尿量少", "PaO₂ 88"],
          nextThinking: "VA 建立后要理解早期 ABP 波形可能变平，需综合灌注指标评估。",
          nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N2_A_REVIEW",
            mode: "VV",
            animationState: "circulatory_failure_worsening",
            status: "危重",
            vitals: { MAP: 46, lactate: 7.8, urine: 0 },
            riskTags: ["VV 无法救循环", "意识恶化", "室速"],
            nursingFocus: ["立即复评循环支持不足", "准备改 VA", "心律监测"],
            timelineNote: "误选 VV：氧合路径建立但低灌注继续恶化，出现室速。"
          },
          B: {
            next: "N3",
            mode: "VA",
            animationState: "va_selected",
            status: "改善",
            vitals: { MAP: 66, lactate: 6.1, urine: 18, pulsePressure: 6 },
            support: { ecmoFlow: 4.0, ABP: "波形平缓" },
            riskTags: ["VA 已建立", "脉压差小", "尿量开始恢复"],
            nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注"],
            timelineNote: "VA 建立后 30 分钟：MAP 上升，尿量开始恢复，ABP 波形平缓。"
          },
          C: {
            next: "N2_C_REVIEW",
            mode: "VAV",
            animationState: "vav_selected",
            status: "恶化",
            riskTags: ["模式过度复杂", "无明确双重失配证据"],
            nursingFocus: ["复评最简洁匹配模式", "避免分支管理负担", "回到循环支持主线"],
            timelineNote: "误选 VAV：无上半身低氧证据，进入复评。"
          }
        }
      },
      {
        id: "N2_A_REVIEW",
        type: "single_choice",
        question: "当前最应立即升级的 ECMO 方向是？",
        options: [
          { key: "A", label: "改为 VA ECMO" },
          { key: "B", label: "继续 VV ECMO" }
        ],
        correct: "A",
        animationState: "circulatory_failure_worsening",
        status: "危重",
        nursingFocus: ["立即纠正为循环支持", "严密监测室速", "准备 VA 下肢观察"],
        riskTags: ["MAP 46", "室速", "尿量无"],
        feedback: {
          correct: "纠正正确。系统已升级为 VA ECMO，进入 VA 早期运行观察。",
          wrong: {
            B: "继续 VV 会使低灌注持续恶化，无法解决休克主矛盾。"
          },
          keySignals: ["MAP 46", "乳酸 7.8", "尿量无", "室速"],
          nextThinking: "VA 建立后综合评估 MAP、脉压差、乳酸、尿量和心功能恢复。",
          nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VA",
            animationState: "va_selected",
            status: "改善",
            vitals: { MAP: 66, lactate: 6.1, urine: 18, pulsePressure: 6 },
            support: { ecmoFlow: 4.0, ABP: "波形平缓" },
            riskTags: ["已纠正为 VA", "尿量开始恢复", "脉压差小"],
            nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注"],
            timelineNote: "模式纠正为 VA：灌注开始改善。"
          },
          B: {
            ending: "death_pea",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 0, MAP: 0, lactate: 12.2, urine: 0 },
            riskTags: ["持续低灌注", "心搏骤停"],
            timelineNote: "VV 持续无法提供循环支持，患者心搏骤停。"
          }
        }
      },
      {
        id: "N2_C_REVIEW",
        type: "single_choice",
        question: "当前最简洁且最匹配主矛盾的模式是？",
        options: [
          { key: "A", label: "VA ECMO" },
          { key: "B", label: "VAV ECMO" }
        ],
        correct: "A",
        animationState: "vav_selected",
        status: "恶化",
        nursingFocus: ["回到循环支持主线", "不把 VAV 当作默认复杂解", "准备 VA 运行观察"],
        riskTags: ["无双重失配证据"],
        feedback: {
          correct: "纠正正确。当前最简洁且匹配主矛盾的是 VA ECMO。",
          wrong: {
            B: "继续坚持 VAV 会让训练偏离主矛盾，并增加分支管理复杂度。"
          },
          keySignals: ["氧合尚可", "循环灌注严重不足", "无右上肢低氧提示"],
          nextThinking: "进入 VA 早期运行观察。",
          nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VA",
            animationState: "va_selected",
            status: "改善",
            vitals: { MAP: 66, lactate: 6.1, urine: 18, pulsePressure: 6 },
            support: { ecmoFlow: 4.0, ABP: "波形平缓" },
            riskTags: ["已纠正为 VA", "灌注改善中"],
            nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注"],
            timelineNote: "模式纠正为 VA：进入运行观察阶段。"
          },
          B: {
            ending: "failure_mode_overcomplex",
            animationState: "critical",
            status: "危重",
            riskTags: ["模式过度复杂", "训练主线失败"],
            timelineNote: "无双重失配证据仍坚持 VAV，病例失败。"
          }
        }
      },
      {
        id: "N3",
        type: "single_choice",
        question: "VA 建立后 30 分钟，此时对血压波形的理解最正确的是？",
        options: [
          { key: "A", label: "说明 ECMO 一定运行异常，应立即停机" },
          { key: "B", label: "VA 早期可出现波形平缓、脉压差小，应继续结合 MAP、乳酸、尿量及心功能恢复综合评估" },
          { key: "C", label: "说明患者已经完全恢复，不需要继续监测" }
        ],
        correct: "B",
        animationState: "va_selected",
        status: "改善",
        mode: "VA",
        nursingFocus: ["综合评估 MAP、乳酸、尿量", "观察脉压差和心功能恢复", "警惕左心胀与肢体灌注问题"],
        riskTags: ["脉压差 6 mmHg", "ABP 波形平缓", "乳酸仍高"],
        feedback: {
          correct: "理解正确。VA 早期波形平缓、脉压差小并不等于停机指征，需要结合灌注指标与心功能恢复综合判断。",
          wrong: {
            A: "把平缓波形直接等同于 ECMO 异常会导致危险处置，应先综合评估灌注与设备状态。",
            C: "脉压差小且乳酸仍高，远未达到停止监测的状态。"
          },
          keySignals: ["MAP 66", "乳酸 6.1 仍高", "尿量开始恢复", "脉压差 6 mmHg"],
          nextThinking: "继续进入 VA 护理重点判断。",
          nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N4",
            animationState: "critical",
            status: "恶化",
            riskTags: ["误判波形", "停机风险", "仍需综合评估"],
            timelineNote: "误读 ABP 波形，训练继续但扣分。"
          },
          B: {
            next: "N4",
            animationState: "va_selected",
            status: "改善",
            timelineNote: "正确理解 VA 早期 ABP 特征。"
          },
          C: {
            next: "N4",
            animationState: "critical",
            status: "恶化",
            riskTags: ["过早放松监测", "乳酸仍高", "低灌注风险未解除"],
            timelineNote: "误以为完全恢复，训练继续但扣分。"
          }
        }
      },
      {
        id: "N4",
        type: "single_choice",
        question: "此阶段最关键的护理观察重点组合是？",
        options: [
          { key: "A", label: "MAP、脉压差、乳酸、尿量、双下肢灌注，同时检查氧源/电源/气源与膜肺、管路状态" },
          { key: "B", label: "只要 SpO₂ 正常即可" },
          { key: "C", label: "只关注心率变化即可" }
        ],
        correct: "A",
        animationState: "va_selected",
        status: "改善",
        mode: "VA",
        nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "双下肢灌注", "设备与管路状态"],
        riskTags: ["VA 运行期", "肢体灌注风险", "设备连续性风险"],
        feedback: {
          correct: "判断正确。VA 场景要同时抓住灌注、波形、肢体和设备安全，不能只看血氧。",
          wrong: {
            B: "SpO₂ 正常不能代表循环灌注充分，乳酸、尿量和下肢灌注可能仍有风险。",
            C: "心率只是其中一个指标，无法替代低灌注和设备安全观察。"
          },
          keySignals: ["VA 支持循环", "乳酸仍需下降", "动脉端插管带来下肢灌注风险"],
          nextThinking: "形成 VA 运行期完整护理观察闭环。",
          nursingFocus: ["MAP", "脉压差", "乳酸", "尿量", "下肢灌注", "氧源/电源/气源"]
        },
        outcomes: {
          A: {
            ending: "success",
            animationState: "recovery",
            status: "改善",
            riskTags: ["灌注改善", "观察重点完整"],
            timelineNote: "正确识别 VA 场景护理重点，病例通过。"
          },
          B: {
            ending: "failure_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["只看血氧", "低灌注可能被漏识别"],
            timelineNote: "观察重点过窄，病例失败。"
          },
          C: {
            ending: "failure_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["只看心率", "设备与灌注风险被忽略"],
            timelineNote: "观察重点过窄，病例失败。"
          }
        }
      }
    ],
    successEnding: {
      id: "success",
      type: "success",
      title: "病例通过：VA 模式选择与护理观察正确",
      description: "你正确识别严重循环衰竭，选择 VA ECMO，并理解 VA 早期 ABP 波形平缓时应综合评估灌注。",
      coreMemory: ["低灌注、乳酸高、尿量少、四肢冷，先看循环，优先 VA。", "VA 早期脉压差小不等于一定异常。", "VA 护理观察要覆盖 MAP、脉压差、乳酸、尿量、下肢灌注和设备连续性。"],
      animationState: "recovery",
      mode: "VA",
      status: "改善",
      vitals: { MAP: 72, lactate: 4.2, urine: 28, pulsePressure: 12, SpO2: 96 },
      riskTags: ["灌注改善", "尿量恢复", "心律趋稳"]
    },
    failureEndings: [
      {
        id: "death_pea",
        type: "death",
        title: "死亡结局：循环崩溃未被及时纠正",
        description: "低灌注持续进展，出现 PEA 心搏骤停，抢救失败。",
        coreMemory: ["心源性休克的致命主线是灌注不足。", "氧合尚可时，不应被 SpO₂ 正常误导。"],
        animationState: "death",
        mode: "NONE",
        status: "死亡",
        vitals: { HR: 0, MAP: 0, SpO2: 70, lactate: 13.2, urine: 0 },
        riskTags: ["PEA", "抢救失败"]
      },
      {
        id: "failure_mode_overcomplex",
        type: "failure",
        title: "病例失败：无证据时过度选择 VAV",
        description: "当前主矛盾是循环衰竭，直接坚持 VAV 使训练主线偏离并增加分支管理复杂度。",
        coreMemory: ["VAV 用于双重失配或差异性低氧评估，不是 VA 的常规替代。", "模式应匹配主矛盾，而不是追求复杂。"],
        animationState: "critical",
        mode: "VAV",
        status: "危重",
        riskTags: ["模式过度复杂", "主线偏离"]
      },
      {
        id: "failure_observation_gap",
        type: "failure",
        title: "病例失败：VA 运行观察重点遗漏",
        description: "VA 场景下只看单个指标，容易漏掉低灌注、肢体灌注和设备连续性风险。",
        coreMemory: ["VA 护理观察必须形成灌注、肢体、设备三条线。", "SpO₂ 或心率正常都不能替代乳酸、尿量和 MAP 趋势。"],
        animationState: "critical",
        mode: "VA",
        status: "危重",
        riskTags: ["观察重点不足", "复评缺口"]
      }
    ],
    keyMemoryPoint: "低灌注、乳酸高、尿量少、四肢冷，先看循环，优先 VA。"
  },
  {
    case_id: "ECMO_CASE_03",
    slug: "differential-hypoxia-vav",
    title: "VA 运行中上半身低氧：识别差异性低氧并评估升级 VAV",
    subtitle: "股动脉 VA 下右上肢低氧，要想到差异性低氧",
    summary: "暴发性心肌炎股静脉-股动脉 VA ECMO 运行中，心脏开始恢复射血但肺氧合差，右手与下肢血氧明显分离。",
    teachingGoal: "识别差异性低氧，正确使用右上肢/右桡动脉窗口，并评估升级 VAV ECMO。",
    learningGoals: ["识别差异性低氧", "识别右上肢 / 右桡动脉为关键观察窗口", "正确选择升级 VAV ECMO", "掌握 VAV 运行中的护理观察重点"],
    tags: ["差异性低氧", "VA 运行中", "右桡动脉血气", "VAV"],
    difficulty: "核心必学",
    recommendedMode: "VAV",
    startNodeId: "N1",
    baseline: {
      patientInfo: {
        年龄性别: "男，42 岁",
        诊断: "暴发性心肌炎",
        当前状态: "股静脉-股动脉 VA ECMO 运行 10 小时",
        影像: "双肺弥漫渗出",
        超声: "心脏开始恢复射血，主动脉瓣开放",
        膜后血气: "氧合良好"
      },
      support: {
        ecmoFlow: 4.3,
        gasFiO2: 100,
        sweep: 4,
        ventilator: "肺保护策略"
      },
      vitals: {
        HR: 112,
        MAP: 72,
        lactate: 2.2,
        urine: "恢复中",
        rightHandSpO2: 78,
        leftLegSpO2: 98
      },
      abg: {
        pH: 7.33,
        PaO2: 48,
        PaCO2: 50
      },
      extra: {
        主线提示: "右上肢与下肢氧合分离",
        风险: "冠脑供氧不足、恶性心律失常、脑损伤"
      }
    },
    nodes: [
      {
        id: "N1",
        type: "single_choice",
        question: "该患者当前最可能存在的核心问题是？",
        options: [
          { key: "A", label: "ECMO 总流量不足" },
          { key: "B", label: "差异性低氧 / 上半身氧供不足" },
          { key: "C", label: "单纯下肢灌注不足" }
        ],
        correct: "B",
        animationState: "differential_hypoxia",
        status: "危重",
        mode: "VA",
        nursingFocus: ["立即看右手 SpO₂", "抽右桡动脉血气", "对比下肢血氧和膜后血气"],
        riskTags: ["右手 SpO₂ 78%", "左下肢 SpO₂ 98%", "右桡 PaO₂ 48", "肺氧合差"],
        feedback: {
          correct: "判断正确。股动脉 VA 下，心脏恢复射血但肺氧合差时，上半身可能由自身低氧血供血，形成差异性低氧。",
          wrong: {
            A: "当前问题不只是总流量，更关键的是上半身由自身心肺供血，而肺氧合差，导致差异性氧供。",
            C: "本例下肢氧合和灌注并无首发表现异常，核心问题在上半身低氧。"
          },
          keySignals: ["右手 SpO₂ 78%", "左下肢 SpO₂ 98%", "右桡动脉 PaO₂ 48", "膜后血气氧合良好"],
          nextThinking: "处理方向要瞄准上半身氧供，而不是只看总流量或下肢。",
          nursingFocus: ["右桡动脉血气", "右上肢 SpO₂", "ST-T 与神经系统变化", "对比分区氧合"]
        },
        outcomes: {
          A: {
            next: "N1_A_REVIEW",
            animationState: "upper_body_hypoxia_worsening",
            status: "危重",
            vitals: { rightHandSpO2: 74 },
            abg: { PaO2: 42 },
            riskTags: ["上调流量后右手仍低氧", "ST-T 改变", "心律不稳"],
            nursingFocus: ["重新识别病理机制", "关注冠脑供氧", "准备升级评估"],
            timelineNote: "误认为总流量不足，上调流量后上半身氧供仍恶化。"
          },
          B: {
            next: "N2",
            animationState: "differential_hypoxia",
            timelineNote: "识别核心问题：差异性低氧。"
          },
          C: {
            next: "N1_C_REVIEW",
            animationState: "upper_body_hypoxia_worsening",
            status: "危重",
            riskTags: ["监测窗口错误", "上半身低氧被延误"],
            timelineNote: "误把重点放到下肢，进入复评。"
          }
        }
      },
      {
        id: "N1_A_REVIEW",
        type: "single_choice",
        question: "此时最应重新识别的病理机制是什么？",
        options: [
          { key: "A", label: "差异性低氧" },
          { key: "B", label: "ECMO 流量绝对不足" }
        ],
        correct: "A",
        animationState: "upper_body_hypoxia_worsening",
        status: "危重",
        nursingFocus: ["右桡动脉复查", "观察 ST-T 与心律", "及时升级评估"],
        riskTags: ["右手 SpO₂ 74%", "右桡 PaO₂ 42", "心律不稳"],
        feedback: {
          correct: "复评正确。右上肢与下肢氧合分离，且膜后氧合良好，提示差异性低氧。",
          wrong: {
            B: "继续把问题归因于总流量不足，会延误针对上半身氧供的处理。"
          },
          keySignals: ["流量已上调但右手仍低氧", "下肢血氧好", "膜后血气好"],
          nextThinking: "需要评估能同时保留循环支持并改善上半身氧合的方案。",
          nursingFocus: ["右上肢氧合", "右桡血气", "心电变化", "神经系统观察"]
        },
        outcomes: {
          A: { next: "N2", animationState: "differential_hypoxia", timelineNote: "复评后确认差异性低氧。" },
          B: {
            ending: "death_coronary_cerebral_hypoxia",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 32, MAP: 38, rightHandSpO2: 50, lactate: 8.8 },
            abg: { PaO2: 30, pH: 7.02 },
            riskTags: ["冠脑供氧持续不足", "恶性心律失常", "脑损伤"],
            timelineNote: "冠脑供氧持续不足，出现恶性心律失常 / 脑损伤 / 死亡。"
          }
        }
      },
      {
        id: "N1_C_REVIEW",
        type: "single_choice",
        question: "本例最关键的监测窗口应放在哪一处？",
        options: [
          { key: "A", label: "右上肢 / 右桡动脉" },
          { key: "B", label: "左下肢足背动脉" }
        ],
        correct: "A",
        animationState: "upper_body_hypoxia_worsening",
        status: "危重",
        nursingFocus: ["把右上肢作为报警窗口", "抽右桡动脉血气", "不要被下肢 SpO₂ 迷惑"],
        riskTags: ["监测窗口偏差"],
        feedback: {
          correct: "复评正确。股动脉 VA 下，右上肢/右桡动脉是识别上半身氧供的重要窗口。",
          wrong: {
            B: "下肢氧合好不能排除冠脑低氧，继续只看下肢会漏诊差异性低氧。"
          },
          keySignals: ["右手 SpO₂ 78%", "左下肢 SpO₂ 98%", "右桡 PaO₂ 48"],
          nextThinking: "接下来要判断是否需要升级为 VAV。",
          nursingFocus: ["右手 SpO₂", "右桡动脉血气", "ST-T", "意识/瞳孔变化"]
        },
        outcomes: {
          A: { next: "N2", animationState: "differential_hypoxia", timelineNote: "复评后确认右上肢为关键监测窗口。" },
          B: {
            ending: "death_coronary_cerebral_hypoxia",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 30, MAP: 36, rightHandSpO2: 48, lactate: 9.2 },
            abg: { PaO2: 28, pH: 7.0 },
            riskTags: ["上半身低氧漏识别", "脑损伤", "恶性心律失常"],
            timelineNote: "持续忽略右上肢窗口，冠脑低氧进展。"
          }
        }
      },
      {
        id: "N2",
        type: "single_choice",
        question: "当前最合理的处理方向是？",
        options: [
          { key: "A", label: "继续维持 VA ECMO，不做调整" },
          { key: "B", label: "评估升级为 VAV ECMO" },
          { key: "C", label: "直接改为 VV ECMO" }
        ],
        correct: "B",
        animationState: "differential_hypoxia",
        status: "危重",
        mode: "VA",
        nursingFocus: ["报告差异性低氧", "准备评估 VAV 分支", "保护右上肢血气窗口"],
        riskTags: ["右上肢低氧", "仍需循环支持", "肺氧合差"],
        feedback: {
          correct: "选择正确。VAV 可在保留动脉端循环支持的同时，将部分氧合血回输静脉端，改善上半身氧合。",
          wrong: {
            A: "未针对差异性低氧的核心机制处理，上半身氧供不足可继续加重。",
            C: "患者仍需要循环支持，直接改为 VV 会丢失动脉端循环支持。"
          },
          keySignals: ["右上肢低氧", "心脏开始恢复射血", "双肺弥漫渗出", "循环仍需 VA 支持"],
          nextThinking: "升级 VAV 后，重点观察右桡动脉血气、分支流量和下肢灌注。",
          nursingFocus: ["右桡动脉血气", "右上肢氧合", "动脉/静脉分支流量", "下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N2_A_REVIEW",
            animationState: "upper_body_hypoxia_worsening",
            status: "危重",
            vitals: { rightHandSpO2: 68 },
            abg: { PaO2: 40 },
            riskTags: ["右手 SpO₂ 68%", "室速", "ST 段压低", "意识恶化提示"],
            nursingFocus: ["立即升级评估", "冠脑供氧报警", "心律监测"],
            timelineNote: "继续 VA 未处理差异性低氧，上半身氧供恶化。"
          },
          B: {
            next: "N3",
            mode: "VAV",
            animationState: "vav_selected",
            status: "改善",
            vitals: { rightHandSpO2: 93, MAP: 70, lactate: 2.0 },
            abg: { PaO2: 86 },
            support: { ecmoFlow: 4.3, 动脉分支: "约 3.0 L/min", 静脉分支: "约 1.3 L/min" },
            riskTags: ["右上肢氧合改善", "分支流量需平衡", "下肢灌注需持续看"],
            nursingFocus: ["右桡动脉血气", "右上肢氧合", "分支流量平衡", "下肢灌注"],
            timelineNote: "升级 VAV 后 30 分钟：右上肢氧合恢复，心律趋稳。"
          },
          C: {
            next: "N2_C_REVIEW",
            mode: "VV",
            animationState: "circulatory_failure_worsening",
            status: "危重",
            vitals: { MAP: 52, lactate: 4.8, urine: "下降" },
            riskTags: ["循环支持丢失", "乳酸升高", "末梢再灌注恶化"],
            nursingFocus: ["恢复循环支持", "评估 VAV", "监测 MAP 与乳酸"],
            timelineNote: "直接改 VV 后动脉端循环支持不足，灌注恶化。"
          }
        }
      },
      {
        id: "N2_A_REVIEW",
        type: "single_choice",
        question: "此时最应立即调整的方向是？",
        options: [
          { key: "A", label: "升级为 VAV ECMO" },
          { key: "B", label: "继续观察，不做调整" }
        ],
        correct: "A",
        animationState: "upper_body_hypoxia_worsening",
        status: "危重",
        nursingFocus: ["立即报告上半身低氧恶化", "准备 VAV 分支管理", "持续右桡血气复查"],
        riskTags: ["右手 SpO₂ 68%", "右桡 PaO₂ 40", "ST 段压低", "室速"],
        feedback: {
          correct: "纠正正确。系统已升级为 VAV，进入分支流量和右上肢氧合观察。",
          wrong: {
            B: "继续观察不处理会使冠脑供氧不足持续加重。"
          },
          keySignals: ["右手 SpO₂ 降至 68%", "右桡 PaO₂ 40", "心律和 ST 段异常"],
          nextThinking: "升级后要看右桡动脉血气是否恢复，并平衡分支流量。",
          nursingFocus: ["右桡动脉血气", "右上肢氧合", "分支流量", "下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VAV",
            animationState: "vav_selected",
            status: "改善",
            vitals: { rightHandSpO2: 93, MAP: 70, lactate: 2.0 },
            abg: { PaO2: 86 },
            support: { ecmoFlow: 4.3, 动脉分支: "约 3.0 L/min", 静脉分支: "约 1.3 L/min" },
            riskTags: ["已升级 VAV", "右上肢氧合改善"],
            nursingFocus: ["右桡动脉血气", "右上肢氧合", "分支流量平衡", "下肢灌注"],
            timelineNote: "纠正为 VAV：右上肢氧合恢复。"
          },
          B: {
            ending: "death_coronary_cerebral_hypoxia",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 26, MAP: 30, rightHandSpO2: 44, lactate: 10.4 },
            abg: { PaO2: 24, pH: 6.96 },
            riskTags: ["冠脑低氧持续", "恶性心律失常", "脑损伤"],
            timelineNote: "持续观察未处理，上半身低氧导致不可逆损害。"
          }
        }
      },
      {
        id: "N2_C_REVIEW",
        type: "single_choice",
        question: "此时更合理的纠正方向是？",
        options: [
          { key: "A", label: "恢复并评估升级为 VAV ECMO" },
          { key: "B", label: "继续按 VV ECMO 处理" }
        ],
        correct: "A",
        animationState: "circulatory_failure_worsening",
        status: "危重",
        nursingFocus: ["恢复循环支持", "同时处理上半身氧合", "监测乳酸与 MAP"],
        riskTags: ["MAP 52", "乳酸 4.8", "尿量下降"],
        feedback: {
          correct: "纠正正确。患者仍需循环支持，同时需要改善上半身氧合，应恢复并评估 VAV。",
          wrong: {
            B: "继续 VV 会丢失动脉端循环支持，使低灌注加重。"
          },
          keySignals: ["MAP 下降", "乳酸上升", "尿量下降", "原本需要 VA 循环支持"],
          nextThinking: "VAV 的价值在于同时照顾循环支持与上半身氧合。",
          nursingFocus: ["右桡血气", "分支流量", "MAP", "下肢灌注"]
        },
        outcomes: {
          A: {
            next: "N3",
            mode: "VAV",
            animationState: "vav_selected",
            status: "改善",
            vitals: { rightHandSpO2: 93, MAP: 70, lactate: 2.0 },
            abg: { PaO2: 86 },
            support: { ecmoFlow: 4.3, 动脉分支: "约 3.0 L/min", 静脉分支: "约 1.3 L/min" },
            riskTags: ["已升级 VAV", "循环与氧合改善"],
            nursingFocus: ["右桡动脉血气", "右上肢氧合", "分支流量平衡", "下肢灌注"],
            timelineNote: "恢复并升级为 VAV：循环和右上肢氧合改善。"
          },
          B: {
            ending: "death_circulatory_collapse",
            animationState: "death",
            status: "死亡",
            vitals: { HR: 28, MAP: 24, lactate: 11.8, rightHandSpO2: 62 },
            riskTags: ["循环支持丢失", "休克进展", "死亡"],
            timelineNote: "继续 VV 导致循环支持丢失，休克不可逆进展。"
          }
        }
      },
      {
        id: "N3",
        type: "single_choice",
        question: "升级 VAV 后，最关键的护理观察重点组合是？",
        options: [
          { key: "A", label: "右桡动脉血气 / 右上肢氧合、分支流量平衡、下肢灌注、膜肺与管路检查" },
          { key: "B", label: "只看 ECMO 总流量" },
          { key: "C", label: "只要右手血氧恢复，就无需再管分支流量" }
        ],
        correct: "A",
        animationState: "vav_selected",
        status: "改善",
        mode: "VAV",
        nursingFocus: ["右桡动脉血气", "右上肢氧合", "分支流量平衡", "下肢灌注", "膜肺与管路检查"],
        riskTags: ["VAV 运行期", "分支流量管理", "右上肢窗口"],
        feedback: {
          correct: "判断正确。VAV 运行后必须同时看右上肢氧合、分支流量、下肢灌注和管路/膜肺状态。",
          wrong: {
            B: "总流量不能代表两个分支的有效分配，可能漏掉右上肢氧合或下肢灌注风险。",
            C: "右手血氧恢复只是目标之一，分支流量失衡仍可能造成循环或氧合问题。"
          },
          keySignals: ["右手 SpO₂ 恢复至 93%", "仍需动脉端循环支持", "VAV 存在动脉/静脉分支分配问题"],
          nextThinking: "形成 VAV 场景下“右上肢、分支、下肢、管路”的护理闭环。",
          nursingFocus: ["右桡血气", "右上肢 SpO₂", "分支流量", "下肢灌注", "膜肺与管路"]
        },
        outcomes: {
          A: {
            ending: "success",
            animationState: "recovery",
            status: "改善",
            riskTags: ["上半身氧合恢复", "分支观察完整", "心律趋稳"],
            timelineNote: "正确识别 VAV 护理重点，病例通过。"
          },
          B: {
            ending: "failure_vav_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["只看总流量", "分支失衡风险"],
            timelineNote: "忽略分支管理，病例失败。"
          },
          C: {
            ending: "failure_vav_observation_gap",
            animationState: "critical",
            status: "危重",
            riskTags: ["过早放松监测", "分支流量失衡风险"],
            timelineNote: "忽略 VAV 分支管理，病例失败。"
          }
        }
      }
    ],
    successEnding: {
      id: "success",
      type: "success",
      title: "病例通过：差异性低氧识别与 VAV 升级正确",
      description: "你正确识别右上肢低氧不是小问题，使用右桡动脉窗口判断差异性低氧，并评估升级 VAV。",
      coreMemory: ["股动脉 VA 下，右上肢低氧不是小问题，要想到差异性低氧，评估 VAV。", "右手 SpO₂ 与右桡动脉血气是关键观察窗口。", "VAV 后要看右上肢氧合、分支流量、下肢灌注和管路状态。"],
      animationState: "recovery",
      mode: "VAV",
      status: "改善",
      vitals: { rightHandSpO2: 95, leftLegSpO2: 98, MAP: 72, lactate: 1.8 },
      abg: { PaO2: 92, PaCO2: 42, pH: 7.38 },
      riskTags: ["上半身氧合恢复", "心律稳定", "报警解除"]
    },
    failureEndings: [
      {
        id: "death_coronary_cerebral_hypoxia",
        type: "death",
        title: "死亡结局：冠脑供氧持续不足",
        description: "差异性低氧未被及时处理，冠脑供氧持续不足，出现恶性心律失常 / 脑损伤 / 死亡。",
        coreMemory: ["右上肢低氧提示上半身风险，不能被下肢血氧正常掩盖。", "膜后血气好不代表冠脑氧供足够。"],
        animationState: "death",
        mode: "VA",
        status: "死亡",
        vitals: { HR: 0, MAP: 0, rightHandSpO2: 0, lactate: 12.6 },
        riskTags: ["冠脑低氧", "不可逆损害", "抢救失败"]
      },
      {
        id: "death_circulatory_collapse",
        type: "death",
        title: "死亡结局：循环支持丢失",
        description: "患者仍需要动脉端循环支持，直接按 VV 处理导致休克不可逆进展。",
        coreMemory: ["差异性低氧不是直接改 VV 的理由。", "VAV 的关键价值是保留循环支持并改善上半身氧合。"],
        animationState: "death",
        mode: "VV",
        status: "死亡",
        vitals: { HR: 0, MAP: 0, lactate: 13.4 },
        riskTags: ["循环崩溃", "抢救失败"]
      },
      {
        id: "failure_vav_observation_gap",
        type: "failure",
        title: "病例失败：VAV 运行观察重点遗漏",
        description: "升级 VAV 后只看单一指标，未形成右上肢氧合、分支流量、下肢灌注和管路状态的观察闭环。",
        coreMemory: ["VAV 不是升级完就结束，分支流量管理是护理重点。", "右桡动脉血气与下肢灌注要同时追踪。"],
        animationState: "critical",
        mode: "VAV",
        status: "危重",
        riskTags: ["分支管理不足", "复评缺口"]
      }
    ],
    keyMemoryPoint: "股动脉 VA 下，右上肢低氧不是小问题，要想到差异性低氧，评估 VAV。"
  }
];

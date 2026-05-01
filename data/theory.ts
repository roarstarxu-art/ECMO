import { Activity, AlertTriangle, Brain, GitBranch, HeartPulse, ListChecks, ScanHeart, ShieldCheck, Stethoscope } from "lucide-react";

export const modeOverview = [
  {
    mode: "VV",
    title: "VV ECMO",
    subtitle: "静脉引流 → 膜肺 → 静脉回输",
    description: "重点解决严重低氧与 CO₂ 潴留。它支持肺的氧合/脱碳，不直接提供循环灌注支持。",
    accent: "cyan",
    icon: Activity
  },
  {
    mode: "VA",
    title: "VA ECMO",
    subtitle: "静脉引流 → 膜肺 → 动脉回输",
    description: "重点解决严重循环衰竭。它提供动脉端灌注支持，同时可带来一定氧合支持。",
    accent: "blue",
    icon: HeartPulse
  },
  {
    mode: "VAV",
    title: "VAV ECMO",
    subtitle: "氧合血分流至动脉端与静脉端",
    description: "用于循环支持仍需要保留，同时出现氧合失配，尤其 VA 下上半身低氧时的升级评估。",
    accent: "amber",
    icon: GitBranch
  }
];

export const coreQuestions = [
  {
    title: "第一问：现在谁最要命？",
    body: "看主要矛盾是呼吸衰竭、循环衰竭，还是两者并存。不要只盯单个 SpO₂ 或血压数字。",
    icon: ScanHeart
  },
  {
    title: "第二问：当前模式解决了主矛盾吗？",
    body: "VV 不直接救循环，VA 不等于能解决所有上半身氧合问题，VAV 不是常规起手式。",
    icon: ListChecks
  },
  {
    title: "第三问：运行后有没有新失配？",
    body: "ECMO 建立后要复评血气、灌注、波形、分支流量、肢体灌注和管路状态。",
    icon: Stethoscope
  }
];

export const differentialHypoxiaTips = [
  "股动脉 VA ECMO 下，心功能恢复射血但肺氧合差时，上半身可能由自身低氧血供血。",
  "右手 SpO₂ 与右桡动脉血气是关键窗口，不能只看下肢血氧或膜后血气。",
  "表现可为右上肢低氧、右桡动脉 PaO₂ 低、ST-T 改变、心律不稳或神经系统异常。",
  "处理方向不是单纯“再看一会儿”，而是评估通气、回流位置、流量分配，并考虑 VAV。"
];

export const nursingQuickMemory = [
  {
    title: "VV 护理观察",
    items: ["血气趋势", "再循环迹象", "膜肺前后压差", "管路固定与震颤", "抗凝与穿刺点渗血"],
    icon: ShieldCheck
  },
  {
    title: "VA 护理观察",
    items: ["MAP 与脉压差", "乳酸与尿量", "双下肢灌注", "ABP 波形变化", "氧源/电源/气源与膜肺状态"],
    icon: HeartPulse
  },
  {
    title: "VAV 护理观察",
    items: ["右桡动脉血气", "右上肢氧合", "动脉/静脉分支流量", "下肢灌注", "膜肺和管路连接"],
    icon: Brain
  }
];

export const trainingWarning = {
  title: "培训警示语",
  body: "错误不在于一时不会，而在于未识别主矛盾、未及时复评、未在恶化前纠正。",
  icon: AlertTriangle
};

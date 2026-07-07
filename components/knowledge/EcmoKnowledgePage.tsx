import Image from "next/image";
import { BookOpen } from "lucide-react";
import { CirculationIntroCard } from "./CirculationIntroCard";
import { EcmoSummaryCards } from "./EcmoSummaryCards";
import { ModeTransitionCard } from "./ModeTransitionCard";
import { VavPerfusionTransitionCard } from "./VavPerfusionTransitionCard";
import type { ModeInfoSection } from "./ModeInfoPanel";

const assetBase = "/assets/ecmo-knowledge";

const vaSections: ModeInfoSection[] = [
  {
    title: "血流方向",
    body: "静脉血经股静脉/下腔静脉引流 → ECMO 泵 → 膜肺氧合 → 经股动脉回输 → 主动脉方向灌注全身。"
  },
  {
    title: "主要作用",
    body: "提供循环支持，同时可改善氧合。"
  },
  {
    title: "常见适应场景",
    items: ["心源性休克", "心脏骤停后 ECPR", "暴发性心肌炎", "心肺复苏后严重循环不稳定", "严重循环衰竭合并低灌注"]
  },
  {
    title: "护理观察重点",
    items: [
      "MAP、ABP 波形与脉压差",
      "乳酸、尿量、末梢灌注",
      "双下肢皮温、颜色、足背动脉搏动",
      "穿刺点出血、血肿、渗血",
      "ECMO 流量、转速、管路抖动、膜肺状态",
      "注意差异性低氧风险，重点关注右上肢 SpO2 与右桡动脉血气"
    ]
  }
];

const vvSections: ModeInfoSection[] = [
  {
    title: "血流方向",
    body: "静脉血经静脉系统引流 → ECMO 泵 → 膜肺氧合与 CO2 清除 → 回输至静脉系统/右心房附近 → 经右心进入肺循环和体循环。"
  },
  {
    title: "主要作用",
    body: "支持氧合和 CO2 清除，不直接提供循环支持。"
  },
  {
    title: "常见适应场景",
    items: ["重度 ARDS", "严重低氧血症", "严重高碳酸血症", "机械通气条件已较高但氧合仍不能维持", "循环功能相对可接受的重症呼吸衰竭"]
  },
  {
    title: "护理观察重点",
    items: [
      "SpO2、PaO2、PaCO2、pH 变化趋势",
      "ECMO 流量、Sweep、气体 FiO2",
      "再循环风险",
      "管路固定与插管位置",
      "膜肺前后压力、膜肺氧合效果",
      "抗凝、出血、血栓风险",
      "呼吸机肺保护策略是否落实"
    ]
  }
];

const vavSections: ModeInfoSection[] = [
  {
    title: "血流方向",
    body: "静脉血引流 → ECMO 泵 → 膜肺氧合后形成 Y 型分流：一支回输至动脉系统，提供循环灌注；另一支回输至静脉系统/右心房附近，改善进入肺循环和左心输出的血液氧合。"
  },
  {
    title: "主要作用",
    body: "同时兼顾循环支持与上半身氧供改善。"
  },
  {
    title: "常见适应场景",
    items: [
      "VA ECMO 运行中出现差异性低氧",
      "股动脉 VA ECMO 下右上肢 SpO2 下降",
      "右桡动脉血气 PaO2 明显偏低",
      "心脏射血恢复，但肺氧合仍差",
      "仍需保留动脉端循环支持，同时需要改善上半身氧供"
    ]
  },
  {
    title: "护理观察重点",
    items: [
      "右上肢 SpO2 与右桡动脉血气",
      "动脉支与静脉支流量分配",
      "下肢灌注情况",
      "管路连接、Y 型分支固定、管路扭曲打折",
      "膜肺氧合效果",
      "血流重新分配后的 MAP、乳酸、尿量变化",
      "警惕分支流量不足或过度分流"
    ]
  }
];

export function EcmoKnowledgePage() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white shadow-[0_18px_48px_rgba(30,96,190,0.10)]">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_0.68fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-blue-700">
              <BookOpen className="h-3.5 w-3.5" />
              Knowledge
            </span>
            <h1 className="mt-4 text-[clamp(2rem,7vw,4rem)] font-black leading-tight tracking-normal text-blue-950">
              ECMO 模式与人体循环路径
            </h1>
            <p className="mt-4 max-w-3xl text-base font-semibold leading-8 text-blue-900/75 sm:text-lg">
              从体循环、肺循环出发，理解 VA / VV / VAV ECMO 的血流连接与护理观察重点
            </p>
          </div>
          <div className="hidden rounded-[1.5rem] border border-blue-100 bg-blue-50/45 p-3 lg:block">
            <Image
              src={`${assetBase}/body_reference.jpg`}
              alt="人体循环学习底图参考"
              width={1514}
              height={1039}
              className="h-full max-h-[260px] w-full rounded-[1.1rem] object-contain"
              priority
            />
          </div>
        </div>
      </section>

      <CirculationIntroCard />

      <ModeTransitionCard
        accent="red"
        title="VA ECMO：静脉引流，动脉回输"
        subtitle="VA ECMO"
        aspectRatio="1473 / 1068"
        connectionSrc={`${assetBase}/va_connection.png`}
        circulationSrc={`${assetBase}/va_circulation.png`}
        connectionAlt="VA ECMO 连接示意图"
        circulationAlt="VA ECMO 循环效果图"
        sections={vaSections}
        reminder="VA ECMO 不是单纯“提高血氧”，更重要的是提供循环灌注支持。"
        showVaCirculationArrows
      />

      <ModeTransitionCard
        accent="blue"
        title="VV ECMO：静脉引流，静脉回输"
        subtitle="VV ECMO"
        aspectRatio="1514 / 1039"
        connectionSrc={`${assetBase}/vv_connection.png`}
        circulationSrc={`${assetBase}/vv_circulation.png`}
        connectionAlt="VV ECMO 连接示意图"
        circulationAlt="VV ECMO 循环效果图"
        sections={vvSections}
        reminder="VV ECMO 解决的是“肺的问题”，不是“泵血的问题”。如果主要矛盾是循环衰竭，应重新评估是否需要 VA 支持。"
        showVvCirculationArrows
      />

      <VavPerfusionTransitionCard
        title="VAV ECMO：静脉引流，动脉 + 静脉双回输"
        subtitle="VAV ECMO"
        beforeSrc={`${assetBase}/vav_va_oxygen_insufficient.png`}
        afterSrc={`${assetBase}/vav_perfusion_improved.png`}
        beforeAlt="VA ECMO 运行中上半身氧供不足示意图"
        afterAlt="升级 VAV ECMO 后氧供改善示意图"
        sections={vavSections}
        reminder="VAV ECMO 的关键不是“多接一根管”，而是通过增加静脉回输，改善上半身尤其脑部和右上肢的氧供，同时保留动脉端循环支持。"
      />

      <EcmoSummaryCards />

      <section className="rounded-[1.5rem] border border-blue-100 bg-blue-50/70 p-5 text-sm font-semibold leading-7 text-blue-900">
        本页面用于护理教学中的知识学习，帮助理解循环路径和 ECMO 接入方式；不用于临床自动决策，不替代医生或 ECMO 团队判断。
      </section>
    </div>
  );
}

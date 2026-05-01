import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseConfig } from "@/lib/types";

interface CaseCardProps {
  caseConfig: CaseConfig;
  index: number;
}

export function CaseCard({ caseConfig, index }: CaseCardProps) {
  return (
    <article className="glass-panel flex h-full flex-col rounded-lg p-5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-glow">
      <div className="mb-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-sm font-semibold text-blue-800">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h2 className="text-xl font-semibold leading-8 text-blue-950">{safeCaseTitle(caseConfig.case_id, caseConfig.title)}</h2>
      <p className="mt-2 text-sm leading-6 text-blue-900/75">{safeCaseSummary(caseConfig.case_id)}</p>
      <Link href={`/cases/${caseConfig.case_id}`} className="primary-button mt-auto w-full">
        开始训练
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}

function safeCaseTitle(caseId: string, fallback: string) {
  const titles: Record<string, string> = {
    ECMO_CASE_01: "重度 ARDS：以严重呼吸衰竭为主",
    ECMO_CASE_02: "急性心源性休克：以严重循环衰竭为主",
    ECMO_CASE_03: "上半身低氧情境：识别氧供分离与复评时机"
  };

  return titles[caseId] ?? fallback;
}

function safeCaseSummary(caseId: string) {
  const summaries: Record<string, string> = {
    ECMO_CASE_01: "重度病毒性肺炎相关急性呼吸窘迫，机械通气条件下氧合与通气指标仍不理想。",
    ECMO_CASE_02: "急性心肌梗死介入治疗后病情不稳，灌注、代谢与尿量指标提示需要快速复评。",
    ECMO_CASE_03: "机械循环支持运行中出现上下肢氧合差异，需要结合血气、影像与心功能变化判断机制。"
  };

  return summaries[caseId] ?? "虚拟患者病例训练，需结合资料识别当前主要矛盾并完成动态复评。";
}

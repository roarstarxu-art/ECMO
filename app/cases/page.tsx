import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CaseCard } from "@/components/CaseCard";
import { getAllCases } from "@/lib/caseEngine";

export default function CasesPage() {
  const cases = getAllCases();

  return (
    <main className="page-shell">
      <div className="content-wrap">
        <Link href="/" className="secondary-button mb-5">
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Training Cases</p>
          <h1 className="mt-1 text-4xl font-semibold text-blue-950">病例列表</h1>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {cases.map((caseConfig, index) => (
            <CaseCard key={caseConfig.case_id} caseConfig={caseConfig} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

import { notFound } from "next/navigation";
import { TrainingSimulator } from "@/components/TrainingSimulator";
import { getCaseById, getAllCases } from "@/lib/caseEngine";

interface CaseTrainingPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return getAllCases().flatMap((caseConfig) => [{ id: caseConfig.case_id }, { id: caseConfig.slug }]);
}

export default function CaseTrainingPage({ params }: CaseTrainingPageProps) {
  const caseConfig = getCaseById(decodeURIComponent(params.id));

  if (!caseConfig) {
    notFound();
  }

  return <TrainingSimulator caseConfig={caseConfig} />;
}

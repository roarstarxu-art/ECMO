"use client";

import type { CaseConfig } from "@/lib/types";
import { CaseSimulationPage } from "@/components/case/CaseSimulationPage";

interface TrainingSimulatorProps {
  caseConfig: CaseConfig;
}

export function TrainingSimulator({ caseConfig }: TrainingSimulatorProps) {
  return <CaseSimulationPage caseConfig={caseConfig} />;
}

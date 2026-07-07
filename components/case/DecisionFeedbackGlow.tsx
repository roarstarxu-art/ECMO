"use client";

import { cn } from "@/lib/utils";

interface DecisionFeedbackGlowProps {
  type: "correct" | "wrong" | null;
}

export function DecisionFeedbackGlow({ type }: DecisionFeedbackGlowProps) {
  if (!type) return null;

  return <div className={cn("feedback-glow", type === "correct" ? "feedback-glow-correct" : "feedback-glow-wrong")} aria-hidden="true" />;
}

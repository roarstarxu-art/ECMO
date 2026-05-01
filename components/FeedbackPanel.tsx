"use client";

import { AlertTriangle, ArrowRight, CheckCircle2, KeyRound, Stethoscope } from "lucide-react";
import type { CaseFeedback } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FeedbackPanelProps {
  open: boolean;
  isCorrect: boolean;
  feedbackText: string;
  feedback: CaseFeedback;
  resultSummary?: string;
  onContinue: () => void;
}

export function FeedbackPanel({ open, isCorrect, feedbackText, feedback, resultSummary, onContinue }: FeedbackPanelProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="glass-panel max-h-[88vh] w-full max-w-3xl overflow-auto rounded-lg p-5 shadow-panel">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border",
              isCorrect ? "border-teal-200 bg-teal-50 text-teal-700" : "border-orange-200 bg-orange-50 text-orange-700"
            )}
          >
            {isCorrect ? <CheckCircle2 className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
          </span>
          <div className="min-w-0">
            <p className={cn("text-sm font-semibold", isCorrect ? "text-teal-700" : "text-orange-700")}>
              {isCorrect ? "本次判断正确" : "本次判断需要纠正"}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-blue-950">{feedbackText}</h2>
            {resultSummary ? <p className="mt-2 text-sm leading-6 text-blue-900/75">{resultSummary}</p> : null}
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-blue-800">
              <KeyRound className="h-4 w-4" />
              <h3 className="font-semibold">关键信号</h3>
            </div>
            <ul className="space-y-2 text-sm leading-6 text-blue-900/75">
              {feedback.keySignals.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-blue-800">
              <ArrowRight className="h-4 w-4" />
              <h3 className="font-semibold">下一步思路</h3>
            </div>
            <p className="text-sm leading-6 text-blue-900/75">{feedback.nextThinking}</p>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2 text-blue-800">
              <Stethoscope className="h-4 w-4" />
              <h3 className="font-semibold">护理观察重点</h3>
            </div>
            <ul className="space-y-2 text-sm leading-6 text-blue-900/75">
              {feedback.nursingFocus.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button type="button" className="primary-button" onClick={onContinue}>
            继续
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

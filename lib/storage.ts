"use client";

import type { TrainingRecord } from "@/lib/types";

const STORAGE_KEY = "ecmo_training_records_v1";

export function getTrainingRecords(): TrainingRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TrainingRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTrainingRecord(record: TrainingRecord) {
  if (typeof window === "undefined") return;
  const records = getTrainingRecords();
  const next = [record, ...records].slice(0, 80);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function clearTrainingRecords() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function getCaseRecordSummary(caseId: string) {
  const records = getTrainingRecords().filter((item) => item.caseId === caseId);
  if (!records.length) {
    return { attempts: 0, bestScore: 0, lastAt: "", passed: false };
  }
  return {
    attempts: records.length,
    bestScore: Math.max(...records.map((item) => item.score)),
    lastAt: records[0].completedAt,
    passed: records.some((item) => item.passed)
  };
}

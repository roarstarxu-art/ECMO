"use client";

import { Clock3 } from "lucide-react";

interface EventLogPanelProps {
  events: string[];
  currentMinutes?: number;
}

export function EventLogPanel({ events, currentMinutes = 0 }: EventLogPanelProps) {
  const timelineItems = events.length
    ? events.map(parseEvent)
    : [{ time: `${currentMinutes} min`, text: "病例开始：阅读当前抢救现场资料并完成首轮判断。" }];

  return (
    <section className="rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Clock3 className="h-4 w-4" />
          </span>
          <h2 className="text-base font-black text-blue-950">动态时间轴</h2>
        </div>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-black text-blue-800">{currentMinutes} min</span>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="relative flex min-w-max items-start gap-3 px-1 pt-2">
          <div className="absolute left-4 right-4 top-[1.15rem] h-0.5 bg-blue-100" />
          {timelineItems.map((item, index) => (
            <div key={`${item.time}-${item.text}-${index}`} className="relative z-10 w-40 shrink-0">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border-4 border-white bg-blue-700 shadow-[0_0_0_1px_rgba(37,99,235,0.2)]" />
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-black text-blue-800">{item.time}</span>
              </div>
              <p className="mt-2 rounded-xl border border-blue-100 bg-blue-50/70 px-2.5 py-2 text-xs font-semibold leading-5 text-blue-900">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function parseEvent(event: string) {
  const match = event.match(/^\[([^\]]+)\]\s*(.*)$/);
  if (!match) return { time: "记录", text: event };
  return {
    time: match[1],
    text: match[2] || event
  };
}

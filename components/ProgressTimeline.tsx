import { Clock3 } from "lucide-react";

interface ProgressTimelineProps {
  items: string[];
}

export function ProgressTimeline({ items }: ProgressTimelineProps) {
  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="mb-3 flex items-center gap-2">
        <Clock3 className="h-5 w-5 text-blue-700" />
        <h2 className="text-lg font-semibold text-blue-950">动态时间轴</h2>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="relative pl-5">
            <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(35,214,232,0.75)]" />
            {index < items.length - 1 ? <span className="absolute left-[4px] top-5 h-[calc(100%+0.35rem)] w-px bg-cyan-200/20" /> : null}
            <p className="text-sm leading-6 text-blue-900/75">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

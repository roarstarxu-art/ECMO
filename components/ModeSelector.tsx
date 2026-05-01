import type { EcmoMode } from "@/lib/types";

interface ModeSelectorProps {
  value: EcmoMode | "CASE";
  onChange: (value: EcmoMode | "CASE") => void;
}

const options: Array<{ value: EcmoMode | "CASE"; label: string }> = [
  { value: "CASE", label: "跟随病例" },
  { value: "VV", label: "VV" },
  { value: "VA", label: "VA" },
  { value: "VAV", label: "VAV" }
];

export function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <section className="thin-panel rounded-xl p-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-blue-950">血流路径显示</p>
          <p className="mt-1 text-xs text-blue-700/70">不改变病例进度，只切换参考图；动画层仅高亮原图管路。</p>
        </div>
        <div className="grid grid-cols-4 gap-1 rounded-full border border-blue-100 bg-white p-1 text-xs shadow-sm">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-full px-3 py-2 font-semibold transition ${
                value === option.value ? "bg-blue-700 text-white shadow-[0_8px_18px_rgba(30,96,190,0.22)]" : "text-blue-800 hover:bg-blue-50"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { AlertCircle, Activity, ClipboardCheck, HeartPulse } from "lucide-react";

export interface ModeInfoSection {
  title: string;
  body?: string;
  items?: string[];
}

interface ModeInfoPanelProps {
  sections: ModeInfoSection[];
  reminder: string;
}

const iconMap = [Activity, HeartPulse, ClipboardCheck];

export function ModeInfoPanel({ sections, reminder }: ModeInfoPanelProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-3">
        {sections.map((section, index) => {
          const Icon = iconMap[index] ?? Activity;
          return (
            <section key={section.title} className="rounded-[1.25rem] border border-blue-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-blue-800">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-black text-blue-950">{section.title}</h3>
              </div>
              {section.body ? <p className="text-sm font-medium leading-7 text-blue-900/78">{section.body}</p> : null}
              {section.items ? (
                <ul className="space-y-2 text-sm font-medium leading-6 text-blue-900/76">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>
      <div className="rounded-[1.25rem] border border-red-100 bg-red-50 p-4 text-red-800">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-sm font-bold leading-7">{reminder}</p>
        </div>
      </div>
    </div>
  );
}


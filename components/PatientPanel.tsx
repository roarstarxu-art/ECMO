import type { MetricValues } from "@/lib/types";

interface PatientPanelProps {
  patientInfo: MetricValues;
  extra?: MetricValues;
}

export function PatientPanel({ patientInfo, extra }: PatientPanelProps) {
  return (
    <section className="glass-panel rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Patient Profile</p>
          <h2 className="mt-1 text-lg font-semibold text-blue-950">患者基本信息</h2>
        </div>
        <span className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">虚拟病例</span>
      </div>
      <dl className="grid grid-cols-2 gap-2">
        {Object.entries(patientInfo).map(([key, value]) => (
          <div key={key} className="thin-panel rounded-md px-3 py-2">
            <dt className="text-xs text-blue-700/65">{key}</dt>
            <dd className="mt-1 text-sm font-medium leading-5 text-blue-950">{value}</dd>
          </div>
        ))}
      </dl>
      {extra ? (
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 rounded-md border border-orange-200 bg-orange-50 p-3">
          {Object.entries(extra).map(([key, value]) => (
            <p key={key} className="text-sm font-medium leading-6 text-orange-900">
              <span className="font-semibold text-orange-700">{key}：</span>
              {value}
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}

import { AlertTriangle } from "lucide-react";
import { coreQuestions, differentialHypoxiaTips, modeOverview, nursingQuickMemory, trainingWarning } from "@/data/theory";
import { EcmoLayeredAnimation } from "@/components/EcmoLayeredAnimation";

export function TheoryCards() {
  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-lg p-5">
        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.22em] text-blue-700/70">Mode Map</p>
          <h1 className="mt-1 text-3xl font-bold text-blue-950">VV / VA / VAV 一图看懂</h1>
        </div>
        <EcmoLayeredAnimation title="VV / VA / VAV 分层动态演示" />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {modeOverview.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.mode} className="glass-panel rounded-lg p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded-md border border-blue-100 bg-white px-2 py-1 text-xs font-semibold text-blue-800">{item.mode}</span>
              </div>
              <h2 className="text-xl font-bold text-blue-950">{item.title}</h2>
              <p className="mt-2 text-sm font-semibold text-blue-700">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-6 text-blue-900/75">{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {coreQuestions.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="glass-panel rounded-lg p-5">
              <Icon className="h-6 w-6 text-blue-700" />
              <h2 className="mt-4 text-lg font-bold text-blue-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-blue-900/75">{item.body}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-semibold text-blue-950">VA 下差异性低氧提示</h2>
          <div className="mt-4 space-y-3">
            {differentialHypoxiaTips.map((tip) => (
              <div key={tip} className="rounded-md border border-orange-200 bg-orange-50 p-3 text-sm font-medium leading-6 text-orange-900">
                {tip}
              </div>
            ))}
          </div>
        </article>
        <article className="glass-panel rounded-lg p-5">
          <h2 className="text-xl font-semibold text-blue-950">护理观察重点速记</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {nursingQuickMemory.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex items-center gap-2 text-blue-800">
                    <Icon className="h-4 w-4" />
                    <h3 className="font-semibold">{item.title}</h3>
                  </div>
                  <ul className="space-y-2 text-sm leading-6 text-blue-900/75">
                    {item.items.map((text) => (
                      <li key={text}>- {text}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="rounded-lg border border-orange-200 bg-orange-50 p-5 text-orange-900">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-1 h-6 w-6 shrink-0" />
          <div>
            <h2 className="text-xl font-semibold">{trainingWarning.title}</h2>
            <p className="mt-2 text-base leading-7">{trainingWarning.body}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

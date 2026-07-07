const summaryCards = [
  {
    title: "VA ECMO",
    tone: "border-red-100 bg-red-50/70 text-red-700",
    keywords: ["循环支持", "静脉引流", "动脉回输", "关注灌注与下肢血运"]
  },
  {
    title: "VV ECMO",
    tone: "border-blue-100 bg-blue-50/80 text-blue-700",
    keywords: ["呼吸支持", "静脉引流", "静脉回输", "关注氧合、脱碳与再循环"]
  },
  {
    title: "VAV ECMO",
    tone: "border-cyan-100 bg-cyan-50/80 text-cyan-800",
    keywords: ["双回输", "循环 + 氧合", "改善差异性低氧", "关注分支流量与右上肢氧供"]
  }
];

export function EcmoSummaryCards() {
  return (
    <section className="rounded-[1.5rem] border border-blue-100 bg-white p-4 shadow-[0_18px_48px_rgba(30,96,190,0.10)] sm:p-6">
      <div className="mb-5">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-blue-700/70">Quick Compare</p>
        <h2 className="mt-2 text-2xl font-black text-blue-950 sm:text-3xl">三种 ECMO 模式快速对比</h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <article key={card.title} className={`rounded-[1.25rem] border p-5 ${card.tone}`}>
            <h3 className="text-2xl font-black">{card.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {card.keywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-white/82 px-3 py-1.5 text-sm font-bold shadow-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


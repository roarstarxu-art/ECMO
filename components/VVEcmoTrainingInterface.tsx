import { AlertTriangle, CheckCircle2, Droplets, Info, ShieldCheck } from "lucide-react";

const steps = ["右股静脉引流", "ECMO血泵驱动", "膜肺氧合", "右颈内静脉回输", "右心-肺-左心后进入体循环"];

const errors = ["VV-ECMO 无动脉插管。", "红色血液代表氧合后血液，但仍为静脉回输路径。", "不应出现 Y 型分流。", "不应画成 VA-ECMO 或 VAV-ECMO。"];

export function VVEcmoTrainingInterface() {
  return (
    <section className="min-h-screen bg-[linear-gradient(180deg,#f8fbff_0%,#eef6ff_56%,#f7fbff_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <header className="rounded-md border border-blue-100 bg-white/92 px-5 py-5 shadow-[0_18px_50px_rgba(37,99,235,0.10)] sm:px-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700/70">ICU ECMO Training</p>
              <h1 className="mt-2 text-3xl font-black tracking-normal text-blue-950 sm:text-4xl">VV-ECMO 模式</h1>
              <p className="mt-2 text-base font-semibold text-blue-900/70">双静脉管路：右股静脉引流，右颈内静脉回输</p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-bold text-blue-800">
              <ShieldCheck className="h-4 w-4" />
              医学结构已锁定
            </div>
          </div>
        </header>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="relative overflow-hidden rounded-md border border-blue-100 bg-white shadow-[0_22px_70px_rgba(30,96,190,0.13)]">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(37,99,235,0.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
              <div className="relative aspect-[16/10] min-h-[520px] w-full">
                <VVEcmoDiagram />
              </div>
            </div>

            <FlowSteps />
          </div>

          <aside className="flex flex-col gap-4">
            <PrincipleCard />
            <AvoidMistakesCard />
          </aside>
        </div>
      </div>
    </section>
  );
}

function VVEcmoDiagram() {
  const bluePathToPump = "M448 686 C392 678 334 660 288 632 C274 623 268 616 262 628";
  const bluePathPumpToOxygenator = "M262 574 C260 534 258 506 260 478 C263 446 284 424 328 410";
  const redPathReturn = "M328 410 C420 374 520 378 636 392";
  const redRightHeartToLungs = "M670 384 C708 328 748 296 792 280";
  const redLungsToLeftHeart = "M902 378 C858 420 800 432 746 412";
  const redLeftHeartToSystemic = "M746 414 C784 466 828 514 878 552";

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 760" role="img" aria-labelledby="vv-title vv-desc" preserveAspectRatio="xMidYMid meet">
      <title id="vv-title">VV-ECMO 模式医学培训示意图</title>
      <desc id="vv-desc">右股静脉引流至 ECMO 血泵和膜肺/氧合器，经右颈内静脉回输进入右心，再经双肺、左心进入主动脉和体循环方向。</desc>

      <defs>
        <marker id="vv-blue-arrow" markerWidth="18" markerHeight="18" refX="16" refY="9" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M2 2 L16 9 L2 16 Z" fill="#1d65d8" />
        </marker>
        <marker id="vv-red-arrow" markerWidth="18" markerHeight="18" refX="16" refY="9" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M2 2 L16 9 L2 16 Z" fill="#df3048" />
        </marker>
        <marker id="vv-red-small-arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1 L10 6 L1 11 Z" fill="#df3048" />
        </marker>
        <filter id="soft-card-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#2563eb" floodOpacity="0.13" />
        </filter>
        <style>{`
          .vv-main-flow-blue,
          .vv-main-flow-red {
            stroke-dasharray: 18 28;
            animation: vvFlow 4.8s linear infinite;
          }
          .vv-main-flow-red {
            animation-duration: 4.2s;
          }
          .vv-inner-pulse {
            animation: vvPulse 2.8s ease-in-out infinite;
          }
          @keyframes vvFlow {
            from { stroke-dashoffset: 0; }
            to { stroke-dashoffset: -184; }
          }
          @keyframes vvPulse {
            0%, 100% { opacity: 0.42; }
            50% { opacity: 0.92; }
          }
        `}</style>
      </defs>

      <rect x="24" y="24" width="1152" height="712" rx="18" fill="rgba(255,255,255,0.68)" stroke="#d8e7fb" />

      <g aria-label="半透明浅蓝灰人体轮廓">
        <ellipse cx="620" cy="144" rx="138" ry="92" fill="#dceaf8" opacity="0.38" stroke="#8aa7c4" strokeWidth="2.5" />
        <path d="M612 230 C620 330 622 500 620 610" fill="none" stroke="#8aa7c4" strokeWidth="16" strokeLinecap="round" opacity="0.24" />
        <path d="M500 348 C548 332 596 326 650 326 M650 326 C718 326 778 332 844 344" fill="none" stroke="#8aa7c4" strokeWidth="12" strokeLinecap="round" opacity="0.22" />
        <path d="M620 608 C570 654 520 698 468 726 M620 608 C686 654 760 694 832 728" fill="none" stroke="#8aa7c4" strokeWidth="14" strokeLinecap="round" opacity="0.22" />
        <path d="M524 350 C496 430 492 520 508 620 M716 350 C744 430 748 520 732 620" fill="none" stroke="#8aa7c4" strokeWidth="8" strokeLinecap="round" opacity="0.16" />
      </g>

      <g aria-label="心肺与大静脉结构">
        <path d="M824 168 C782 176 762 222 770 286 C778 356 816 392 872 382 C892 308 884 224 858 180 C850 170 838 166 824 168 Z" fill="#eef6ff" stroke="#2e5d91" strokeWidth="4" />
        <path d="M934 168 C976 176 996 222 988 286 C980 356 942 392 886 382 C866 308 874 224 900 180 C908 170 920 166 934 168 Z" fill="#eef6ff" stroke="#2e5d91" strokeWidth="4" />
        <text x="878" y="152" textAnchor="middle" className="fill-blue-950 text-[26px] font-black">双肺</text>

        <path d="M646 352 C616 352 596 376 600 406 C604 440 630 460 660 452 C684 446 696 420 690 392 C686 368 670 352 646 352 Z" fill="#d8e9ff" stroke="#1d65d8" strokeWidth="4" />
        <path d="M734 352 C704 352 684 376 688 406 C692 440 718 460 748 452 C772 446 784 420 778 392 C774 368 758 352 734 352 Z" fill="#ffe2e7" stroke="#df3048" strokeWidth="4" />
        <text x="646" y="486" textAnchor="middle" className="fill-blue-950 text-[24px] font-black">右心</text>
        <text x="734" y="486" textAnchor="middle" className="fill-blue-950 text-[24px] font-black">左心</text>

        <path d="M636 392 C598 394 562 400 526 410" fill="none" stroke="#6b95c5" strokeWidth="6" strokeLinecap="round" opacity="0.56" />
        <text x="410" y="436" className="fill-blue-800 text-[22px] font-black">上腔静脉/右心房方向</text>
      </g>

      <g aria-label="ECMO 设备">
        <g filter="url(#soft-card-shadow)">
          <circle cx="236" cy="604" r="50" fill="#ffffff" stroke="#31537a" strokeWidth="4" />
          <circle cx="236" cy="604" r="19" fill="#f8fbff" stroke="#31537a" strokeWidth="3" />
          <path d="M236 562 C260 586 262 622 236 646 C212 622 210 586 236 562 Z" fill="none" stroke="#31537a" strokeWidth="4" />
        </g>
        <text x="236" y="680" textAnchor="middle" className="fill-blue-950 text-[24px] font-black">ECMO血泵</text>

        <g transform="translate(224 382) rotate(-12 78 58)" filter="url(#soft-card-shadow)">
          <path d="M18 8 H134 L158 100 H42 Z" fill="#ffffff" stroke="#31537a" strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 34 H126 M54 58 H136 M62 82 H144" stroke="#88a4c5" strokeWidth="4" strokeLinecap="round" />
        </g>
        <text x="304" y="520" textAnchor="middle" className="fill-blue-950 text-[24px] font-black">膜肺/氧合器</text>
      </g>

      <g aria-label="VV ECMO 两根体外管路">
        <path d={bluePathToPump} fill="none" stroke="#b9d6ff" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
        <path d={bluePathPumpToOxygenator} fill="none" stroke="#b9d6ff" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
        <path d={bluePathToPump} fill="none" stroke="#1d65d8" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-blue-arrow)" />
        <path d={bluePathPumpToOxygenator} fill="none" stroke="#1d65d8" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-blue-arrow)" />
        <path className="vv-main-flow-blue" d={bluePathToPump} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.86" />
        <path className="vv-main-flow-blue" d={bluePathPumpToOxygenator} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.86" />
        <text x="316" y="690" textAnchor="middle" className="fill-blue-700 text-[24px] font-black">右股静脉引流管</text>

        <path d={redPathReturn} fill="none" stroke="#ffd1d8" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity="0.62" />
        <path d={redPathReturn} fill="none" stroke="#df3048" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-red-arrow)" />
        <path className="vv-main-flow-red" d={redPathReturn} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.82" />
        <text x="142" y="354" className="fill-red-600 text-[24px] font-black">右颈内静脉回输管</text>
      </g>

      <g aria-label="体内循环细箭头">
        <path className="vv-inner-pulse" d={redRightHeartToLungs} fill="none" stroke="#df3048" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-red-small-arrow)" />
        <path className="vv-inner-pulse" d={redLungsToLeftHeart} fill="none" stroke="#df3048" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-red-small-arrow)" />
        <path className="vv-inner-pulse" d={redLeftHeartToSystemic} fill="none" stroke="#df3048" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#vv-red-small-arrow)" />
        <text x="800" y="602" className="fill-red-600 text-[24px] font-black">主动脉/体循环方向</text>
      </g>

      <g aria-label="颜色图例">
        <rect x="58" y="624" width="224" height="92" rx="10" fill="#ffffff" stroke="#d8e7fb" strokeWidth="2" />
        <text x="78" y="654" className="fill-blue-950 text-[16px] font-black">颜色图例</text>
        <path d="M80 676 H128" stroke="#1d65d8" strokeWidth="8" strokeLinecap="round" />
        <text x="140" y="682" className="fill-blue-900 text-[15px] font-bold">脱氧静脉血</text>
        <path d="M80 702 H128" stroke="#df3048" strokeWidth="8" strokeLinecap="round" />
        <text x="140" y="708" className="fill-blue-900 text-[15px] font-bold">氧合后血液</text>
      </g>
    </svg>
  );
}

function PrincipleCard() {
  return (
    <article className="rounded-md border border-blue-100 bg-white p-5 shadow-[0_18px_45px_rgba(30,96,190,0.10)]">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50 text-blue-700">
          <Info className="h-5 w-5" />
        </span>
        <h2 className="text-xl font-black text-blue-950">核心原理</h2>
      </div>
      <p className="mt-4 text-sm leading-7 text-blue-900/78">
        VV-ECMO 通过静脉系统引流脱氧血，经血泵和膜肺氧合后，再经静脉系统回输。氧合后血液进入右心，经肺循环、左心后进入体循环。该模式不直接进行动脉回输。
      </p>
      <div className="mt-5 grid gap-3">
        <MiniRule tone="blue" title="蓝色管路" body="右股静脉引流至血泵和膜肺/氧合器。" />
        <MiniRule tone="red" title="红色管路" body="氧合后血液经右颈内静脉静脉回输。" />
      </div>
    </article>
  );
}

function AvoidMistakesCard() {
  return (
    <article className="rounded-md border border-red-100 bg-white p-5 shadow-[0_18px_45px_rgba(190,30,70,0.08)] xl:mt-auto">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-50 text-red-600">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <h2 className="text-xl font-black text-blue-950">避免画错</h2>
      </div>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-blue-900/78">
        {errors.map((error) => (
          <li key={error} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function FlowSteps() {
  return (
    <div className="rounded-md border border-blue-100 bg-white/94 p-4 shadow-[0_16px_40px_rgba(30,96,190,0.09)]">
      <div className="mb-3 flex items-center gap-2 text-blue-950">
        <Droplets className="h-5 w-5 text-blue-700" />
        <h2 className="text-lg font-black">血流路径步骤</h2>
      </div>
      <ol className="grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step} className="relative rounded-md border border-blue-100 bg-blue-50/70 px-3 py-3 text-sm font-black leading-5 text-blue-900">
            <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-xs text-white">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function MiniRule({ tone, title, body }: { tone: "blue" | "red"; title: string; body: string }) {
  const isBlue = tone === "blue";
  return (
    <div className="rounded-md border border-blue-100 bg-blue-50/55 p-3">
      <div className="flex items-center gap-2">
        <span className={isBlue ? "h-2.5 w-10 rounded-full bg-blue-700" : "h-2.5 w-10 rounded-full bg-red-500"} />
        <p className="text-sm font-black text-blue-950">{title}</p>
      </div>
      <p className="mt-2 text-xs leading-5 text-blue-900/68">{body}</p>
    </div>
  );
}

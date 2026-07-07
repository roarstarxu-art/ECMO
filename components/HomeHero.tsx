"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, HeartPulse, ShieldCheck } from "lucide-react";

const featureItems = [
  {
    title: "知识学习",
    label: "Knowledge",
    body: "先理解体循环、肺循环与 VA / VV / VAV 接入路径",
    icon: BookOpen,
    href: "/knowledge"
  },
  {
    title: "病例模拟",
    label: "Simulation",
    body: "进入抢救现场推进式病例，训练主矛盾识别与模式选择",
    icon: HeartPulse,
    href: "/cases"
  },
  {
    title: "质量提升",
    label: "Quality",
    body: "查看训练记录、错误节点与复盘重点",
    icon: ShieldCheck,
    href: "/records"
  }
];

const compactStats = [
  ["3", "核心模式"],
  ["3", "经典病例"],
  ["动态", "模拟引擎"]
];

export function HomeHero() {
  return (
    <section className="mx-auto min-h-[100svh] w-full max-w-[460px] overflow-hidden bg-white text-blue-950 shadow-[0_24px_70px_rgba(30,96,190,0.12)]">
      <div className="relative min-h-[100svh] px-5 pb-7 pt-6">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-blue-50" />
          <div className="absolute left-6 top-36 h-28 w-28 rounded-full border border-blue-100" />
          <div className="absolute right-4 top-28 h-52 w-52 bg-[radial-gradient(circle,_rgba(42,113,214,0.16)_1px,_transparent_1px)] [background-size:13px_13px]" />
          <div className="absolute bottom-0 left-0 h-56 w-full bg-gradient-to-t from-blue-100/90 via-white/55 to-transparent" />
          <svg className="absolute bottom-24 left-0 h-32 w-full text-blue-200/70" viewBox="0 0 430 140" fill="none" aria-hidden="true">
            <path d="M-20 96 C54 38 111 36 179 74 C246 112 315 105 450 38" stroke="currentColor" strokeWidth="2" />
            <path d="M-18 118 C74 68 141 64 210 94 C279 124 344 104 452 60" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative z-10 flex items-start gap-3">
          <Image src="/ecmo-assets/hospital-logo.png" alt="深圳市第三人民医院 Logo" width={68} height={68} priority className="h-14 w-14 shrink-0 object-contain" />
          <div className="min-w-0 pt-1">
            <p className="whitespace-nowrap text-[1.08rem] font-black leading-tight tracking-normal text-blue-900">深圳市第三人民医院</p>
            <p className="mt-1 whitespace-nowrap text-[0.94rem] font-black leading-tight tracking-[0.18em] text-blue-900">重症医学科</p>
            <p className="mt-1 whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-blue-700/70">
              Department of Critical Care Medicine
            </p>
          </div>
        </div>

        <motion.div className="relative z-10 mt-14" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div className="inline-flex rounded-full border border-blue-100 bg-blue-50/80 px-4 py-2 text-[0.72rem] font-black uppercase tracking-[0.2em] text-blue-700">
            ECMO Training System
          </div>
          <p className="mt-7 text-[4.55rem] font-black leading-none tracking-normal text-blue-950">ECMO</p>
          <h1 className="mt-4 text-[clamp(2.08rem,8.4vw,2.5rem)] font-black leading-tight tracking-normal text-blue-950">
            体外膜肺氧合培训系统
          </h1>
          <p className="mt-4 max-w-[21rem] text-[0.98rem] font-semibold leading-7 text-blue-900/70">
            面向 ICU 护理教学的模式识别、抢救现场推演与护理观察训练平台。
          </p>

          <div className="mt-8 space-y-4">
            {featureItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex min-h-[5.6rem] items-center gap-4 rounded-[1.45rem] border border-blue-100 bg-white/92 p-4 shadow-[0_18px_42px_rgba(30,96,190,0.12)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/80"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-[0_14px_26px_rgba(30,96,190,0.28)]">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-black text-blue-700/65">0{index + 1}</span>
                      <span className="text-[0.7rem] font-black uppercase tracking-[0.18em] text-blue-700/55">{item.label}</span>
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-xl font-black text-blue-950 group-hover:text-blue-700">{item.title}</span>
                    <span className="mt-1 block text-[0.78rem] font-semibold leading-5 text-blue-900/58">{item.body}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-blue-500 transition group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {compactStats.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-blue-100 bg-white/86 px-3 py-3 text-center shadow-[0_12px_30px_rgba(30,96,190,0.08)]">
                <p className="text-xl font-black text-blue-700">{value}</p>
                <p className="mt-1 whitespace-nowrap text-[0.68rem] font-bold text-blue-900/58">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative z-10 mt-7 rounded-[1.35rem] border border-blue-100 bg-blue-50/80 p-4 text-[0.78rem] font-semibold leading-6 text-blue-900/72">
          本系统用于科室护理教学模拟，不替代临床诊疗决策；训练重点为主矛盾识别、模式选择与护理观察复盘。
        </div>
      </div>
    </section>
  );
}

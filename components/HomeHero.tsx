"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ClipboardList, HeartPulse, Layers3, LineChart, Menu, ShieldCheck } from "lucide-react";

const featureItems = [
  { title: "知识学习", label: "Knowledge", icon: BookOpen, href: "/theory" },
  { title: "病例模拟", label: "Simulation", icon: HeartPulse, href: "/cases" },
  { title: "决策训练", label: "Decision", icon: ClipboardList, href: "/cases" },
  { title: "质量提升", label: "Quality", icon: ShieldCheck, href: "/records" }
];

const moduleCards = [
  { title: "理论知识", body: "ECMO 基础框架", icon: BookOpen, href: "/theory" },
  { title: "动画演示", body: "分层血流氧供", icon: Layers3, href: "/ecmo-animation" },
  { title: "病例模拟", body: "三例核心训练", icon: HeartPulse, href: "/cases" },
  { title: "训练记录", body: "得分与错题", icon: LineChart, href: "/records" }
];

export function HomeHero() {
  return (
    <section className="mx-auto min-h-[100svh] w-full max-w-[460px] overflow-hidden bg-white text-blue-950 shadow-[0_24px_70px_rgba(30,96,190,0.12)]">
      <div className="relative min-h-[100svh] px-5 pb-7 pt-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-blue-50" />
          <div className="absolute right-4 top-36 h-44 w-44 bg-[radial-gradient(circle,_rgba(42,113,214,0.16)_1px,_transparent_1px)] [background-size:13px_13px]" />
          <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-blue-100/85 via-white/60 to-transparent" />
          <svg className="absolute bottom-28 left-0 h-28 w-full text-blue-200/60" viewBox="0 0 430 120" fill="none" aria-hidden="true">
            <path d="M-20 82 C54 28 111 25 179 64 C246 102 315 95 450 26" stroke="currentColor" strokeWidth="2" />
            <path d="M-18 104 C74 56 141 52 210 82 C279 112 344 92 452 48" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Image src="/ecmo-assets/hospital-logo.png" alt="深圳市第三人民医院 Logo" width={64} height={64} priority className="h-12 w-12 shrink-0 object-contain" />
            <div className="min-w-0">
              <p className="whitespace-nowrap text-[1.08rem] font-black leading-tight tracking-normal text-blue-900">深圳市第三人民医院</p>
              <p className="mt-1 whitespace-nowrap text-[0.95rem] font-black leading-tight tracking-[0.18em] text-blue-900">重症医学科</p>
              <p className="mt-1 max-w-[245px] text-[0.62rem] font-semibold uppercase leading-tight tracking-[0.08em] text-blue-700/75">
                Department of Critical Care Medicine
              </p>
            </div>
          </div>
          <Link href="/cases" aria-label="进入训练" className="rounded-full p-2 text-blue-700 transition hover:bg-blue-50">
            <Menu className="h-7 w-7" />
          </Link>
        </div>

        <motion.div className="relative z-10 mt-12" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <p className="text-[4.45rem] font-black leading-none tracking-normal text-blue-950">ECMO</p>
          <h1 className="mt-4 whitespace-nowrap text-[clamp(2.05rem,8.55vw,2.55rem)] font-black leading-none tracking-normal text-blue-950">
            体外膜肺氧合培训系统
          </h1>
          <p className="mt-4 whitespace-nowrap text-[0.91rem] font-semibold uppercase tracking-[0.1em] text-blue-900/75">ECMO Training & Simulation System</p>
          <div className="mt-6 h-1 w-20 rounded-full bg-blue-700" />

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
            {featureItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href={item.href} className="group flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white shadow-[0_10px_22px_rgba(30,96,190,0.24)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap text-sm font-black text-blue-950 group-hover:text-blue-700">{item.title}</span>
                    <span className="block whitespace-nowrap text-[10px] uppercase text-blue-900/52">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <p className="mt-10 text-[0.95rem] font-medium leading-7 text-blue-900/72">
            真实还原 ECMO 运行机制，提升临床决策能力与应急处理水平，保障患者安全。
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Link href="/cases" className="primary-button h-14 rounded-full px-8 text-lg">
              <span className="whitespace-nowrap">开始学习</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/records" className="secondary-button h-12 rounded-full px-8 text-lg">
              <ClipboardList className="h-5 w-5" />
              <span className="whitespace-nowrap">学习进度</span>
            </Link>
          </div>
        </motion.div>

        <div className="relative z-10 mt-8 rounded-[1.6rem] border border-blue-100 bg-white/92 p-4 shadow-[0_18px_42px_rgba(30,96,190,0.12)]">
          <div className="grid grid-cols-4 gap-2">
            {moduleCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href={item.href} className="rounded-2xl border border-blue-100 bg-blue-50/40 px-2 py-3 text-center transition hover:bg-blue-50">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="mt-2 whitespace-nowrap text-xs font-black text-blue-950">{item.title}</h2>
                  <p className="mt-1 whitespace-nowrap text-[0.62rem] text-blue-900/58">{item.body}</p>
                </Link>
              );
            })}
          </div>
          <div className="mt-5 grid grid-cols-4 gap-2 text-center">
            {[
              ["3+", "ECMO 模式"],
              ["20+", "真实病例"],
              ["50+", "决策节点"],
              ["100+", "知识要点"]
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-black text-blue-700">{value}</p>
                <p className="mt-1 whitespace-nowrap text-[0.68rem] text-blue-900/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

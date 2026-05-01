"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardList, Home, LineChart } from "lucide-react";

const navItems = [
  { href: "/", label: "首页", icon: Home },
  { href: "/theory", label: "理论速览", icon: BookOpen },
  { href: "/cases", label: "病例训练", icon: ClipboardList },
  { href: "/records", label: "训练记录", icon: LineChart }
];

export function AppHeader() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image src="/ecmo-assets/hospital-logo.png" alt="深圳市第三人民医院 Logo" width={44} height={44} className="h-10 w-10 shrink-0 object-contain" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-wide text-blue-950">ECMO 模式训练</span>
            <span className="hidden text-xs text-blue-700/70 sm:block">深圳市第三人民医院 重症医学科</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="nav-link inline-flex items-center gap-2">
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

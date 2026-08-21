"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Briefcase,
  Newspaper,
  BrainCircuit,
  Star,
  Settings,
  BarChart3,
} from "lucide-react";

const menu = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    href: "/",
  },
  {
    icon: BarChart3,
    title: "Markets",
    href: "/markets",
  },
  {
    icon: Briefcase,
    title: "Portfolio",
    href: "/portfolio",
  },
  {
    icon: Star,
    title: "Watchlist",
    href: "/watchlist",
  },
  {
    icon: BrainCircuit,
    title: "AI Assistant",
    href: "/assistant",
  },
  {
    icon: Newspaper,
    title: "News",
    href: "/news",
  },
  {
    icon: Settings,
    title: "Settings",
    href: "/settings",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen">
      <div className="p-6">
        <h1 className="text-white text-2xl font-bold">
          📈 AI Stocks
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Smart Trading Platform
        </p>
      </div>

      <div className="px-4 space-y-2">
        {menu.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 w-full rounded-xl px-4 py-3 transition-all
                ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-blue-600 hover:text-white"
                }`}
            >
              <item.icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
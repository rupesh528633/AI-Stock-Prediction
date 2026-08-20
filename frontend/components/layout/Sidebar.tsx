"use client";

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
  { icon: LayoutDashboard, title: "Dashboard" },
  { icon: BarChart3, title: "Markets" },
  { icon: Briefcase, title: "Portfolio" },
  { icon: Star, title: "Watchlist" },
  { icon: BrainCircuit, title: "AI Assistant" },
  { icon: Newspaper, title: "News" },
  { icon: Settings, title: "Settings" },
];

export default function Sidebar() {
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
        {menu.map((item) => (
          <button
            key={item.title}
            className="flex items-center gap-3 w-full rounded-xl px-4 py-3 text-slate-300 hover:bg-blue-600 hover:text-white transition-all"
          >
            <item.icon size={20} />
            {item.title}
          </button>
        ))}
      </div>
    </aside>
  );
}
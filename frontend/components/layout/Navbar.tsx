"use client";

import { Search, Bell, Moon, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
      
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
          AI
        </div>

        <div>
          <h1 className="text-white text-lg font-bold">
            AI Stock Prediction
          </h1>

          <p className="text-slate-400 text-xs">
            LSTM + News Sentiment
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-slate-800 rounded-xl px-3 py-2 w-96">
        <Search className="text-slate-400 w-5 h-5" />

        <input
          placeholder="Search Stocks..."
          className="bg-transparent outline-none ml-2 w-full text-white"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        <Bell className="text-white cursor-pointer" />

        <Moon className="text-white cursor-pointer" />

        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
          <User className="text-white" />
        </div>

      </div>
    </nav>
  );
}
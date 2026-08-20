"use client";

import { ShieldCheck } from "lucide-react";

export default function ConfidenceCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-800 hover:border-yellow-500 transition-all duration-300">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-400 text-sm">
          Confidence
        </h2>

        <ShieldCheck className="text-yellow-400" />
      </div>

      <h1 className="text-white text-4xl font-bold mt-4">
        94%
      </h1>

      <p className="text-yellow-400 mt-2">
        High Confidence
      </p>
    </div>
  );
}
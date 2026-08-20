"use client";

import { BrainCircuit } from "lucide-react";

export default function PredictionCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-800 hover:border-cyan-500 transition-all duration-300">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-400 text-sm">
          AI Prediction
        </h2>

        <BrainCircuit className="text-cyan-400" />
      </div>

      <h1 className="text-white text-4xl font-bold mt-4">
        ₹2,894.40
      </h1>

      <p className="text-cyan-400 mt-2">
        Tomorrow Prediction
      </p>
    </div>
  );
}
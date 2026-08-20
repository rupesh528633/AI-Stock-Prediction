"use client";

import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { useStock } from "@/hooks/useStock";

export default function PriceCard() {
  const { stock, loading } = useStock();

  if (loading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 animate-pulse">
        <div className="h-4 w-28 bg-slate-700 rounded mb-4"></div>
        <div className="h-10 w-40 bg-slate-700 rounded mb-4"></div>
        <div className="h-4 w-56 bg-slate-700 rounded"></div>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-2xl p-6">
        <h2 className="text-red-400 text-lg font-semibold">
          Unable to load stock data
        </h2>
      </div>
    );
  }

  const price = stock.price ?? 0;
  const previousClose = stock.previousClose ?? 0;
  const open = stock.open ?? 0;
  const dayHigh = stock.dayHigh ?? 0;
  const dayLow = stock.dayLow ?? 0;
  const volume = stock.volume ?? 0;

  const change = price - previousClose;

  const percent =
    previousClose !== 0
      ? ((change / previousClose) * 100).toFixed(2)
      : "0.00";

  const positive = change >= 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-slate-400 text-sm">
            Current Price
          </p>

          <h1 className="text-5xl font-bold mt-2">
            ₹{price.toFixed(2)}
          </h1>

          <p className="text-slate-400 mt-2">
            {stock.company || "Unknown Company"}
          </p>

          <p className="text-slate-500 text-sm">
            {stock.symbol || "--"}
          </p>
        </div>

        <Activity
          className="text-cyan-400"
          size={48}
        />

      </div>

      <div
        className={`flex items-center gap-2 mt-6 text-lg font-semibold ${
          positive ? "text-green-400" : "text-red-400"
        }`}
      >
        {positive ? (
          <TrendingUp size={20} />
        ) : (
          <TrendingDown size={20} />
        )}

        {positive ? "+" : ""}
        ₹{change.toFixed(2)} ({positive ? "+" : ""}
        {percent}%)
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div>
          <p className="text-slate-500 text-sm">
            Open
          </p>

          <p className="text-lg font-semibold">
            ₹{open.toFixed(2)}
          </p>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Previous Close
          </p>

          <p className="text-lg font-semibold">
            ₹{previousClose.toFixed(2)}
          </p>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Day High
          </p>

          <p className="text-green-400 font-semibold">
            ₹{dayHigh.toFixed(2)}
          </p>
        </div>

        <div>
          <p className="text-slate-500 text-sm">
            Day Low
          </p>

          <p className="text-red-400 font-semibold">
            ₹{dayLow.toFixed(2)}
          </p>
        </div>

      </div>

      <div className="mt-8 pt-4 border-t border-slate-800">

        <div className="flex justify-between">

          <span className="text-slate-500">
            Exchange
          </span>

          <span className="font-semibold">
            {stock.exchange || "--"}
          </span>

        </div>

        <div className="flex justify-between mt-2">

          <span className="text-slate-500">
            Volume
          </span>

          <span className="font-semibold">
            {volume > 0 ? volume.toLocaleString() : "N/A"}
          </span>

        </div>

      </div>

    </div>
  );
}
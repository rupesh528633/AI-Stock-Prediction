"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useStockStore } from "@/store/stockStore";

export default function StockSearch() {
  const { symbol, setSymbol } = useStockStore();
  const [value, setValue] = useState(symbol);

  const quickStocks = [
    "RELIANCE.NS",
    "TCS.NS",
    "INFY.NS",
    "HDFCBANK.NS",
    "AAPL",
    "MSFT",
    "TSLA",
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-white">
        Search Stock
      </h2>

      <div className="flex gap-4">
        <div className="flex items-center flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4">
          <Search className="text-slate-400 mr-3" size={20} />

          <input
            className="w-full bg-transparent outline-none py-4 text-white"
            placeholder="Enter Stock Symbol..."
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
          />
        </div>

        <button
          onClick={() => setSymbol(value)}
          className="bg-blue-600 hover:bg-blue-700 px-8 rounded-xl font-semibold"
        >
          Search
        </button>
      </div>

      <div className="flex gap-3 mt-6 flex-wrap">
        {quickStocks.map((stock) => (
          <button
            key={stock}
            onClick={() => {
              setValue(stock);
              setSymbol(stock);
            }}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-white"
          >
            {stock}
          </button>
        ))}
      </div>
    </div>
  );
}
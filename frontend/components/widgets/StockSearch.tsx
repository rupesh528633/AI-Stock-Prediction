"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useStockStore } from "@/store/stockStore";

export default function StockSearch() {
  const { symbol, setSymbol } = useStockStore();

  const [input, setInput] = useState(symbol);

  const handleSearch = () => {
    if (!input.trim()) return;

    setSymbol(input.toUpperCase());
  };

  return (
    <div className="flex gap-3">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter Stock Symbol"
        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg flex items-center gap-2"
      >
        <Search size={18} />
        Search
      </button>
    </div>
  );
}
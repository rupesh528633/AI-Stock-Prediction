"use client";

import { useMarkets } from "@/hooks/useMarkets";
import MarketCard from "@/components/markets/MarketCard";

export default function MarketsPage() {
  const { markets, loading } = useMarkets();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold">
        Loading Market Data...
      </div>
    );
  }

  if (!markets) {
    return (
      <div className="flex items-center justify-center h-screen text-red-600 text-xl">
        Failed to load market data.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-zinc-950 p-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">
              Indian Stock Market
            </h1>

            <p className="text-gray-500 mt-2">
              Live market overview • Refreshes every 30 seconds
            </p>
          </div>

          <div className="px-4 py-2 rounded-full bg-green-600 text-white font-semibold">
            ● LIVE
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <MarketCard
            title="📈 Top Gainers"
            stocks={markets.gainers}
          />

          <MarketCard
            title="📉 Top Losers"
            stocks={markets.losers}
          />

          <MarketCard
            title="🔥 Most Active"
            stocks={markets.active}
          />

        </div>

      </div>
    </main>
  );
}
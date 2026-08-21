"use client";

import { useEffect, useState } from "react";
import { fetchMarkets } from "@/services/markets";

export interface MarketStock {
  symbol: string;
  price: number;
  change: number;
  percent: number;
}

export interface MarketsData {
  gainers: MarketStock[];
  losers: MarketStock[];
  active: MarketStock[];
}

export function useMarkets() {
  const [markets, setMarkets] = useState<MarketsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const load = async () => {
      try {
        const data = await fetchMarkets();
        setMarkets(data);
      } catch (error) {
        console.error("Markets API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    load();

    interval = setInterval(load, 30000);

    return () => clearInterval(interval);
  }, []);

  return {
    markets,
    loading,
  };
}
"use client";

import { useEffect, useState } from "react";
import { fetchHistory } from "@/services/history";
import { useStockStore } from "@/store/stockStore";

export function useHistory() {
  const { symbol } = useStockStore();

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const load = async () => {
      try {
        setLoading(true);

        const data = await fetchHistory(symbol);

        setHistory(data);
      } catch (err) {
        console.error("History API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    load();

    interval = setInterval(load, 30000);

    return () => clearInterval(interval);
  }, [symbol]);

  return {
    history,
    loading,
  };
}
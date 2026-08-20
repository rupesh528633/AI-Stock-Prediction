"use client";

import { useEffect, useState } from "react";
import { fetchStock } from "@/services/api";
import { StockData } from "@/types/api";
import { useStockStore } from "@/store/stockStore";

export function useStock() {
  const { symbol } = useStockStore();

  const [stock, setStock] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Fetching stock for:", symbol);

    async function load() {
      try {
        setLoading(true);

        const data = await fetchStock(symbol);

        console.log("Stock API Response:", data);

        setStock(data);
      } catch (error) {
        console.error("Stock API Error:", error);
        setStock(null);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [symbol]);

  return {
    stock,
    loading,
  };
}
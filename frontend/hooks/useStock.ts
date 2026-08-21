"use client";

import { useEffect, useState } from "react";
import { fetchStock } from "@/services/api";
import { useStockStore } from "@/store/stockStore";

export function useStock() {
  const { symbol } = useStockStore();

  const [stock, setStock] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const load = async () => {
      try {
        setLoading(true);

        console.log("==================================");
        console.log("Fetching stock for:", symbol);

        const data = await fetchStock(symbol);

        console.log("API Response:", data);

        setStock(data);

        console.log("State updated successfully.");

      } catch (err) {
        console.error("Stock API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    load();

    interval = setInterval(load, 30000);

    return () => clearInterval(interval);
  }, [symbol]);

  return {
    stock,
    loading,
  };
}
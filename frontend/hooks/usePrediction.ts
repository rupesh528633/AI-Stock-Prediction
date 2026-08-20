"use client";

import { useEffect, useState } from "react";
import { fetchPrediction } from "@/services/predict";
import { useStockStore } from "@/store/stockStore";

export function usePrediction() {
  const { symbol } = useStockStore();

  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPrediction() {
      setLoading(true);

      try {
        const data = await fetchPrediction(symbol);
        setPrediction(data);
      } catch (err) {
        console.error(err);
        setPrediction(null);
      } finally {
        setLoading(false);
      }
    }

    loadPrediction();
  }, [symbol]);

  return {
    prediction,
    loading,
  };
}
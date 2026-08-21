"use client";

import { useEffect, useState } from "react";
import { fetchPrediction } from "@/services/predict";
import { useStockStore } from "@/store/stockStore";

export function usePrediction() {
  const { symbol } = useStockStore();

  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const loadPrediction = async () => {
      try {
        setLoading(true);

        const data = await fetchPrediction(symbol);

        setPrediction(data);
      } catch (err) {
        console.error("Prediction API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadPrediction();

    interval = setInterval(loadPrediction, 30000);

    return () => clearInterval(interval);
  }, [symbol]);

  return {
    prediction,
    loading,
  };
}
"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType } from "lightweight-charts";
import { useHistory } from "@/hooks/useHistory";

export default function StockChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const { history, loading } = useHistory();

  useEffect(() => {
    if (!chartContainerRef.current || loading || history.length === 0) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 450,
      layout: {
        background: {
          type: ColorType.Solid,
          color: "#020617",
        },
        textColor: "#CBD5E1",
      },
      grid: {
        vertLines: { color: "#1e293b" },
        horzLines: { color: "#1e293b" },
      },
    });

    const lineSeries = chart.addLineSeries({
      color: "#38bdf8",
      lineWidth: 3,
    });

    lineSeries.setData(
      history.map((item: any) => ({
        time: item.date,
        value: Number(item.close),
      }))
    );

    chart.timeScale().fitContent();

    return () => chart.remove();
  }, [history, loading]);

  if (loading) {
    return (
      <div className="h-[450px] flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-[450px]"
    />
  );
}
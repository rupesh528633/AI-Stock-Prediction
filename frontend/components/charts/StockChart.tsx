"use client";

import { useEffect, useRef } from "react";
import {
  createChart,
  LineSeries,
  ColorType,
} from "lightweight-charts";

export default function StockChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 400,

      layout: {
        background: {
          type: ColorType.Solid,
          color: "#0f172a",
        },
        textColor: "#CBD5E1",
      },

      grid: {
        vertLines: {
          color: "#1e293b",
        },
        horzLines: {
          color: "#1e293b",
        },
      },
    });

    // ✅ v5 API
    const lineSeries = chart.addSeries(LineSeries);

    lineSeries.setData([
      { time: "2026-08-10", value: 2700 },
      { time: "2026-08-11", value: 2735 },
      { time: "2026-08-12", value: 2760 },
      { time: "2026-08-13", value: 2740 },
      { time: "2026-08-14", value: 2780 },
      { time: "2026-08-15", value: 2820 },
      { time: "2026-08-16", value: 2875 },
    ]);

    chart.timeScale().fitContent();

    const handleResize = () => {
      if (!chartContainerRef.current) return;

      chart.applyOptions({
        width: chartContainerRef.current.clientWidth,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, []);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-[400px]"
    />
  );
}
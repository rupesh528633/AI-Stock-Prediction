"use client";

import { useEffect, useRef } from "react";
import {
  createChart,
  ColorType,
  LineSeries,
} from "lightweight-charts";

import { useHistory } from "@/hooks/useHistory";

export default function StockChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  const { history, loading } = useHistory();

  useEffect(() => {
    if (!chartContainerRef.current) return;
    if (loading) return;
    if (!history.length) return;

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
        vertLines: {
          color: "#1e293b",
        },
        horzLines: {
          color: "#1e293b",
        },
      },
    });

    const lineSeries = chart.addSeries(LineSeries);

    const data = history
      .filter((item: any) => item.Date && item.Close != null)
      .map((item: any) => ({
        time: item.Date.substring(0, 10),
        value: Number(item.Close),
      }));

    lineSeries.setData(data);

    chart.timeScale().fitContent();

    const resize = () => {
      if (!chartContainerRef.current) return;

      chart.applyOptions({
        width: chartContainerRef.current.clientWidth,
      });
    };

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      chart.remove();
    };
  }, [history, loading]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full h-[450px]"
    />
  );
}
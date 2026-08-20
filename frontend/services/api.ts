import { StockData } from "@/types/api";

const API_URL = "http://127.0.0.1:8000/api";

export async function fetchStock(symbol: string): Promise<StockData> {
  const res = await fetch(`${API_URL}/stock/${symbol}`);

  if (!res.ok) {
    throw new Error("Failed to fetch stock");
  }

  return res.json();
}

export async function fetchHistory(symbol: string) {
  const res = await fetch(`${API_URL}/history/${symbol}`);

  if (!res.ok) {
    throw new Error("Failed to fetch history");
  }

  return res.json();
}
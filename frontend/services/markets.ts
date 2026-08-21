const API_URL = "http://127.0.0.1:8000/api";

export async function fetchMarkets() {
  const res = await fetch(`${API_URL}/markets/`);

  if (!res.ok) {
    throw new Error("Failed to fetch market data");
  }

  return await res.json();
}
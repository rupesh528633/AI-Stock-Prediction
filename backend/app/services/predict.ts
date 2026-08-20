const API_URL = "http://127.0.0.1:8000/api";

export async function fetchPrediction(symbol: string) {
  const res = await fetch(`${API_URL}/predict/${symbol}`);

  if (!res.ok) {
    throw new Error("Failed to fetch prediction");
  }

  return res.json();
}
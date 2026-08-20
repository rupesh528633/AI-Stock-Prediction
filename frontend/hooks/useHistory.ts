import { useEffect, useState } from "react";
import { fetchHistory } from "@/services/history";
import { useStockStore } from "@/store/stockStore";

export function useHistory() {
  const { symbol } = useStockStore();

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const data = await fetchHistory(symbol);
        setHistory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [symbol]);

  return { history, loading };
}
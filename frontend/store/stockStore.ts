import { create } from "zustand";

interface StockStore {
  symbol: string;
  setSymbol: (symbol: string) => void;
}

export const useStockStore = create<StockStore>((set) => ({
  symbol: "RELIANCE.NS",

  setSymbol: (symbol) => {
    console.log("Store Updated:", symbol);
    set({ symbol });
  },
}));
"use client";

import { createContext, useContext, useState } from "react";

type StockContextType = {
  symbol: string;
  setSymbol: (symbol: string) => void;
};

const StockContext = createContext<StockContextType>({
  symbol: "RELIANCE.NS",
  setSymbol: () => {},
});

export function StockProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [symbol, setSymbol] = useState("RELIANCE.NS");

  return (
    <StockContext.Provider value={{ symbol, setSymbol }}>
      {children}
    </StockContext.Provider>
  );
}

export function useStock() {
  return useContext(StockContext);
}
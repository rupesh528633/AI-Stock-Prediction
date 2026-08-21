"use client";

import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api/portfolio/";

interface Stock {
  symbol: string;
  quantity: number;
  buy_price: number;
}

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState<Stock[]>([]);
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [buyPrice, setBuyPrice] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadPortfolio() {
    try {
      const res = await fetch(API);

      if (!res.ok) {
        throw new Error("Failed to load portfolio");
      }

      const data = await res.json();
      setPortfolio(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPortfolio();
  }, []);

  async function addStock() {
    if (!symbol) return;

    await fetch(API + "add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        symbol,
        quantity,
        buy_price: buyPrice,
      }),
    });

    setSymbol("");
    setQuantity(1);
    setBuyPrice(0);

    loadPortfolio();
  }

  async function deleteStock(index: number) {
    await fetch(API + index, {
      method: "DELETE",
    });

    loadPortfolio();
  }

  if (loading) {
    return (
      <div className="p-8 text-xl">
        Loading Portfolio...
      </div>
    );
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        My Portfolio
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

        <div className="grid grid-cols-4 gap-4">

          <input
            className="border rounded-lg p-3"
            placeholder="Stock Symbol"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          />

          <input
            type="number"
            className="border rounded-lg p-3"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />

          <input
            type="number"
            className="border rounded-lg p-3"
            placeholder="Buy Price"
            value={buyPrice}
            onChange={(e) => setBuyPrice(Number(e.target.value))}
          />

          <button
            onClick={addStock}
            className="bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Stock
          </button>

        </div>

      </div>

      <table className="w-full bg-white rounded-xl shadow">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4">Stock</th>
            <th>Quantity</th>
            <th>Buy Price</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {portfolio.length === 0 ? (

            <tr>

              <td
                colSpan={4}
                className="text-center p-6"
              >
                No Stocks Added
              </td>

            </tr>

          ) : (

            portfolio.map((stock, index) => (

              <tr
                key={index}
                className="border-t"
              >

                <td className="p-4">{stock.symbol}</td>

                <td>{stock.quantity}</td>

                <td>₹{stock.buy_price}</td>

                <td>

                  <button
                    onClick={() => deleteStock(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}
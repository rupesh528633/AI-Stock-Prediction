"use client";

type Stock = {
  symbol: string;
  price: number;
  change: number;
  percent: number;
};

type Props = {
  title: string;
  stocks: Stock[];
};

export default function MarketCard({ title, stocks }: Props) {
  return (
    <div className="rounded-xl border bg-white dark:bg-zinc-900 p-5 shadow-md">
      <h2 className="text-xl font-bold mb-4">{title}</h2>

      <div className="space-y-3">
        {stocks.map((stock) => (
          <div
            key={stock.symbol}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <p className="font-semibold">{stock.symbol}</p>
              <p className="text-sm text-gray-500">
                ₹{stock.price.toFixed(2)}
              </p>
            </div>

            <div
              className={`text-right font-bold ${
                stock.change >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              <p>
                {stock.change >= 0 ? "+" : ""}
                {stock.change.toFixed(2)}
              </p>

              <p>
                {stock.percent >= 0 ? "+" : ""}
                {stock.percent.toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
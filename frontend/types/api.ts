export interface StockData {
  symbol: string;
  company: string;
  price: number;
  previousClose: number;
  open: number;
  dayHigh: number;
  dayLow: number;
  volume: number;
  currency: string;
  exchange: string;
}
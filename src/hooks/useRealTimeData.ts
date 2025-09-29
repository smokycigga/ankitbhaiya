import { useState, useEffect } from 'react';

interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export const useRealTimeData = () => {
  const [stockData, setStockData] = useState<Record<string, StockData>>({
    NVDA: { symbol: 'NVDA', price: 203.65, change: 5.63, changePercent: 5.63 },
    META: { symbol: 'META', price: 151.74, change: -4.44, changePercent: -4.44 },
    TSLA: { symbol: 'TSLA', price: 177.90, change: 17.63, changePercent: 17.63 },
    AAPL: { symbol: 'AAPL', price: 145.93, change: 23.41, changePercent: 23.41 },
    AMD: { symbol: 'AMD', price: 75.40, change: -2.01, changePercent: -2.01 }
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStockData(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(symbol => {
          // Simulate real-time price changes
          const volatility = Math.random() * 0.02 - 0.01; // -1% to +1%
          const newPrice = updated[symbol].price * (1 + volatility);
          const change = newPrice - updated[symbol].price;
          const changePercent = (change / updated[symbol].price) * 100;
          
          updated[symbol] = {
            ...updated[symbol],
            price: Number(newPrice.toFixed(2)),
            change: Number(change.toFixed(2)),
            changePercent: Number(changePercent.toFixed(2))
          };
        });
        return updated;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return stockData;
};
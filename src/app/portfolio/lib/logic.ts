import type { Trade, Holding, PortfolioMetrics } from "@/types/portfolio";
import { mockPrices, mockSectors } from "./mock";

export function aggregateHoldings(trades: Trade[]): Holding[] {
  type Acc = { shares: number; cost: number };
  const acc: Record<string, Acc> = {};

  // Running weighted-average; sells reduce cost proportionally
  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date));
  for (const t of sorted) {
    const { symbol, shares, price } = t;
    if (!acc[symbol]) acc[symbol] = { shares: 0, cost: 0 };

    if (shares > 0) {
      acc[symbol].cost += shares * price;
      acc[symbol].shares += shares;
    } else if (shares < 0) {
      const qty = Math.min(-shares, acc[symbol].shares);
      if (qty > 0 && acc[symbol].shares > 0) {
        const avg = acc[symbol].cost / acc[symbol].shares;
        acc[symbol].cost -= avg * qty;
        acc[symbol].shares -= qty;
      }
    }
  }

  const holdings: Holding[] = Object.entries(acc)
    .filter(([, v]) => v.shares > 0)
    .map(([symbol, v]) => {
      const currentPrice = mockPrices[symbol] ?? 100;
      const avgCost = v.cost / v.shares;
      const value = v.shares * currentPrice;
      const unrealized = (currentPrice - avgCost) * v.shares;
      const sector = mockSectors[symbol] ?? "Other";
      return { symbol, shares: v.shares, avgCost, currentPrice, value, unrealized, sector };
    }); 
    console.log("holdings", holdings.sort((a, b) => b.value - a.value));
  return holdings.sort((a, b) => b.value - a.value);
}

export function computeMetrics(holdings: Holding[]): PortfolioMetrics {
  const totalValue = holdings.reduce((s, h) => s + h.value, 0);
  let top: string | undefined, worst: string | undefined;
  let topP = -Infinity, worstP = Infinity;
  for (const h of holdings) {
    if (h.unrealized > topP) { topP = h.unrealized; top = h.symbol; }
    if (h.unrealized < worstP) { worstP = h.unrealized; worst = h.symbol; }
  }
  return { totalValue, topPerformer: top, worstPerformer: worst, uniqueSymbols: holdings.length };
}

export function simulateEquityCurve(trades: Trade[]) {
  const dates = Array.from(new Set(trades.map(t => t.date))).sort();
  const pos: Record<string, number> = {};
  const curve: { date: string; value: number }[] = [];

  for (const d of dates) {
    for (const t of trades.filter(t => t.date === d)) {
      pos[t.symbol] = (pos[t.symbol] || 0) + t.shares;
    }
    let value = 0;
    for (const [sym, qty] of Object.entries(pos)) {
      if (qty > 0) value += qty * (mockPrices[sym] ?? 100);
    }
    curve.push({ date: d, value: Number(value.toFixed(2)) });
  }
  if (!curve.length) curve.push({ date: new Date().toISOString().slice(0, 10), value: 0 });
  return curve;
}

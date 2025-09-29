"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Trade, Holding, PortfolioMetrics, DateRange } from "@/types/portfolio";
import { getAllTrades, saveTrades } from "../lib/db";
import { aggregateHoldings, computeMetrics, simulateEquityCurve } from "../lib/logic";
import { mockSectors } from "../lib/mock";

type Ctx = {
  trades: Trade[];
  setTradesAndPersist: (t: Trade[]) => Promise<void>;
  holdings: Holding[];
  metrics: PortfolioMetrics;
  equityCurve: { date: string; value: number }[];
  // filters
  search: string; setSearch: (s: string) => void;
  sector: string; setSector: (s: string) => void; // "all" or sector name
  dateRange: DateRange | undefined; setDateRange: (r: DateRange | undefined) => void;
};

const PortfolioCtx = createContext<Ctx | null>(null);

export function usePortfolio() {
  const v = useContext(PortfolioCtx);
  if (!v) throw new Error("usePortfolio must be used within PortfolioProvider");
  return v;
}

export default function PortfolioProvider({ children }: { children: React.ReactNode }) { 
  const [trades, setTrades] = useState<Trade[]>([]);
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("all");
  const [dateRange, setDateRange] = useState<DateRange>();

  // load from IndexedDB on mount
  useEffect(() => {
    getAllTrades().then(setTrades).catch(() => setTrades([]));
  }, []);

  const setTradesAndPersist = async (t: Trade[]) => {
    setTrades(t);
    await saveTrades(t);
  };

  // filters
  const filteredTrades = useMemo(() => {
    let t = trades;
    if (dateRange?.from || dateRange?.to) {
      const from = dateRange?.from ?? "0000-01-01";
      const to = dateRange?.to ?? "9999-12-31";
      t = t.filter(tr => tr.date >= from && tr.date <= to);
    }
    if (sector !== "all") {
      const syms = Object.entries(mockSectors).filter(([, s]) => s === sector).map(([sym]) => sym);
      t = t.filter(tr => syms.includes(tr.symbol));
    }
    if (search) {
      const q = search.toUpperCase();
      t = t.filter(tr => tr.symbol.includes(q));
    }
    return t;
  }, [trades, search, sector, dateRange]);

  const holdings = useMemo(() => aggregateHoldings(filteredTrades), [filteredTrades]);
  const metrics = useMemo(() => computeMetrics(holdings), [holdings]);
  const equityCurve = useMemo(() => simulateEquityCurve(filteredTrades), [filteredTrades]);

  const value: Ctx = {
    trades,
    setTradesAndPersist,
    holdings,
    metrics,
    equityCurve,
    search, setSearch,
    sector, setSector,
    dateRange, setDateRange,
  };

  return <PortfolioCtx.Provider value={value}>{children}</PortfolioCtx.Provider>;
}

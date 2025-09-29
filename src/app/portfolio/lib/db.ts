import { openDB, type IDBPDatabase } from "idb";
import type { Trade } from "@/types/portfolio";

type DBSchema = {
  trades: {
    key: number;         // auto-increment
    value: Trade;
    indexes: {
      by_date: string;
      by_symbol: string;
    };
  };
  meta: {
    key: string;
    value: unknown;
  };
};

let _db: IDBPDatabase<DBSchema> | null = null;

export async function db() {
  if (_db) return _db;
  _db = await openDB<DBSchema>("portfolio-db", 1, {
    upgrade(d) {
      if (!d.objectStoreNames.contains("trades")) {
        const st = d.createObjectStore("trades", { keyPath: "id", autoIncrement: true });
        st.createIndex("by_date", "date");
        st.createIndex("by_symbol", "symbol");
      }
      if (!d.objectStoreNames.contains("meta")) {
        d.createObjectStore("meta");
      }
    },
  });
  return _db!;
}

export async function saveTrades(trades: Trade[]) {
  const d = await db();

  // One readwrite transaction for everything
  const tx = d.transaction(["trades"], "readwrite");
  const st = tx.objectStore("trades");

  // 1) Clear first (same tx)
  await st.clear();

  // 2) Add all
  const addOps = trades.map(t => st.add(t as Trade & { id?: number }));
  await Promise.all(addOps);

  // 3) Read back everything (same tx sees uncommitted writes)
  const saved = await st.getAll();

  // 4) Basic verification
  const ok = saved.length === trades.length;
  if (!ok) {
    // You can throw or return a result object
    throw new Error(`Saved ${saved.length} of ${trades.length} trades`);
  }

  // 5) Finalize the tx
  await tx.done;

  // Optional: return saved items or a summary
  return { ok, count: saved.length, saved };
}

export async function getAllTrades(): Promise<Trade[]> {
  const d = await db();
  const st = d.transaction("trades").objectStore("trades");
  const all = await st.getAll();
  console.log("getAllTrades", all);
  // strip id
  return all.map((a: Trade) => ({ symbol: a.symbol, shares: a.shares, price: a.price, date: a.date }));
}

export async function clearTrades() {
  const d = await db();
  await d.clear("trades");
}

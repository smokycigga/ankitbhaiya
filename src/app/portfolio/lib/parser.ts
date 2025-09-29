import Papa from "papaparse";
import type { Trade } from "@/types/portfolio";

type RowError = { row: number; message: string };

// Simple YYYY-MM-DD checker + real date guard
const isValidISODate = (s: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
};

export function parseCsv(text: string): Trade[] {
  const trimmed = text?.trim?.() ?? "";
  if (!trimmed) throw new Error("The file is empty.");

  const { data, errors, meta } = Papa.parse<Record<string, string>>(trimmed, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  if (errors?.length) {
    // Papa returns parsing errors (e.g., malformed CSV)
    throw new Error(`CSV parse error: ${errors[0].message}`);
  }

  const required = ["symbol", "shares", "price", "date"] as const;
  const headers = (meta.fields ?? []).map((h) => h?.toLowerCase?.().trim());
  const missing = required.filter((r) => !headers.includes(r));
  if (missing.length) {
    throw new Error(
      `Missing required column${missing.length > 1 ? "s" : ""}: ${missing.join(
        ", "
      )}. ` +
        `Expected columns: symbol, shares, price, date.`
    );
  }

  const trades: Trade[] = [];
  const rowErrors: RowError[] = [];

  data.forEach((r, i) => {
    const rowIndex = i + 2; // account for header row

    const symbol = String(r.symbol ?? "").toUpperCase().trim();
    const sharesRaw = (r.shares ?? "").toString().trim();
    const priceRaw = (r.price ?? "").toString().trim();
    const dateRaw = (r.date ?? "").toString().trim();

    // Validate fields
    if (!symbol) rowErrors.push({ row: rowIndex, message: "symbol is missing" });

    const shares = Number(sharesRaw);
    if (sharesRaw === "" || Number.isNaN(shares)) {
      rowErrors.push({ row: rowIndex, message: "shares must be a number" });
    }

    const price = Number(priceRaw);
    if (priceRaw === "" || Number.isNaN(price)) {
      rowErrors.push({ row: rowIndex, message: "price must be a number" });
    }

    if (!dateRaw) {
      rowErrors.push({ row: rowIndex, message: "date is missing" });
    } else if (!isValidISODate(dateRaw)) {
      rowErrors.push({
        row: rowIndex,
        message: `date must be YYYY-MM-DD (got "${dateRaw}")`,
      });
    }

    // If row is valid, push
    if (
      symbol &&
      !Number.isNaN(shares) &&
      !Number.isNaN(price) &&
      dateRaw &&
      isValidISODate(dateRaw)
    ) {
      trades.push({
        symbol,
        shares,
        price,
        date: dateRaw, // keep as YYYY-MM-DD
      });
    }
  });

  if (rowErrors.length) {
    // Build a compact, readable error message (limit to first 5 rows)
    const preview = rowErrors.slice(0, 5).map((e) => `Row ${e.row}: ${e.message}`);
    const more =
      rowErrors.length > 5
        ? ` …and ${rowErrors.length - 5} more issue(s).`
        : "";
    throw new Error(
      `Invalid rows detected:\n• ${preview.join("\n• ")}${more}`
    );
  }

  if (trades.length === 0) {
    throw new Error("No valid rows found in the CSV.");
  }

  return trades;
}

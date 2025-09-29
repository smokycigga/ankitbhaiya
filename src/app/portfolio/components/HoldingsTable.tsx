"use client";

import { useEffect, useMemo, useRef, useState, useDeferredValue } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowUpDown,
  ArrowDown,
  ArrowUp,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const currency = (n: number) =>
  n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });

const numberFmt = (n: number) =>
  n.toLocaleString(undefined, { maximumFractionDigits: 2 });

type SortKey =
  | "symbol"
  | "shares"
  | "avgCost"
  | "currentPrice"
  | "unrealized"
  | "value"
  | "sector";

const COLUMNS: { key: SortKey; label: string; align?: "left" | "center" | "right" }[] =
  [
    { key: "symbol", label: "Symbol", align: "center" },
    { key: "shares", label: "Shares", align: "center" },
    { key: "avgCost", label: "Avg Cost", align: "center" },
    { key: "currentPrice", label: "Price", align: "center" },
    { key: "unrealized", label: "Unrealized P/L", align: "center" },
    { key: "value", label: "Value", align: "center" },
    { key: "sector", label: "Sector", align: "center" },
  ];

export default function HoldingsTable() {
  const { holdings } = usePortfolio();

  // Defer heavy work during rapid updates (filtering/typing)
  const deferredHoldings = useDeferredValue(holdings);

  const [sortKey, setSortKey] = useState<SortKey>("value");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Fast, locale-aware comparator for strings
  const collator = useMemo(
    () => new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }),
    []
  );

  // ===== WHOLE-DATA SORT (optimized) =====
  const sortedIndexes = useMemo(() => {
    const src = deferredHoldings;
    if (!src?.length) return [];

    const isNumeric = sortKey !== "symbol" && sortKey !== "sector";

    if (isNumeric) {
      // Precompute numeric keys: [rowIndex, key]
      const pairs: Array<[number, number]> = src.map((h, i) => [
        i,
        (h as Record<string, unknown>)[sortKey] as number ?? 0,
      ]);

      pairs.sort((a, b) =>
        sortDir === "asc" ? a[1] - b[1] : b[1] - a[1]
      );

      // Optional stable tie‑breaker by symbol:
      // pairs.sort((a,b)=> a[1]===b[1] ? collator.compare(src[a[0]].symbol, src[b[0]].symbol) : (sortDir==='asc'?a[1]-b[1]:b[1]-a[1]));

      return pairs.map((p) => p[0]);
    } else {
      // Precompute string keys: [rowIndex, key]
      const pairs: Array<[number, string]> = src.map((h, i) => [
        i,
        String((h as Record<string, unknown>)[sortKey] ?? ""),
      ]);

      pairs.sort((a, b) =>
        sortDir === "asc"
          ? collator.compare(a[1], b[1])
          : collator.compare(b[1], a[1])
      );

      return pairs.map((p) => p[0]);
    }
  }, [deferredHoldings, sortKey, sortDir, collator]);

  const sorted = useMemo(
    () => sortedIndexes.map((i) => deferredHoldings[i]),
    [sortedIndexes, deferredHoldings]
  );

  const onSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "symbol" ? "asc" : "desc");
    }
  };

  // ===== Pagination (after whole-data sort) =====
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));

  // Reset to first page when sort/dataset/pageSize changes
  useEffect(() => {
    setPage(1);
  }, [sortKey, sortDir, pageSize, deferredHoldings.length]);

  const view = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  // ----- Column resizing (equal widths + resizable) -----
  const tableWrapRef = useRef<HTMLDivElement | null>(null);
  const colCount = COLUMNS.length;
  const initialWidth = 100 / colCount;

  const [widths, setWidths] = useState<number[]>(
    Array(colCount).fill(initialWidth)
  );

  // Re-normalize on mount/resize to keep total ≈ 100%
  useEffect(() => {
    const normalize = () => {
      const total = widths.reduce((a, b) => a + b, 0) || 1;
      setWidths((w) => w.map((x) => (x / total) * 100));
    };
    normalize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const startX = useRef(0);
  const startWidths = useRef<number[]>([]);
  const MIN_COL = 6; // minimum width % per column

  const onStartDrag = (idx: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragIdx(idx);
    startX.current = e.clientX;
    startWidths.current = [...widths];
    // add cursor + user-select lock
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (dragIdx === null) return;
      const container = tableWrapRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const pxWidth = rect.width || 1;
      const deltaPx = e.clientX - startX.current;
      const deltaPct = (deltaPx / pxWidth) * 100;

      const i = dragIdx;
      const j = Math.min(i + 1, colCount - 1); // adjust neighbor to keep total ~constant

      const prev = startWidths.current[i];
      const next = startWidths.current[j];

      let newI = prev + deltaPct;
      let newJ = next - deltaPct;

      // clamp
      if (newI < MIN_COL) {
        const diff = MIN_COL - newI;
        newI = MIN_COL;
        newJ = newJ - diff;
      }
      if (newJ < MIN_COL) {
        const diff = MIN_COL - newJ;
        newJ = MIN_COL;
        newI = newI - diff;
      }

      // build new widths
      const updated = [...startWidths.current];
      updated[i] = newI;
      updated[j] = newJ;

      setWidths(updated);
    };

    const onUp = () => {
      if (dragIdx !== null) {
        setDragIdx(null);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        // normalize tiny drift
        const total = widths.reduce((a, b) => a + b, 0) || 1;
        setWidths((w) => w.map((x) => (x / total) * 100));
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [dragIdx, colCount, widths]);

  const SortIcon = ({ active }: { active: boolean }) =>
    active ? (
      sortDir === "asc" ? (
        <ArrowUp className="h-3.5 w-3.5" />
      ) : (
        <ArrowDown className="h-3.5 w-3.5" />
      )
    ) : (
      <ArrowUpDown className="h-3.5 w-3.5 opacity-60" />
    );

  return (
    <div className="rounded-xl border bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <div
          ref={tableWrapRef}
          className="overflow-x-auto max-h-[60vh]"
        >
          <Table
            className="min-w-[720px]"
            style={{ tableLayout: "fixed" as const }} // fixed layout for consistent widths
          >
            <colgroup>
              {widths.map((w, i) => (
                <col key={i} style={{ width: `${w}%` }} />
              ))}
            </colgroup>

            <TableHeader className="sticky top-0 z-10 bg-card/90 backdrop-blur">
              <TableRow>
                {COLUMNS.map(({ key, label }, idx) => {
                  const active = sortKey === key;
                  return (
                    <TableHead
                      key={key}
                      onClick={() => onSort(key)}
                      title="Click to sort. Drag the handle to resize."
                      className="relative cursor-pointer select-none text-center"
                    >
                      <div className="mx-auto inline-flex items-center gap-1.5">
                        <span>{label}</span>
                        <SortIcon active={active} />
                      </div>

                      {/* Resize handle (right edge) */}
                      {idx < colCount && (
                        <span
                          onMouseDown={(e) => onStartDrag(idx, e)}
                          onClick={(e) => e.stopPropagation()}
                          role="separator"
                          aria-orientation="vertical"
                          title="Drag to resize"
                          className="absolute right-0 top-0 h-full w-2 cursor-col-resize"
                        >
                          <span className="absolute right-0 top-1/2 h-6 w-[1px] -translate-y-1/2 bg-border group-hover:bg-primary/60" />
                        </span>
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>

            <TableBody>
              {view.map((h, i) => (
                <TableRow key={h.symbol} className={i % 2 ? "bg-muted/30" : undefined}>
                  <TableCell className="text-center font-medium">{h.symbol}</TableCell>
                  <TableCell className="text-center">{numberFmt(h.shares)}</TableCell>
                  <TableCell className="text-center">{currency(h.avgCost)}</TableCell>
                  <TableCell className="text-center">{currency(h.currentPrice)}</TableCell>
                  <TableCell
                    className={`text-center font-medium ${h.unrealized >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                  >
                    {h.unrealized >= 0 ? "+" : ""}
                    {currency(h.unrealized)}
                  </TableCell>
                  <TableCell className="text-center font-semibold">
                    {currency(h.value)}
                  </TableCell>
                  <TableCell className="text-center">{h.sector}</TableCell>
                </TableRow>
              ))}

              {view.length === 0 && (
                <TableRow>
                  <TableCell colSpan={COLUMNS.length} className="text-center text-muted-foreground">
                    No holdings found. Upload CSV or adjust filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Rows per page</span>
            <Select value={String(pageSize)} onValueChange={(v) => setPageSize(parseInt(v, 10))}>
              <SelectTrigger className="h-8 w-[88px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 25, 50, 100].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <div className="text-sm text-muted-foreground sm:mr-2">
              Page <span className="font-medium text-foreground">{page}</span> of{" "}
              <span className="font-medium text-foreground">{pageCount}</span>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === 1}
                onClick={() => setPage(1)}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === pageCount}
                onClick={() => setPage(pageCount)}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

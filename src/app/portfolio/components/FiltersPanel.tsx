"use client";

import { useMemo, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";

import { Calendar as CalendarIcon, Search } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { mockSectors } from "../lib/mock";
import { useDebounce } from "../lib/hooks/useDebounce";

export default function FiltersPanel() {
  const { setSearch, search, sector, setSector, dateRange, setDateRange } = usePortfolio();

  const [inputValue, setInputValue] = useState(search);
  const debouncedSearch = useDebounce(inputValue, 400);

  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  const sectors = useMemo(
    () => Array.from(new Set(["all", ...Object.values(mockSectors)])),
    []
  );

  const toISO = (d?: Date) =>
    d ? new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10) : undefined;

  const fromDate = dateRange?.from ? new Date(dateRange.from) : undefined;
  const toDate = dateRange?.to ? new Date(dateRange.to) : undefined;

  const setPreset = (preset: "today" | "7d" | "30d" | "ytd" | "month" | "reset") => {
    const now = new Date();
    if (preset === "reset") return setDateRange(undefined);

    if (preset === "today") {
      const iso = toISO(now)!;
      return setDateRange({ from: iso, to: iso });
    }
    if (preset === "7d") {
      const start = new Date(now);
      start.setDate(now.getDate() - 6);
      return setDateRange({ from: toISO(start), to: toISO(now) });
    }
    if (preset === "30d") {
      const start = new Date(now);
      start.setDate(now.getDate() - 29);
      return setDateRange({ from: toISO(start), to: toISO(now) });
    }
    if (preset === "ytd") {
      const start = new Date(now.getFullYear(), 0, 1);
      return setDateRange({ from: toISO(start), to: toISO(now) });
    }
    if (preset === "month") {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return setDateRange({ from: toISO(start), to: toISO(now) });
    }
  };

  return (
    <section
      className="w-full rounded-2xl p-4 sm:p-5
                 bg-[radial-gradient(900px_400px_at_50%_-10%,hsl(var(--primary)/0.08),transparent_60%)]
                 [@supports(backdrop-filter:blur(0px))]:bg-background/60 backdrop-blur"
      aria-label="Filters"
    >
      <div className="flex items-start justify-start gap-2">
        <h3 className="text-base font-semibold tracking-tight">Filters</h3>
        {/* <Badge variant="secondary" className="hidden sm:inline-flex">Live</Badge> */}
      </div>

      <Separator className="my-3" />

      <div className="grid gap-4 sm:grid-cols-4 items-start text-left">
        {/* Search */}
        <div className="col-span-1">
          <Label htmlFor="search" className="mb-1 block">Search Symbol</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            <Input
              id="search"
              placeholder="e.g. AAPL"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="pl-9"
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Type a ticker; updates debounce in ~0.4s.</p>
        </div>

        {/* Sector */}
        <div className="col-span-1">
          <div className="flex items-center justify-start gap-2">
            <Label className="mb-1 block">Sector</Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="text-xs text-muted-foreground cursor-help">?</span>
              </TooltipTrigger>
              <TooltipContent>Select a sector or choose <em>all</em>.</TooltipContent>
            </Tooltip>
          </div>
          <Select value={sector} onValueChange={setSector}>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              {sectors.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Range */}
        <div className="col-span-2">
          <Label className="mb-1 block">Date Range</Label>
          <div className="flex flex-wrap items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="h-10 w-full sm:w-auto justify-start gap-2 rounded-xl"
                >
                  <CalendarIcon className="h-4 w-4" />
                  <span className="truncate">
                    {dateRange?.from && dateRange?.to
                      ? `${dateRange.from} → ${dateRange.to}`
                      : dateRange?.from
                      ? `${dateRange.from} →`
                      : "Pick a date range"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-3" align="start">
                <Calendar
                  mode="range"
                  selected={{ from: fromDate, to: toDate }}
                  onSelect={(range: { from?: Date; to?: Date } | undefined) => {
                    setDateRange(
                      range
                        ? { from: toISO(range.from), to: toISO(range.to) }
                        : undefined
                    );
                  }}
                  numberOfMonths={2}
                  initialFocus
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setPreset("today")}>
                      Today
                    </Button>
                    <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setPreset("7d")}>
                      7D
                    </Button>
                    <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setPreset("30d")}>
                      30D
                    </Button>
                    <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setPreset("ytd")}>
                      YTD
                    </Button>
                    <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setPreset("month")}>
                      This month
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setPreset("reset")}
                    >
                      Clear
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        if (dateRange?.from && !dateRange?.to) {
                          setDateRange({ from: dateRange.from, to: dateRange.from });
                        } else {
                          setDateRange(dateRange ?? undefined);
                        }
                      }}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* quick reset outside popover (mobile-friendly) */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => setPreset("reset")}
              aria-label="Reset date range"
              title="Reset date range"
            >
              Reset
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Format: <code className="rounded bg-muted px-1 py-0.5">YYYY‑MM‑DD</code>. Filters update instantly.
          </p>
        </div>
      </div>
    </section>
  );
}

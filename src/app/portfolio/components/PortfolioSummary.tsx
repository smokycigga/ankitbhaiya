"use client";

import { useMemo } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils"; // if you have a cn util; otherwise remove and inline classes
import { usePortfolio } from "../context/PortfolioContext";
import { TrendingUp, TrendingDown, DollarSign, Layers } from "lucide-react";

const currency = (n?: number) =>
  typeof n === "number"
    ? n.toLocaleString(undefined, { style: "currency", currency: "USD" })
    : "—";

type MaybeNumber = number | undefined | null;

function DeltaBadge({
  label,
  pct,
  positiveColor = "text-green-600",
  negativeColor = "text-red-600",
}: {
  label: string;
  pct?: MaybeNumber;
  positiveColor?: string;
  negativeColor?: string;
}) {
  if (pct == null) return null;
  const isUp = pct >= 0;
  return (
    <Badge
      variant="secondary"
      className={cn(
        "ml-2 font-mono",
        isUp ? "bg-green-100/50" : "bg-red-100/50"
      )}
      aria-label={`${label} ${isUp ? "up" : "down"} ${Math.abs(pct).toFixed(2)}%`}
    >
      <span className={cn("mr-1", isUp ? positiveColor : negativeColor)}>
        {isUp ? "▲" : "▼"}
      </span>
      {Math.abs(pct).toFixed(2)}%
    </Badge>
  );
}

const cardBaseStyle =
  "bg-card/70 border border-border shadow-sm rounded-2xl backdrop-blur supports-[backdrop-filter]:bg-card/60 transition hover:shadow-md";

export default function PortfolioSummary() {
  const { metrics } = usePortfolio();

  // Optional derived bits if your metrics provide change %s; if not, these stay undefined and hide gracefully.
  const topPerfLabel = useMemo(() => {
    if (!metrics?.topPerformer) return "—";
    if (typeof metrics.topPerformer === "string") return metrics.topPerformer;
    // If you store as { symbol, pct }
    // @ts-expect-error - topPerformer can be object with symbol property
    return metrics.topPerformer.symbol ?? "—";
  }, [metrics?.topPerformer]);

  const topPerfPct: MaybeNumber = useMemo(() => {
    // @ts-expect-error - topPerformer can be object with pct property
    return typeof metrics?.topPerformer === "object" ? metrics?.topPerformer?.pct : undefined;
  }, [metrics?.topPerformer]);

  const worstPerfLabel = useMemo(() => {
    if (!metrics?.worstPerformer) return "—";
    if (typeof metrics.worstPerformer === "string") return metrics.worstPerformer;
    // @ts-expect-error - worstPerformer can be object with symbol property
    return metrics.worstPerformer.symbol ?? "—";
  }, [metrics?.worstPerformer]);

  const worstPerfPct: MaybeNumber = useMemo(() => {
    // @ts-expect-error - worstPerformer can be object with pct property
    return typeof metrics?.worstPerformer === "object" ? metrics?.worstPerformer?.pct : undefined;
  }, [metrics?.worstPerformer]);

  return (
    <section
      className={cn(
        "relative w-full rounded-3xl p-4 sm:p-6",
        // soft layered gradient background
        "bg-[radial-gradient(900px_400px_at_50%_-10%,hsl(var(--primary)/0.10),transparent_60%),conic-gradient(from_200deg_at_80%_-10%,hsl(var(--foreground)/0.04),transparent_30%)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(420px_180px_at_12%_18%,hsl(var(--primary)/0.06),transparent_70%)]",
        "after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(520px_220px_at_92%_8%,hsl(var(--muted-foreground)/0.06),transparent_70%)]"
      )}
      aria-label="Portfolio summary section"
    >
      <div className="relative">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold tracking-tight">Portfolio Summary</h2>
        </div>
        <Separator className="mb-4" />

        <TooltipProvider delayDuration={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/* Total Value */}
            <Card className={cardBaseStyle}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Value
                </CardTitle>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </TooltipTrigger>
                  <TooltipContent>Sum of current market value across all holdings</TooltipContent>
                </Tooltip>
              </CardHeader>
              <CardContent className="mt-2 text-2xl font-bold tabular-nums">
                {currency(metrics?.totalValue)}
              </CardContent>
            </Card>

            {/* Top Performer */}
            <Card className={cardBaseStyle}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Top Performer
                </CardTitle>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </TooltipTrigger>
                  <TooltipContent>Best % change over your selected period</TooltipContent>
                </Tooltip>
              </CardHeader>
              <CardContent className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-semibold">{topPerfLabel}</span>
                <DeltaBadge label="Top performer" pct={topPerfPct as MaybeNumber} />
              </CardContent>
            </Card>

            {/* Worst Performer */}
            <Card className={cardBaseStyle}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Worst Performer
                </CardTitle>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TrendingDown className="h-5 w-5 text-red-600" />
                  </TooltipTrigger>
                  <TooltipContent>Worst % change over your selected period</TooltipContent>
                </Tooltip>
              </CardHeader>
              <CardContent className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-semibold">{worstPerfLabel}</span>
                <DeltaBadge label="Worst performer" pct={worstPerfPct as MaybeNumber} />
              </CardContent>
            </Card>

            {/* Symbols Held */}
            <Card className={cardBaseStyle}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Symbols Held
                </CardTitle>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Layers className="h-5 w-5 text-yellow-600" />
                  </TooltipTrigger>
                  <TooltipContent>Unique tickers currently in your portfolio</TooltipContent>
                </Tooltip>
              </CardHeader>
              <CardContent className="mt-2 text-2xl font-bold tabular-nums">
                {metrics?.uniqueSymbols ?? "—"}
              </CardContent>
            </Card>
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
}

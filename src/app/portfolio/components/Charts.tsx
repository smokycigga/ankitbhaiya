"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Brush,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { usePortfolio } from "../context/PortfolioContext";
import * as React from "react";

const currencyINR = (n: number) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR" });

// Simple stride decimator: keeps ~maxPoints evenly spaced samples
function decimate<T extends Record<string, unknown>>(
  data: T[],
  maxPoints = 1000
): T[] {
  if (!Array.isArray(data)) return [];
  if (data.length <= maxPoints) return data;
  const stride = Math.ceil(data.length / maxPoints);
  const out: T[] = [];
  for (let i = 0; i < data.length; i += stride) out.push(data[i]);
  // ensure the last point is present for accurate ending value
  if (out[out.length - 1] !== data[data.length - 1]) out.push(data[data.length - 1]);
  return out;
}

const PIE_MAX_SLICES = 8;

// a small, pleasant palette (will cycle if more than palette length)
const PALETTE = [
  "#6366F1", "#22C55E", "#F59E0B", "#EF4444",
  "#06B6D4", "#A855F7", "#84CC16", "#F97316",
];

export default function Charts() {
  const { holdings, equityCurve } = usePortfolio();

  // ---- Pie data (cap size + "Other") ----
  const sorted = React.useMemo(
    () => [...holdings].sort((a, b) => b.value - a.value),
    [holdings]
  );

  const pieCapped = React.useMemo(() => {
    if (sorted.length <= PIE_MAX_SLICES) return sorted;
    const head = sorted.slice(0, PIE_MAX_SLICES - 1);
    const tail = sorted.slice(PIE_MAX_SLICES - 1);
    const otherValue = tail.reduce((sum, h) => sum + h.value, 0);
    return [...head, { symbol: "Other", value: otherValue }];
  }, [sorted]);

  const pieData = React.useMemo(
    () => pieCapped.map((h) => ({ name: h.symbol, value: Number(h.value.toFixed(2)) })),
    [pieCapped]
  );

  // ---- Line data (decimate big series + responsive) ----
  const isHuge = equityCurve.length > 1500;
  const lineData = React.useMemo(
    () => decimate(equityCurve, 1000),
    
    [equityCurve]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Pie: fixed visual size (doesn't stretch), still responsive inside its cap */}
      <Card className="h-auto">
        <CardHeader>
          <CardTitle>Allocation by Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mx-auto max-w-sm"> {/* cap width so pie doesn’t grow with page */}
            <div className="h-[280px] sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={pieData}
                    outerRadius={110}
                    innerRadius={50}
                    label
                    isAnimationActive={pieData.length <= 20}
                  >
                    {pieData.map((_, idx) => (
                      <Cell key={idx} fill={PALETTE[idx % PALETTE.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: unknown) => currencyINR(Number(v))}
                  />
                  <Legend layout="horizontal" verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-2 text-xs text-muted-foreground text-center">
              Showing top {Math.min(PIE_MAX_SLICES, sorted.length)} holdings
              {sorted.length > PIE_MAX_SLICES ? " (others grouped)" : ""}.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Line: expands with page width, optimized for large datasets */}
      <Card className="h-auto">
        <CardHeader>
          <CardTitle>Portfolio Value Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] sm:h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={lineData}
                margin={{ top: 8, right: 12, left: 4, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" minTickGap={28} />
                <YAxis tickFormatter={(v) => currencyINR(Number(v))} width={80} />
                <Tooltip formatter={(v: unknown) => currencyINR(Number(v))} />
                <Line
                  type="monotone"
                  dataKey="value"
                  dot={false}
                  stroke="#6366F1"
                  strokeWidth={2}
                  isAnimationActive={!isHuge}
                />
                {/* Brush enables zooming/panning across large ranges */}
                {equityCurve.length > 300 && (
                  <Brush height={20} travellerWidth={8} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {isHuge && (
            <p className="mt-2 text-xs text-muted-foreground">
              Large dataset detected ({equityCurve.length.toLocaleString()} points). Displaying a sampled view for performance.
              Use the brush to zoom into any region.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

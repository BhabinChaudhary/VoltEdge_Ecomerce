"use client";

import { formatPrice } from "@/lib/utils";

interface SalesChartProps {
  data: { date: string; revenue: number }[];
}

export function SalesChart({ data }: SalesChartProps) {
  const max = Math.max(...data.map((d) => d.revenue), 1);

  if (data.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">
        No sales data yet
      </p>
    );
  }

  return (
    <div className="flex h-48 items-end gap-2">
      {data.map((point) => {
        const height = Math.max(8, (point.revenue / max) * 100);
        return (
          <div
            key={point.date}
            className="flex flex-1 flex-col items-center gap-2"
            title={`${point.date}: ${formatPrice(point.revenue)}`}
          >
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-primary/80 to-primary/30 transition-all hover:from-primary"
              style={{ height: `${height}%` }}
            />
            <span className="text-[10px] text-muted-foreground">
              {point.date.slice(5)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

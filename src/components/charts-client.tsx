"use client";

import { useMemo } from "react";
import type { Sale } from "@/lib/mock-data";
import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

interface ChartsClientProps {
  data: Sale[];
}

const COLORS = ["#4B0082", "#8A2BE2", "#9370DB", "#E6E6FA"];

export function ChartsClient({ data }: ChartsClientProps) {
  const revenueByRegion = useMemo(() => {
    const regionalData: { [key: string]: number } = {};
    data.forEach(sale => {
      if (!regionalData[sale.region]) {
        regionalData[sale.region] = 0;
      }
      regionalData[sale.region] += sale.revenue;
    });
    return Object.entries(regionalData).map(([region, revenue]) => ({ region, revenue }));
  }, [data]);
  
  const salesByProduct = useMemo(() => {
    const productData: { [key: string]: number } = {};
    data.forEach(sale => {
      if (!productData[sale.product]) {
        productData[sale.product] = 0;
      }
      productData[sale.product] += sale.quantity;
    });
    return Object.entries(productData).map(([name, value]) => ({ name, value }));
  }, [data]);

  const barChartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;
  
  const pieChartConfig = {
    quantity: {
      label: "Quantity",
    },
    Gadget: {
      label: "Gadget",
      color: "hsl(var(--chart-1))",
    },
    Widget: {
      label: "Widget",
      color: "hsl(var(--chart-2))",
    },
    Gizmo: {
      label: "Gizmo",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig;


  return (
    <div className="grid grid-cols-1 gap-6">
        <div className="space-y-4">
            <h3 className="font-semibold">Total Revenue by Region</h3>
             <ChartContainer config={barChartConfig} className="min-h-[200px] w-full">
              <BarChart accessibilityLayer data={revenueByRegion}>
                <XAxis
                  dataKey="region"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                 <YAxis
                    tickFormatter={(value) => `$${Number(value) / 1000}k`}
                />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
              </BarChart>
            </ChartContainer>
        </div>
        <div className="space-y-4">
            <h3 className="font-semibold">Product Sales Quantity</h3>
            <ChartContainer config={pieChartConfig} className="mx-auto aspect-square max-h-[250px]">
                <PieChart>
                    <Tooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                    <Pie data={salesByProduct} dataKey="value" nameKey="name" innerRadius={60}>
                       {salesByProduct.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={`var(--color-${entry.name})`} />
                        ))}
                    </Pie>
                    <Legend content={({ payload }) => (
                      <ul className="flex flex-wrap gap-x-4 justify-center mt-2">
                        {payload?.map((entry, index) => (
                          <li key={`item-${index}`} className="flex items-center gap-2 text-sm">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                            {entry.value}
                          </li>
                        ))}
                      </ul>
                    )} />
                </PieChart>
            </ChartContainer>
        </div>
    </div>
  );
}

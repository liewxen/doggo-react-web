"use client"

import { Pie, PieChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"

interface SolarGridData {
  name: string;
  value: number;
  color: string;
}

interface SolarGridContributionProps {
  data: SolarGridData[];
  selectedPeriod?: 'day' | 'week' | 'month' | 'year';
  onPeriodChange?: (period: 'day' | 'week' | 'month' | 'year') => void;
}

const chartConfig = {
  solar: {
    label: "Solar",
    color: "#d4af37",
  },
  grid: {
    label: "Grid",
    color: "#14b8a6",
  },
} satisfies ChartConfig

export function SolarGridContribution({
  data,
  selectedPeriod = 'month',
  onPeriodChange
}: SolarGridContributionProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Solar vs Grid contribution</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPeriodChange?.(selectedPeriod)}
          >
            {selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <PieChart width={300} height={300}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={40}
              strokeWidth={2}
              stroke="#1f2937"
            />
          </PieChart>
        </ChartContainer>
        
        {/* Legend */}
        <div className="flex justify-center gap-4 mt-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-300">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Area, AreaChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Download, Filter } from "lucide-react"

interface ElectricalData {
  time: string;
  totalConsumption: number;
  solarGeneration: number;
}

interface ElectricalConsumptionChartProps {
  data: ElectricalData[];
  selectedPeriod?: 'day' | 'week' | 'month' | 'year';
  onPeriodChange?: (period: 'day' | 'week' | 'month' | 'year') => void;
}

const chartConfig = {
  totalConsumption: {
    label: "Total Power Consumption (kWh)",
    color: "#ffffff",
  },
  solarGeneration: {
    label: "Solar Generation (kWh)",
    color: "#14b8a6",
  },
} satisfies ChartConfig

export function ElectricalConsumptionChart({
  data,
  selectedPeriod = 'month',
  onPeriodChange
}: ElectricalConsumptionChartProps) {
  const periods = [
    { key: 'day', label: 'Day' },
    { key: 'week', label: 'Week' },
    { key: 'month', label: 'Month' },
    { key: 'year', label: 'Year' },
  ] as const

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">Electrical Consumption (kWh)</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          {periods.map((period) => (
            <Button
              key={period.key}
              variant={selectedPeriod === period.key ? "default" : "outline"}
              size="sm"
              onClick={() => onPeriodChange?.(period.key)}
            >
              {period.label}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px]">
          <AreaChart
            accessibilityLayer
            width={800}
            height={400}
            data={data}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} stroke="#404040" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
              tick={{ fill: '#a3a3a3', fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fill: '#a3a3a3', fontSize: 12 }}
              domain={[0, 12000]}
              ticks={[0, 3000, 6000, 9000, 12000]}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            
            {/* Solar Generation Area */}
            <Area
              dataKey="solarGeneration"
              type="monotone"
              fill="#14b8a6"
              fillOpacity={0.3}
              stroke="#14b8a6"
              strokeWidth={2}
            />
            
            {/* Total Consumption Line */}
            <Line
              dataKey="totalConsumption"
              type="monotone"
              stroke="#ffffff"
              strokeWidth={2}
              dot={{
                fill: "#ffffff",
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{
                r: 6,
                fill: "#ffffff",
              }}
            />
          </AreaChart>
        </ChartContainer>
        
        {/* Legend */}
        <div className="flex justify-end gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-white"></div>
            <span className="text-sm text-gray-300">Total Power Consumption (kWh)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-teal-500 rounded-sm"></div>
            <span className="text-sm text-gray-300">Solar Generation (kWh)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

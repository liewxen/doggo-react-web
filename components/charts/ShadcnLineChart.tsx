"use client"

import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface TemperatureData {
  time: string;
  sensor1: number;
  sensor2: number;
  sensor3: number;
}

interface ShadcnLineChartProps {
  data: TemperatureData[];
  title?: string;
  description?: string;
}

const chartConfig = {
  sensor1: {
    label: "Sensor 1",
    color: "#10b981",
  },
  sensor2: {
    label: "Sensor 2",
    color: "#3b82f6",
  },
  sensor3: {
    label: "Sensor 3",
    color: "#8b5cf6",
  },
} satisfies ChartConfig

export default function ShadcnLineChart({
  data,
  title = "Temperature Sensors",
  description = "Real-time temperature readings from IoT sensors"
}: ShadcnLineChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            width={500}
            height={300}
            data={data}
            margin={{
              left: 12,
              right: 12,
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
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="sensor1"
              type="monotone"
              stroke="#10b981"
              strokeWidth={2}
              dot={{
                fill: "#10b981",
              }}
              activeDot={{
                r: 6,
              }}
            />
            <Line
              dataKey="sensor2"
              type="monotone"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{
                fill: "#3b82f6",
              }}
              activeDot={{
                r: 6,
              }}
            />
            <Line
              dataKey="sensor3"
              type="monotone"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{
                fill: "#8b5cf6",
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
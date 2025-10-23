"use client"

import { Bar, BarChart, XAxis, YAxis } from "recharts"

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

interface Device {
  name: string;
  status: number;
  color: 'emerald' | 'blue' | 'purple' | 'teal' | 'orange';
}

interface ShadcnBarChartProps {
  data: Device[];
  title?: string;
  description?: string;
}

const chartConfig = {
  status: {
    label: "Status",
  },
  emerald: {
    label: "Smart Lights",
    color: "#10b981",
  },
  blue: {
    label: "HVAC Systems",
    color: "#3b82f6",
  },
  purple: {
    label: "Security Cameras",
    color: "#8b5cf6",
  },
  teal: {
    label: "Door Sensors",
    color: "#14b8a6",
  },
  orange: {
    label: "Motion Detectors",
    color: "#f59e0b",
  },
} satisfies ChartConfig

export default function ShadcnBarChart({
  data,
  title = "Device Status",
  description = "Current operational status of IoT devices"
}: ShadcnBarChartProps) {
  // Transform data for recharts
  const chartData = data.map((device) => ({
    device: device.name,
    status: device.status,
    fill: chartConfig[device.color]?.color || "#10b981",
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            width={500}
            height={300}
            data={chartData}
            margin={{
              top: 20,
              right: 12,
              left: 12,
              bottom: 5,
            }}
          >
              <XAxis
                dataKey="device"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 10)}
                tick={{ fill: '#a3a3a3', fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
                tick={{ fill: '#a3a3a3', fontSize: 12 }}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="status"
                strokeWidth={2}
                radius={8}
              />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
"use client"

import { Pie, PieChart } from "recharts"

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

interface ShadcnPieChartProps {
  data: Device[];
  title?: string;
  description?: string;
}

const chartConfig = {
  devices: {
    label: "Devices",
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

export default function ShadcnPieChart({
  data,
  title = "Device Distribution",
  description = "Distribution of IoT device types"
}: ShadcnPieChartProps) {
  // Transform data for pie chart
  const chartData = data.map((device) => ({
    name: device.name,
    value: device.status,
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
          <PieChart width={500} height={300}>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                strokeWidth={2}
              />
            </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
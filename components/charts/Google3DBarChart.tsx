"use client"

import { Chart } from 'react-google-charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer } from '@/components/ui/chart';

/**
 * Google3DBarChart - A flexible 3D chart component using Google Charts
 *
 * Usage Examples:
 *
 * // Basic usage with default colors
 * <Google3DBarChart data={data} chartType="PieChart" />
 *
 * // With custom colors
 * <Google3DBarChart
 *   data={data}
 *   chartType="BarChart"
 *   colors={["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57"]}
 *   title="Custom Colored Chart"
 * />
 *
 * // With custom background
 * <Google3DBarChart
 *   data={data}
 *   backgroundColor="#f8f9fa"
 *   colors={["#e74c3c", "#3498db", "#2ecc71"]}
 * />
 */

interface Google3DBarChartProps {
  data: (string | number)[][];
  title?: string;
  description?: string;
  chartType?: 'BarChart' | 'PieChart';
  colors?: string[]; // Custom colors array
  backgroundColor?: string; // Chart background color
}

const getBarChartOptions = (colors?: string[], backgroundColor?: string) => ({
  title: "",
  is3D: true,
  backgroundColor: backgroundColor || 'transparent',
  titleTextStyle: {
    color: '#ededed',
    fontSize: 16,
  },
  hAxis: {
    textStyle: {
      color: '#a3a3a3',
      fontSize: 12,
    },
    gridlines: {
      color: '#404040',
    },
  },
  vAxis: {
    textStyle: {
      color: '#a3a3a3',
      fontSize: 12,
    },
    gridlines: {
      color: '#404040',
    },
  },
  legend: {
    position: "top",
    alignment: "center",
    textStyle: {
      color: "#a3a3a3",
      fontSize: 12,
    },
  },
  colors: colors || ["#10b981", "#3b82f6", "#8b5cf6", "#14b8a6", "#f59e0b"],
});

const getPieChartOptions = (colors?: string[], backgroundColor?: string) => ({
  title: "",
  is3D: true,
  backgroundColor: backgroundColor || 'transparent',
  titleTextStyle: {
    color: '#ededed',
    fontSize: 16,
  },
  pieStartAngle: 100,
  sliceVisibilityThreshold: 0.02,
  legend: {
    position: "right",
    alignment: "center",
    textStyle: {
      color: "#a3a3a3",
      fontSize: 12,
    },
  },
  colors: colors || ["#10b981", "#3b82f6", "#8b5cf6", "#14b8a6", "#f59e0b"],
});
  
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

/**
 * chartConfig Usage:
 * - Used by shadcn's ChartContainer for consistent theming
 * - Provides color mapping for chart elements
 * - Enables automatic legend generation
 * - Helps format tooltip content
 * - Integrates with shadcn design system
 *
 * Note: The actual chart colors come from the Google Charts 'colors' option,
 * while chartConfig is for shadcn UI integration and consistent styling.
 */

export function Google3DBarChart({
  data,
  title = "Device Status",
  description = "Current operational status of IoT devices",
  chartType = "PieChart",
  colors,
  backgroundColor
}: Google3DBarChartProps) {
  const options = chartType === "BarChart"
    ? getBarChartOptions(colors, backgroundColor)
    : getPieChartOptions(colors, backgroundColor);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <Chart
            chartType={chartType}
            data={data}
            options={options}
            width={"100%"}
            height={"300px"}
          />
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

// Export also as Google3DPieChart for backward compatibility
export function Google3DPieChart({
  data,
  title = "Device Distribution",
  description = "Distribution of IoT device types"
}: Google3DBarChartProps) {
  return (
    <Google3DBarChart
      data={data}
      title={title}
      description={description}
      chartType="PieChart"
    />
  )
}
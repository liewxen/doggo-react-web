"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShadcnBarChart } from "@/components/charts"
import { ShadcnLineChart } from "@/components/charts"
import { ShadcnPieChart } from "@/components/charts"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Activity, Thermometer, Calendar, BarChart3 } from "lucide-react"

// Mock data for analytics
const monthlyTemperatureData = [
  { name: "January", temp: 18.5, color: "blue" as const },
  { name: "February", temp: 19.2, color: "purple" as const },
  { name: "March", temp: 22.1, color: "emerald" as const },
  { name: "April", temp: 25.3, color: "teal" as const },
  { name: "May", temp: 28.7, color: "orange" as const },
  { name: "June", temp: 31.2, color: "emerald" as const },
  { name: "July", temp: 33.8, color: "blue" as const },
  { name: "August", temp: 32.9, color: "purple" as const },
  { name: "September", temp: 29.4, color: "teal" as const },
  { name: "October", temp: 24.8, color: "orange" as const },
]

const historicalTemperatureData = [
  { time: "Jan", sensor1: 18.5, sensor2: 19.2, sensor3: 17.8 },
  { time: "Feb", sensor1: 19.2, sensor2: 20.1, sensor3: 18.5 },
  { time: "Mar", sensor1: 22.1, sensor2: 23.0, sensor3: 21.3 },
  { time: "Apr", sensor1: 25.3, sensor2: 26.1, sensor3: 24.7 },
  { time: "May", sensor1: 28.7, sensor2: 29.4, sensor3: 28.1 },
  { time: "Jun", sensor1: 31.2, sensor2: 32.0, sensor3: 30.8 },
  { time: "Jul", sensor1: 33.8, sensor2: 34.5, sensor3: 33.2 },
  { time: "Aug", sensor1: 32.9, sensor2: 33.7, sensor3: 32.1 },
  { time: "Sep", sensor1: 29.4, sensor2: 30.2, sensor3: 28.9 },
  { time: "Oct", sensor1: 24.8, sensor2: 25.6, sensor3: 24.1 },
  { time: "Nov", sensor1: 20.3, sensor2: 21.1, sensor3: 19.8 },
  { time: "Dec", sensor1: 17.9, sensor2: 18.7, sensor3: 17.2 },
]

const deviceTypeDistribution = [
  { name: "Temperature Sensors", status: 35, color: "emerald" as const },
  { name: "Humidity Sensors", status: 25, color: "blue" as const },
  { name: "Motion Detectors", status: 20, color: "purple" as const },
  { name: "Air Quality", status: 15, color: "teal" as const },
  { name: "Light Sensors", status: 5, color: "orange" as const },
]

const buildingPerformanceData = [
  { name: "Building A", status: 92, color: "emerald" as const },
  { name: "Building B", status: 87, color: "blue" as const },
  { name: "Building C", status: 95, color: "purple" as const },
  { name: "Building D", status: 83, color: "teal" as const },
  { name: "Building E", status: 78, color: "orange" as const },
]

const predictionData = [
  { metric: "Energy Savings", predicted: "+12%", trend: "up", confidence: "95%" },
  { metric: "Temperature Efficiency", predicted: "+8%", trend: "up", confidence: "89%" },
  { metric: "Maintenance Costs", predicted: "-15%", trend: "down", confidence: "92%" },
  { metric: "System Uptime", predicted: "+3%", trend: "up", confidence: "87%" },
]

export default function AnalyticsPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">
            Comprehensive data analysis and insights from your IoT infrastructure
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          <Calendar className="w-4 h-4 mr-2" />
          Year 2024
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25.4°C</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Points</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2M</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficiency</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">
              +5.7% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Predictions</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">
              Active models running
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Top 10 Monthly Temperature Analysis */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Top 10 Monthly Temperature Analysis</CardTitle>
            <CardDescription>
              Average temperature readings by month this year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnBarChart
              data={monthlyTemperatureData.map(item => ({
                name: item.name,
                status: item.temp,
                color: item.color
              }))}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* Historical Temperature Trends */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Historical Temperature Trends</CardTitle>
            <CardDescription>
              12-month temperature data across all sensor zones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnLineChart
              data={historicalTemperatureData}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* Device Type Distribution */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Device Type Distribution</CardTitle>
            <CardDescription>
              Breakdown of IoT devices by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnPieChart
              data={deviceTypeDistribution}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* Building Performance Comparison */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Building Performance Comparison</CardTitle>
            <CardDescription>
              Efficiency scores across all managed buildings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnBarChart
              data={buildingPerformanceData}
              title=""
              description=""
            />
          </CardContent>
        </Card>
      </div>

      {/* Predictive Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Predictive Analytics & Forecasting</CardTitle>
          <CardDescription>
            AI-powered predictions based on historical data patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {predictionData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <p className="text-sm font-medium">{item.metric}</p>
                  <div className="flex items-center space-x-2">
                    {item.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-lg font-bold ${
                      item.trend === "up" ? "text-emerald-500" : "text-red-500"
                    }`}>
                      {item.predicted}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Confidence: {item.confidence}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Last Week vs This Week</CardTitle>
            <CardDescription>Temperature variance analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average Temp</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm">24.2°C</span>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span className="text-sm text-emerald-500">+1.8°C</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Peak Usage</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm">14:30</span>
                <TrendingDown className="h-4 w-4 text-red-500" />
                <span className="text-sm text-red-500">-30min</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Efficiency</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm">92.1%</span>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span className="text-sm text-emerald-500">+3.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Energy Consumption</CardTitle>
            <CardDescription>Weekly energy usage patterns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">This Week</span>
              <span className="text-lg font-bold">2,847 kWh</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last Week</span>
              <span className="text-sm">3,021 kWh</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-4 w-4 text-emerald-500" />
              <span className="text-sm text-emerald-500">5.8% reduction</span>
            </div>
            <Badge variant="secondary" className="w-fit">
              Exceeding target by 12%
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alert Trends</CardTitle>
            <CardDescription>System notifications overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Critical</span>
              <Badge variant="destructive">2</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Warning</span>
              <Badge variant="outline">5</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Info</span>
              <Badge variant="secondary">12</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-4 w-4 text-emerald-500" />
              <span className="text-sm text-emerald-500">15% fewer alerts</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
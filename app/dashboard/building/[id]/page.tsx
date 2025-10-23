"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShadcnBarChart } from "@/components/charts"
import { ShadcnLineChart } from "@/components/charts"
import { ShadcnPieChart } from "@/components/charts"
import { LeafletMap } from "@/components/maps"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Thermometer, Activity, Zap, Droplets } from "lucide-react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

// Mock building data
const buildingData = {
  "1": {
    name: "Building A - Tech Hub",
    location: "North Campus",
    floors: 5,
    totalDevices: 48,
    onlineDevices: 45,
    efficiency: 92,
    avgTemp: 23.2,
    avgHumidity: 45,
    energyUsage: 2847
  },
  "2": {
    name: "Building B - Research Center",
    location: "South Campus",
    floors: 8,
    totalDevices: 67,
    onlineDevices: 63,
    efficiency: 87,
    avgTemp: 22.8,
    avgHumidity: 48,
    energyUsage: 3521
  },
  "3": {
    name: "Building C - Administration",
    location: "Central Campus",
    floors: 3,
    totalDevices: 28,
    onlineDevices: 27,
    efficiency: 95,
    avgTemp: 24.1,
    avgHumidity: 42,
    energyUsage: 1967
  }
}

// Mock device data for the building
const buildingDeviceData = [
  { name: "Temperature Sensors", status: 95, color: "emerald" as const },
  { name: "Motion Detectors", status: 88, color: "blue" as const },
  { name: "Door Sensors", status: 92, color: "purple" as const },
  { name: "Light Controls", status: 89, color: "teal" as const },
  { name: "HVAC Controllers", status: 97, color: "orange" as const },
]

const floorTemperatureData = [
  { time: "00:00", sensor1: 22.1, sensor2: 21.8, sensor3: 22.5 },
  { time: "04:00", sensor1: 21.5, sensor2: 21.2, sensor3: 21.9 },
  { time: "08:00", sensor1: 23.2, sensor2: 22.8, sensor3: 23.6 },
  { time: "12:00", sensor1: 25.1, sensor2: 24.7, sensor3: 25.4 },
  { time: "16:00", sensor1: 26.3, sensor2: 25.9, sensor3: 26.7 },
  { time: "20:00", sensor1: 24.8, sensor2: 24.4, sensor3: 25.1 },
]

const buildingMapLocations = [
  {
    id: 1,
    name: "Main Entrance Sensor",
    lat: 40.7128,
    lng: -74.0060,
    status: 'online' as const,
    temperature: 23.2
  },
  {
    id: 2,
    name: "Conference Room A",
    lat: 40.7130,
    lng: -74.0058,
    status: 'online' as const,
    temperature: 22.8
  },
  {
    id: 3,
    name: "Server Room",
    lat: 40.7126,
    lng: -74.0062,
    status: 'offline' as const,
    temperature: 24.1
  },
  {
    id: 4,
    name: "Cafeteria",
    lat: 40.7132,
    lng: -74.0056,
    status: 'online' as const,
    temperature: 21.9
  }
]

const energyUsageDistribution = [
  { name: "HVAC System", status: 45, color: "emerald" as const },
  { name: "Lighting", status: 25, color: "blue" as const },
  { name: "IT Equipment", status: 18, color: "purple" as const },
  { name: "Security Systems", status: 7, color: "teal" as const },
  { name: "Other", status: 5, color: "orange" as const },
]

export default function BuildingDetailPage() {
  const router = useRouter()
  const params = useParams()
  const buildingId = params.id as string
  const [building, setBuilding] = useState<typeof buildingData[keyof typeof buildingData] | null>(null)

  useEffect(() => {
    if (buildingId && buildingData[buildingId as keyof typeof buildingData]) {
      setBuilding(buildingData[buildingId as keyof typeof buildingData])
    }
  }, [buildingId])

  if (!building) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Building not found</p>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header with Back Button */}
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/dashboard")}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{building.name}</h2>
          <p className="text-muted-foreground">
            {building.location} • {building.floors} floors • Real-time monitoring
          </p>
        </div>
      </div>

      {/* Building Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{building.totalDevices}</div>
            <p className="text-xs text-muted-foreground">
              {building.onlineDevices} online
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{building.avgTemp}°C</div>
            <p className="text-xs text-muted-foreground">
              Optimal range: 20-25°C
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Humidity</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{building.avgHumidity}%</div>
            <p className="text-xs text-muted-foreground">
              Ideal range: 40-60%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Usage</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{building.energyUsage.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              kWh this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Map Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Device Status by Type */}
        <Card>
          <CardHeader>
            <CardTitle>Device Status by Type</CardTitle>
            <CardDescription>
              Performance metrics for each device category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnBarChart
              data={buildingDeviceData}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* Building Floor Map */}
        <Card>
          <CardHeader>
            <CardTitle>Device Location Map</CardTitle>
            <CardDescription>
              Real-time status of sensors within the building
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LeafletMap
              locations={buildingMapLocations}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* 24-Hour Temperature Trends */}
        <Card>
          <CardHeader>
            <CardTitle>24-Hour Temperature Trends</CardTitle>
            <CardDescription>
              Temperature readings from multiple zones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnLineChart
              data={floorTemperatureData}
              title=""
              description=""
            />
          </CardContent>
        </Card>

        {/* Energy Usage Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Energy Usage Distribution</CardTitle>
            <CardDescription>
              Breakdown of energy consumption by system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ShadcnPieChart
              data={energyUsageDistribution}
              title=""
              description=""
            />
          </CardContent>
        </Card>
      </div>

      {/* Floor-by-Floor Status */}
      <Card>
        <CardHeader>
          <CardTitle>Floor-by-Floor Status</CardTitle>
          <CardDescription>
            Device status and environmental conditions by floor
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: building.floors }, (_, i) => i + 1).map((floor) => (
              <div
                key={floor}
                className="p-4 border rounded-lg space-y-3 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Floor {floor}</h4>
                  <Badge variant="secondary">
                    {Math.floor(Math.random() * 8) + 5} devices
                  </Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Temperature:</span>
                    <span>{(22 + Math.random() * 4).toFixed(1)}°C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Humidity:</span>
                    <span>{(40 + Math.random() * 20).toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant={Math.random() > 0.2 ? "secondary" : "destructive"}>
                      {Math.random() > 0.2 ? "Normal" : "Alert"}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Alerts for this Building */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Building Alerts</CardTitle>
          <CardDescription>
            Latest notifications and alerts specific to this building
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                time: "5 minutes ago",
                type: "info",
                message: "HVAC system cycle completed, temperature stabilized",
                location: "Floor 3, Zone A"
              },
              {
                time: "23 minutes ago",
                type: "warning",
                message: "Motion sensor MS-204 showing intermittent connectivity",
                location: "Floor 2, Conference Room"
              },
              {
                time: "1 hour ago",
                type: "success",
                message: "Energy efficiency target exceeded by 8%",
                location: "Building-wide"
              }
            ].map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.type === 'warning' ? 'bg-yellow-500' :
                  alert.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm">{alert.message}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>{alert.time}</span>
                    <span>{alert.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
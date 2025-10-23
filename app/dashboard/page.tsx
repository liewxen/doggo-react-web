'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FloorPlan } from '@/components/layout';
import { LeafletMap } from '@/components/maps';
import { Google3DBarChart } from '@/components/charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building, Activity, Thermometer, Users, ChevronRight } from 'lucide-react';
import { StatsCard } from '@/components/cards';
import { ShadcnBarChart, ShadcnLineChart, ShadcnPieChart } from '@/components/charts';


const mockSensorData = {
  temperature: [
    { time: '00:00', sensor1: 22, sensor2: 24, sensor3: 21 },
    { time: '04:00', sensor1: 20, sensor2: 22, sensor3: 19 },
    { time: '08:00', sensor1: 25, sensor2: 27, sensor3: 24 },
    { time: '12:00', sensor1: 30, sensor2: 32, sensor3: 29 },
    { time: '16:00', sensor1: 28, sensor2: 30, sensor3: 27 },
    { time: '20:00', sensor1: 24, sensor2: 26, sensor3: 23 },
  ],
  devices: [
    { name: 'Smart Lights', status: 85, color: 'emerald' as const },
    { name: 'HVAC Systems', status: 92, color: 'blue' as const },
    { name: 'Security Cameras', status: 78, color: 'purple' as const },
    { name: 'Door Sensors', status: 96, color: 'teal' as const },
    { name: 'Motion Detectors', status: 88, color: 'orange' as const },
  ],
  locations: [
    { id: 1, name: 'Building A', lat: 40.7128, lng: -74.0060, status: 'online' as const, temperature: 24 },
    { id: 2, name: 'Building B', lat: 40.7589, lng: -73.9851, status: 'online' as const, temperature: 26 },
    { id: 3, name: 'Building C', lat: 40.7505, lng: -73.9934, status: 'offline' as const, temperature: 22 },
    { id: 4, name: 'Warehouse 1', lat: 40.6892, lng: -74.0445, status: 'online' as const, temperature: 28 },
  ]
};

const mockNotifications = [
  { id: 1, message: 'Temperature sensor in Building A reported normal reading.', time: '2 min ago', type: 'info' },
  { id: 2, message: 'Motion detected in Warehouse 1.', time: '5 min ago', type: 'warning' },
  { id: 3, message: 'HVAC system in Building B optimized energy usage.', time: '12 min ago', type: 'success' },
  { id: 4, message: 'Security camera offline in Building C.', time: '18 min ago', type: 'error' },
];

const googleChartData = [
    ['Task', 'Hours per Day'],
    ['Work', 8],
    ['Eat', 2],
    ['Commute', 2],
    ['Watch TV', 3],
    ['Sleep', 7],
  ];

const floorPlanDevices = [
  // Bedroom 1 (bottom left)
  { id: 1, name: 'Bedroom 1 Temp', type: 'temperature' as const, status: 'online' as const, x: 15, y: 75, value: '21.8°C', lastUpdate: '1 min ago' },
  { id: 2, name: 'Bedroom 1 Light', type: 'light' as const, status: 'online' as const, x: 20, y: 70, lastUpdate: '30 sec ago' },

  // Bedroom 3 (top middle left)
  { id: 3, name: 'Bedroom 3 Temp', type: 'temperature' as const, status: 'online' as const, x: 28, y: 20, value: '22.1°C', lastUpdate: '2 min ago' },

  // Bedroom 4 (top middle right)
  { id: 4, name: 'Bedroom 4 Motion', type: 'motion' as const, status: 'online' as const, x: 42, y: 20, lastUpdate: '45 sec ago' },

  // Kitchen (top right)
  { id: 5, name: 'Kitchen Temp', type: 'temperature' as const, status: 'warning' as const, x: 85, y: 25, value: '24.3°C', lastUpdate: '3 min ago' },
  { id: 6, name: 'Kitchen Motion', type: 'motion' as const, status: 'online' as const, x: 80, y: 30, lastUpdate: '1 min ago' },

  // Dining Room (center right)
  { id: 7, name: 'Dining Room Light', type: 'light' as const, status: 'online' as const, x: 78, y: 50, lastUpdate: '2 min ago' },
  { id: 8, name: 'Dining Room Camera', type: 'camera' as const, status: 'online' as const, x: 85, y: 55, lastUpdate: '15 sec ago' },

  // Sitting Room (bottom center)
  { id: 9, name: 'Sitting Room HVAC', type: 'hvac' as const, status: 'online' as const, x: 58, y: 75, value: '23.5°C', lastUpdate: '5 min ago' },
  { id: 10, name: 'Sitting Room Motion', type: 'motion' as const, status: 'online' as const, x: 65, y: 80, lastUpdate: '20 sec ago' },

  // Entry/Hallway
  { id: 11, name: 'Front Door Sensor', type: 'door' as const, status: 'online' as const, x: 55, y: 35, lastUpdate: '1 min ago' },
  { id: 12, name: 'Hallway Motion', type: 'motion' as const, status: 'online' as const, x: 45, y: 45, lastUpdate: '3 min ago' },

  // Bathrooms
  { id: 13, name: 'Bathroom 1 Motion', type: 'motion' as const, status: 'online' as const, x: 70, y: 35, lastUpdate: '8 min ago' },
  { id: 14, name: 'Bathroom 2 Temp', type: 'temperature' as const, status: 'offline' as const, x: 35, y: 55, value: 'N/A', lastUpdate: '15 min ago' },

  // Utilities
  { id: 15, name: 'Utilities HVAC', type: 'hvac' as const, status: 'online' as const, x: 90, y: 15, value: '19.2°C', lastUpdate: '2 min ago' },
];

const buildingsOverview = [
  {
    id: "1",
    name: "Building A - Tech Hub",
    location: "North Campus",
    totalDevices: 48,
    onlineDevices: 45,
    avgTemp: 23.2,
    efficiency: 92,
    status: "online",
    lastUpdate: "2 min ago"
  },
  {
    id: "2",
    name: "Building B - Research Center",
    location: "South Campus",
    totalDevices: 67,
    onlineDevices: 63,
    avgTemp: 22.8,
    efficiency: 87,
    status: "online",
    lastUpdate: "1 min ago"
  },
  {
    id: "3",
    name: "Building C - Administration",
    location: "Central Campus",
    totalDevices: 28,
    onlineDevices: 27,
    avgTemp: 24.1,
    efficiency: 95,
    status: "online",
    lastUpdate: "3 min ago"
  }
];


export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBuildingClick = (buildingId: string) => {
    router.push(`/dashboard/building/${buildingId}`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          IoT Dashboard
        </h1>
        <p className="text-muted-foreground">
          Real-time monitoring of your smart devices
        </p>
        <p className="text-sm text-muted-foreground">
          Last updated: {isClient && currentTime ? currentTime.toLocaleTimeString() : 'Loading...'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Active Devices" value="156" change="+12%" icon="📱" />
        <StatsCard title="Energy Usage" value="2.4 kWh" change="-8%" icon="⚡" />
        <StatsCard title="Avg Temperature" value="24.5°C" change="+1.2°C" icon="🌡️" />
        <StatsCard title="System Health" value="98.5%" change="+0.3%" icon="💚" />
      </div>

      {/* Buildings Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Buildings Overview</h2>
          <p className="text-sm text-muted-foreground">Click on a building to view detailed information</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buildingsOverview.map((building) => (
            <Card
              key={building.id}
              className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:bg-muted/50"
              onClick={() => handleBuildingClick(building.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Building className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-lg">{building.name}</CardTitle>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <CardDescription>{building.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1">
                      <Activity className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Devices</span>
                    </div>
                    <p className="text-sm font-medium">
                      {building.onlineDevices}/{building.totalDevices}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1">
                      <Thermometer className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Avg Temp</span>
                    </div>
                    <p className="text-sm font-medium">{building.avgTemp}°C</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={building.status === "online" ? "secondary" : "destructive"}
                      className="text-xs"
                    >
                      {building.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {building.efficiency}% efficiency
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{building.lastUpdate}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <ShadcnBarChart data={mockSensorData.devices} />
        <ShadcnLineChart data={mockSensorData.temperature} />
        <ShadcnPieChart data={mockSensorData.devices} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <FloorPlan
          devices={floorPlanDevices}
          title="Building A - Floor Plan"
          description="Interactive floor plan with real-time device status"
          building="Building A"
          floor="Floor 1"
          floorPlanImage="/images/floorplan/demo-floor-plan.png"
        />
        <LeafletMap locations={mockSensorData.locations} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Google3DBarChart data={googleChartData} />
      </div>

      <div className="bg-card text-card-foreground p-6 rounded-xl shadow-lg border">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {mockNotifications.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'success' ? 'bg-emerald-500' :
                activity.type === 'warning' ? 'bg-yellow-500' :
                activity.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm">{activity.type}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
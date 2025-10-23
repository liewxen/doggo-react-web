"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Device {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'warning';
  lastUpdate: string;
}

interface DeviceStatusTableProps {
  devices: Device[];
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
}

export function DeviceStatusTable({
  devices,
  searchTerm = '',
  onSearchChange
}: DeviceStatusTableProps) {
  const getStatusColor = (status: Device['status']) => {
    switch (status) {
      case 'online':
        return 'bg-green-500'
      case 'warning':
        return 'bg-yellow-500'
      case 'offline':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const filteredDevices = devices.filter(device =>
    device.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Device Status</CardTitle>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search devices..."
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="pl-8 w-48"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filteredDevices.map((device) => (
            <div key={device.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(device.status)}`}></div>
                <span className="text-sm font-medium">{device.name}</span>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Last Update</div>
                <div className="text-sm">{device.lastUpdate}</div>
              </div>
            </div>
          ))}
          {filteredDevices.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              No devices found
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

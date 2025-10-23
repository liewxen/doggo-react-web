"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react'

interface FloorPlanDevice {
  id: number
  name: string
  type: 'temperature' | 'motion' | 'door' | 'camera' | 'hvac' | 'light'
  status: 'online' | 'offline' | 'warning'
  x: number // X coordinate as percentage (0-100)
  y: number // Y coordinate as percentage (0-100)
  value?: string // Current reading (temperature, etc.)
  lastUpdate?: string
}

interface FloorPlanProps {
  title?: string
  description?: string
  floorPlanImage?: string // URL to floor plan image
  devices: FloorPlanDevice[]
  floor?: string
  building?: string
}

const getDeviceColor = (type: string, status: string) => {
  if (status === 'offline') return 'bg-red-500'
  if (status === 'warning') return 'bg-yellow-500'

  switch (type) {
    case 'temperature': return 'bg-blue-500'
    case 'motion': return 'bg-emerald-500'
    case 'door': return 'bg-purple-500'
    case 'camera': return 'bg-orange-500'
    case 'hvac': return 'bg-teal-500'
    case 'light': return 'bg-indigo-500'
    default: return 'bg-gray-500'
  }
}

const getDeviceIcon = (type: string) => {
  switch (type) {
    case 'temperature': return '🌡️'
    case 'motion': return '👁️'
    case 'door': return '🚪'
    case 'camera': return '📷'
    case 'hvac': return '❄️'
    case 'light': return '💡'
    default: return '📱'
  }
}

export default function FloorPlan({
  title = "Floor Plan",
  description = "Interactive floor plan with device locations",
  floorPlanImage = "/images/floor-plans/sample-floor-plan.jpg", // Default sample image
  devices,
  floor = "Floor 1",
  building = "Building A"
}: FloorPlanProps) {
  const [selectedDevice, setSelectedDevice] = useState<FloorPlanDevice | null>(null)
  const [zoom, setZoom] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5))
  const handleReset = () => {
    setZoom(1)
    setSelectedDevice(null)
  }

  return (
    <Card className={`${isFullscreen ? 'fixed inset-2 sm:inset-4 z-50' : ''}`}>
      <CardHeader>
        <div className="space-y-4">
          {/* Title and Description */}
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
            <div className="flex items-center space-x-2 mt-2">
              <Badge variant="outline">{building}</Badge>
              <Badge variant="outline">{floor}</Badge>
              <Badge variant="secondary">{devices.length} devices</Badge>
            </div>
          </div>

          {/* Zoom Controls - Show on both mobile and desktop for redundancy */}
          <div className="flex items-center justify-center sm:justify-end space-x-1 sm:space-x-2">
            <Button variant="outline" size="sm" onClick={handleZoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground min-w-[50px] sm:min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <Button variant="outline" size="sm" onClick={handleZoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Floor Plan Container */}
          <div
            className="relative bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600"
            style={{ height: isFullscreen ? 'calc(100vh - 150px)' : 'min(400px, 50vh)' }}
          >
            {/* Background Image or Placeholder */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-200"
              style={{
                transform: `scale(${zoom})`,
                backgroundImage: `url(${floorPlanImage})`,
                backgroundColor: '#f5f5f5'
              }}
            >
              {/* If no image is provided, show a grid pattern */}
              {!floorPlanImage.includes('sample-floor-plan') && (
                <div className="absolute inset-0 opacity-20">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '50px 50px'
                    }}
                  />
                </div>
              )}

              {/* Placeholder Floor Plan Layout (when no image) */}
              {floorPlanImage.includes('sample-floor-plan') && (
                <div className="absolute inset-0 p-8">
                  {/* Sample room layout */}
                  <div className="w-full h-full border-2 border-gray-400 bg-white/90 dark:bg-gray-700/90 rounded relative">
                    {/* Sample rooms */}
                    <div className="absolute top-4 left-4 w-32 h-24 border border-gray-400 bg-blue-100 dark:bg-blue-900/30 rounded flex items-center justify-center text-xs">
                      Conference Room
                    </div>
                    <div className="absolute top-4 right-4 w-24 h-24 border border-gray-400 bg-green-100 dark:bg-green-900/30 rounded flex items-center justify-center text-xs">
                      Office
                    </div>
                    <div className="absolute bottom-4 left-4 w-40 h-20 border border-gray-400 bg-yellow-100 dark:bg-yellow-900/30 rounded flex items-center justify-center text-xs">
                      Reception
                    </div>
                    <div className="absolute bottom-4 right-4 w-28 h-28 border border-gray-400 bg-red-100 dark:bg-red-900/30 rounded flex items-center justify-center text-xs">
                      Server Room
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-32 border border-gray-400 bg-purple-100 dark:bg-purple-900/30 rounded flex items-center justify-center text-xs">
                      Hallway
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Device Markers */}
            {devices.map((device) => (
              <div
                key={device.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 hover:scale-110"
                style={{
                  left: `${device.x}%`,
                  top: `${device.y}%`,
                  transform: `translate(-50%, -50%)`
                }}
                onClick={() => setSelectedDevice(device)}
              >
                <div className={`w-8 h-8 rounded-full ${getDeviceColor(device.type, device.status)} shadow-lg flex items-center justify-center text-white text-xs border-2 border-white`}>
                  <span>{getDeviceIcon(device.type)}</span>
                </div>
                {selectedDevice?.id === device.id && (
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black/90 text-white p-2 rounded text-xs whitespace-nowrap z-10">
                    <div className="font-medium">{device.name}</div>
                    <div className="text-gray-300">Type: {device.type}</div>
                    <div className="text-gray-300">Status: {device.status}</div>
                    {device.value && <div className="text-gray-300">Value: {device.value}</div>}
                    {device.lastUpdate && <div className="text-gray-300">Updated: {device.lastUpdate}</div>}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Device Legend */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {['temperature', 'motion', 'door', 'camera', 'hvac', 'light'].map((type) => (
              <div key={type} className="flex items-center space-x-2 text-xs">
                <div className={`w-4 h-4 rounded-full ${getDeviceColor(type, 'online')}`} />
                <span className="capitalize">{type}</span>
              </div>
            ))}
          </div>

          {/* Device List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-32 overflow-y-auto">
            {devices.map((device) => (
              <div
                key={device.id}
                className={`flex items-center space-x-3 p-2 rounded border cursor-pointer transition-colors ${
                  selectedDevice?.id === device.id ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500' : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedDevice(device)}
              >
                <div className={`w-3 h-3 rounded-full ${getDeviceColor(device.type, device.status)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{device.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {device.type} • {device.status}
                    {device.value && ` • ${device.value}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div className="text-xs text-muted-foreground space-y-1">
            <p>💡 Click on device markers to see details</p>
            <p>🔍 Use zoom controls to get a closer look</p>
            <p>📁 Upload your floor plan image to replace the sample layout</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
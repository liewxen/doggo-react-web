"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  AlertTriangle,
  Info,
  Thermometer,
  Shield,
  Activity,
  Clock,
  MapPin,
  TrendingUp,
  Bell,
  X
} from "lucide-react"
import { useState } from "react"

interface Notification {
  id: string
  type: 'success' | 'warning' | 'info' | 'critical'
  title: string
  message: string
  timestamp: string
  location?: string
  isRead: boolean
  category: 'alarm' | 'system' | 'maintenance' | 'security'
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "critical",
    title: "Temperature Threshold Exceeded",
    message: "Building A - Zone 3 temperature has reached 35.2°C, exceeding the safe threshold of 32°C",
    timestamp: "2 minutes ago",
    location: "Building A, Zone 3",
    isRead: false,
    category: "alarm"
  },
  {
    id: "2",
    type: "success",
    title: "Alarm Cleared: HVAC System Restored",
    message: "Building B HVAC system has been restored to normal operation. Temperature stabilized at 22.1°C",
    timestamp: "15 minutes ago",
    location: "Building B",
    isRead: false,
    category: "alarm"
  },
  {
    id: "3",
    type: "warning",
    title: "High Humidity Detected",
    message: "Humidity levels in Building C reached 78%, approaching the threshold of 80%",
    timestamp: "1 hour ago",
    location: "Building C",
    isRead: true,
    category: "alarm"
  },
  {
    id: "4",
    type: "info",
    title: "Scheduled Maintenance Completed",
    message: "Routine maintenance on sensor network in Building A has been completed successfully",
    timestamp: "2 hours ago",
    location: "Building A",
    isRead: true,
    category: "maintenance"
  },
  {
    id: "5",
    type: "critical",
    title: "Motion Sensor Offline",
    message: "Security sensor MS-104 in Building D lobby has stopped responding",
    timestamp: "3 hours ago",
    location: "Building D, Lobby",
    isRead: false,
    category: "security"
  },
  {
    id: "6",
    type: "success",
    title: "Energy Efficiency Target Met",
    message: "Monthly energy consumption reduced by 12% compared to last month, exceeding the 8% target",
    timestamp: "4 hours ago",
    isRead: true,
    category: "system"
  },
  {
    id: "7",
    type: "warning",
    title: "Air Quality Index Elevated",
    message: "Building E air quality sensors detect elevated particulate levels (AQI: 110)",
    timestamp: "5 hours ago",
    location: "Building E",
    isRead: false,
    category: "alarm"
  },
  {
    id: "8",
    type: "info",
    title: "Firmware Update Available",
    message: "New firmware v2.1.3 is available for temperature sensors. Update recommended.",
    timestamp: "6 hours ago",
    isRead: true,
    category: "system"
  },
  {
    id: "9",
    type: "success",
    title: "Door Sensor Battery Replaced",
    message: "Low battery alert for door sensor DS-205 has been resolved",
    timestamp: "8 hours ago",
    location: "Building C, Floor 2",
    isRead: true,
    category: "maintenance"
  },
  {
    id: "10",
    type: "warning",
    title: "Network Latency Detected",
    message: "Increased response time detected from sensors in Building A (avg: 250ms)",
    timestamp: "12 hours ago",
    location: "Building A",
    isRead: true,
    category: "system"
  }
]

const getIcon = (type: string, category: string) => {
  if (type === 'critical') return <AlertTriangle className="h-5 w-5 text-red-500" />
  if (type === 'warning') return <AlertTriangle className="h-5 w-5 text-yellow-500" />
  if (type === 'success') return <CheckCircle2 className="h-5 w-5 text-emerald-500" />

  switch (category) {
    case 'alarm': return <Bell className="h-5 w-5 text-blue-500" />
    case 'security': return <Shield className="h-5 w-5 text-purple-500" />
    case 'maintenance': return <Activity className="h-5 w-5 text-orange-500" />
    default: return <Info className="h-5 w-5 text-blue-500" />
  }
}

const getBadgeVariant = (type: string) => {
  switch (type) {
    case 'critical': return 'destructive'
    case 'warning': return 'outline'
    case 'success': return 'secondary'
    default: return 'outline'
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<string>('all')

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    )
  }

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true
    if (filter === 'unread') return !notif.isRead
    return notif.category === filter
  })

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground">
            System alerts, alarms, and status updates from your IoT infrastructure
          </p>
        </div>
        <Badge variant="secondary" className="px-3 py-1">
          {unreadCount} unread
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alerts</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {notifications.filter(n => n.type === 'critical').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires immediate attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">
              {notifications.filter(n => n.type === 'success').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Issues resolved
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2m</div>
            <p className="text-xs text-muted-foreground">
              Average response time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: 'Unread' },
          { key: 'alarm', label: 'Alarms' },
          { key: 'security', label: 'Security' },
          { key: 'maintenance', label: 'Maintenance' },
          { key: 'system', label: 'System' }
        ].map((filterOption) => (
          <Button
            key={filterOption.key}
            variant={filter === filterOption.key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(filterOption.key)}
          >
            {filterOption.label}
          </Button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.map((notification) => (
          <Card
            key={notification.id}
            className={`transition-all duration-200 ${
              !notification.isRead ? 'border-l-4 border-l-blue-500 bg-card/50' : ''
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getIcon(notification.type, notification.category)}
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-base">{notification.title}</CardTitle>
                      <Badge
                        variant={getBadgeVariant(notification.type)}
                        className="text-xs"
                      >
                        {notification.type}
                      </Badge>
                      {!notification.isRead && (
                        <Badge variant="secondary" className="text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-sm">
                      {notification.message}
                    </CardDescription>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{notification.timestamp}</span>
                      </div>
                      {notification.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{notification.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {!notification.isRead && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => markAsRead(notification.id)}
                    >
                      Mark as read
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => dismissNotification(notification.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <Card>
          <CardContent className="py-8">
            <div className="text-center space-y-2">
              <Bell className="h-8 w-8 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">No notifications match your current filter</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
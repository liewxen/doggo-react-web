"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Notification {
  id: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

interface NotificationLogProps {
  notifications: Notification[];
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
}

export function NotificationLog({
  notifications,
  searchTerm = '',
  onSearchChange
}: NotificationLogProps) {
  const filteredNotifications = notifications.filter(notification =>
    notification.message.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getNotificationColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'border-l-green-500'
      case 'warning':
        return 'border-l-yellow-500'
      case 'error':
        return 'border-l-red-500'
      case 'info':
      default:
        return 'border-l-blue-500'
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Notifications Log</CardTitle>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="pl-8 w-48"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No Notifications
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 bg-gray-800 rounded-lg border-l-4 ${getNotificationColor(notification.type)}`}
              >
                <div className="text-sm">{notification.message}</div>
                <div className="text-xs text-gray-400 mt-1">{notification.timestamp}</div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

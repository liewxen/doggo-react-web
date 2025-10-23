"use client"

import { useState } from "react"
import { ElectricalConsumptionChart } from "./ElectricalConsumptionChart"
import { SolarGridContribution } from "./SolarGridContribution"
import { DeviceStatusTable } from "./DeviceStatusTable"
import { NotificationLog } from "./NotificationLog"

// Sample data for the dashboard
const electricalData = [
  { time: "02:00", totalConsumption: 2000, solarGeneration: 0 },
  { time: "04:00", totalConsumption: 2500, solarGeneration: 0 },
  { time: "06:00", totalConsumption: 3000, solarGeneration: 500 },
  { time: "08:00", totalConsumption: 4000, solarGeneration: 2000 },
  { time: "10:00", totalConsumption: 5000, solarGeneration: 4000 },
  { time: "12:00", totalConsumption: 6000, solarGeneration: 6000 },
  { time: "14:00", totalConsumption: 7000, solarGeneration: 7000 },
  { time: "16:00", totalConsumption: 8000, solarGeneration: 5000 },
  { time: "18:00", totalConsumption: 9000, solarGeneration: 2000 },
  { time: "20:00", totalConsumption: 10000, solarGeneration: 0 },
  { time: "22:00", totalConsumption: 8000, solarGeneration: 0 },
  { time: "24:00", totalConsumption: 6000, solarGeneration: 0 },
]

const solarGridData = [
  { name: "Solar", value: 80, color: "#d4af37" },
  { name: "Grid", value: 20, color: "#14b8a6" },
]

const devices = [
  { id: "1", name: "Digital Power Meter 01", status: "online" as const, lastUpdate: "10:42AM, 10/10/2025" },
  { id: "2", name: "Digital Power Meter 02", status: "online" as const, lastUpdate: "10:42AM, 10/10/2025" },
  { id: "3", name: "Digital Power Meter 03", status: "online" as const, lastUpdate: "10:42AM, 10/10/2025" },
]

const notifications: Array<{
  id: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error';
}> = [] // Empty array to show "No Notifications"

export function ElectricalConsumptionDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month' | 'year'>('month')
  const [deviceSearchTerm, setDeviceSearchTerm] = useState('')
  const [notificationSearchTerm, setNotificationSearchTerm] = useState('')

  return (
    <div className="min-h-screen bg-teal-900 text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <div className="w-6 h-6 bg-teal-900 rounded"></div>
          </div>
          <h1 className="text-3xl font-bold">ELECTRICAL CONSUMPTION DASHBOARD</h1>
        </div>
        <div className="flex items-center gap-4">
          <select className="bg-teal-800 border border-teal-700 rounded px-3 py-2">
            <option>ABCD Sdn. Bhd...</option>
          </select>
          <div className="flex items-center gap-2 bg-teal-800 rounded px-3 py-2">
            <div className="w-6 h-6 bg-white rounded-full"></div>
            <span>Admin</span>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="mb-8">
        <ElectricalConsumptionChart
          data={electricalData}
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Solar vs Grid Contribution */}
        <div>
          <SolarGridContribution
            data={solarGridData}
            selectedPeriod={selectedPeriod}
            onPeriodChange={setSelectedPeriod}
          />
        </div>

        {/* Device Status */}
        <div>
          <DeviceStatusTable
            devices={devices}
            searchTerm={deviceSearchTerm}
            onSearchChange={setDeviceSearchTerm}
          />
        </div>

        {/* Notifications Log */}
        <div>
          <NotificationLog
            notifications={notifications}
            searchTerm={notificationSearchTerm}
            onSearchChange={setNotificationSearchTerm}
          />
        </div>
      </div>
    </div>
  )
}

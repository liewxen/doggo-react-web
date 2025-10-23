"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, MapPin, Thermometer, Droplets, Building2, Divide } from "lucide-react"
import { useState, useEffect } from "react"
import { LeafletMap } from "@/components/maps"

// Mock data for MBKS pole
const poleData = {
  id: "MBKSP0001",
  location: {
    coordinates: "1.549617, 110.363141"
  },
  devices: [
    { name: "Air Quality Sensor", status: "online" as const },
    { name: "Broadcast Speaker", status: "online" as const },
    { name: "Emergency Panic Alarm", status: "online" as const },
    { name: "LED Signage", status: "online" as const },
    { name: "Solar LED Lighting", status: "online" as const }
  ],
  solarStatus: {
    battery: 100,
    totalCharged: 320.00,
    ledStatus: "Off" as const
  },
  environmental: {
    temperature: 32.0,
    humidity: 62.0,
    airQuality: {
      pm25: 0.34,
      pm10: 0.68,
      index: 26,
      status: "Good"
    }
  }
}

const mapLocations = [
  {
    id: 1,
    name: "MBKSP0001",
    lat: 1.549617,
    lng: 110.363141,
    status: 'online' as const,
    temperature: 32.0
  }
]

export default function MBKSDashboard() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    setCurrentTime(new Date())
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }) + ' / ' + date.toLocaleDateString('en-GB', { weekday: 'short' })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).toUpperCase()
  }

  return (
    <div className="h-screen flex flex-col bg-slate-600">
      <div className="grid grid-cols-1 lg:grid-cols-[20%_52%_28%] h-full">
        {/* Left Panel - Details and Solar */}
        <div className="h-full w-full overflow-hidden px-2 py-4">
          <div className="grid grid-rows-[20%_52%_28%] h-full">
            {/* Details Section */}
            <div className="w-full flex-col border-b border-gray-600">
              <div className="rounded-lg sticky top-0 z-10 bg-gradient-to-r from-slate-800 to-slate-600">
                <div className="flex items-center justify-between p-2">
                  <h3 className="text-white font-semibold text-xl">Pole Location</h3>
                </div>
              </div>
              <div className="p-4 text-base text-gray-300 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 12V9C4 8.44771 4.44772 8 5 8H9M4 12V17C4 17.5523 4.44772 18 5 18H19C19.5523 18 20 17.5523 20 17V12M4 12L11 13H13L20 12M20 12V9C20 8.44771 19.5523 8 19 8H15M9 8V7C9 6.44772 9.44772 6 10 6H14C14.5523 6 15 6.44772 15 7V8M9 8H15M11 14.5H13" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                  <div className="text-black dark:text-white">{poleData.id}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </div>
                  <div className="text-black dark:text-white">{poleData.location.coordinates}</div>
                </div>
              </div>
            </div>

            {/* Devices Section */}
            <div className="w-full flex-col overflow-hidden border-b border-gray-600">
              <div className="rounded-lg sticky top-0 z-10 bg-gradient-to-r from-slate-800 to-slate-600">
                <h3 className="text-gray-100 font-semibold text-xl p-2 flex items-center">
                  <h3 className="text-white font-semibold text-xl">Device Status</h3>
                  <span className="text-gray-400 text-base font-normal ml-2">
                    ({poleData.devices.length})
                  </span>
                </h3>
              </div>
              <div className="space-y-3 px-4 text-base">
                {poleData.devices.map((device, index) => (
                  <div key={index} className="flex flex-row gap-3 border-b mt-4 border-gray-600 hover:bg-gray-700 rounded transition-colors">
                    <div className="w-full flex flex-row justify-between items-center">
                      <div>
                        <h4 className="font-medium text-black dark:text-white">{device.name}</h4>
                      </div>
                      <span className="inline-flex items-center px-2 py-1 rounded font-medium bg-green-900 text-green-300">
                        <span className="w-2 h-2 mr-1 bg-green-300 rounded-full"></span>
                        Online
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solar Section */}
            <div className="w-full flex-col overflow-hidden">
              <div className="rounded-lg justify-between items-center flex p-2 sticky top-0 z-10 bg-gradient-to-r from-slate-800 to-slate-600">
                <h3 className="text-gray-100 font-semibold text-xl">Solar LED Status</h3>
                {/* Battery Icon and Value */}
                <div className="flex items-center">
                  <div className="relative">
                    {/* Battery Icon SVG */}
                    <svg className="h-12 w-24 text-emerald-500" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Battery body */}
                      <rect x="5" y="15" width="80" height="30" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
                      {/* Battery terminal */}
                      <rect x="85" y="22" width="8" height="16" rx="2" fill="currentColor" />
                      {/* Battery charge level */}
                      <rect x="8" y="18" width="74" height="24" rx="2" fill="#10b981" className="battery-charge" />
                      {/* Battery percentage text */}
                      <text x="45" y="35" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">{poleData.solarStatus.battery}%</text>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2 p-4">
                <div className="w-full flex flex-row justify-between items-center text-base">
                  <div>
                    <h4 className="font-medium text-black dark:text-white">Total Charged Today</h4>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded font-medium bg-green-900 text-green-300">
                    {poleData.solarStatus.totalCharged.toFixed(2)} Wh
                  </span>
                </div>

                <div className="w-full flex flex-row justify-between items-center text-base">
                  <div>
                    <h4 className="font-medium text-black dark:text-white">LED Status</h4>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded font-medium bg-gray-700 text-gray-400">
                    {poleData.solarStatus.ledStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center Panel - Map */}
        <div className="overflow-hidden px-2 py-4">
          <div className="bg-gray-600 h-full relative shadow-lg rounded-lg">
            {/* Map Container */}
            <div className="min-h-[80vh] h-full w-full z-10 rounded-lg">
              <LeafletMap
                locations={mapLocations}
                title=""
                description=""
              />
            </div>

            {/* Top Right Notification Overlay */}
            <div className="absolute top-5 right-5 z-50">
              <div className="relative group">
                <button className="relative p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg">
                  <Bell className="text-white text-xl w-6 h-6" />
                  {/* Notification Badge */}
                  <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse shadow-md min-w-[1.5rem] text-center">
                    13
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Air Pollution Index */}
        <div className="flex h-full rounded-lg min-h-[100vh] sm:min-h-[80vh] px-2 py-4 flex-col justify-between">
          <div className="w-full h-[90%] bg-gray-800 text-white flex flex-col rounded-lg overflow-hidden">
            {/* Header Section */}
            <div className="text-center h-[15%] px-2 py-2">
              <div className="flex text-xl text-white h-full items-center">
                <div className="flex w-full h-full">
                  {/* Logo section */}
                  <div className="flex-[0_0_30%] flex items-center justify-center p-2">
                    <div className="w-full rounded flex items-center justify-center">
                      <div className="w-16 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded flex items-center justify-center relative">
                        <span className="text-slate-900 font-bold text-sm">MBKS</span>
                      </div>
                    </div>
                  </div>

                  {/* Date and Time section */}
                  <div className="flex-1 flex flex-col justify-evenly items-center">
                    <div className="font-medium">
                      {isClient && currentTime ? formatDate(currentTime) : '23 October 2025 / Thu'}
                    </div>
                    <div className="font-bold">
                      {isClient && currentTime ? formatTime(currentTime) : '03:50 PM'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* White separator */}
            <div className="bg-white h-[0.5%] w-full"></div>

            {/* Main Content */}
            <div className="text-white px-6 py-4 flex-1 flex flex-col h-[80%]">
              {/* API Performance Chart */}
              <div className="flex-shrink-0 h-[40%]">
                <div className="text-center mb-2">
                  <h2 className="text-xl font-semibold">Air Pollution Index</h2>
                </div>
                <div className="h-[85%] flex items-center justify-center relative p-2">
                  {/* Chart Container */}
                  <div className="relative w-48 h-48 mx-auto">
                    <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                      {/* Background arc */}
                      <path
                        d="M 30 100 A 70 70 0 1 1 170 100"
                        fill="none"
                        stroke="#374151"
                        strokeWidth="20"
                        strokeLinecap="round"
                      />
                      {/* Progress arc */}
                      <path
                        d="M 30 100 A 70 70 0 0 1 85 35"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="20"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Centered values */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <div className="font-bold text-white mb-1 text-3xl">{poleData.environmental.airQuality.index}</div>
                      <div className="font-light text-emerald-400">{poleData.environmental.airQuality.status}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PM Values Section */}
              <div className="flex justify-between h-[20%] items-center w-full relative">
                <div className="w-[5%]"></div>
                <div className="text-center">
                  <div className="text-yellow-400 font-bold text-xl">PM2.5</div>
                  <div className="text-2xl font-light">{poleData.environmental.airQuality.pm25} µg/m³</div>
                </div>
                <div className="w-[10%]"></div>
                <div className="text-center">
                  <div className="text-yellow-400 font-bold text-xl">PM10</div>
                  <div className="text-2xl font-light">{poleData.environmental.airQuality.pm10} µg/m³</div>
                </div>
                <div className="w-[5%]"></div>
              </div>

              {/* Temperature & Humidity Section */}
              <div className="flex justify-between h-[20%] items-center w-full relative">
                <div className="w-[5%]"></div>
                <div className="w-[35%] flex justify-center items-center">
                  <div className="flex items-center relative">
                    <div>
                      <div className="text-lg text-gray-300 mb-1">Temperature</div>
                      <div className="text-xl font-bold text-white">{poleData.environmental.temperature} °C</div>
                    </div>
                  </div>
                </div>
                <div className="w-[20%] relative flex justify-center items-center h-16">
                  <div className="text-2xl absolute top-0 left-0">🌡️</div>
                  <div className="w-1 h-full bg-white bg-opacity-30"></div>
                </div>
                <div className="w-[35%] flex justify-center items-center">
                  <div className="flex items-center relative">
                    <div>
                      <div className="text-lg text-gray-300 mb-1">Humidity</div>
                      <div className="text-xl font-bold text-white">{poleData.environmental.humidity} %</div>
                    </div>
                  </div>
                </div>
                <div className="w-[5%] relative flex justify-center items-center h-16">
                  <div className="text-2xl absolute top-0 left-0">💧</div>
                </div>
              </div>

              {/* News Section */}
              <div className="flex-1 flex flex-col justify-center px-2 h-[20%] relative">
                <div className="text-left">
                  <div className="text-base leading-relaxed text-gray-400 italic">
                    Air quality is <span className="font-medium text-emerald-400">good</span>, all outdoor activities can be enjoyed without health concerns.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Management System Button */}
          <button type="button" className="w-full h-[8%] border focus:outline-none focus:ring-4 font-medium rounded-lg text-xl px-5 py-2.5 me-2 bg-gray-600 text-white border-gray-500 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700">
            Content Management System ›
          </button>
        </div>
      </div>
    </div>
  )
}
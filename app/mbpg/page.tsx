"use client"

import { Button } from "@/components/ui/button"
import { Bell, Search, Map, Wind, Eye, EyeOff, Thermometer, Activity, Droplets } from "lucide-react"
import { useState, useEffect } from "react"
import { LeafletMap } from "@/components/maps"

// Mock MBPG data
const mbpgData = {
  zones: [
    {
      id: 1,
      title: "Zone A - City Center",
      poleCount: 12,
      onlinePoles: 11,
      poles: [
        { id: 1, title: "MBPG001", latitude: 1.549617, longitude: 110.363141, status: "online", sensors: 5, onlineSensors: 5, company: "Smart City Solutions", phone: "+60 12 345 6789", address: "Jalan Padungan, Kuching", lastSeenAlive: "2025-10-23T15:30:00Z" },
        { id: 2, title: "MBPG002", latitude: 1.550217, longitude: 110.364141, status: "online", sensors: 6, onlineSensors: 6, company: "Tech Innovations Sdn Bhd", phone: "+60 12 456 7890", address: "Jalan Song, Kuching", lastSeenAlive: "2025-10-23T15:25:00Z" },
        { id: 3, title: "MBPG003", latitude: 1.548917, longitude: 110.362141, status: "offline", sensors: 4, onlineSensors: 2, company: "IoT Systems Malaysia", phone: "+60 12 567 8901", address: "Jalan Pending, Kuching", lastSeenAlive: "2025-10-23T14:15:00Z" }
      ]
    },
    {
      id: 2,
      title: "Zone B - Residential",
      poleCount: 8,
      onlinePoles: 8,
      poles: [
        { id: 4, title: "MBPG004", latitude: 1.551617, longitude: 110.365141, status: "online", sensors: 5, onlineSensors: 5, company: "Green Tech Solutions", phone: "+60 12 678 9012", address: "Jalan Matang, Kuching", lastSeenAlive: "2025-10-23T15:20:00Z" },
        { id: 5, title: "MBPG005", latitude: 1.547617, longitude: 110.361141, status: "online", sensors: 3, onlineSensors: 3, company: "Urban Smart Systems", phone: "+60 12 789 0123", address: "Jalan Batu Kawah, Kuching", lastSeenAlive: "2025-10-23T15:28:00Z" }
      ]
    }
  ],
  notifications: [
    {
      id: 1,
      icon: "⚠️",
      message: "Air quality sensor MBPG003 showing irregular readings",
      time: "5 minutes ago",
      entityId: "MBPG003"
    },
    {
      id: 2,
      icon: "🔧",
      message: "Maintenance scheduled for Zone A poles tomorrow",
      time: "1 hour ago",
      entityId: "Zone A"
    },
    {
      id: 3,
      icon: "📊",
      message: "Weekly air quality report generated successfully",
      time: "2 hours ago",
      entityId: "System"
    },
    {
      id: 4,
      icon: "🌡️",
      message: "Temperature sensor calibration completed for MBPG001",
      time: "3 hours ago",
      entityId: "MBPG001"
    }
  ]
}

const mapLocations = mbpgData.zones.flatMap(zone =>
  zone.poles.map(pole => ({
    id: pole.id,
    name: pole.title,
    lat: pole.latitude,
    lng: pole.longitude,
    status: pole.status as 'online' | 'offline',
    temperature: 25 + Math.random() * 10
  }))
)

// Pole status distribution for pie chart
const poleStatusData = [
  { name: "Online", value: 19, color: "#10b981" },
  { name: "Offline", value: 1, color: "#ef4444" }
]

export default function MBPGDashboard() {
  const [selectedZone, setSelectedZone] = useState<typeof mbpgData.zones[0] | null>(null)
  const [selectedPole, setSelectedPole] = useState<typeof mbpgData.zones[0]['poles'][0] | null>(null)
  const [showMapSidebar, setShowMapSidebar] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [showReturnButton, setShowReturnButton] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [mapTheme, setMapTheme] = useState<'light' | 'dark'>('light')
  const [activeTab, setActiveTab] = useState<'api' | 'ph'>('api')
  const [isLoading, setIsLoading] = useState(false)
  const [notificationCount, setNotificationCount] = useState(mbpgData.notifications.length)
  const [loadingNotifications, setLoadingNotifications] = useState(false)
  const [hasMapData] = useState(true)
  const [showApiChartTab] = useState(true)
  const [showPhChartTab] = useState(true)
  const [hasAirSensor] = useState(false)
  const [hasPhSensor] = useState(false)
  const [showZoneChartModal, setShowZoneChartModal] = useState(false)
  const [zoneChartMode, setZoneChartMode] = useState<'api' | 'ph'>('api')

  const filteredMapPoints = mbpgData.zones.flatMap(zone => zone.poles).filter(pole =>
    pole.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSelection = (pole: typeof mbpgData.zones[0]['poles'][0]) => {
    setSelectedPole(pole)
    setSelectedZone(null)
    setShowSearchResults(false)
    setShowReturnButton(true)
    setSearchQuery("")
  }

  const handleSelectZone = (zoneId: number) => {
    const zone = mbpgData.zones.find(z => z.id === zoneId)
    if (zone) {
      setSelectedZone(zone)
      setSelectedPole(null)
    }
  }

  const handleSidebarBackBtn = () => {
    if (selectedPole) {
      setSelectedPole(null)
      // Go back to zone view if we came from a zone
    } else if (selectedZone) {
      setSelectedZone(null)
    }
  }

  const toggleShowMapSidebar = () => {
    setShowMapSidebar(!showMapSidebar)
  }

  const resetMapView = () => {
    setSearchQuery("")
    setShowSearchResults(false)
    setShowReturnButton(false)
    setSelectedPole(null)
    setSelectedZone(null)
  }

  const toggleMapTheme = () => {
    setMapTheme(mapTheme === 'light' ? 'dark' : 'light')
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const formatLastSeen = (date: string) => {
    return new Date(date).toLocaleString()
  }

  const displayPoleFunction = (pole: typeof mbpgData.zones[0]['poles'][0]) => {
    setSelectedPole(pole)
  }

  const navigateToCoordinate = (lat: number, lng: number) => {
    console.log(`Navigate to: ${lat}, ${lng}`)
  }

  const onSearchInput = () => {
    setShowSearchResults(searchQuery.length > 0)
  }

  const navigateToAlarmLog = () => {
    console.log("Navigate to alarm log")
  }

  const navigateToDashboard = (poleId: number) => {
    console.log(`Navigate to dashboard for pole: ${poleId}`)
  }

  const handleOpenZoneChartModal = (mode: 'api' | 'ph') => {
    setZoneChartMode(mode)
    setShowZoneChartModal(true)
  }

  const handleCloseZoneChartModal = () => {
    setShowZoneChartModal(false)
  }

  return (
    <div id="dashboard" className="h-full flex flex-col gap-4 py-2 bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between h-24 px-4 text-white h-[10vh]">
        <div className="flex flex-row gap-2">
          <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">MBPG</span>
          </div>
          <div className="flex flex-col">
            <span className="ml-3 hidden sm:block">
              <button
                onClick={toggleFullscreen}
                type="button"
                className="inline-flex items-center rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-white/20"
              >
                <i className={`bi text-white text-md mr-2 ${isFullscreen ? 'bi-fullscreen-exit' : 'bi-fullscreen'}`}></i>
                {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              </button>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="h-[90vh] grid grid-cols-1 gap-4 md:grid-cols-4 px-4">
        {/* Map Section */}
        <div className="relative md:col-span-3 bg-slate-800 rounded-2xl shadow-lg border border-gray-700 h-full overflow-hidden">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute top-0 left-0 h-full w-full bg-gray-800 flex flex-col justify-center items-center z-20">
              <div>
                <p className="font-bold text-xl text-gray-200 text-center">Loading...</p>
              </div>
            </div>
          )}

          {/* Map */}
          <div className="relative h-[600px] md:h-full">
            <div id="dashboardMapId" className="h-[600px] md:h-full z-10 rounded-lg">
              <LeafletMap
                locations={mapLocations}
                title=""
                description=""
              />
            </div>

            {/* No Data Overlay for Map */}
            {!hasMapData && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-40 z-20 rounded-lg">
                <div className="text-center p-6 bg-gray-800 bg-opacity-90 rounded-lg max-w-md">
                  <svg className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <h3 className="text-white text-xl font-semibold mb-2">No Smart Poles Available</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    There are currently no smart poles deployed in this area.
                    The map is ready and will automatically show poles when they become available.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Map Sidebar Details */}
          <div id="map-sidebar" className={`absolute left-0 top-0 rounded-lg bg-slate-800 h-full w-1/4 z-20 transition-transform ${!showMapSidebar ? '-translate-x-full' : ''}`}>
            <div className="relative h-full w-full">
              {/* Back Button */}
              {(selectedPole || selectedZone) && (
                <button className="p-2 absolute left-2 top-2 text-white" onClick={handleSidebarBackBtn}>
                  <i className="fas fa-chevron-left text-xl cursor-pointer"></i>
                </button>
              )}

              {/* Collapse/Show Sidebar Button */}
              <button
                id="map-sidebar-collapse-btn"
                className="p-2 absolute -right-7 top-[50%] bg-slate-800 border border-gray-700 hover:bg-slate-700"
                onClick={toggleShowMapSidebar}
                disabled={isLoading}
              >
                {isLoading ? (
                  <i className="fas fa-spinner text-md animate-spin"></i>
                ) : (
                  <i className="fas fa-chevron-left text-xl cursor-pointer"></i>
                )}
              </button>

              <div className="h-full flex flex-col justify-between">
                {/* Map Sidebar Header */}
                <div className="w-full h-[10%] p-4 border-b border-gray-700 flex flex-col items-center">
                  <h3 className="w-[80%] text-lg font-semibold text-center text-white">
                    {selectedPole?.title || selectedZone?.title || 'Zone Select'}
                  </h3>
                </div>

                {/* Main Content */}
                <div className="h-[82%]">
                  {isLoading ? (
                    <div className="h-full flex flex-col items-center justify-center">
                      <p className="text-xl font-bold text-white">Loading...</p>
                    </div>
                  ) : (
                    <>
                      {/* All Zones */}
                      {!selectedPole && !selectedZone && (
                        <div className="h-full overflow-y-scroll" style={{scrollbarColor: '#475569 #0f172a'}}>
                          {mbpgData.zones.length === 0 ? (
                            <div className="h-full flex flex-col justify-center">
                              <p className="text-gray-400 font-medium text-lg text-center">No Zones Found</p>
                            </div>
                          ) : (
                            <div>
                              {/* Charts */}
                              <h4 className="text-lg font-semibold px-2 pt-4 text-white">Pole Status</h4>
                              <div id="sidebarPieChart" className="h-[250px] border-b border-gray-700 flex items-center justify-center">
                                <div className="text-center text-gray-400">
                                  <div className="mb-2">
                                    <span className="inline-block w-4 h-4 bg-green-500 rounded mr-2"></span>
                                    Online: {poleStatusData[0].value}
                                  </div>
                                  <div>
                                    <span className="inline-block w-4 h-4 bg-red-500 rounded mr-2"></span>
                                    Offline: {poleStatusData[1].value}
                                  </div>
                                </div>
                              </div>

                              {/* Zone List */}
                              {mbpgData.zones.map((zoneObj) => (
                                <div
                                  key={zoneObj.id}
                                  className="flex flex-row gap-2 p-2 border-b border-gray-700 h-[120px] hover:bg-gray-600 cursor-pointer"
                                  onClick={() => handleSelectZone(zoneObj.id)}
                                >
                                  <div className="w-full flex flex-col items-start">
                                    <p className="text-gray-400 text-sm font-semibold">ZONE</p>
                                    <h4 className="text-lg font-medium mb-1 text-white">{zoneObj.title}</h4>
                                    <p className="text-gray-400 text-sm">{zoneObj.poles.length} Poles</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* All Poles */}
                      {!selectedPole && selectedZone && (
                        <div className="h-full overflow-y-scroll" style={{scrollbarColor: '#475569 #0f172a'}}>
                          {selectedZone.poles.length === 0 ? (
                            <div className="h-full flex flex-col justify-center">
                              <p className="text-gray-400 font-medium text-lg text-center">No Poles Found</p>
                            </div>
                          ) : (
                            <div>
                              {selectedZone.poles.map((pole) => (
                                <div
                                  key={pole.id}
                                  className="flex flex-row gap-2 p-2 border-b border-gray-700 h-[120px] hover:bg-gray-600 cursor-pointer"
                                  onClick={() => displayPoleFunction(pole)}
                                >
                                  <div
                                    onClick={() => navigateToCoordinate(pole.latitude, pole.longitude)}
                                    className="w-full flex flex-row justify-between items-center cursor-pointer"
                                  >
                                    <div>
                                      <p className="text-gray-400 text-xs font-semibold">POLE</p>
                                      <h4 className="text-lg font-medium mb-1 text-white flex items-center">
                                        {pole.title}
                                        {pole.status === 'offline' && (
                                          <i className="bi bi-exclamation-triangle-fill cursor-pointer animate-bounce px-2 text-red-400"></i>
                                        )}
                                      </h4>
                                      <p className="text-gray-400 text-sm">
                                        {pole.sensors} Sensors (
                                        <span className="text-green-500">
                                          {pole.onlineSensors === pole.sensors ? 'All' : pole.onlineSensors} online
                                        </span>
                                        {pole.sensors - pole.onlineSensors > 0 && (
                                          <>
                                            , <span className="text-red-500">{pole.sensors - pole.onlineSensors} offline</span>
                                          </>
                                        )}
                                        )
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Selected Pole Details */}
                      {selectedPole && (
                        <div className="h-full overflow-y-scroll" style={{scrollbarColor: '#475569 #0f172a'}}>
                          {/* Simple stats */}
                          {(showApiChartTab || showPhChartTab) && (
                            <div className="h-[30%] mb-14">
                              {/* Chart Tab */}
                              <div className="border-b border-gray-700">
                                <ul className="flex flex-wrap -mb-px text-sm font-medium text-center" id="sidebar-chart-tab" role="tablist">
                                  {showApiChartTab && (
                                    <li className="me-2" role="presentation">
                                      <button
                                        className={`inline-block p-4 rounded-t-lg ${activeTab === 'api' ? 'border-b-2 border-blue-800 text-white' : 'hover:border-b-2 hover:border-gray-300 hover:text-gray-300 text-gray-400'}`}
                                        onClick={() => setActiveTab('api')}
                                        type="button"
                                        role="tab"
                                        aria-controls="api"
                                        aria-selected={activeTab === 'api'}
                                      >
                                        API Data
                                      </button>
                                    </li>
                                  )}
                                  {showPhChartTab && (
                                    <li className="me-2" role="presentation">
                                      <button
                                        className={`inline-block p-4 rounded-t-lg ${activeTab === 'ph' ? 'border-b-2 border-blue-800 text-white' : 'hover:border-b-2 hover:border-gray-300 hover:text-gray-300 text-gray-400'}`}
                                        onClick={() => setActiveTab('ph')}
                                        type="button"
                                        role="tab"
                                        aria-controls="ph"
                                        aria-selected={activeTab === 'ph'}
                                      >
                                        PH Data
                                      </button>
                                    </li>
                                  )}
                                </ul>
                              </div>
                              <div id="sidebar-chart-tab-content">
                                {showApiChartTab && activeTab === 'api' && (
                                  <div role="tabpanel" aria-labelledby="api-tab">
                                    <div id="sidebar-api-chart" className="h-full p-4">
                                      <div className="text-center text-gray-400">API Chart data would be displayed here</div>
                                    </div>
                                  </div>
                                )}
                                {showPhChartTab && activeTab === 'ph' && (
                                  <div role="tabpanel" aria-labelledby="ph-tab">
                                    <div id="sidebar-ph-chart" className="h-full p-4">
                                      <div className="text-center text-gray-400">pH Chart data would be displayed here</div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Location */}
                          <div className="max-h-[40%] mb-4">
                            <h3 className="text-gray-100 font-semibold text-lg p-2">Details</h3>
                            <dl className="p-2 space-y-4 text-sm text-gray-300">
                              <div className="flex gap-x-4">
                                <dt className="flex-none">
                                  <span className="sr-only">Company</span>
                                  <svg className="h-6 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4 12V9C4 8.44771 4.44772 8 5 8H9M4 12V17C4 17.5523 4.44772 18 5 18H19C19.5523 18 20 17.5523 20 17V12M4 12L11 13H13L20 12M20 12V9C20 8.44771 19.5523 8 19 8H15M9 8V7C9 6.44772 9.44772 6 10 6H14C14.5523 6 15 6.44772 15 7V8M9 8H15M11 14.5H13" stroke="#9ca3af" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </dt>
                                <dd>{selectedPole.company || '-'}</dd>
                              </div>
                              <div className="flex gap-x-4">
                                <dt className="flex-none">
                                  <span className="sr-only">Contact</span>
                                  <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16.1007 13.359L15.5719 12.8272H15.5719L16.1007 13.359ZM16.5562 12.9062L17.085 13.438H17.085L16.5562 12.9062ZM18.9728 12.5894L18.6146 13.2483L18.9728 12.5894ZM20.8833 13.628L20.5251 14.2869L20.8833 13.628ZM21.4217 16.883L21.9505 17.4148L21.4217 16.883ZM20.0011 18.2954L19.4723 17.7636L20.0011 18.2954ZM18.6763 18.9651L18.7459 19.7119H18.7459L18.6763 18.9651ZM8.81536 14.7266L9.34418 14.1947L8.81536 14.7266ZM4.00289 5.74561L3.2541 5.78816L3.2541 5.78816L4.00289 5.74561ZM10.4775 7.19738L11.0063 7.72922H11.0063L10.4775 7.19738ZM10.6342 4.54348L11.2346 4.09401L10.6342 4.54348ZM9.37326 2.85908L8.77286 3.30855V3.30855L9.37326 2.85908ZM6.26145 2.57483L6.79027 3.10667H6.79027L6.26145 2.57483ZM4.69185 4.13552L4.16303 3.60368H4.16303L4.69185 4.13552ZM12.0631 11.4972L12.5919 10.9654L12.0631 11.4972ZM16.6295 13.8909L17.085 13.438L16.0273 12.3743L15.5719 12.8272L16.6295 13.8909ZM18.6146 13.2483L20.5251 14.2869L21.2415 12.9691L19.331 11.9305L18.6146 13.2483ZM20.8929 16.3511L19.4723 17.7636L20.5299 18.8273L21.9505 17.4148L20.8929 16.3511ZM18.6067 18.2184C17.1568 18.3535 13.4056 18.2331 9.34418 14.1947L8.28654 15.2584C12.7186 19.6653 16.9369 19.8805 18.7459 19.7119L18.6067 18.2184ZM9.34418 14.1947C5.4728 10.3453 4.83151 7.10765 4.75168 5.70305L3.2541 5.78816C3.35456 7.55599 4.14863 11.144 8.28654 15.2584L9.34418 14.1947ZM10.7195 8.01441L11.0063 7.72922L9.9487 6.66555L9.66189 6.95073L10.7195 8.01441ZM11.2346 4.09401L9.97365 2.40961L8.77286 3.30855L10.0338 4.99296L11.2346 4.09401ZM5.73263 2.04299L4.16303 3.60368L5.22067 4.66736L6.79027 3.10667L5.73263 2.04299ZM10.1907 7.48257C9.66189 6.95073 9.66117 6.95144 9.66045 6.95216C9.66021 6.9524 9.65949 6.95313 9.659 6.95362C9.65802 6.95461 9.65702 6.95561 9.65601 6.95664C9.65398 6.95871 9.65188 6.96086 9.64972 6.9631C9.64539 6.96759 9.64081 6.97245 9.63599 6.97769C9.62634 6.98816 9.61575 7.00014 9.60441 7.01367C9.58174 7.04072 9.55605 7.07403 9.52905 7.11388C9.47492 7.19377 9.41594 7.2994 9.36589 7.43224C9.26376 7.70329 9.20901 8.0606 9.27765 8.50305C9.41189 9.36833 10.0078 10.5113 11.5343 12.0291L12.5919 10.9654C11.1634 9.54499 10.8231 8.68059 10.7599 8.27309C10.7298 8.07916 10.761 7.98371 10.7696 7.96111C10.7748 7.94713 10.7773 7.9457 10.7709 7.95525C10.7677 7.95992 10.7624 7.96723 10.7541 7.97708C10.75 7.98201 10.7451 7.98759 10.7394 7.99381C10.7365 7.99692 10.7335 8.00019 10.7301 8.00362C10.7285 8.00534 10.7268 8.00709 10.725 8.00889C10.7241 8.00979 10.7232 8.0107 10.7223 8.01162C10.7219 8.01208 10.7212 8.01278 10.7209 8.01301C10.7202 8.01371 10.7195 8.01441 10.1907 7.48257ZM11.5343 12.0291C13.0613 13.5474 14.2096 14.1383 15.0763 14.2713C15.5192 14.3392 15.8763 14.285 16.1472 14.1841C16.28 14.1346 16.3858 14.0763 16.4658 14.0227C16.5058 13.9959 16.5392 13.9704 16.5663 13.9479C16.5799 13.9367 16.5919 13.9262 16.6024 13.9166C16.6077 13.9118 16.6126 13.9073 16.6171 13.903C16.6194 13.9008 16.6215 13.8987 16.6236 13.8967C16.6246 13.8957 16.6256 13.8947 16.6266 13.8937C16.6271 13.8932 16.6279 13.8925 16.6281 13.8923C16.6288 13.8916 16.6295 13.8909 16.1007 13.359C15.5719 12.8272 15.5726 12.8265 15.5733 12.8258C15.5735 12.8256 15.5742 12.8249 15.5747 12.8244C15.5756 12.8235 15.5765 12.8226 15.5774 12.8217C15.5793 12.82 15.581 12.8183 15.5827 12.8166C15.5862 12.8133 15.5895 12.8103 15.5926 12.8074C15.5988 12.8018 15.6044 12.7969 15.6094 12.7929C15.6192 12.7847 15.6265 12.7795 15.631 12.7764C15.6403 12.7702 15.6384 12.773 15.6236 12.7785C15.5991 12.7876 15.501 12.8189 15.3038 12.7886C14.8905 12.7253 14.02 12.3853 12.5919 10.9654L11.5343 12.0291ZM9.97365 2.40961C8.95434 1.04802 6.94996 0.83257 5.73263 2.04299L6.79027 3.10667C7.32195 2.578 8.26623 2.63181 8.77286 3.30855L9.97365 2.40961ZM4.75168 5.70305C4.73201 5.35694 4.89075 4.9954 5.22067 4.66736L4.16303 3.60368C3.62571 4.13795 3.20329 4.89425 3.2541 5.78816L4.75168 5.70305ZM19.4723 17.7636C19.1975 18.0369 18.9029 18.1908 18.6067 18.2184L18.7459 19.7119C19.4805 19.6434 20.0824 19.2723 20.5299 18.8273L19.4723 17.7636ZM11.0063 7.72922C11.9908 6.7503 12.064 5.2019 11.2346 4.09401L10.0338 4.99295C10.4373 5.53193 10.3773 6.23938 9.9487 6.66555L11.0063 7.72922ZM20.5251 14.2869C21.3429 14.7315 21.4703 15.7769 20.8929 16.3511L21.9505 17.4148C23.2908 16.0821 22.8775 13.8584 21.2415 12.9691L20.5251 14.2869ZM17.085 13.438C17.469 13.0562 18.0871 12.9616 18.6146 13.2483L19.331 11.9305C18.2474 11.3414 16.9026 11.5041 16.0273 12.3743L17.085 13.438Z" fill="#9ca3af"></path>
                                  </svg>
                                </dt>
                                <dd>{selectedPole.phone || '-'}</dd>
                              </div>
                              <div className="flex gap-x-4">
                                <dt className="flex-none">
                                  <span className="sr-only">Address</span>
                                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                                  </svg>
                                </dt>
                                <dd>{selectedPole.address || '-'}</dd>
                              </div>
                              <div className="flex gap-x-4">
                                <dt className="flex-none">
                                  <span className="sr-only">Coordinates</span>
                                  <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"></path>
                                    <path d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </dt>
                                <dd>{selectedPole.latitude}, {selectedPole.longitude}</dd>
                              </div>
                            </dl>
                          </div>

                          {/* Sensor List */}
                          <div className="h-[40%]">
                            <h3 className="text-gray-100 font-semibold text-lg p-2">
                              Sensors {selectedPole.sensors > 0 ? `(${selectedPole.sensors})` : ''}
                            </h3>
                            <div>
                              {selectedPole.sensors === 0 ? (
                                <div className="h-full flex justify-center items-center">
                                  <p className="text-gray-400 font-medium text-lg text-center">No Sensors Found</p>
                                </div>
                              ) : (
                                <div className="h-full">
                                  {Array.from({ length: selectedPole.sensors }, (_, i) => {
                                    const isAlive = i < selectedPole.onlineSensors
                                    return (
                                      <div key={i} className="flex flex-row gap-2 p-4 border-b border-gray-700 hover:bg-gray-600">
                                        <div className="w-full flex flex-row justify-between items-center">
                                          <div>
                                            <h4 className="text-md font-medium mb-1 text-white">Air Quality Sensor {i + 1}</h4>
                                            {selectedPole.lastSeenAlive && (
                                              <p className="text-gray-400 text-xs">
                                                Last seen at {formatLastSeen(selectedPole.lastSeenAlive)}
                                              </p>
                                            )}
                                          </div>
                                          <span className={`text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm ${
                                            isAlive
                                              ? 'bg-green-900 text-green-300'
                                              : 'bg-red-900 text-red-300'
                                          }`}>
                                            <span className={`inline-flex items-center justify-center w-2 h-2 me-1 text-xs font-semibold rounded-full ${
                                              isAlive
                                                ? 'text-green-800 bg-green-200'
                                                : 'text-red-800 bg-red-200'
                                            }`}></span>
                                            {isAlive ? 'Online' : 'Offline'}
                                          </span>
                                        </div>
                                      </div>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Map Sidebar Footer */}
                <div className="h-[8%] border-t border-gray-700 p-4 flex items-row justify-between bg-slate-800">
                  <button
                    onClick={toggleMapTheme}
                    type="button"
                    className="border focus:ring-4 focus:outline-none font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center border-gray-500 text-gray-500 hover:text-white focus:ring-gray-800 hover:bg-gray-500"
                  >
                    {mapTheme === 'light' ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0,0,256,256">
                        <g fill="#ffffff" fillRule="nonzero" stroke="none" strokeWidth="1" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10" strokeDasharray="" strokeDashoffset="0" fontFamily="none" fontWeight="none" fontSize="none" style={{mixBlendMode: 'normal'}}>
                          <g transform="scale(5.12,5.12)">
                            <path d="M24.90625,3.96875c-0.04297,0.00781 -0.08594,0.01953 -0.125,0.03125c-0.46484,0.10547 -0.79297,0.52344 -0.78125,1v6c-0.00391,0.35938 0.18359,0.69531 0.49609,0.87891c0.3125,0.17969 0.69531,0.17969 1.00781,0c0.3125,-0.18359 0.5,-0.51953 0.49609,-0.87891v-6c0.01172,-0.28906 -0.10547,-0.56641 -0.3125,-0.76172c-0.21094,-0.19922 -0.49609,-0.29687 -0.78125,-0.26953zM10.65625,9.84375c-0.375,0.06641 -0.67578,0.33984 -0.78125,0.70313c-0.10547,0.36719 0.00391,0.75781 0.28125,1.01563l4.25,4.25c0.24219,0.29688 0.62891,0.43359 1.00391,0.34766c0.37109,-0.08594 0.66406,-0.37891 0.75,-0.75c0.08594,-0.375 -0.05078,-0.76172 -0.34766,-1.00391l-4.25,-4.25c-0.20703,-0.22266 -0.50781,-0.33594 -0.8125,-0.3125c-0.03125,0 -0.0625,0 -0.09375,0zM39.03125,9.84375c-0.22656,0.03125 -0.4375,0.14453 -0.59375,0.3125l-4.25,4.25c-0.29687,0.24219 -0.43359,0.62891 -0.34766,1.00391c0.08594,0.37109 0.37891,0.66406 0.75,0.75c0.375,0.08594 0.76172,-0.05078 1.00391,-0.34766l4.25,-4.25c0.3125,-0.29687 0.40234,-0.76172 0.21875,-1.15234c-0.1875,-0.39453 -0.60156,-0.62109 -1.03125,-0.56641zM24.90625,15c-0.03125,0.00781 -0.0625,0.01953 -0.09375,0.03125c-0.0625,0.00391 -0.125,0.01563 -0.1875,0.03125c-0.01172,0.01172 -0.01953,0.01953 -0.03125,0.03125c-5.30469,0.22656 -9.59375,4.54688 -9.59375,9.90625c0,5.50391 4.49609,10 10,10c5.50391,0 10,-4.49609 10,-10c0,-5.33984 -4.25391,-9.64453 -9.53125,-9.90625c-0.03516,0 -0.05859,-0.03125 -0.09375,-0.03125c-0.10156,-0.03906 -0.20703,-0.05859 -0.3125,-0.0625c-0.01953,0 -0.04297,0 -0.0625,0c-0.03125,0 -0.0625,0 -0.09375,0zM24.9375,17c0.01953,0 0.04297,0 0.0625,0c0.03125,0 0.0625,0 0.09375,0c4.375,0.05078 7.90625,3.61328 7.90625,8c0,4.42188 -3.57812,8 -8,8c-4.41797,0 -8,-3.57812 -8,-8c0,-4.39844 3.54688,-7.96484 7.9375,-8zM4.71875,24c-0.55078,0.07813 -0.9375,0.58984 -0.85937,1.14063c0.07813,0.55078 0.58984,0.9375 1.14063,0.85938h6c0.35938,0.00391 0.69531,-0.18359 0.87891,-0.49609c0.17969,-0.3125 0.17969,-0.69531 0,-1.00781c-0.18359,-0.3125 -0.51953,-0.5 -0.87891,-0.49609h-6c-0.03125,0 -0.0625,0 -0.09375,0c-0.03125,0 -0.0625,0 -0.09375,0c-0.03125,0 -0.0625,0 -0.09375,0zM38.71875,24c-0.55078,0.07813 -0.9375,0.58984 -0.85937,1.14063c0.07813,0.55078 0.58984,0.9375 1.14063,0.85938h6c0.35938,0.00391 0.69531,-0.18359 0.87891,-0.49609c0.17969,-0.3125 0.17969,-0.69531 0,-1.00781c-0.18359,-0.3125 -0.51953,-0.5 -0.87891,-0.49609h-6c-0.03125,0 -0.0625,0 -0.09375,0c-0.03125,0 -0.0625,0 -0.09375,0c-0.03125,0 -0.0625,0 -0.09375,0zM15,33.875c-0.22656,0.03125 -0.4375,0.14453 -0.59375,0.3125l-4.25,4.25c-0.29687,0.24219 -0.43359,0.62891 -0.34766,1.00391c0.08594,0.37109 0.37891,0.66406 0.75,0.75c0.375,0.08594 0.76172,-0.05078 1.00391,-0.34766l4.25,-4.25c0.29688,-0.28516 0.38672,-0.72656 0.22656,-1.10547c-0.15625,-0.37891 -0.53516,-0.62109 -0.94531,-0.61328c-0.03125,0 -0.0625,0 -0.09375,0zM34.6875,33.875c-0.375,0.06641 -0.67578,0.33984 -0.78125,0.70313c-0.10547,0.36719 0.00391,0.75781 0.28125,1.01563l4.25,4.25c0.24219,0.29688 0.62891,0.43359 1.00391,0.34766c0.37109,-0.08594 0.66406,-0.37891 0.75,-0.75c0.08594,-0.375 -0.05078,-0.76172 -0.34766,-1.00391l-4.25,-4.25c-0.1875,-0.19922 -0.44531,-0.30859 -0.71875,-0.3125c-0.03125,0 -0.0625,0 -0.09375,0c-0.03125,0 -0.0625,0 -0.09375,0zM24.90625,37.96875c-0.04297,0.00781 -0.08594,0.01953 -0.125,0.03125c-0.46484,0.10547 -0.79297,0.52344 -0.78125,1v6c-0.00391,0.35938 0.18359,0.69531 0.49609,0.87891c0.3125,0.17969 0.69531,0.17969 1.00781,0c0.3125,-0.18359 0.5,-0.51953 0.49609,-0.87891v-6c0.01172,-0.28906 -0.10547,-0.56641 -0.3125,-0.76172c-0.21094,-0.19922 -0.49609,-0.29687 -0.78125,-0.26953z"></path>
                          </g>
                        </g>
                      </svg>
                    ) : (
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#d1d5db">
                        <path d="M13 6V3M18.5 12V7M14.5 4.5H11.5M21 9.5H16M15.5548 16.8151C16.7829 16.8151 17.9493 16.5506 19 16.0754C17.6867 18.9794 14.7642 21 11.3698 21C6.74731 21 3 17.2527 3 12.6302C3 9.23576 5.02061 6.31331 7.92462 5C7.44944 6.05072 7.18492 7.21708 7.18492 8.44523C7.18492 13.0678 10.9322 16.8151 15.5548 16.8151Z" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    )}
                    <span className="sr-only">Icon description</span>
                  </button>
                  {selectedPole && (
                    <button
                      type="button"
                      onClick={() => navigateToDashboard(selectedPole.id)}
                      className="border focus:outline-none focus:ring-4 font-medium rounded-lg text-sm px-2.5 bg-gray-800 text-gray-200 border-gray-500 hover:bg-gray-700 hover:border-gray-600 focus:ring-gray-700"
                    >
                      View Dashboard
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Map Search */}
          <div className="absolute top-0 right-0 p-4 h-24 z-20">
            <div id="searchWrapper" className="relative">
              <div className="flex flex-col gap-1 mb-2">
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    value={searchQuery}
                    placeholder="Search poles..."
                    autoComplete="off"
                    className="flex-grow p-2 border border-gray-500 bg-slate-800 rounded text-gray-100"
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      onSearchInput()
                    }}
                    aria-controls="searchResults"
                    aria-expanded={showSearchResults}
                    role="combobox"
                  />
                  {showReturnButton && (
                    <button
                      id="returnButton"
                      className="absolute pr-2 py-3 right-0 text-sm text-gray-200 rounded cursor-pointer hover:text-gray-100"
                      onClick={resetMapView}
                    >
                      ❌
                    </button>
                  )}
                </div>

                {showSearchResults && (
                  <div
                    id="searchResults"
                    role="listbox"
                    tabIndex={0}
                    className="w-full border border-gray-700 rounded shadow-md max-h-52 overflow-y-auto bg-slate-800"
                    style={{zIndex: 1000}}
                  >
                    {filteredMapPoints.map((result) => (
                      <div
                        key={result.title}
                        className="p-2 hover:bg-slate-700 cursor-pointer text-white"
                        onClick={() => handleSelection(result)}
                      >
                        {result.title}
                      </div>
                    ))}
                    {filteredMapPoints.length === 0 && (
                      <div className="p-2 text-gray-300 bg-slate-800">No results found</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Notifications Section */}
        <div className="flex flex-col gap-2 h-full">
          {/* API Chart */}
          <div className="text-white shadow-xl rounded-lg bg-slate-800 p-2 flex flex-col basis-1/3">
            {/* Header */}
            <div className="flex items-center justify-between p-3 rounded-lg h-[10%] mb-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">API Chart</h2>
                <div className="relative group flex items-center">
                  <i className="bi bi-question-circle text-base text-gray-400 cursor-pointer"></i>
                  {/* Tooltip (Only API Range Info) */}
                  <div className="absolute top-2 -left-8 mt-2 w-56 p-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-10">
                    <p className="font-semibold">Air API Range:</p>
                    <table className="text-white">
                      <tbody>
                        <tr>
                          <td>0 - 50</td>
                          <td>:</td>
                          <td className="text-sky-300">Good</td>
                        </tr>
                        <tr>
                          <td>50 - 100</td>
                          <td>:</td>
                          <td className="text-green-300">Moderate</td>
                        </tr>
                        <tr>
                          <td>100 - 200</td>
                          <td>:</td>
                          <td className="text-yellow-300">Unhealthy</td>
                        </tr>
                        <tr>
                          <td>200 - 300</td>
                          <td>:</td>
                          <td className="text-orange-300">Very Unhealthy</td>
                        </tr>
                        <tr>
                          <td>300 - 500</td>
                          <td>:</td>
                          <td className="text-red-300">Hazardous</td>
                        </tr>
                        <tr>
                          <td colSpan={3} className="text-xs">
                            ** The API is calculated based on the Malaysian Ambient Air Quality Standard (MAAQS) following WHO guidelines.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <button>
                <i className="bi bi-wind text-lg text-white"></i>
              </button>
            </div>

            {/* Chart Section */}
            <div className="flex-grow w-full h-full relative">
              {/* No Data State for API Chart */}
              {(!selectedPole || !hasAirSensor) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-700 bg-opacity-50 rounded-lg">
                  <div className="text-center">
                    <svg className="h-10 w-10 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                    <p className="text-gray-300 font-medium">No Air Quality Data</p>
                    <p className="text-gray-400 text-sm mt-1">
                      {!selectedPole ? 'Select a smart pole from the map' : 'No air quality sensor available'}
                    </p>
                  </div>
                </div>
              )}

              {/* API Chart Container */}
              {selectedPole && hasAirSensor && (
                <div
                  className="w-full h-full"
                  id="apiChartDiv"
                  onClick={() => handleOpenZoneChartModal('api')}
                ></div>
              )}
            </div>
          </div>

          {/* pH Chart */}
          <div className="text-white shadow-xl rounded-lg bg-slate-800 p-2 flex flex-col basis-1/3">
            {/* Header */}
            <div className="flex items-center justify-between p-3 rounded-lg h-[10%] mb-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">pH Chart</h2>
                <div className="relative group flex items-center">
                  <i className="bi bi-question-circle text-base text-gray-400 cursor-pointer"></i>
                  {/* Tooltip (Only pH Range Info) */}
                  <div className="absolute top-2 -left-8 mt-2 w-48 p-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-10">
                    <p className="font-semibold">pH Range:</p>
                    <table className="text-white">
                      <tbody>
                        <tr>
                          <td>0 - 6.5</td>
                          <td>:</td>
                          <td className="text-red-300">Acidic</td>
                        </tr>
                        <tr>
                          <td>6.5 - 7.5</td>
                          <td>:</td>
                          <td className="text-green-300">Normal</td>
                        </tr>
                        <tr>
                          <td>7.5 - 14</td>
                          <td>:</td>
                          <td className="text-red-300">Alkaline</td>
                        </tr>
                        <tr>
                          <td colSpan={3} className="text-xs">
                            ** The pH level is monitored based on the National Water Quality Standards (NWQS) for Malaysia, referring to Class IIA and IIB.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <button>
                <i className="bi bi-thermometer text-lg text-white"></i>
              </button>
            </div>

            {/* Chart Section */}
            <div className="flex-grow w-full h-full relative">
              {/* No Data State for pH Chart */}
              {(!selectedPole || !hasPhSensor) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-700 bg-opacity-50 rounded-lg">
                  <div className="text-center">
                    <svg className="h-10 w-10 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                    </svg>
                    <p className="text-gray-300 font-medium">No pH Data</p>
                    <p className="text-gray-400 text-sm mt-1">
                      {!selectedPole ? 'Select a smart pole from the map' : 'No pH sensor available'}
                    </p>
                  </div>
                </div>
              )}

              {/* pH Chart Container */}
              {selectedPole && hasPhSensor && (
                <div
                  className="w-full h-full"
                  id="phChartDiv"
                  onClick={() => handleOpenZoneChartModal('ph')}
                ></div>
              )}
            </div>
          </div>

          {/* Notification Area */}
          <div className="p-4 shadow-xl rounded-lg bg-slate-800 basis-1/3">
            <div id="notificationLog" className="flex-grow overflow-y-hidden overflow-x-hidden">
              <div className="flex justify-between mb-2 rounded-lg">
                <h3 className="m-0 text-white text-lg font-semibold">Notification Log</h3>
                <div className="flex items-center">
                  {/* Notification Bell */}
                  <div className="relative inline-block cursor-pointer" onClick={navigateToAlarmLog}>
                    <i className="bi bi-bell text-white text-base animate-bounce"></i>
                    {notificationCount > 0 && (
                      <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold py-0.5 rounded-full animate-pulse shadow-md">
                        {/* notification count would go here */}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div id="notificationContainer" className="overflow-y-auto h-[300px]" style={{scrollbarColor: '#475569 #0f172a'}}>
                {notificationCount > 0 ? (
                  mbpgData.notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="notification-item flex items-start p-2 mb-2 mt-2 border-l-4 border-gray-600 bg-black bg-opacity-70 rounded-sm"
                      data-id={notification.id}
                      data-entity-id={notification.entityId}
                    >
                      <div className="mr-2 min-w-[25px] text-center">{notification.icon}</div>
                      <div className="flex-grow">
                        <div className="text-sm cursor-pointer text-white">{notification.message}</div>
                        <div className="text-xs text-gray-500 mt-1">{notification.time}</div>
                      </div>
                    </div>
                  ))
                ) : loadingNotifications ? (
                  <div className="p-3 text-center text-gray-400 italic text-sm">
                    Loading notifications...
                  </div>
                ) : (
                  <div className="p-3 text-center text-gray-400 italic text-sm">
                    No notifications available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone Chart Modal */}
      {showZoneChartModal && (
        <div
          onClick={handleCloseZoneChartModal}
          id="zoneChartModal"
          tabIndex={-1}
          className="fixed z-50 bg-gray-900/80 overflow-y-auto overflow-x-hidden top-0 right-0 left-0 bottom-0 flex justify-center items-center w-full h-full"
        >
          <div
            className="relative p-4 w-full max-w-3xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal content */}
            <div className="relative rounded-lg shadow-sm bg-gray-700">
              {/* Modal header */}
              <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t border-gray-600">
                <h3 className="text-xl font-semibold text-white">
                  {zoneChartMode === 'api' ? 'Zone API' : 'Zone pH'}
                </h3>
                <button
                  onClick={handleCloseZoneChartModal}
                  type="button"
                  className="text-gray-400 bg-transparent rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center hover:bg-gray-600 hover:text-white"
                >
                  <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>

              {/* Modal body */}
              <div className="p-4 md:p-5 space-y-4">
                <div className="flex flex-col justify-center items-center">
                  <div className="text-center text-gray-400 p-8">
                    {zoneChartMode === 'api' ? 'Zone API Chart would be displayed here' : 'Zone pH Chart would be displayed here'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
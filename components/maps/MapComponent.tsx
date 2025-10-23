import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface Location {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: 'online' | 'offline';
  temperature: number;
}

interface MapComponentProps {
  locations: Location[];
  title?: string;
  description?: string;
}

export default function MapComponent({
  locations,
  title = "Device Locations",
  description = "Simplified view of IoT device locations"
}: MapComponentProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
      <div className="relative bg-gradient-to-br from-blue-100 to-emerald-100 dark:from-muted/50 dark:to-muted rounded-lg h-64 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#grid)" className="text-gray-400" />
          </svg>
        </div>

        {locations.map((location) => (
          <div
            key={location.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{
              left: `${((location.lng + 74.1) / 0.4) * 100}%`,
              top: `${((40.8 - location.lat) / 0.1) * 100}%`,
            }}
          >
            <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg transition-all duration-200 group-hover:scale-125 ${
              location.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
            }`}></div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
              <div className="font-medium">{location.name}</div>
              <div className="text-xs text-gray-300">
                Status: {location.status} | Temp: {location.temperature}°C
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {locations.map((location) => (
          <div key={location.id} className="flex items-center space-x-2 text-sm">
            <div className={`w-3 h-3 rounded-full ${
              location.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
            }`}></div>
            <span className="text-muted-foreground">{location.name}</span>
            <span className="text-muted-foreground/70">({location.temperature}°C)</span>
          </div>
        ))}
        </div>
      </CardContent>
    </Card>
  );
}
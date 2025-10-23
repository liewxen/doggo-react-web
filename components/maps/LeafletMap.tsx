'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);


interface Location {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: 'online' | 'offline';
  temperature: number;
}

interface LeafletMapProps {
  locations: Location[];
  title?: string;
  description?: string;
}

export default function LeafletMap({
  locations,
  title = "Interactive Device Map",
  description = "Click and drag to explore IoT device locations"
}: LeafletMapProps) {
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState<typeof import('leaflet') | null>(null);

  useEffect(() => {
    setIsClient(true);
    // Dynamically import Leaflet
    import('leaflet').then((leaflet) => {
      setL(leaflet.default);

      // Fix default marker icons
      delete (leaflet.default.Icon.Default.prototype as unknown as { _getIconUrl?: () => void })._getIconUrl;
      leaflet.default.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });
    });
  }, []);

  // Create custom marker icons
  const createCustomIcon = (status: 'online' | 'offline') => {
    if (!L || !L.divIcon) return null;

    try {
      const color = status === 'online' ? '#10b981' : '#ef4444';
      const svgIcon = `
        <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.5 0C5.596 0 0 5.596 0 12.5c0 8.5 12.5 28.5 12.5 28.5S25 21 25 12.5C25 5.596 19.404 0 12.5 0z" fill="${color}" stroke="white" stroke-width="2"/>
          <circle cx="12.5" cy="12.5" r="6" fill="white"/>
          <circle cx="12.5" cy="12.5" r="3" fill="${color}"/>
        </svg>
      `;

      return L.divIcon({
        html: svgIcon,
        className: 'custom-marker',
        iconSize: [25, 41],
        iconAnchor: [12.5, 41],
        popupAnchor: [0, -41],
      });
    } catch (error) {
      console.warn('Error creating custom icon:', error);
      return null;
    }
  };

  // Function to handle location list item clicks
  const handleLocationClick = (location: Location) => {
    // For now, just highlight the location in the list
    // Map interaction will be handled by clicking on markers directly
    console.log('Location clicked:', location.name);
  };

  if (!isClient) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full h-80 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-muted-foreground">Loading map...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      {/* <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent> */}
        <div className="w-full h-80 rounded-lg overflow-hidden">
          <MapContainer
            center={[40.7128, -74.0060]}
            zoom={11}
            style={{ height: '100%', width: '100%' }}
            className="leaflet-container"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {L && locations.map((location) => {
              const customIcon = createCustomIcon(location.status);
              if (!customIcon) return null;

              return (
                <Marker
                  key={location.id}
                  position={[location.lat, location.lng]}
                  icon={customIcon}
                >
                  <Popup>
                    <div className="p-3 min-w-[200px]">
                      <h3 className="font-semibold text-sm text-white mb-2">{location.name}</h3>
                      <p className="text-xs text-gray-200 mb-1">
                        Status: <span className={location.status === 'online' ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>
                          {location.status}
                        </span>
                      </p>
                      <p className="text-xs text-gray-200 mb-1">
                        Temperature: <span className="text-white font-medium">{location.temperature}°C</span>
                      </p>
                      <p className="text-xs text-gray-300">
                        Coordinates: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        {/* Location list */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => handleLocationClick(location)}
              className="flex items-center space-x-2 text-sm p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer text-left"
            >
              <div className={`w-3 h-3 rounded-full ${
                location.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
              }`}></div>
              <span className="text-muted-foreground">{location.name}</span>
              <span className="text-muted-foreground/70">({location.temperature}°C)</span>
            </button>
          ))}
        </div>
      {/* </CardContent> */}
    </Card>
  );
}

// CSS for leaflet in dark mode
export const leafletStyles = `
  .leaflet-container {
    background: hsl(var(--muted));
  }
  .leaflet-control-attribution {
    background: hsl(var(--card)) !important;
    color: hsl(var(--muted-foreground)) !important;
  }
  .leaflet-control-zoom a {
    background: hsl(var(--card)) !important;
    color: hsl(var(--foreground)) !important;
    border: 1px solid hsl(var(--border)) !important;
  }
  .leaflet-control-zoom a:hover {
    background: hsl(var(--muted)) !important;
  }
  .leaflet-popup-content-wrapper {
    background: hsl(var(--card)) !important;
    color: hsl(var(--foreground)) !important;
    border: 1px solid hsl(var(--border)) !important;
  }
  .leaflet-popup-tip {
    background: hsl(var(--card)) !important;
    border: 1px solid hsl(var(--border)) !important;
  }
  .custom-marker {
    filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.3));
  }
`;
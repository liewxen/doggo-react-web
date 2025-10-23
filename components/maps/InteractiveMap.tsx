'use client';

import { useState, useRef } from 'react';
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

interface InteractiveMapProps {
  locations: Location[];
  title?: string;
  description?: string;
  initialZoom?: number;
  center?: { lat: number; lng: number };
}

export default function InteractiveMap({
  locations,
  title = "Device Locations",
  description = "Interactive map with zoom and pan controls",
  initialZoom = 12,
  center = { lat: 40.7128, lng: -74.0060 } // NYC
}: InteractiveMapProps) {
  const [zoom, setZoom] = useState(initialZoom);
  const [viewCenter, setViewCenter] = useState(center);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredLocation, setHoveredLocation] = useState<number | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Convert lat/lng to screen coordinates
  const latLngToPixel = (lat: number, lng: number) => {
    const scale = Math.pow(2, zoom);
    const worldWidth = 512 * scale;
    const worldHeight = 512 * scale;

    // Web Mercator projection
    const x = (lng + 180) * (worldWidth / 360);
    const latRad = (lat * Math.PI) / 180;
    const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
    const y = worldHeight / 2 - (worldWidth * mercN) / (2 * Math.PI);

    // Offset by view center
    const centerX = (viewCenter.lng + 180) * (worldWidth / 360);
    const centerLatRad = (viewCenter.lat * Math.PI) / 180;
    const centerMercN = Math.log(Math.tan(Math.PI / 4 + centerLatRad / 2));
    const centerY = worldHeight / 2 - (worldWidth * centerMercN) / (2 * Math.PI);

    return {
      x: x - centerX + 400, // 400 is half container width
      y: y - centerY + 200  // 200 is half container height
    };
  };

  // Handle mouse wheel for zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -1 : 1;
    setZoom(prev => Math.max(8, Math.min(18, prev + delta)));
  };

  // Handle mouse drag for pan
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    // Convert pixel movement to lat/lng offset
    const scale = Math.pow(2, zoom);
    const lngOffset = (deltaX * 360) / (512 * scale);
    const latOffset = -(deltaY * 360) / (512 * scale);

    setViewCenter(prev => ({
      lat: Math.max(-85, Math.min(85, prev.lat + latOffset * 0.1)),
      lng: ((prev.lng + lngOffset * 0.1 + 180) % 360) - 180
    }));

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Generate tile URLs for OpenStreetMap
  const getTileUrl = (x: number, y: number, z: number) => {
    return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  };

  // Calculate visible tiles
  const getVisibleTiles = () => {
    const tileSize = 256;
    const numTiles = Math.pow(2, zoom);
    const centerTileX = Math.floor((viewCenter.lng + 180) / 360 * numTiles);
    const centerTileY = Math.floor((1 - Math.log(Math.tan(viewCenter.lat * Math.PI / 180) + 1 / Math.cos(viewCenter.lat * Math.PI / 180)) / Math.PI) / 2 * numTiles);

    const tiles = [];
    for (let x = centerTileX - 2; x <= centerTileX + 2; x++) {
      for (let y = centerTileY - 2; y <= centerTileY + 2; y++) {
        if (x >= 0 && x < numTiles && y >= 0 && y < numTiles) {
          tiles.push({ x, y, z: zoom });
        }
      }
    }
    return tiles;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Zoom: {zoom}</span>
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => setZoom(prev => Math.min(18, prev + 1))}
              className="w-8 h-8 bg-secondary hover:bg-secondary/80 rounded text-sm font-bold"
            >
              +
            </button>
            <button
              onClick={() => setZoom(prev => Math.max(8, prev - 1))}
              className="w-8 h-8 bg-secondary hover:bg-secondary/80 rounded text-sm font-bold"
            >
              -
            </button>
          </div>
        </div>
        </div>
      </CardHeader>
      <CardContent>

      <div
        ref={mapRef}
        className={`relative w-full h-80 bg-muted rounded-lg overflow-hidden select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ userSelect: 'none' }}
      >
        {/* Map tiles layer */}
        <div className="absolute inset-0">
          {getVisibleTiles().map((tile) => {
            const tileSize = 256;

            const centerTileX = Math.floor((viewCenter.lng + 180) / 360 * Math.pow(2, zoom));
            const centerTileY = Math.floor((1 - Math.log(Math.tan(viewCenter.lat * Math.PI / 180) + 1 / Math.cos(viewCenter.lat * Math.PI / 180)) / Math.PI) / 2 * Math.pow(2, zoom));

            const offsetX = (tile.x - centerTileX) * tileSize;
            const offsetY = (tile.y - centerTileY) * tileSize;

            return (
              <img
                key={`${tile.x}-${tile.y}-${tile.z}`}
                src={getTileUrl(tile.x, tile.y, tile.z)}
                alt=""
                className="absolute opacity-90"
                style={{
                  left: 400 + offsetX - tileSize/2,
                  top: 200 + offsetY - tileSize/2,
                  width: tileSize,
                  height: tileSize,
                }}
                onError={(e) => {
                  // Hide broken tiles
                  e.currentTarget.style.display = 'none';
                }}
              />
            );
          })}
        </div>

        {/* Attribution overlay */}
        <div className="absolute bottom-2 right-2 bg-card/80 px-2 py-1 rounded text-xs text-muted-foreground">
          © OpenStreetMap
        </div>

        {/* Location markers */}
        {locations.map((location) => {
          const pixel = latLngToPixel(location.lat, location.lng);
          const isVisible = pixel.x > -50 && pixel.x < 850 && pixel.y > -50 && pixel.y < 450;

          if (!isVisible) return null;

          return (
            <div
              key={location.id}
              className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer group z-10"
              style={{
                left: pixel.x,
                top: pixel.y,
              }}
              onMouseEnter={() => setHoveredLocation(location.id)}
              onMouseLeave={() => setHoveredLocation(null)}
            >
              {/* Pin shadow */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-3 bg-black/20 rounded-full blur-sm"></div>

              {/* Pin */}
              <div className={`relative w-8 h-10 transition-all duration-200 group-hover:scale-110`}>
                <div className={`absolute inset-0 rounded-t-full rounded-bl-full transform rotate-45 ${
                  location.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
                } border-2 border-white shadow-lg`}></div>
                <div className="absolute top-1.5 left-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full ${
                    location.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
                  }`}></div>
                </div>
              </div>

              {/* Tooltip */}
              {hoveredLocation === location.id && (
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-lg z-20">
                  <div className="font-medium">{location.name}</div>
                  <div className="text-xs text-gray-300">
                    Status: {location.status} | Temp: {location.temperature}°C
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Controls info */}
      <div className="mt-4 text-xs text-muted-foreground text-center">
        Scroll to zoom • Drag to pan • Hover pins for details
      </div>

      {/* Location list */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {locations.map((location) => (
          <div
            key={location.id}
            className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-muted/50 p-2 rounded"
            onClick={() => {
              setViewCenter({ lat: location.lat, lng: location.lng });
              setZoom(15);
            }}
          >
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
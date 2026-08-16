import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Flame, Droplets, Car, Cloud, Skull, MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cn } from '@/lib/utils';

// Define cities with their coordinates
const CITIES = [
  { id: 'pune', name: 'pune', lat: 18.5204, lng: 73.8567, zoom: 13 },
  { id: 'mumbai', name: 'mumbai', lat: 19.0760, lng: 72.8777, zoom: 12 },
  { id: 'ny', name: 'new york', lat: 40.7128, lng: -74.0060, zoom: 12 },
  { id: 'london', name: 'london', lat: 51.5074, lng: -0.1278, zoom: 12 },
];

const incidents = [
  // Pune Incidents
  { id: 1, cityId: 'pune', lat: 18.5204, lng: 73.8567, type: 'traffic', title: 'fc road is jammed rn' },
  { id: 2, cityId: 'pune', lat: 18.5300, lng: 73.8400, type: 'weather', title: 'crazy rain, flooding near sb road' },
  { id: 3, cityId: 'pune', lat: 18.5100, lng: 73.8600, type: 'fire', title: 'camp area something burning' },
  // Mumbai Incidents
  { id: 4, cityId: 'mumbai', lat: 19.0760, lng: 72.8777, type: 'traffic', title: 'local train delayed again' },
  { id: 5, cityId: 'mumbai', lat: 19.0890, lng: 72.8258, type: 'flood', title: 'waterlogging at juhu' },
  // NY Incidents
  { id: 6, cityId: 'ny', lat: 40.7128, lng: -74.0060, type: 'fire', title: 'downtown is cooking' },
  { id: 7, cityId: 'ny', lat: 40.7306, lng: -73.9866, type: 'traffic', title: 'i-95 is a parking lot' },
  // London Incidents
  { id: 8, cityId: 'london', lat: 51.5074, lng: -0.1278, type: 'weather', title: 'gloomy and pouring' }
];

const typeConfig: Record<string, { icon: React.FC<any>, bg: string }> = {
  fire:    { icon: Flame,    bg: 'bg-red-500' },
  flood:   { icon: Droplets, bg: 'bg-blue-500' },
  traffic: { icon: Car,      bg: 'bg-purple-500' },
  weather: { icon: Cloud,    bg: 'bg-blue-400' },
  default: { icon: Skull,    bg: 'bg-yellow-400' },
};

const createCustomIcon = (type: string) => {
  const config = typeConfig[type] || typeConfig.default;
  const Icon = config.icon;
  
  const iconMarkup = renderToStaticMarkup(
    <div className={`w-10 h-10 ${config.bg} border-4 border-black flex items-center justify-center transform -rotate-12 shadow-[4px_4px_0_rgba(10,10,10,1)]`}>
      <Icon className="text-white" size={24} strokeWidth={2.5} />
    </div>
  );

  return L.divIcon({
    html: iconMarkup,
    className: 'custom-leaflet-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
};

// Component to handle smooth panning when city changes
const MapEffect = ({ selectedCity }: { selectedCity: typeof CITIES[0] }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedCity) {
      map.flyTo([selectedCity.lat, selectedCity.lng], selectedCity.zoom, {
        duration: 1.5
      });
    }
  }, [selectedCity, map]);
  return null;
};

const Map = () => {
  const [activeCityId, setActiveCityId] = useState(CITIES[0].id);
  const selectedCity = CITIES.find(c => c.id === activeCityId) || CITIES[0];
  const activeIncidents = incidents.filter(i => i.cityId === activeCityId);

  return (
    <div className="w-full h-full relative border-4 border-black bg-white">
      
      {/* City Selector Overlay */}
      <div className="absolute top-4 left-4 z-[400] flex flex-col gap-2">
        <div className="bg-yellow-400 border-4 border-black shadow-[4px_4px_0_rgba(10,10,10,1)] p-2 transform -rotate-2">
          <p className="font-bold text-black uppercase mb-2 flex items-center gap-1" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>
            <MapPin className="h-4 w-4" /> drop in
          </p>
          <div className="flex flex-col gap-1">
            {CITIES.map((city) => (
              <button
                key={city.id}
                onClick={() => setActiveCityId(city.id)}
                className={cn(
                  'px-3 py-1 text-sm font-bold uppercase border-2 border-transparent text-left transition-colors',
                  activeCityId === city.id 
                    ? 'bg-black text-white border-black' 
                    : 'text-black hover:bg-white hover:border-black'
                )}
                style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <MapContainer
        center={[selectedCity.lat, selectedCity.lng]}
        zoom={selectedCity.zoom}
        className="w-full h-full"
        zoomControl={false}
      >
        <MapEffect selectedCity={selectedCity} />
        
        {/* CartoDB Positron for a cleaner, modern look suitable for our comic overlay */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <ZoomControl position="bottomright" />

        {activeIncidents.map((incident) => (
          <Marker 
            key={incident.id} 
            position={[incident.lat, incident.lng]} 
            icon={createCustomIcon(incident.type)}
          >
            <Popup className="comic-popup">
              <div className="p-1">
                <p className="font-bold uppercase text-lg leading-tight" style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}>{incident.title}</p>
                <p className="text-xs font-bold uppercase text-gray-600 mt-1">type: {incident.type}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Adding custom CSS for leaflet popups to match our style */}
      <style>{`
        .leaflet-popup-content-wrapper {
          border: 4px solid black;
          border-radius: 0;
          box-shadow: 6px 6px 0 rgba(10,10,10,1);
          background-color: white;
        }
        .leaflet-popup-tip-container {
          display: none; /* Hide the default tip arrow to match blocky aesthetic */
        }
        .leaflet-container {
          background: #f5f0e8;
          font-family: 'Space Grotesk', sans-serif;
        }
        .leaflet-bar {
          border: 4px solid black !important;
          border-radius: 0 !important;
          box-shadow: 4px 4px 0 rgba(10, 10, 10, 1) !important;
        }
        .leaflet-bar a {
          border-bottom: 4px solid black !important;
          color: black !important;
        }
        .leaflet-bar a:last-child {
          border-bottom: none !important;
        }
      `}</style>
    </div>
  );
};

export default Map;

import React, { useState, useEffect, useRef } from 'react';
import { MapPin, ChevronDown, Crosshair } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SUPPORTED_CITIES = [
  { id: 'pune', name: 'Pune', lat: 18.5204, lng: 73.8567 },
  { id: 'mumbai', name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { id: 'ny', name: 'New York', lat: 40.7128, lng: -74.0060 },
  { id: 'london', name: 'London', lat: 51.5074, lng: -0.1278 },
];

export const getStoredCity = () => {
  const stored = localStorage.getItem('trix_selected_city');
  return stored ? SUPPORTED_CITIES.find(c => c.id === stored) || SUPPORTED_CITIES[0] : SUPPORTED_CITIES[0];
};

const CitySwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [city, setCity] = useState(getStoredCity());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Close dropdown on click outside
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // On mount, auto-detect location if not previously set
  useEffect(() => {
    if (!localStorage.getItem('trix_selected_city')) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          // Simple nearest neighbor matching for demo purposes
          const { latitude, longitude } = position.coords;
          let nearest = SUPPORTED_CITIES[0];
          let minDist = Infinity;
          
          SUPPORTED_CITIES.forEach(c => {
            const dist = Math.sqrt(Math.pow(c.lat - latitude, 2) + Math.pow(c.lng - longitude, 2));
            if (dist < minDist) {
              minDist = dist;
              nearest = c;
            }
          });
          
          if (minDist < 2) { // roughly 2 degrees radius
            setCity(nearest);
            localStorage.setItem('trix_selected_city', nearest.id);
            window.dispatchEvent(new Event('city_changed'));
          }
        });
      }
    }
  }, []);

  const handleSelect = (c: typeof SUPPORTED_CITIES[0]) => {
    setCity(c);
    localStorage.setItem('trix_selected_city', c.id);
    setIsOpen(false);
    // Dispatch a custom event so other components (like Map) can update
    window.dispatchEvent(new Event('city_changed'));
  };

  return (
    <div className="relative z-50" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black bg-white hover:bg-yellow-400 hover:shadow-[4px_4px_0_rgba(10,10,10,1)] hover:-translate-y-1 transition-all"
        style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
      >
        <MapPin className="h-4 w-4" />
        <span className="uppercase text-lg pt-1">{city.name}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen ? "rotate-180" : "")} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border-4 border-black shadow-[6px_6px_0_rgba(10,10,10,1)] flex flex-col p-2 animate-pop-in">
          <p className="text-xs font-bold uppercase text-gray-500 mb-2 px-2">select zone</p>
          {SUPPORTED_CITIES.map(c => (
            <button
              key={c.id}
              onClick={() => handleSelect(c)}
              className={cn(
                'px-3 py-2 text-left uppercase font-bold text-lg border-2 border-transparent hover:border-black hover:bg-yellow-400 transition-colors',
                city.id === c.id ? 'bg-black text-white border-black hover:text-black' : ''
              )}
              style={{ fontFamily: "'Bangers', cursive", letterSpacing: '1px' }}
            >
              {c.name}
            </button>
          ))}
          <div className="border-t-2 border-dashed border-gray-300 mt-2 pt-2">
            <button className="flex items-center gap-2 w-full px-3 py-2 text-left text-xs font-bold uppercase hover:bg-gray-100">
              <Crosshair className="h-4 w-4" /> auto detect
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CitySwitcher;

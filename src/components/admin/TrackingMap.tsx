"use client";

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SupplyChainTracking } from '@/types';

// Fix for default Leaflet icon not showing
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface TrackingMapProps {
  items: SupplyChainTracking[];
}

export default function TrackingMap({ items }: TrackingMapProps) {
  const center: [number, number] = items.length > 0 
    ? [items[0].location.lat, items[0].location.lng] 
    : [-34.6037, -58.3816]; // Buenos Aires default

  return (
    <div className="h-[500px] w-full rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
      <MapContainer 
        center={center} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {items.map((item) => (
          <Marker 
            key={item.id} 
            position={[item.location.lat, item.location.lng]} 
            icon={icon}
          >
            <Popup>
              <div className="p-2 space-y-1">
                <p className="font-black uppercase text-xs tracking-tight">{item.productName}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.status}</p>
                <p className="text-[10px] bg-black text-white px-2 py-0.5 rounded-full inline-block">
                  {item.location.name}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}


import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Radio } from 'lucide-react';
import { SHOP_CONFIG } from '../../config/shopConfig';

// Fix default Leaflet marker icon paths in Vite builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

const createPin = (bg, label) =>
  L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="background:${bg};color:#fff;padding:4px 8px;border-radius:999px;font-weight:700;font-size:11px;border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.4);white-space:nowrap;">${label}</div>`,
    iconSize: [76, 28],
    iconAnchor: [38, 14]
  });

const shopIcon = createPin('#173FAD', '🏪 Store');
const customerIcon = createPin('#059669', '🏠 Customer');
const riderIcon = createPin('#2563EB', '🛵 Rider');

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom(), { animate: true });
    }
  }, [center, map]);
  return null;
}

export default function LiveDeliveryMap({
  shopCoords = SHOP_CONFIG.coordinates,
  customerCoords = SHOP_CONFIG.defaultCustomerCoords,
  riderCoords = SHOP_CONFIG.defaultRiderCoords,
  height = '320px',
  showRoute = true
}) {
  const center = [
    riderCoords?.lat || shopCoords.lat,
    riderCoords?.lng || shopCoords.lng
  ];

  const routeLine = [
    [shopCoords.lat, shopCoords.lng],
    ...(riderCoords ? [[riderCoords.lat, riderCoords.lng]] : []),
    ...(customerCoords ? [[customerCoords.lat, customerCoords.lng]] : [])
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#5B8CFF]/25 shadow-lg">
      {/* Simulated Telemetry Disclosure Badge */}
      <div className="absolute top-3 right-3 z-[400] px-3 py-1.5 rounded-full bg-[#050505]/85 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1.5 border border-[#5B8CFF]/40">
        <Radio className="w-3.5 h-3.5 text-[#5B8CFF] animate-pulse" />
        <span>Simulated GPS • Socket.IO Ready</span>
      </div>

      <MapContainer
        center={center}
        zoom={14}
        style={{ height, width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap center={center} />

        <Marker position={[shopCoords.lat, shopCoords.lng]} icon={shopIcon}>
          <Popup>
            <strong>Tanu General Store Plus</strong>
            <br />
            Dispatch Hub
          </Popup>
        </Marker>

        {customerCoords && (
          <Marker position={[customerCoords.lat, customerCoords.lng]} icon={customerIcon}>
            <Popup>
              <strong>Customer Delivery Location</strong>
              <br />
              Simulated Drop Coordinate
            </Popup>
          </Marker>
        )}

        {riderCoords && (
          <Marker position={[riderCoords.lat, riderCoords.lng]} icon={riderIcon}>
            <Popup>
              <strong>Delivery Partner</strong>
              <br />
              Simulated Live Telemetry
            </Popup>
          </Marker>
        )}

        {showRoute && routeLine.length > 1 && (
          <Polyline positions={routeLine} pathOptions={{ color: '#2563EB', weight: 4, dashArray: '8 8' }} />
        )}
      </MapContainer>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Loader2, MapPin, Gauge, Navigation } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';
import { Card, CardHeader, CardContent } from '../ui/Card';
import L from 'leaflet';

// Custom Marker Icon to fix default Leaflet icon issues in React
const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to dynamically update map center
function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, map.getZoom());
    }
  }, [center?.[0], center?.[1], map]);
  return null;
}

export default function LiveMap({ imei }) {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!imei) return;

    const fetchLocation = async () => {
      setLoading(true);
      try {
        const response = await vehicleApi.getVehicleLocation(imei);
        
        // Extract the first result from the response
        const locationData = response?.data?.results?.[0];
        
        // Handle different possible API response keys for coordinates
        const latitude = locationData?.latitude || locationData?.lat;
        const longitude = locationData?.longitude || locationData?.lng || locationData?.long;
        
        if (latitude && longitude) {
          setLocation({
            lat: parseFloat(latitude),
            lng: parseFloat(longitude),
            speed: locationData.speed || 0,
            distance: locationData.daily_distance || 0,
          });
          setError(false);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error('Failed to fetch location', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchLocation();

    // Auto-refresh every 20 seconds
    const interval = setInterval(fetchLocation, 20000);
    return () => clearInterval(interval);
  }, [imei]);

  if (!imei) {
    return (
      <div className="h-full bg-slate-50/50 flex flex-col items-center justify-center min-h-[525px]">
        <div className="text-center text-slate-400">
          <MapPin size={48} className="mx-auto mb-3 opacity-20" />
          <p>Select a vehicle to view its live location</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <CardHeader title="Live Location" icon={Navigation} />
      <CardContent className="flex-1 p-0 relative min-h-[400px]">
        {loading && !location && (
          <div className="absolute inset-0 z-[1000] bg-white/50 backdrop-blur-sm flex items-center justify-center">
            <Loader2 size={32} className="animate-spin text-indigo-500" />
          </div>
        )}

        {error && !location ? (
          <div className="absolute inset-0 z-[1000] bg-slate-50 flex items-center justify-center">
            <div className="text-center text-slate-500">
              <MapPin size={32} className="mx-auto mb-2 text-slate-400" />
              <p>Location data is currently unavailable.</p>
            </div>
          </div>
        ) : location ? (
          <>
            {/* Stats Overlay */}
            <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
              <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-white flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <Gauge size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Speed</p>
                  <p className="text-sm font-bold text-slate-900">{location.speed} km/h</p>
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-white flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Navigation size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Daily Dist</p>
                  <p className="text-sm font-bold text-slate-900">{location.distance} km</p>
                </div>
              </div>
            </div>

            {/* Leaflet Map */}
            <div className="h-full min-h-[400px] w-full flex-1">
              <MapContainer 
                center={[location.lat, location.lng]} 
                zoom={14} 
                style={{ height: '100%', width: '100%', zIndex: 0 }}
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />
                <Marker position={[location.lat, location.lng]} icon={customIcon}>
                  <Popup>
                    <div className="font-sans">
                      <strong>Vehicle Location</strong><br/>
                      Lat: {location.lat.toFixed(4)}<br/>
                      Lng: {location.lng.toFixed(4)}
                    </div>
                  </Popup>
                </Marker>
                <MapUpdater center={[location.lat, location.lng]} />
              </MapContainer>
            </div>
          </>
        ) : null}
      </CardContent>
    </div>
  );
}

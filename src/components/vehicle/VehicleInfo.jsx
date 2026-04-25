import { useEffect, useState } from 'react';
import { Car, Loader2, Navigation, Gauge } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';

const CircularGauge = ({ percentage, text, label, color = "#1890ff" }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  // Ensure percentage is between 0 and 100
  const validPercentage = Math.min(Math.max(percentage || 0, 0), 100);
  const strokeDashoffset = circumference - (validPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-[18px]">
      <div className="relative w-[120px] h-[120px] flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#f1f5f9"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <span className="absolute text-[24px] font-normal text-slate-900 leading-none">
          {text}
        </span>
      </div>
      <span className="text-[16px] font-normal text-[#919191]">{label}</span>
    </div>
  );
};

export default function VehicleInfo({ vehicleId, imei }) {
  const [details, setDetails] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vehicleId) return;
    
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const response = await vehicleApi.getVehicleDetails(vehicleId);
        const vehicleData = response?.data?.results?.[0] || response;
        setDetails(vehicleData);
      } catch (err) {
        console.error('Failed to load vehicle details', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [vehicleId]);

  useEffect(() => {
    if (!imei) return;

    const fetchLocation = async () => {
      try {
        const response = await vehicleApi.getVehicleLocation(imei);
        const locationData = response?.data?.results?.[0];
        
        if (locationData) {
          setLocation({
            speed: locationData.speed || 0,
            distance: locationData.daily_distance || 0,
          });
        }
      } catch (err) {
        console.error('Failed to fetch location for VehicleInfo', err);
      }
    };

    fetchLocation();
    const interval = setInterval(fetchLocation, 20000);
    return () => clearInterval(interval);
  }, [imei]);

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `https://apitest.fleet.transight.net${path}`;
  };

  if (!vehicleId) {
    return (
      <div className="h-full bg-slate-50/50 flex flex-col items-center justify-center min-h-[525px] p-6">
        <div className="text-center text-slate-400">
          <Car size={48} className="mx-auto mb-3 opacity-20" />
          <p>Select a vehicle to view details</p>
        </div>
      </div>
    );
  }

  if (loading && !details) {
    return (
      <div className="h-full flex items-center justify-center min-h-[525px] p-6">
        <Loader2 size={32} className="animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!details) return null;

  const displayImage = getImageUrl(details.profile_pic) || getImageUrl(details.icon);

  return (
    <div className="relative w-full h-full min-h-[525px] p-[30px] flex flex-col lg:flex-row bg-white">
      {/* Left Section (Image & Overlays) */}
      <div className="relative flex-1 mr-0 lg:mr-[30px] mb-[30px] lg:mb-0 bg-slate-50 rounded-[10px] flex items-center justify-center border border-slate-100 overflow-hidden min-h-[300px]">
        
        {/* License Plate Badge */}
        <div className="absolute top-[20px] left-[20px] bg-[#e0e7fd] rounded-[5px] px-[10px] py-[10px] z-10 flex items-center justify-center shadow-sm">
          <span className="text-[24px] font-semibold text-slate-900 leading-none">
            {details.veh_no || 'N/A'}
          </span>
        </div>

        {/* Vehicle Image */}
        <div className="w-full h-full flex items-center justify-center p-12">
          {displayImage ? (
            <img src={displayImage} alt="Vehicle" className="w-full h-full max-h-[350px] object-contain drop-shadow-xl" />
          ) : (
            <div className="text-slate-200">
              <Car size={150} />
            </div>
          )}
        </div>

        {/* Bottom Stats (Daily Distance & Odometer) */}
        <div className="absolute bottom-[20px] left-[20px] flex flex-wrap items-center gap-[10px] lg:gap-[30px] z-10 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[10px]">
              <Navigation size={24} className="text-[#919191]" />
              <span className="text-[16px] text-slate-900 font-normal leading-none whitespace-nowrap">Daily Distance</span>
            </div>
            <span className="text-[24px] font-semibold text-slate-900 leading-none">{location?.distance || 0}km</span>
          </div>

          <div className="hidden lg:block w-px h-10 bg-slate-200"></div>

          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[10px]">
              <Gauge size={24} className="text-[#919191]" />
              <span className="text-[16px] text-slate-900 font-normal leading-none whitespace-nowrap">Vehicle Odometer</span>
            </div>
            <span className="text-[24px] font-semibold text-slate-900 leading-none">{details.odometer || 0}km</span>
          </div>
        </div>
      </div>

      {/* Right Section (Gauges) */}
      <div className="w-full lg:w-[150px] flex flex-row lg:flex-col gap-[30px] lg:gap-[52px] justify-center items-center flex-shrink-0">
        <CircularGauge percentage={75} text="75%" label="Fuel" color="#1890ff" />
        <CircularGauge percentage={90} text="350KM" label="Range" color="#1890ff" />
        <CircularGauge percentage={(location?.speed || 0) / 160 * 100} text={`${location?.speed || 0}`} label="Speed km/h" color="#1890ff" />
      </div>
    </div>
  );
}

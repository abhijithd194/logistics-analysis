import { useState, useEffect } from 'react';
import { Search, Loader2, Car } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';

export default function VehicleSearch({ onSelectVehicle }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchVehicles = async () => {
      if (!query.trim()) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await vehicleApi.searchVehicles(query);
        if (response?.status && response?.data?.results) {
          setResults(response.data.results);
          setIsOpen(true);
        } else {
          setResults([]);
        }
      } catch (err) {
        setError('Failed to fetch vehicles');
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchVehicles, 500);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSelect = (vehicle) => {
    onSelectVehicle(vehicle);
    setQuery(vehicle.vehicle_number);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full z-50">
      <div className="relative group">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setIsOpen(true)}
          className="w-full py-0 px-0 bg-transparent border-none text-[14px] text-slate-900 placeholder-[#a1a1aa] focus:outline-none"
        />
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-[4px] flex items-center text-[#5755ba]">
            <Loader2 size={16} className="animate-spin" />
          </div>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 max-h-80 overflow-y-auto">
          {error && (
            <div className="p-4 text-sm text-red-500 text-center">{error}</div>
          )}
          {!error && results.length === 0 && !loading && (
            <div className="p-4 text-sm text-slate-500 text-center">No vehicles found.</div>
          )}
          {!error && results.map((vehicle) => (
            <button
              key={vehicle.vehicle_id}
              onClick={() => handleSelect(vehicle)}
              className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-4 transition-colors border-b border-slate-50 last:border-0"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <Car size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{vehicle.vehicle_number}</p>
                <p className="text-xs font-medium text-slate-500">{vehicle.vehicle_name} &middot; {vehicle.imei}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

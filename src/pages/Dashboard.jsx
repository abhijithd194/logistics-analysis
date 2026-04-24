import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Shield } from 'lucide-react';

import VehicleSearch from '../components/vehicle/VehicleSearch';
import VehicleInfo from '../components/vehicle/VehicleInfo';
import LiveMap from '../components/vehicle/LiveMap';
import AlertsReminders from '../components/vehicle/AlertsReminders';
import ActivityTimeline from '../components/vehicle/ActivityTimeline';

const TABS = ['Dashboard', 'Trips', 'Drivers', 'Live Cam'];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-[100] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Shield size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900 hidden sm:block">FleetMaster</span>
            </div>

            {/* Global Search */}
            <div className="flex-1 max-w-lg mx-4">
              <VehicleSearch onSelectVehicle={handleSelectVehicle} />
            </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3 bg-slate-100 py-1.5 px-3 rounded-full border border-slate-200">
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold uppercase overflow-hidden">
                  {user?.user_profile_image?.[0] ? (
                    <img src={user.user_profile_image[0]} alt={user.username} className="w-full h-full object-cover" />
                  ) : (
                    user?.username?.charAt(0) || '?'
                  )}
                </div>
                <span className="text-sm font-medium text-slate-700 pr-1">{user?.username}</span>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/20 rounded-md px-2 py-1"
                aria-label="Sign Out"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-[90]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'Dashboard' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Vehicle Info & Driver */}
            <div className="lg:col-span-1 space-y-6">
              <VehicleInfo vehicleId={selectedVehicle?.vehicle_id} />
            </div>

            {/* Middle Column: Live Map */}
            <div className="lg:col-span-1">
              <LiveMap imei={selectedVehicle?.imei} />
            </div>

            {/* Right Column: Alerts & Timeline */}
            <div className="lg:col-span-1 space-y-6">
              <AlertsReminders vehicleId={selectedVehicle?.vehicle_id} />
              <ActivityTimeline />
            </div>

          </div>
        ) : (
          <div className="flex items-center justify-center h-[50vh] text-slate-400">
            <p className="text-lg">The {activeTab} section is under construction.</p>
          </div>
        )}
      </main>
    </div>
  );
}

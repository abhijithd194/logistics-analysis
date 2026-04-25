import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Shield, Search, LayoutDashboard, Car, Calendar, Bell, Menu, Activity, Settings, HelpCircle, User, SlidersHorizontal, ChevronDown, Navigation, FileText, Wifi, Smartphone } from 'lucide-react';
import logoImage from '../assets/ded83d4bf03e610fc29b2dc505f3f8ca64aa5f68.png';
import avatarImage from '../assets/09146eec5358a1198ed8284f4d9862814c9baf37.png';

import VehicleSearch from '../components/vehicle/VehicleSearch';
import VehicleInfo from '../components/vehicle/VehicleInfo';
import LiveMap from '../components/vehicle/LiveMap';
import AlertsReminders from '../components/vehicle/AlertsReminders';
import ActivityTimeline from '../components/vehicle/ActivityTimeline';
import VehicleFooter from '../components/vehicle/VehicleFooter';

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Car, label: 'Vehicles', active: true },
  { icon: Calendar, label: 'Schedule' },
  { icon: Activity, label: 'Activity' },
  { icon: Bell, label: 'Alerts' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* ─── Figma Header (73px) ─── */}
      <header className="h-[73px] bg-white border-b border-slate-100 flex items-center px-[16px] py-[16px] sticky top-0 z-[100]">

        {/* Logo — guide 1 (127×37) */}
        <div className="shrink-0">
          <img
            src={logoImage}
            alt="Logo"
            className="block"
            style={{ width: '126.88px', height: '37.16px' }}
          />
        </div>

        {/* Spacer to push search bar to center */}
        <div className="flex-1" />

        {/* Search Bar — Frame 73 (1040×41) */}
        <div className="w-full max-w-[1040px] h-[41px] rounded-[10px] border border-slate-200 bg-white flex items-center pl-[2px] pr-[15px] py-[12px] gap-[15px]">
          <Search size={16} className="text-[#a1a1aa] shrink-0" />
          <div className="flex-1 min-w-10">
            <VehicleSearch onSelectVehicle={handleSelectVehicle} />
          </div>
          <SlidersHorizontal size={16} className="text-[#8c8c8c] shrink-0 cursor-pointer hover:text-slate-600 transition-colors" />
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right Icons — Frame 1000005927 (119×40) */}
        <div className="flex items-center gap-[12px] shrink-0">

          {/* Notification Bell — Frame 143 (40×40) */}
          <button className="relative w-[40px] h-[40px] rounded-[8px] bg-[#fcfdfd] border border-slate-100 flex items-center justify-center text-[#21272d] hover:bg-slate-50 transition-colors">
            <Bell size={20} />
            {/* Red Badge — Frame 147 */}
            <span className="absolute -top-[4px] -right-[4px] w-[16px] h-[16px] rounded-full bg-[#f45854] flex items-center justify-center">
              <span className="text-[9px] font-semibold text-white leading-none">2</span>
            </span>
          </button>

          {/* Avatar + Dropdown — Frame 142 (67×39) */}
          <button
            onClick={logout}
            title="Sign Out"
            className="flex items-center gap-[6px] h-[39px] group"
          >
            {/* Avatar Circle — 41×39 */}
            <div className="relative w-[41px] h-[39px] rounded-full bg-[#e0e7fd] overflow-hidden shrink-0">
              <img
                src={avatarImage}
                alt="Profile"
                style={{ width: '24.87px', height: '24.14px', position: 'absolute', top: '7.68px', left: '7.91px' }}
              />
            </div>
            {/* Dropdown Arrow */}
            <ChevronDown size={20} className="text-[#21272d] group-hover:text-[#5755ba] transition-colors" />
          </button>
        </div>
      </header>

      {/* Secondary Nav Bar — node 1:911 / Group 1000006679 (1920×54, bg:#ffffff) */}
      <div className="h-[54px] bg-white border-b border-slate-200 flex items-center px-[16px] gap-[12px] shrink-0">
        
        {/* Menu Button — Frame 26 (40×40, rounded:7, bg:#5755ba) */}
        <button className="w-[40px] h-[40px] rounded-[7px] bg-[#5755ba] shrink-0 flex items-center justify-center text-white">
          <Menu size={20} />
        </button>

        {/* Tabs Container — Frame 1000006306 */}
        <div className="flex items-center gap-[5px] flex-1">
          {[
            { label: 'Overview', icon: LayoutDashboard },
            { label: 'Devices', icon: Smartphone },
            { label: 'Vehicles', icon: Car, active: true },
            { label: 'Drivers', icon: User },
            { label: 'Geo Fencing', icon: Navigation },
            { label: 'Trip Scheduling', icon: Calendar },
            { label: 'Alerts', icon: Bell },
            { label: 'Raw Data', icon: FileText },
            { label: 'OTA', icon: Wifi },
          ].map((tab, idx) => (
            <button
              key={idx}
              className={`flex flex-1 min-w-0 items-center justify-center gap-[12px] h-[38px] rounded-[7px] border transition-colors px-[8px] ${
                tab.active 
                  ? 'bg-[#5755ba] border-[#5755ba] text-white' 
                  : 'bg-white border-[#e8edf1] text-[#777e85] hover:bg-slate-50'
              }`}
            >
              <tab.icon size={18} className={tab.active ? 'text-white' : 'text-[#777e85]'} />
              <span className="text-[14px] font-medium leading-none">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* ─── Sidebar — node 1:962 (255×956, bg:#e0e7fd) ─── */}
        <aside className="w-[255px] bg-[#e0e7fd] flex-shrink-0 flex-col pt-[18px] pb-[24px] px-[16px] hidden lg:flex overflow-y-auto z-[90]">
          <div className="flex flex-col gap-[12px] w-[223px]">

            {/* Logo — "Ottertag" */}
            <div className="flex items-center gap-[12px] h-[40px] mb-[2px]">
              <div className="w-[40px] h-[40px] rounded-[8px] bg-[#5755ba] flex items-center justify-center">
                <Shield size={20} className="text-white" />
              </div>
              <span className="text-[18px] font-medium text-[#1c1c1c] leading-none">Ottertag</span>
            </div>

            {/* Search — (223×40, rounded-8, bg:#f9f9f9) */}
            <div className="flex items-center gap-[8px] w-full h-[40px] px-[12px] py-[10px] rounded-[8px] bg-[#f9f9f9]">
              <Search size={20} className="text-[#777e85]" />
              <span className="text-[16px] font-normal text-[#777e85]">Search</span>
            </div>

            {/* Menu Section */}
            <nav className="flex flex-col gap-[8px]">
              {[
                { icon: LayoutDashboard, label: 'Overview' },
                { icon: HelpCircle, label: 'Devices' },
              ].map((item, idx) => (
                <button key={idx} className="flex items-center gap-[8px] w-full h-[40px] px-[12px] py-[10px] rounded-[8px] text-[16px] font-normal text-[#23293d] hover:bg-white/50 transition-colors">
                  <item.icon size={20} />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Remaining menu items */}
            <nav className="flex flex-col gap-[9px]">
              {[
                { icon: Activity, label: 'Device Status' },
                { icon: Car, label: 'Vehicle', active: true },
                { icon: User, label: 'Users' },
                { icon: Bell, label: 'OTA' },
                { icon: Menu, label: 'Device Details' },
                { icon: Calendar, label: 'Report' },
                { icon: Settings, label: 'Subscription' },
                { icon: Settings, label: 'Settings' },
                { icon: HelpCircle, label: 'Device Raw Data' },
              ].map((item, idx) => (
                <button
                  key={idx}
                  className={`flex items-center gap-[8px] w-full px-[12px] py-[10px] rounded-[8px] text-[16px] font-normal transition-colors ${
                    item.active
                      ? 'h-[44px] bg-[#5755ba] text-white'
                      : 'h-[40px] text-[#23293d] hover:bg-white/50'
                  }`}
                >
                  <item.icon size={item.active ? 24 : 20} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-[20px] lg:p-[30px]">
          <div className="max-w-[1640px] mx-auto flex flex-col gap-[30px]">
            
            {/* Row 1: Count Cards container — node 1:959 (h:90, gap:7, horizontal scroll, 12 cards) */}
            <div className="flex gap-[7px] overflow-x-auto no-scrollbar pb-1">
              {[
                { label: 'Total Vehicle', value: '192542', bg: '#5755ba', labelColor: '#ffffff', valueColor: '#ffffff', icon: Car },
                { label: 'Total Devices', value: '244891', bg: '#8ea2eaff', labelColor: '#23293d', valueColor: '#23293d', icon: Activity },
                { label: 'Total Customers', value: '139395', bg: '#d398e4ff', labelColor: '#23293d', valueColor: '#23293d', icon: User },
                { label: 'Live Vehicles', value: '90085', bg: '#f590baff', labelColor: '#23293d', valueColor: '#23293d', icon: Car },
                { label: 'Data Disconnected', value: '8760', bg: '#e7b6c5ff', labelColor: '#23293d', valueColor: '#23293d', icon: Activity },
                { label: 'Power Disconnected', value: '5847', bg: '#a19393ff', labelColor: '#23293d', valueColor: '#23293d', icon: Bell },
                { label: 'Live Devices', value: '2806', bg: '#bab9efff', labelColor: '#23293d', valueColor: '#23293d', icon: Car },
              ].map((card, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 flex items-center justify-between rounded-[10px] px-[20px] py-[20px] gap-[24px] min-w-[220px] h-[90px]"
                  style={{ backgroundColor: card.bg }}
                >
                  <div className="flex flex-col gap-[16px]">
                    <span className="text-[14px] font-normal leading-none" style={{ color: card.labelColor }}>{card.label}</span>
                    <span className="text-[26px] font-medium leading-none" style={{ color: card.valueColor }}>{card.value}</span>
                  </div>
                  <div className="w-[40px] h-[40px] rounded-[8px] bg-white flex items-center justify-center shrink-0">
                    <card.icon size={20} className="text-slate-700" />
                  </div>
                </div>
              ))}
            </div>

            {/* Vehicle Tab — node 1:961 (1628×55, bg:#e0e7fd, rounded:10, px:16, py:12, gap:10) */}
            <div
              className="flex items-center gap-[10px] rounded-[10px] px-[16px] py-[12px] overflow-x-auto no-scrollbar"
              style={{ backgroundColor: '#e0e7fd', border: '1px solid rgba(0,0,0,0.1)' }}
            >
              {[
                { label: 'Vehicle Status', active: true },
                { label: 'Add Vehicle' },
                { label: 'Locate Vehicle' },
                { label: 'Vehicle Route' },
                { label: 'Vehicle History' },
                { label: 'Vehicle Certificate' },
                { label: 'Vehicle Logs' },
                { label: 'Vehicle Transfer' },
              ].map((tab) => (
                <button
                  key={tab.label}
                  className="w-[180px] h-[32px] shrink-0 flex items-center justify-center rounded-[4px] text-[16px] whitespace-nowrap transition-colors"
                  style={{
                    border: '1px solid #5755ba',
                    color: '#5755ba',
                    fontWeight: tab.active ? 600 : 400,
                    backgroundColor: '#ffffff',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search / Filter / Date Toolbar — Frame 1000006385 */}
            <div className="bg-white rounded-[10px] px-[20px] py-[12px] border border-slate-100 shadow-sm flex items-center justify-center gap-[20px]">
              <div className="flex-1 max-w-[600px] flex items-center gap-[8px] border border-slate-200 rounded-[8px] pl-[2px] pr-[14px] py-[8.5px]">
                <Search size={16} className="text-[#a1a1aa] shrink-0" />
                <VehicleSearch onSelectVehicle={handleSelectVehicle} />
              </div>
              <button className="px-[60px] py-[10px] bg-[#5755ba] rounded-[7px] text-sm font-medium text-white hover:bg-[#4b49a1] transition-colors">
                Search
              </button>
            </div>

            {/* Row 4: Vehicle Detail Card 1 (Two columns: 976px and 620px) */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-[30px]">
              <div className="xl:col-span-7 bg-white rounded-[10px] border border-slate-100 shadow-sm overflow-hidden min-h-[525px]">
                <VehicleInfo vehicleId={selectedVehicle?.vehicle_id} imei={selectedVehicle?.imei} />
              </div>
              <div className="xl:col-span-5 bg-white rounded-[10px] border border-slate-100 shadow-sm overflow-hidden min-h-[525px]">
                <LiveMap imei={selectedVehicle?.imei} />
              </div>
            </div>

            {/* Row 5: Vehicle Footer — node 1:1031 (1625×255, driver + vehicle details) */}
            <div className="border border-slate-100 shadow-sm rounded-[10px] overflow-hidden">
              <VehicleFooter vehicleId={selectedVehicle?.vehicle_id} />
            </div>

            {/* Row 6: Frame 1000006435 — Today's Activity (left, 878) + Alerts & Reminders (right, 717), gap:30, h:416 */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-[30px]">
              <div className="xl:col-span-7 bg-white rounded-[10px] border border-slate-100 shadow-sm overflow-hidden h-[416px]">
                <ActivityTimeline />
              </div>
              <div className="xl:col-span-5 rounded-[10px] border border-slate-100 shadow-sm overflow-hidden h-[416px]">
                <AlertsReminders vehicleId={selectedVehicle?.vehicle_id} />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

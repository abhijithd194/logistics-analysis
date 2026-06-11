import { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';
import avatarImage from '../../assets/09146eec5358a1198ed8284f4d9862814c9baf37.png';

export default function VehicleFooter({ vehicleId }) {
  const [vehicleData, setVehicleData] = useState(null);

  useEffect(() => {
    if (!vehicleId) return;
    const fetchData = async () => {
      try {
        const response = await vehicleApi.getVehicleInfo(vehicleId);
        const results = response?.data?.results || response?.results || [];
        if (results.length > 0) setVehicleData(results[0]);
        console.log('Fetched vehicle info for footer:', results[0]);
      } catch (err) {
        console.error('Failed to fetch vehicle info for footer', err);
      }
    };
    fetchData();
  }, [vehicleId]);

  // Data row helper
  const InfoRow = ({ label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <span style={{ color: '#919191', fontSize: '20px', fontWeight: 400, whiteSpace: 'nowrap' }}>{label}</span>
      <span style={{ color: '#000000', fontSize: '20px', fontWeight: 400, whiteSpace: 'nowrap' }}>{value || '—'}</span>
    </div>
  );

  const v = vehicleData || {};

  return (
    // Frame 1000006420 — 1625×255, rounded:10, bg:#fff
    <div style={{
      width: '100%',
      minHeight: '255px',
      borderRadius: '10px',
      backgroundColor: '#ffffff',
      padding: '30px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    }}>

      {/* ── Two headers side-by-side ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        {/* Driver name — "David Baker" + phone icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: '#000000', fontSize: '24px', fontWeight: 600 }}>
            {v.veh_name || 'David Baker'}
          </span>
          {/* Phone icon */}
          <svg width="15" height="23" viewBox="0 0 15 23" fill="none" style={{ flexShrink: 0 }}>
            <rect x="0.5" y="0.5" width="14" height="22" rx="2" stroke="#000000" strokeWidth="1" />
            <circle cx="7.5" cy="19.5" r="1.5" fill="#000000" />
          </svg>
        </div>

        {/* Vehicle Info header */}
        <span style={{ color: '#000000', fontSize: '24px', fontWeight: 600, marginRight: '15%' }}>Vehicle Info</span>
      </div>

      {/* ── Main content row — Frame 1000006428 (1565×171, horizontal) ── */}
      <div style={{ display: 'flex', gap: '0px', alignItems: 'flex-start' }}>

        {/* 1. Profile avatar — 130×130 circle, bg:#e0e7fd */}
        <div style={{
          width: '141px',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{
            width: '130px',
            height: '130px',
            borderRadius: '100px',
            backgroundColor: '#e0e7fd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <img src={v.profile_pic || avatarImage} alt="Driver" style={{ width: '102px', height: '99px', borderRadius: '50px', objectFit: 'cover' }} />
          </div>
        </div>

        {/* 2. Driver details — Frame 1000006421 (308×171, border-left:#605bff, px:20, py:10, gap:25) */}
        <div style={{
          width: '308px',
          flexShrink: 0,
          borderLeft: '1px solid #605bff',
          padding: '10px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '25px',
          boxSizing: 'border-box',
        }}>
          <InfoRow label="Group :" value={v.dealer || 'WA'} />
          <InfoRow label="Username :" value={v.veh_name || 'david baker'} />
          <InfoRow label="Phone" value="+919305864995" />
        </div>

        {/* 3. Vehicle stats — Frame 1000006427 (542×171, border-left:#605bff, px:20, py:10, gap:25) */}
        <div style={{
          width: '542px',
          flexShrink: 0,
          borderLeft: '1px solid #605bff',
          padding: '10px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '25px',
          boxSizing: 'border-box',
        }}>
          {/* Row 1 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Runtime ::" value="2hr 43 min" />
            <InfoRow label="ODD :" value={v.odometer ? `${v.odometer} km` : '124 km'} />
          </div>
          {/* Row 2 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Avg. Speed :" value="80km/h" />
            <InfoRow label="Max Speed :" value="120 km/h" />
          </div>
          {/* Row 3 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Alerts :" value="5" />
            <InfoRow label="Rank :" value="#12" />
          </div>
        </div>

        {/* 4. Vehicle details — Frame 1000006428 (574×171, px:20, py:10, gap:25) */}
        <div style={{
          flex: 1,
          borderLeft: '1px solid #605bff',
          padding: '10px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '25px',
          boxSizing: 'border-box',
        }}>
          {/* Row 1 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Engine Number :" value={v.engine_no || 'H6T4K2P8R1S0'} />
            <InfoRow label="Capacity :" value={v.capacity || '5550cc'} />
          </div>
          {/* Row 2 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Emission Norms :" value={v.emission_norms || 'BS6'} />
            <InfoRow label="No. of Axles :" value={v.no_of_axles || '4'} />
          </div>
          {/* Row 3 */}
          <div style={{ display: 'flex', gap: '20px' }}>
            <InfoRow label="Compass Dealer :" value={v.dealer || 'Inventory Saudi'} />
          </div>
        </div>
      </div>
    </div>
  );
}

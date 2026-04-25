import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';

export default function AlertsReminders({ vehicleId }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vehicleId) return;

    const fetchReminders = async () => {
      setLoading(true);
      try {
        const response = await vehicleApi.getVehicleReminders(vehicleId);
        const results = response?.data?.results || response?.results || response || [];
        setReminders(Array.isArray(results) ? results : []);
      } catch (err) {
        console.error('Failed to fetch reminders', err);
        setReminders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, [vehicleId]);

  // Helper: derive cards from API or use Figma placeholders
  const reminderCards = reminders.length > 0 ? reminders.slice(0, 3).map((r, i) => ({
    title: r.type || ['Service Reminders', 'Renewals', 'Insurance'][i] || 'Reminder',
    value: r.title || r.value || '—',
    date: r.date || r.due_date || '—',
  })) : [
    { title: 'Service Reminders', value: '100000 km', date: '14 OCT 2025' },
    { title: 'Renewals', value: 'Device Renewal', date: '14 OCT 2025' },
    { title: 'Insurance', value: 'RAJ/INS/25/0123456789', date: '14 OCT 2025' },
  ];

  const alertCards = reminders.length > 3 ? reminders.slice(3, 6).map((r, i) => ({
    title: r.type || ['Service Reminders', 'Renewals', 'Insurance'][i] || 'Alert',
    value: r.title || r.value || '—',
    date: r.date || r.due_date || '—',
  })) : [
    { title: 'Service Reminders', value: '100000 km', date: '14 OCT 2025' },
    { title: 'Renewals', value: 'Device Renewal', date: '14 OCT 2025' },
    { title: 'Insurance', value: 'RAJ/INS/25/0123456789', date: '14 OCT 2025' },
  ];

  /* ─── Render a single section (Reminders or Alerts) ─── */
  const Section = ({ heading, cards }) => (
    // Frame 1000006444 / 1000006445 — 677×144
    <div style={{ width: '100%', height: '144px' }}>

      {/* Header — Frame 1000006442 (662×17, horizontal, items spread) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '41px' }}>
        <span style={{ color: '#000000', fontSize: '24px', fontWeight: 600, lineHeight: '17px' }}>
          {heading}
        </span>
        <span style={{ color: '#777e85', fontSize: '16px', fontWeight: 600, lineHeight: '12px', cursor: 'pointer' }}>
          View all
        </span>
      </div>

      {/* Cards row — Frame 1000006443 (667×86, horizontal, gap:30) */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
        {cards.map((card, i) => (
          // Each card container — Frame 1000006439/40/41
          // First two: 161×86, third: flex-1 (254px in Figma)
          <div key={i} style={{ width: i < 2 ? '161px' : 'auto', flex: i < 2 ? '0 0 161px' : '1', height: '86px' }}>

            {/* Category label — fontSize:18, fontWeight:600, color:#777e85, h:13px */}
            <div style={{
              color: '#777e85',
              fontSize: '18px',
              fontWeight: 600,
              lineHeight: '13px',
              marginBottom: '15px',
            }}>
              {card.title}
            </div>

            {/* Bordered box — Frame 1000006438 (px:10, py:10, gap:13, border:#605bff) */}
            <div style={{
              border: '1px solid #605bff',
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '13px',
            }}>
              {/* Value — fontSize:18, fontWeight:600, color:#605bff */}
              <span style={{ color: '#605bff', fontSize: '18px', fontWeight: 600, lineHeight: '13px' }}>
                {card.value}
              </span>
              {/* Date — fontSize:16, fontWeight:400, color:#777e85 */}
              <span style={{ color: '#777e85', fontSize: '16px', fontWeight: 400, lineHeight: '12px' }}>
                {card.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    // Frame 1000006436 — VERTICAL, px:20, py:20, pb:40, gap:30, rounded:10, bg:#fff
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '30px',
      padding: '20px 20px 40px 20px',
      borderRadius: '10px',
      backgroundColor: '#ffffff',
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>

      {loading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '24px 0' }}>
          <Loader2 size={24} className="animate-spin" style={{ color: '#605bff' }} />
        </div>
      )}

      {/* Reminders Section */}
      <Section heading={`Reminders (${reminderCards.length})`} cards={reminderCards} />

      {/* Alerts Section */}
      <Section heading={`Alerts (${alertCards.length})`} cards={alertCards} />

    </div>
  );
}

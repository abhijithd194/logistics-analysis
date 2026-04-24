import { useEffect, useState } from 'react';
import { Bell, Loader2 } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';
import { Card, CardHeader, CardContent } from '../ui/Card';

export default function AlertsReminders({ vehicleId }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vehicleId) return;

    const fetchReminders = async () => {
      setLoading(true);
      try {
        const data = await vehicleApi.getVehicleReminders(vehicleId);
        // Assuming data could be an array or object containing results. Fallback to empty if fails.
        setReminders(Array.isArray(data) ? data : data?.results || []);
      } catch (err) {
        console.error('Failed to fetch reminders', err);
        setReminders([]); // fallback
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, [vehicleId]);

  if (!vehicleId) return null;

  return (
    <Card>
      <CardHeader 
        title="Alerts & Reminders" 
        icon={Bell} 
        action={
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-600 text-xs font-bold">
              {reminders.length}
            </span>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
              View all
            </button>
          </div>
        }
      />
      <CardContent className="p-0">
        {loading ? (
          <div className="p-6 flex justify-center">
            <Loader2 size={24} className="animate-spin text-indigo-500" />
          </div>
        ) : reminders.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500">
            No active reminders.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {reminders.map((reminder, idx) => (
              <div key={idx} className="p-4 hover:bg-slate-50 transition-colors flex gap-3 items-start">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-red-500 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-900">{reminder.title || 'Reminder Alert'}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{reminder.date || 'Pending action required'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { Activity } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../ui/Card';

const DUMMY_TIMELINE = [
  { id: 1, time: '10:42 AM', title: 'Ignition ON', desc: 'Vehicle started at Main St.', type: 'success' },
  { id: 2, time: '11:15 AM', title: 'Speeding Alert', desc: 'Exceeded 80km/h on Highway 1', type: 'danger' },
  { id: 3, time: '12:30 PM', title: 'Idle Warning', desc: 'Idling for more than 10 minutes', type: 'warning' },
  { id: 4, time: '01:45 PM', title: 'Ignition OFF', desc: 'Vehicle stopped at Warehouse', type: 'default' },
];

export default function ActivityTimeline() {
  const getDotColor = (type) => {
    switch(type) {
      case 'success': return 'bg-emerald-500 border-emerald-200';
      case 'danger': return 'bg-red-500 border-red-200';
      case 'warning': return 'bg-amber-500 border-amber-200';
      default: return 'bg-slate-500 border-slate-200';
    }
  };

  return (
    <Card>
      <CardHeader title="Activity Timeline" icon={Activity} />
      <CardContent>
        <div className="relative pl-6 space-y-6">
          {/* Vertical Line */}
          <div className="absolute top-2 bottom-2 left-[11px] w-px bg-slate-200" />
          
          {DUMMY_TIMELINE.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline Dot */}
              <div className={`absolute -left-[30px] top-1.5 w-3 h-3 rounded-full border-[3px] shadow-sm z-10 ${getDotColor(item.type)}`} />
              
              <div>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  <span className="text-xs font-medium text-slate-400">{item.time}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

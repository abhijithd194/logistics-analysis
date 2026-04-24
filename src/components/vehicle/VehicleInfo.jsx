import { useEffect, useState } from 'react';
import { Car, User, Info, Loader2 } from 'lucide-react';
import { vehicleApi } from '../../api/vehicle';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';

export default function VehicleInfo({ vehicleId }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vehicleId) return;
    
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await vehicleApi.getVehicleDetails(vehicleId);
        setDetails(data);
      } catch (err) {
        console.error('Failed to load vehicle details', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [vehicleId]);

  if (!vehicleId) {
    return (
      <Card className="h-full bg-slate-50/50 border-dashed flex items-center justify-center min-h-[300px]">
        <div className="text-center text-slate-400">
          <Car size={48} className="mx-auto mb-3 opacity-20" />
          <p>Select a vehicle to view details</p>
        </div>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="h-full flex items-center justify-center min-h-[300px]">
        <Loader2 size={32} className="animate-spin text-indigo-500" />
      </Card>
    );
  }

  if (!details) return null;

  return (
    <div className="space-y-6 h-full">
      {/* Overview Card */}
      <Card>
        <CardContent className="flex items-center gap-6">
          <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 shrink-0">
            <Car size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{details.veh_no || 'N/A'}</h2>
            <p className="text-slate-500 font-medium">{details.veh_name || 'Unknown Name'}</p>
            <div className="mt-2 flex gap-2">
              <Badge variant="primary">{details.make || 'N/A'}</Badge>
              <Badge variant="default">{details.model || 'N/A'}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Panel */}
      <Card>
        <CardHeader title="Vehicle Information" icon={Info} />
        <CardContent>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6">
            <div>
              <dt className="text-sm font-medium text-slate-500">Odometer</dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">
                {details.odometer ? `${details.odometer} km` : 'N/A'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500">Engine Number</dt>
              <dd className="mt-1 text-sm font-mono text-slate-900 break-all">
                {details.engine_no || 'N/A'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500">Insurance Date</dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">
                {details.insurance_date || 'N/A'}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500">Dealer</dt>
              <dd className="mt-1 text-sm font-bold text-slate-900">
                {details.dealer || 'N/A'}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Driver Information */}
      <Card>
        <CardHeader title="Driver Information" icon={User} />
        <CardContent>
          {/* Using fallback since API doesn't provide driver info in sample */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 border-dashed">
            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
              <User size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">Driver not assigned</p>
              <p className="text-xs font-medium text-slate-500">No driver linked to this vehicle.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

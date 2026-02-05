import { useState } from 'react';
import { getAppointmentsByProvider } from '../utils/api';

export default function AdminDashboard() {
  const [providerId, setProviderId] = useState('');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    setAppointments([]);
    try {
      const r = await getAppointmentsByProvider(Number(providerId));
      setAppointments(r || []);
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard - Provider Appointments</h2>
      <div className="flex gap-2 items-end mb-4">
        <div>
          <label className="block text-sm font-medium">Provider ID</label>
          <input className="mt-1 input" value={providerId} onChange={e=>setProviderId(e.target.value)} />
        </div>
        <div>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={load} disabled={loading || !providerId}>{loading ? 'Loading...' : 'Load'}</button>
        </div>
      </div>

      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {appointments.length === 0 && <div className="text-gray-500">No appointments</div>}
        {appointments.map((a:any) => (
          <div key={a.id} className="p-3 border rounded">
            <div className="text-sm text-gray-600">ID: {a.id} — Status: {a.status}</div>
            <div className="font-medium">Patient: {a.patientName} ({a.patientId})</div>
            <div className="text-sm">Provider: {a.providerName} ({a.providerId})</div>
            <div className="text-sm">{new Date(a.startTime).toLocaleString()} — {new Date(a.endTime).toLocaleString()}</div>
            <div className="mt-2 text-sm text-gray-700">{a.notes}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

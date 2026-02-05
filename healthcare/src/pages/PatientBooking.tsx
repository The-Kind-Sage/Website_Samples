import { useState } from 'react';
import { postAppointment } from '../utils/api';

export default function PatientBooking() {
  const [patientId, setPatientId] = useState('');
  const [providerId, setProviderId] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const payload = {
        patientId: Number(patientId),
        providerId: Number(providerId),
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        notes,
      };
      const r = await postAppointment(payload);
      setResult(r);
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Book an Appointment (Patient)</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Patient ID</label>
          <input className="mt-1 input" value={patientId} onChange={e=>setPatientId(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Provider ID</label>
          <input className="mt-1 input" value={providerId} onChange={e=>setProviderId(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Start Time</label>
          <input type="datetime-local" className="mt-1 input" value={startTime} onChange={e=>setStartTime(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">End Time</label>
          <input type="datetime-local" className="mt-1 input" value={endTime} onChange={e=>setEndTime(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Notes</label>
          <textarea className="mt-1 input" value={notes} onChange={e=>setNotes(e.target.value)} />
        </div>
        <div>
          <button className="px-4 py-2 bg-teal-600 text-white rounded" disabled={loading}>{loading ? 'Booking...' : 'Book Appointment'}</button>
        </div>
      </form>

      {error && <div className="mt-4 text-red-600">Error: {error}</div>}
      {result && (
        <div className="mt-4 p-4 border rounded bg-green-50">
          <div className="font-semibold">Appointment booked</div>
          <pre className="text-sm">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postAppointment, getAllProviders, getAppointmentsByPatient, updateAppointmentStatus } from '../utils/api';

export default function PatientBooking() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState({ providers: [], appointments: [] });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ error: '', success: '' });

  // Form & Modal States
  const [form, setForm] = useState({ providerId: '', start: '', notes: '', duration: '30' });
  const [reschedule, setReschedule] = useState({ id: null as number | null, time: '' });

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) return navigate('/');
    const parsed = JSON.parse(stored);
    setUser(parsed);
    loadData(parsed.id);
  }, [navigate]);

  const loadData = async (uid: number) => {
    setLoading(true);
    try {
      const [p, a] = await Promise.all([getAllProviders(), getAppointmentsByPatient(uid)]);
      setData({ providers: p || [], appointments: a || [] });
    } catch { setMsg({ ...msg, error: 'Sync failed' }); }
    finally { setLoading(false); }
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const end = new Date(new Date(form.start).getTime() + parseInt(form.duration) * 60000).toISOString().slice(0, 16);
      await postAppointment({ 
        patientId: user.id, providerId: Number(form.providerId), 
        startTime: form.start, endTime: end, notes: form.notes 
      });
      setMsg({ error: '', success: 'Booked!' });
      loadData(user.id);
    } catch (err: any) { setMsg({ success: '', error: err.message }); }
    finally { setLoading(false); }
  };

  const handleReschedule = async () => {
    if (!reschedule.id || !reschedule.time) return;
    try {
      await updateAppointmentStatus(reschedule.id, "Rescheduled"); // Example API call
      setReschedule({ id: null, time: '' });
      loadData(user.id);
    } catch { setMsg({ ...msg, error: 'Update failed' }); }
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <nav className="flex gap-4 mb-6 border-b pb-2">
        {['overview', 'book', 'history'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className={`capitalize ${activeTab === t ? 'text-teal-600 font-bold' : ''}`}>{t}</button>
        ))}
        <button onClick={() => { localStorage.clear(); navigate('/'); }} className="ml-auto text-red-500">Logout</button>
      </nav>

      {msg.error && <p className="text-red-500 bg-red-50 p-2 rounded">{msg.error}</p>}
      {msg.success && <p className="text-green-500 bg-green-50 p-2 rounded">{msg.success}</p>}

      {activeTab === 'book' && (
        <form onSubmit={handleBook} className="grid gap-4 bg-white p-6 shadow-md rounded-xl">
          <select onChange={e => setForm({...form, providerId: e.target.value})} className="border p-2 rounded">
            <option value="">Select Doctor</option>
            {data.providers.map((d: any) => <option key={d.id} value={d.id}>Dr. {d.name}</option>)}
          </select>
          <input type="datetime-local" onChange={e => setForm({...form, start: e.target.value})} className="border p-2 rounded" />
          <button className="bg-teal-600 text-white p-2 rounded font-bold">{loading ? '...' : 'Confirm Booking'}</button>
        </form>
      )}

      {activeTab === 'history' && (
        <div className="grid gap-2">
          {data.appointments.map((a: any) => (
            <div key={a.id} className="border p-4 rounded-lg flex justify-between">
              <div><b>{a.providerName || `Dr. ${a.providerId}`}</b> <p>{new Date(a.startTime).toLocaleString()}</p></div>
              <button onClick={() => setReschedule({ id: a.id, time: '' })} className="text-teal-600 underline">Reschedule</button>
            </div>
          ))}
        </div>
      )}

      {reschedule.id && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl">
            <h2 className="font-bold mb-4">New Date for #{reschedule.id}</h2>
            <input type="datetime-local" value={reschedule.time} onChange={e => setReschedule({...reschedule, time: e.target.value})} className="border p-2 mb-4 w-full" />
            <div className="flex gap-2">
              <button onClick={() => setReschedule({ id: null, time: '' })} className="flex-1">Cancel</button>
              <button onClick={handleReschedule} className="flex-1 bg-teal-600 text-white rounded">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
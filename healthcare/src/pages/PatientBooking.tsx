import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postAppointment } from '../utils/api';

export default function PatientBooking() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [patientId, setPatientId] = useState('1');
  const [providerId, setProviderId] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showRescheduleModal, setShowRescheduleModal] = useState<number | null>(null);
  const [showCancelConfirm, setShowCancelConfirm] = useState<number | null>(null);
  const [rescheduleDatetime, setRescheduleDatetime] = useState('');
  const [appointments, setAppointments] = useState([
    { id: 1, provider: 'Dr. Priya Sharma', date: '2026-02-10', time: '10:00 AM', type: 'General Checkup', status: 'Scheduled' },
    { id: 2, provider: 'Dr. Rajesh Kumar', date: '2026-02-15', time: '2:30 PM', type: 'Consultation', status: 'Scheduled' },
  ]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const submit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg('');
    try {
      // Convert datetime-local format (YYYY-MM-DDTHH:mm) to ISO format (YYYY-MM-DDTHH:mm:ss)
      const formatDateTime = (dt: string) => {
        if (!dt) return null;
        // datetime-local returns "YYYY-MM-DDTHH:mm", add seconds
        return dt.includes(':') && dt.match(/T\d{2}:\d{2}$/) ? dt + ':00' : dt;
      };

      const payload = {
        patientId: Number(patientId),
        providerId: Number(providerId),
        startTime: formatDateTime(startTime),
        endTime: formatDateTime(endTime),
        notes,
      };
      
      console.log('📤 Sending appointment request:', payload);
      const response = await postAppointment(payload);
      console.log('✅ Appointment created:', response);
      
      setSuccessMsg('✓ Appointment booked successfully!');
      setAppointments([...appointments, {
        id: appointments.length + 1,
        provider: `Dr. ${providerId === '3' ? 'Priya Sharma' : providerId === '4' ? 'Rajesh Kumar' : 'Anjali Poudel'}`,
        date: new Date(startTime).toLocaleDateString(),
        time: new Date(startTime).toLocaleTimeString(),
        type: 'Medical Appointment',
        status: 'Scheduled'
      }]);
      setPatientId('1');
      setProviderId('');
      setStartTime('');
      setEndTime('');
      setDuration('');
      setNotes('');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      console.error('❌ Booking failed:', err);
      setError(err.message || 'Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MediConnect Pro</h1>
              <p className="text-xs text-gray-500">Patient Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-medium transition-all duration-200 text-sm">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {['overview', 'book', 'history'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-2 font-medium transition-all capitalize ${
                activeTab === tab
                  ? 'border-b-2 border-teal-500 text-teal-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' && '📊 Overview'}
              {tab === 'book' && '📅 Book Appointment'}
              {tab === 'history' && '📋 My Appointments'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-teal-100 text-sm font-medium">Upcoming Appointments</p>
                    <p className="text-4xl font-bold mt-2">{appointments.length}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total Consultations</p>
                    <p className="text-4xl font-bold mt-2">12</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Health Score</p>
                    <p className="text-4xl font-bold mt-2">92/100</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Your Medical Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Date of Birth</span>
                    <span className="font-medium text-gray-900">January 15, 1990</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Blood Type</span>
                    <span className="font-medium text-gray-900">O+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Height</span>
                    <span className="font-medium text-gray-900">5'10"</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Weight</span>
                    <span className="font-medium text-gray-900">75 kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Last Checkup</span>
                    <span className="font-medium text-gray-900">Dec 20, 2025</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Phone</span>
                    <span className="font-medium text-gray-900">{user?.phone || 'Not provided'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Book Appointment Tab */}
        {activeTab === 'book' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule an Appointment</h2>
              
              {successMsg && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                  {successMsg}
                </div>
              )}
              
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Select Doctor *</label>
                  <select value={providerId} onChange={e => setProviderId(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition">
                    <option value="">Choose a doctor...</option>
                    <option value="3">Dr. Priya Sharma - General Practice</option>
                    <option value="4">Dr. Rajesh Kumar - Cardiology</option>
                    <option value="5">Dr. Anjali Poudel - Dermatology</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Date & Time *</label>
                    <input type="datetime-local" value={startTime} onChange={e => setStartTime(e.target.value)} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Duration *</label>
                    <select value={duration} onChange={e => {
                      setDuration(e.target.value);
                      if (startTime && e.target.value) {
                        const start = new Date(startTime);
                        const mins = parseInt(e.target.value);
                        const end = new Date(start.getTime() + mins * 60000);
                        setEndTime(end.toISOString().slice(0, 16));
                      }
                    }} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition">
                      <option value="">Select duration...</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Appointment Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition">
                    <option>General Checkup</option>
                    <option>Follow-up</option>
                    <option>Consultation</option>
                    <option>Lab Tests</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Notes / Description</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} placeholder="Describe your symptoms or concerns..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition resize-none" />
                </div>

                <button type="submit" disabled={loading} className="w-full px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading ? 'Booking...' : 'Book Appointment'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Appointments History Tab */}
        {activeTab === 'history' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Appointments</h2>
            <div className="space-y-4">
              {appointments.map((apt: any) => (
                <div key={apt.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{apt.provider}</h3>
                          <p className="text-sm text-gray-500">{apt.type}</p>
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      apt.status === 'Scheduled' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span>📅</span>
                      <span>{apt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>🕒</span>
                      <span>{apt.time}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button onClick={() => setShowRescheduleModal(apt.id)} className="px-4 py-2 text-teal-600 hover:bg-teal-50 rounded-lg font-medium transition">Reschedule</button>
                    <button onClick={() => setShowCancelConfirm(apt.id)} className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition">Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Reschedule Modal */}
      {showRescheduleModal !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Reschedule Appointment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">New Date & Time</label>
                <input type="datetime-local" value={rescheduleDatetime} onChange={e => setRescheduleDatetime(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowRescheduleModal(null)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">Cancel</button>
                <button onClick={() => { setAppointments(appointments.map(a => a.id === showRescheduleModal ? { ...a, date: new Date(rescheduleDatetime).toLocaleDateString(), time: new Date(rescheduleDatetime).toLocaleTimeString() } : a)); setShowRescheduleModal(null); setRescheduleDatetime(''); }} className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition">Confirm</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cancel Appointment?</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to cancel this appointment? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowCancelConfirm(null)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">Keep It</button>
              <button onClick={() => { setAppointments(appointments.filter(a => a.id !== showCancelConfirm)); setShowCancelConfirm(null); }} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition">Cancel Appointment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAppointmentsByProvider, getAllAppointments } from '../utils/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [providerId, setProviderId] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [showProviderDetail, setShowProviderDetail] = useState<number | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/');
    }
    loadAllAppointments();
  }, [navigate]);

  const loadAllAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllAppointments();
      
      // Format dates for display
      const formattedData = (data || []).map((apt: any) => ({
        ...apt,
        date: new Date(apt.startTime).toLocaleDateString(),
        time: new Date(apt.startTime).toLocaleTimeString(),
        doctorName: apt.providerName || `Dr. Provider ${apt.providerId}`,
      }));
      
      setAppointments(formattedData);
      filterAppointmentsWithData(formattedData);
    } catch (err: any) {
      console.error('Failed to load appointments:', err);
      setError(err.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const load = async () => {
    if (!providerId) return;
    setLoading(true);
    setError(null);
    try {
      const r = await getAppointmentsByProvider(Number(providerId));
      setAppointments(r || []);
      filterAppointmentsWithData(r || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const filterAppointmentsWithData = (data: any[]) => {
    let filtered = data;
    
    if (searchQuery) {
      filtered = filtered.filter(apt => 
        apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(apt => apt.status === filterStatus);
    }
    
    setFilteredAppointments(filtered);
  };

  useEffect(() => {
    filterAppointmentsWithData(appointments);
  }, [searchQuery, filterStatus, appointments]);

  const updateAppointmentStatus = (id: number, newStatus: string) => {
    const updated = appointments.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    );
    setAppointments(updated);
    filterAppointmentsWithData(updated);
  };

  if (!user) return null;

  const stats = {
    totalAppointments: appointments.length,
    confirmedAppointments: appointments.filter(a => a.status === 'Confirmed').length,
    totalPatients: new Set(appointments.map(a => a.patientId)).size,
    completedAppointments: appointments.filter(a => a.status === 'Completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-indigo-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">MediConnect Pro</h1>
              <p className="text-xs text-gray-500">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-indigo-600 font-semibold">ADMIN</p>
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
          {['overview', 'appointments', 'providers'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-2 font-medium transition-all capitalize ${
                activeTab === tab
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'overview' && '📊 Overview'}
              {tab === 'appointments' && '📅 Appointments'}
              {tab === 'providers' && '👨‍⚕️ Providers'}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total Appointments</p>
                    <p className="text-3xl font-bold mt-2">{stats.totalAppointments}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Confirmed</p>
                    <p className="text-3xl font-bold mt-2">{stats.confirmedAppointments}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Unique Patients</p>
                    <p className="text-3xl font-bold mt-2">{stats.totalPatients}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">Completed</p>
                    <p className="text-3xl font-bold mt-2">{stats.completedAppointments}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1m2-1v2.5M12 21v-7.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {appointments.slice(0, 5).map((apt: any) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-indigo-600 font-bold">{apt.patientName.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{apt.patientName}</p>
                        <p className="text-sm text-gray-500">Appointment with {apt.doctorName}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                      apt.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            {/* Search & Filter */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex flex-col lg:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Search by patient or doctor name..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
                <select
                  value={filterStatus}
                  onChange={e => setFilterStatus(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="PENDING">Pending</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                <button
                  onClick={loadAllAppointments}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Refresh
                </button>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            {/* Appointments Table */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Patient</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Doctor</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date & Time</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                          No appointments found
                        </td>
                      </tr>
                    ) : (
                      filteredAppointments.map((apt: any) => (
                        <tr key={apt.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900">{apt.patientName}</p>
                              <p className="text-sm text-gray-500">ID: {apt.patientId}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-900">{apt.doctorName}</td>
                          <td className="px-6 py-4 text-gray-900">
                            <div className="text-sm">{apt.date}</div>
                            <div className="text-sm text-gray-500">{apt.time}</div>
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={apt.status}
                              onChange={e => updateAppointmentStatus(apt.id, e.target.value)}
                              className={`px-3 py-1 rounded-full text-sm font-semibold border-0 cursor-pointer ${
                                apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                apt.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}
                            >
                              <option>Pending</option>
                              <option>Confirmed</option>
                              <option>Completed</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 space-x-2">
                            <button onClick={() => { setEditingId(apt.id); setEditingStatus(apt.status); }} className="px-3 py-1 text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition">Edit</button>
                            <button onClick={() => setShowDeleteConfirm(apt.id)} className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition">Delete</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Providers Tab */}
        {activeTab === 'providers' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Search Provider ID</label>
                  <input
                    type="text"
                    value={providerId}
                    onChange={e => setProviderId(e.target.value)}
                    placeholder="Enter provider ID..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  />
                </div>
                <button
                  onClick={load}
                  disabled={loading || !providerId}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Loading...' : 'Load'}
                </button>
              </div>
            </div>

            {/* Providers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {['Priya Sharma', 'Rajesh Kumar', 'Anjali Poudel', 'Deepak Rai', 'Sneha Gurung', 'Ashok Thapa'].map((name, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
                      {name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Dr. {name}</h3>
                      <p className="text-sm text-gray-500">ID: {i + 1}</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Specialization</span>
                      <span className="font-medium text-gray-900">{['General Practice', 'Cardiology', 'Dermatology', 'Neurology', 'Orthopedic', 'Pediatrics'][i]}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Experience</span>
                      <span className="font-medium text-gray-900">{5 + i} years</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Patients</span>
                      <span className="font-medium text-gray-900">{20 + i * 5}</span>
                    </div>
                  </div>
                  <button onClick={() => setShowProviderDetail(i)} className="w-full px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg font-medium transition">View Details</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {editingId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Appointment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Status</label>
                <select value={editingStatus} onChange={e => setEditingStatus(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditingId(null)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">Cancel</button>
                <button onClick={() => { updateAppointmentStatus(editingId, editingStatus); setEditingId(null); }} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Delete Appointment?</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this appointment? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">Cancel</button>
              <button onClick={() => { setAppointments(appointments.filter(a => a.id !== showDeleteConfirm)); setShowDeleteConfirm(null); }} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Provider Details Modal */}
      {showProviderDetail !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-xl">
            <button onClick={() => setShowProviderDetail(null)} className="float-right text-gray-500 hover:text-gray-700">✕</button>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Provider Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-lg font-semibold text-gray-900">Dr. {['Priya Sharma', 'Rajesh Kumar', 'Anjali Poudel', 'Deepak Rai', 'Sneha Gurung', 'Ashok Thapa'][showProviderDetail]}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Specialization</p>
                <p className="text-lg font-semibold text-gray-900">{['General Practice', 'Cardiology', 'Dermatology', 'Neurology', 'Orthopedic', 'Pediatrics'][showProviderDetail]}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Experience</p>
                <p className="text-lg font-semibold text-gray-900">{5 + showProviderDetail} years</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Patients</p>
                <p className="text-lg font-semibold text-gray-900">{20 + showProviderDetail * 5}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Rating</p>
                <p className="text-lg font-semibold text-gray-900">⭐ 4.{8 - showProviderDetail}/5</p>
              </div>
              <button onClick={() => setShowProviderDetail(null)} className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

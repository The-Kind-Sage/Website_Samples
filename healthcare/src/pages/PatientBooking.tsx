import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postAppointment, getAllProviders, getAppointmentsByPatient, updateAppointmentStatus, rescheduleAppointment, getPatientMedicalRecords } from '../utils/api';


export default function PatientBooking() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Data States
  const [providers, setProviders] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<any[]>([]);

  // Form States
  const [form, setForm] = useState({ 
    providerId: '', 
    start: '', 
    notes: '', 
    duration: '30' 
  });



  // Reschedule Modal State
  const [reschedule, setReschedule] = useState<{ id: number | null; time: string }>({ 
    id: null, 
    time: '' 
  });

  // Cancel Confirmation Modal
  const [showCancelConfirm, setShowCancelConfirm] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      navigate('/');
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      console.log('Patient Dashboard - User data:', parsed);
      
      const userRole = (parsed.userType || parsed.role || '').toUpperCase();
      
      if (userRole === 'ADMIN') {
        navigate('/admin');
        return;
      }
      
      setUser(parsed);
      loadData(parsed.id);
    } catch (err) {
      console.error('Error parsing user data:', err);
      localStorage.removeItem('user');
      navigate('/');
    }
  }, [navigate]);

  // Auto-hide success message
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  // Load medical records when records tab is selected
  useEffect(() => {
    if (activeTab === 'records' && user && medicalRecords.length === 0) {
      getPatientMedicalRecords(user.id)
        .then(data => setMedicalRecords(data || []))
        .catch(err => {
          console.error('Failed to load medical records:', err);
          setMedicalRecords([]);
        });
    }
  }, [activeTab, user, medicalRecords.length]);

  const loadData = async (userId: number) => {
  setLoading(true);
  setError(null);
  try {
    const [providersData, appointmentsData] = await Promise.all([
      getAllProviders(),
      getAppointmentsByPatient(userId)
    ]);

    console.log('Loaded providers:', providersData);
    console.log('Loaded appointments:', appointmentsData);

    setProviders(providersData || []);

    const formattedApts = (appointmentsData || []).map((apt: any) => ({
      ...apt,
      displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
      displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A',
      providerName: apt.providerName || `Provider #${apt.providerId}`,
      status: apt.status || 'Pending'
    }));
    setAppointments(formattedApts);

    // Load medical records separately for the records tab
    if (activeTab === 'records') {
      try {
        const recordsData = await getPatientMedicalRecords(userId);
        setMedicalRecords(recordsData || []);
      } catch (err) {
        console.error('Failed to load medical records:', err);
        setMedicalRecords([]);
      }
    }
  } catch (err: any) {
    console.error('Load error:', err);
    setError('Failed to load data. Please try again.');
  } finally {
    setLoading(false);
  }
};
  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.providerId || !form.start) {
      setError('Please select a doctor and appointment time.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const startDate = new Date(form.start);
      const endDate = new Date(startDate.getTime() + parseInt(form.duration) * 60000);
      
      await postAppointment({ 
        patientId: user.id, 
        providerId: Number(form.providerId), 
        startTime: form.start,
        endTime: endDate.toISOString().slice(0, 16),
        notes: form.notes 
      });

      setSuccessMsg('Appointment booked successfully!');
      setForm({ providerId: '', start: '', notes: '', duration: '30' });
      await loadData(user.id);
      setActiveTab('history');
    } catch (err: any) {
      console.error('Booking error:', err);
      setError('Failed to book appointment: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleReschedule = async () => {
  if (!reschedule.id || !reschedule.time) {
    setError('Please select a new time.');
    return;
  }

  setLoading(true);
  setError(null);

  try {
    const start = new Date(reschedule.time);
    const end = new Date(start.getTime() + parseInt(form.duration || '30') * 60000);

    await rescheduleAppointment(
      reschedule.id,
      start.toISOString(),
      end.toISOString()
    );

    setSuccessMsg(`Appointment #${reschedule.id} rescheduled successfully!`);
    setReschedule({ id: null, time: '' });
    await loadData(user.id);
  } catch (err: any) {
    setError('Failed to reschedule: ' + (err.message || 'Unknown error'));
  } finally {
    setLoading(false);
  }
};

  const handleCancelAppointment = async () => {
    if (!showCancelConfirm) return;

    setLoading(true);
    setError(null);

    try {
      await updateAppointmentStatus(showCancelConfirm, "Cancelled");
      setSuccessMsg(`Appointment #${showCancelConfirm} cancelled successfully!`);
      setShowCancelConfirm(null);
      await loadData(user.id);
    } catch (err: any) {
      console.error('Cancel error:', err);
      setError('Failed to cancel appointment: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'confirmed';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'pending';
    }
  };

  // Get stats
  const upcomingCount = appointments.filter(a => 
    a.status !== 'Cancelled' && a.status !== 'Completed'
  ).length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;
  const cancelledCount = appointments.filter(a => a.status === 'Cancelled').length;

  if (!user) {
    return (
      <div className="loading-mask">
        <div className="loader-icon"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="patient-layout-wrapper">
      
      {/* Loading Mask */}
      {loading && (
        <div className="loading-mask">
          <div className="loader-icon"></div>
          <p>Processing...</p>
        </div>
      )}

      {/* Header */}
      <header className="patient-navbar">
        <div className="nav-brand">
  <div className="brand-icon">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  </div>
  MediConnect <span>Patient Portal</span>
</div>
        <div className="nav-user">
          <div className="user-avatar">
            {user.firstName?.charAt(0) || user.name?.charAt(0) || 'P'}
          </div>
          <div className="user-info">
            <span className="user-name">{user.firstName || user.name || 'Patient'}</span>
            <span className="user-role">Patient</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="patient-main-content">
        
        {/* Success Message */}
        {successMsg && (
          <div className="success-alert-box">
            <span className="success-icon">✓</span>
            <p>{successMsg}</p>
            <button className="close-success" onClick={() => setSuccessMsg(null)}>×</button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-alert-box">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button className="close-error" onClick={() => setError(null)}>×</button>
          </div>
        )}

        {/* Tab Navigation */}
        <nav className="patient-tabs">
          <button 
            className={activeTab === 'overview' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('overview')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            Overview
          </button>
          <button 
            className={activeTab === 'book' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('book')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <line x1="12" y1="14" x2="12" y2="18" />
              <line x1="10" y1="16" x2="14" y2="16" />
            </svg>
            Book Appointment
          </button>
          <button 
            className={activeTab === 'history' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('history')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            My Appointments
          </button>


 {/* ✅ NEW TAB */}
  <button 
    className={activeTab === 'records' ? 'tab-link active' : 'tab-link'} 
    onClick={() => setActiveTab('records')}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
    Medical Reports
  </button>

  <button 
    className="tab-link refresh-btn" 
    onClick={() => loadData(user.id)}
    style={{ marginLeft: 'auto', flex: 'none', maxWidth: '120px' }}
  >
    ↻ Refresh
  </button>
        </nav>

        <section className="tab-panel-container">




        {activeTab === 'records' && (
          <div className="history-section">
            <div className="history-header">
              <h2>My Medical Reports</h2>
              <p>View diagnoses, prescriptions, and notes from your doctor</p>
            </div>

            {medicalRecords.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <h3>No Medical Reports Yet</h3>
                <p>Once your doctor creates a medical report, it will appear here.</p>
              </div>
            ) : (
              <div className="appointments-grid">
                {medicalRecords.map((rec: any) => (
                  <div key={rec.id} className="appointment-card">
                    <div className="apt-card-header">
                      <span className="apt-id">Report #{rec.id}</span>
                      <span className="status-pill completed">Medical Record</span>
                    </div>
                    
                    <div className="apt-card-body">
                      <div className="apt-doctor">
                        <div className="doctor-avatar-small">
                          {rec.doctorName?.charAt(0) || 'D'}
                        </div>
                        <div>
                          <h4>Dr. {rec.doctorName}</h4>
                          <p>{new Date(rec.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {rec.diagnosis && (
                        <div className="apt-notes">
                          <strong>Diagnosis:</strong>
                          <p>{rec.diagnosis}</p>
                        </div>
                      )}

                      {rec.prescription && (
                        <div className="apt-notes" style={{ marginTop: '0.75rem' }}>
                          <strong>Prescription:</strong>
                          <p>{rec.prescription}</p>
                        </div>
                      )}

                      {rec.notes && (
                        <div className="apt-notes" style={{ marginTop: '0.75rem' }}>
                          <strong>Notes:</strong>
                          <p>{rec.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}





          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="patient-overview">
              {/* Welcome Card */}
              <div className="welcome-card">
                <div className="welcome-content">
                  <h2>Welcome back, {user.firstName || user.name || 'Patient'}! <span className="wave-emoji">👋</span></h2>
                  <p>Manage your healthcare appointments with ease. Book new appointments, view your history, and stay on top of your health.</p>
                  <button className="book-now-btn" onClick={() => setActiveTab('book')}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Book New Appointment
                  </button>
                </div>
                <div className="welcome-illustration">
                  <svg viewBox="0 0 200 200" fill="none">
                    <circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.1)" />
                    <circle cx="100" cy="100" r="60" fill="rgba(255,255,255,0.1)" />
                    <path d="M100 60 L100 100 L130 115" stroke="white" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="100" cy="100" r="8" fill="white" />
                  </svg>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="overview-grid">
                <div className="overview-card">
                  <div className="card-icon upcoming">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h4>Upcoming</h4>
                    <div className="stat-value">{upcomingCount}</div>
                    <p className="stat-subtitle">Scheduled appointments</p>
                  </div>
                </div>

                <div className="overview-card">
                  <div className="card-icon completed">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h4>Completed</h4>
                    <div className="stat-value color-green">{completedCount}</div>
                    <p className="stat-subtitle">Past visits</p>
                  </div>
                </div>

                <div className="overview-card">
                  <div className="card-icon cancelled">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h4>Cancelled</h4>
                    <div className="stat-value color-red">{cancelledCount}</div>
                    <p className="stat-subtitle">Cancelled bookings</p>
                  </div>
                </div>

                <div className="overview-card">
                  <div className="card-icon doctors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 00-3-3.87" />
                      <path d="M16 3.13a4 4 0 010 7.75" />
                    </svg>
                  </div>
                  <div className="card-content">
                    <h4>Available Doctors</h4>
                    <div className="stat-value color-indigo">{providers.length}</div>
                    <p className="stat-subtitle">Ready to help you</p>
                  </div>
                </div>
              </div>

              {/* Recent Appointments */}
              {appointments.length > 0 && (
                <div className="recent-appointments-card">
                  <div className="card-header">
                    <h3>Recent Appointments</h3>
                    <button className="view-all-btn" onClick={() => setActiveTab('history')}>
                      View All →
                    </button>
                  </div>
                  <div className="appointments-list">
                    {appointments.slice(0, 3).map((apt) => (
                      <div key={apt.id} className="appointment-item">
                        <div className="apt-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        <div className="apt-details">
                          <h4>{apt.providerName}</h4>
                          <p>{apt.displayDate} at {apt.displayTime}</p>
                        </div>
                        <span className={`status-pill ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* BOOK APPOINTMENT PANEL */}
          {activeTab === 'book' && (
            <div className="booking-section">
              <div className="booking-card">
                <div className="booking-header">
                  <h2>Book New Appointment</h2>
                  <p>Select your preferred doctor and time slot</p>
                </div>
                
                <form onSubmit={handleBook} className="booking-form">
                  <div className="form-group">
                    <label>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      Select Doctor
                    </label>
                    <select 
                      value={form.providerId}
                      onChange={e => setForm({...form, providerId: e.target.value})}
                      required
                    >
                      <option value="">Choose a doctor...</option>
                      {providers.map((doc: any) => (
                        <option key={doc.id} value={doc.userId}>
                          Dr. {doc.name} - {doc.specialty || 'General Practice'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        Date & Time
                      </label>
                      <input 
                        type="datetime-local" 
                        value={form.start}
                        onChange={e => setForm({...form, start: e.target.value})}
                        min={new Date().toISOString().slice(0, 16)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        Duration
                      </label>
                      <select 
                        value={form.duration}
                        onChange={e => setForm({...form, duration: e.target.value})}
                      >
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60">1 hour</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                      </svg>
                      Notes (Optional)
                    </label>
                    <textarea 
                      placeholder="Describe your symptoms or reason for visit..."
                      value={form.notes}
                      onChange={e => setForm({...form, notes: e.target.value})}
                      rows={4}
                    />
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="btn-loader"></span>
                        Booking...
                      </>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        Confirm Booking
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Available Doctors Preview */}
              <div className="doctors-preview">
                <h3>Available Doctors</h3>
                <div className="doctors-list">
                  {providers.slice(0, 4).map((doc: any) => (
                    <div key={doc.id} className="doctor-card-mini">
                      <div className="doctor-avatar">
                        {doc.name?.charAt(0) || 'D'}
                      </div>
                      <div className="doctor-info">
                        <h4>Dr. {doc.name}</h4>
                        <p>{doc.specialty || 'General Practice'}</p>
                      </div>
                      <button 
                        className="select-btn"
                        onClick={() => setForm({...form, providerId: doc.userId.toString()})}
                      >
                        Select
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* APPOINTMENT HISTORY PANEL */}
          {activeTab === 'history' && (
            <div className="history-section">
              <div className="history-header">
                <h2>My Appointments</h2>
                <p>View and manage your appointment history</p>
              </div>

              {appointments.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <h3>No Appointments Yet</h3>
                  <p>Book your first appointment to get started!</p>
                  <button className="book-now-btn" onClick={() => setActiveTab('book')}>
                    Book Appointment
                  </button>
                </div>
              ) : (
                <div className="appointments-grid">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="appointment-card">
                      <div className="apt-card-header">
                        <span className="apt-id">#{apt.id}</span>
                        <span className={`status-pill ${getStatusColor(apt.status)}`}>
                          {apt.status}
                        </span>
                      </div>
                      
                      <div className="apt-card-body">
                        <div className="apt-doctor">
                          <div className="doctor-avatar-small">
                            {apt.providerName?.charAt(0) || 'D'}
                          </div>
                          <div>
                            <h4>{apt.providerName}</h4>
                            <p>Healthcare Provider</p>
                          </div>
                        </div>
                        
                        <div className="apt-datetime">
                          <div className="datetime-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <span>{apt.displayDate}</span>
                          </div>
                          <div className="datetime-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <span>{apt.displayTime}</span>
                          </div>
                        </div>

                        {apt.notes && (
                          <div className="apt-notes">
                            <p>{apt.notes}</p>
                          </div>
                        )}
                      </div>

                      {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                        <div className="apt-card-actions">
                          <button 
                            className="action-btn reschedule"
                            onClick={() => setReschedule({ id: apt.id, time: '' })}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            Reschedule
                          </button>
                          <button 
                            className="action-btn cancel"
                            onClick={() => setShowCancelConfirm(apt.id)}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="15" y1="9" x2="9" y2="15" />
                              <line x1="9" y1="9" x2="15" y2="15" />
                            </svg>
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          </section>
      </main>







      {/* Reschedule Modal */}
      {reschedule.id && (
        <div className="modal-overlay-bg" onClick={() => setReschedule({ id: null, time: '' })}>
          <div className="modal-dialog-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              Reschedule Appointment #{reschedule.id}
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Select New Date & Time</label>
                <input 
                  type="datetime-local" 
                  value={reschedule.time} 
                  onChange={e => setReschedule({...reschedule, time: e.target.value})}
                  min={new Date().toISOString().slice(0, 16)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setReschedule({ id: null, time: '' })}>
                Cancel
              </button>
              <button className="btn-primary" onClick={handleReschedule}>
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm !== null && (
        <div className="modal-overlay-bg" onClick={() => setShowCancelConfirm(null)}>
          <div className="modal-dialog-box delete-confirm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              Cancel Appointment
            </div>
            <div className="modal-body">
              <p>Are you sure you want to cancel appointment <strong>#{showCancelConfirm}</strong>?</p>
              <p className="warning-text">⚠️ This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowCancelConfirm(null)}>
                Keep Appointment
              </button>
              <button className="btn-danger" onClick={handleCancelAppointment}>
                Yes, Cancel It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



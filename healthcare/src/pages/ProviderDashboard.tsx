import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
   getAppointmentsByProvider,
  getAppointmentsByProviderId,  // ADD THIS
  updateAppointmentStatus,
  getAllProviders,
  getProviderByUserId,  // ADD THIS
  getPatientMedicalRecords,
  updateMedicalRecord,
  createMedicalRecord 
} from '../utils/api';

export default function ProviderDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Data States
  const [appointments, setAppointments] = useState<any[]>([]);
  const [todayAppointments, setTodayAppointments] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [medicalRecords, setMedicalRecords] = useState<any[]>([]);

  // Filter States
  const [dateFilter, setDateFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Calendar States
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarView, setCalendarView] = useState('day'); // 'day' or 'week'

  // Modal States
  const [showConfirmModal, setShowConfirmModal] = useState<number | null>(null);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [showAddRecordModal, setShowAddRecordModal] = useState(false);

  // Medical Record Form
  const [recordForm, setRecordForm] = useState({
    diagnosis: '',
    prescription: '',
    notes: '',
    vitals: {
      bloodPressure: '',
      heartRate: '',
      temperature: '',
      weight: ''
    }
  });

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (!stored) {
      navigate('/');
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      const userRole = (parsed.userType || parsed.role || '').toUpperCase();

      if (userRole !== 'PROVIDER' && userRole !== 'DOCTOR') {
        if (userRole === 'ADMIN') {
          navigate('/admin');
        } else if (userRole === 'PATIENT') {
          navigate('/book');
        } else {
          navigate('/');
        }
        return;
      }

      setUser(parsed);
      loadAllData(parsed.id);
    } catch (err) {
      localStorage.removeItem('user');
      navigate('/');
    }
  }, [navigate]);

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

 const loadAllData = async (userId: number) => {
  setLoading(true);
  setError(null);
  try {
    // For providers, fetch appointments directly using the user ID
    console.log('Fetching appointments for provider user ID:', userId);
    const appointmentsData = await getAppointmentsByProvider(userId);

    console.log('Appointments data:', appointmentsData);

    const formattedApts = (appointmentsData || []).map((apt: any) => ({
      ...apt,
      displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
      displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A',
      patientName: apt.patientName || `Patient #${apt.patientId}`,
      status: apt.status || 'PENDING'
    }));

    setAppointments(formattedApts);

    // Filter today's appointments
    const today = new Date().toDateString();
    const todayApts = formattedApts.filter((apt: any) =>
      new Date(apt.startTime).toDateString() === today
    );
    setTodayAppointments(todayApts);

    // Get unique patients from appointments
    const uniquePatientIds = [...new Set(formattedApts.map((apt: any) => apt.patientId))];
    const patientsList = uniquePatientIds.map(id => {
      const apt = formattedApts.find((a: any) => a.patientId === id);
      return {
        id,
        name: apt?.patientName || `Patient #${id}`,
        lastVisit: apt?.displayDate
      };
    });
    setPatients(patientsList);

  } catch (err: any) {
    console.error('Load error:', err);
    setError('Failed to load data. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const statusUIToBackend: Record<string, string> = {
    Pending: 'PENDING',
    Accepted: 'CONFIRMED',
    Rejected: 'CANCELLED',
    Completed: 'COMPLETED',
  };

  const displayStatusFromBackend = (backendStatus: string) => {
    if (!backendStatus) return 'Pending';
    switch (backendStatus.toUpperCase()) {
      case 'CONFIRMED': return 'Accepted';
      case 'CANCELLED': return 'Rejected';
      case 'COMPLETED': return 'Completed';
      default: return 'Pending';
    }
  };

  const backendStatusFromUI = (uiStatus: string) => {
    return statusUIToBackend[uiStatus] || 'PENDING';
  };

  const handleConfirmAppointment = async (appointmentId: number) => {
    setLoading(true);
    setError(null);
    try {
      await updateAppointmentStatus(appointmentId, 'CONFIRMED');
      setSuccessMsg(`Appointment #${appointmentId} accepted successfully!`);
      setShowConfirmModal(null);
      await loadAllData(user.id);
    } catch (err: any) {
      setError('Failed to accept appointment: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleRejectAppointment = async (appointmentId: number) => {
    setLoading(true);
    setError(null);
    try {
      await updateAppointmentStatus(appointmentId, 'CANCELLED');
      setSuccessMsg(`Appointment #${appointmentId} rejected successfully!`);
      await loadAllData(user.id);
    } catch (err: any) {
      setError('Failed to reject appointment: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteAppointment = async (appointmentId: number) => {
    setLoading(true);
    setError(null);
    try {
      await updateAppointmentStatus(appointmentId, 'COMPLETED');
      setSuccessMsg(`Appointment #${appointmentId} marked as completed.`);
      await loadAllData(user.id);
    } catch (err: any) {
      setError('Failed to complete appointment: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleAppointmentStatusChange = async (appointmentId: number, newStatus: string) => {
    setLoading(true);
    setError(null);
    try {
      const mappedStatus = backendStatusFromUI(newStatus);
      await updateAppointmentStatus(appointmentId, mappedStatus);
      setSuccessMsg(`Appointment #${appointmentId} status updated to ${newStatus}.`);
      await loadAllData(user.id);
    } catch (err: any) {
      setError('Failed to update appointment status: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleViewMedicalRecord = async (patient: any) => {
    setSelectedPatient(patient);
    setLoading(true);
    try {
      const records = await getPatientMedicalRecords(patient.id);
      setMedicalRecords(records || []);
      setShowRecordModal(true);
    } catch (err) {
      // If no records exist, show empty state
      setMedicalRecords([]);
      setShowRecordModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMedicalRecord = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!selectedPatient) return;

  setLoading(true);
  setError(null);
  try {
    await createMedicalRecord({
      patientId: selectedPatient.id,         // ✅ matches DTO
      doctorId: user.id,                     // ✅ matches DTO
      diagnosis: recordForm.diagnosis || null,
      prescription: recordForm.prescription || null,
      notes: recordForm.notes || null,
      bloodPressure: recordForm.vitals.bloodPressure || null,
      heartRate: recordForm.vitals.heartRate || null,
      temperature: recordForm.vitals.temperature || null,
      weight: recordForm.vitals.weight || null
    });

    setSuccessMsg('Medical record added successfully!');
    setShowAddRecordModal(false);
    setRecordForm({
      diagnosis: '',
      prescription: '',
      notes: '',
      vitals: {
        bloodPressure: '',
        heartRate: '',
        temperature: '',
        weight: ''
      }
    });

    // Reload records for the same patient
    await handleViewMedicalRecord(selectedPatient);
  } catch (err: any) {
    console.error('Error adding medical record:', err);
    setError('Failed to add medical record: ' + (err.message || 'Unknown error'));
  } finally {
    setLoading(false);
  }
};

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Generate time slots for the selected date
  const generateTimeSlots = () => {
    const slots = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    
    for (let hour = startHour; hour < endHour; hour++) {
      const timeString = `${hour.toString().padStart(2, '0')}:00`;
      const slotDateTime = new Date(selectedDate);
      slotDateTime.setHours(hour, 0, 0, 0);
      
      // Check if there's an appointment at this time
      const appointment = appointments.find(apt => {
        const aptDate = new Date(apt.startTime);
        return aptDate.toDateString() === selectedDate.toDateString() && 
               aptDate.getHours() === hour;
      });
      
      slots.push({
        time: timeString,
        datetime: slotDateTime,
        appointment: appointment || null,
        isAvailable: !appointment
      });
    }
    
    return slots;
  };

  // Get appointments for selected date
  const getAppointmentsForDate = (date: Date) => {
    return appointments.filter(apt => {
      const aptDate = new Date(apt.startTime);
      return aptDate.toDateString() === date.toDateString();
    });
  };

  // Filter appointments for All Appointments panel
  const getFilteredAppointments = () => {
    let filtered = [...appointments];

    if (dateFilter === 'today') {
      const today = new Date().toDateString();
      filtered = filtered.filter(apt => new Date(apt.startTime).toDateString() === today);
    } else if (dateFilter === 'week') {
      const now = new Date();
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - now.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt.startTime);
        return aptDate >= weekStart && aptDate <= weekEnd;
      });
    }

    if (statusFilter !== 'all') {
      const mappedFilter = statusFilter === 'Accepted' ? 'CONFIRMED'
        : statusFilter === 'Rejected' ? 'CANCELLED'
        : statusFilter.toUpperCase();
      filtered = filtered.filter(apt => (apt.status || '').toUpperCase() === mappedFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(apt =>
        (apt.patientName || '').toLowerCase().includes(query) ||
        apt.id?.toString().includes(query)
      );
    }

    return filtered;
  };

  // Stats
  const pendingCount = appointments.filter(a => (a.status || '').toUpperCase() === 'PENDING').length;
  const confirmedCount = appointments.filter(a => (a.status || '').toUpperCase() === 'CONFIRMED').length;
  const completedCount = appointments.filter(a => (a.status || '').toUpperCase() === 'COMPLETED').length;

  if (!user) {
    return (
      <div className="loading-mask">
        <div className="loader-icon"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="provider-layout-wrapper">
      
      {/* Background Decorations */}
      <div className="provider-bg-decoration">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-shape bg-shape-3"></div>
      </div>

      {loading && (
        <div className="loading-mask">
          <div className="loader-icon"></div>
          <p>Processing...</p>
        </div>
      )}

      {/* Header */}
      <header className="provider-navbar">
        <div className="nav-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </div>
          MediConnect <span>Doctor Portal</span>
        </div>
        <div className="nav-user">
          <div className="user-avatar doctor">
            {user.firstName?.charAt(0) || 'D'}
          </div>
          <div className="user-info">
            <span className="user-name">Dr. {user.firstName || user.name || 'Doctor'}</span>
            <span className="user-role">Healthcare Provider</span>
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
      <main className="provider-main-content">
        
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
        <nav className="provider-tabs">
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
            Dashboard
          </button>
          <button
            className={activeTab === 'schedule' ? 'tab-link active' : 'tab-link'}
            onClick={() => setActiveTab('schedule')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Daily Schedule
          </button>
          <button
            className={activeTab === 'appointments' ? 'tab-link active' : 'tab-link'}
            onClick={() => setActiveTab('appointments')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            All Appointments
          </button>
          <button
            className={activeTab === 'patients' ? 'tab-link active' : 'tab-link'}
            onClick={() => setActiveTab('patients')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            My Patients
          </button>
          <button
            className="tab-link refresh-btn"
            onClick={() => loadAllData(user.id)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
            </svg>
            Refresh
          </button>
        </nav>

        <section className="tab-panel-container">

          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="provider-overview">
              
              {/* Welcome Banner */}
              <div className="provider-welcome-banner">
                <div className="welcome-content">
                  <div className="welcome-badge">
                    <span className="pulse-dot"></span>
                    On Duty
                  </div>
                  <h1>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, Dr. {user.firstName || user.name}! 👨‍⚕️</h1>
                  <p>You have <strong>{todayAppointments.length}</strong> appointments today. {pendingCount > 0 && `${pendingCount} appointments are waiting for confirmation.`}</p>
                  <div className="welcome-actions">
                    <button className="action-primary" onClick={() => setActiveTab('schedule')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      View Today's Schedule
                    </button>
                    <button className="action-secondary" onClick={() => setActiveTab('patients')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>
                      View Patients
                    </button>
                  </div>
                </div>
                <div className="welcome-illustration">
                  <div className="floating-card card-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{todayAppointments.length}</span>
                  </div>
                  <div className="floating-card card-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{confirmedCount}</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card stat-primary">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-label">Today's Appointments</span>
                    <span className="stat-number">{todayAppointments.length}</span>
                  </div>
                </div>

                <div className="stat-card stat-warning">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-label">Pending Confirmation</span>
                    <span className="stat-number">{pendingCount}</span>
                  </div>
                </div>

                <div className="stat-card stat-success">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-label">Confirmed</span>
                    <span className="stat-number">{confirmedCount}</span>
                  </div>
                </div>

                <div className="stat-card stat-info">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-label">Total Patients</span>
                    <span className="stat-number">{patients.length}</span>
                  </div>
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div className="upcoming-section">
                <div className="section-header">
                  <h3>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    Upcoming Today
                  </h3>
                  <button className="view-all-btn" onClick={() => setActiveTab('schedule')}>
                    View All →
                  </button>
                </div>
                <div className="upcoming-list">
                  {todayAppointments.length === 0 ? (
                    <div className="empty-state">
                      <p>No appointments scheduled for today.</p>
                    </div>
                  ) : (
                    todayAppointments.slice(0, 5).map((apt) => (
                      <div key={apt.id} className="upcoming-item">
                        <div className="apt-time">
                          <span className="time">{apt.displayTime}</span>
                        </div>
                        <div className="apt-info">
                          <h4>{apt.patientName}</h4>
                          <span className={`status-pill ${(apt.status || 'PENDING').toLowerCase()}`}>{displayStatusFromBackend(apt.status)}</span>
                        </div>
                        <div className="apt-actions">
                          {apt.status?.toUpperCase() === 'PENDING' && (
                            <button
                              className="btn-confirm"
                              onClick={() => handleConfirmAppointment(apt.id)}
                            >
                              Confirm
                            </button>
                          )}
                          {apt.status?.toUpperCase() === 'CONFIRMED' && (
                            <button
                              className="btn-complete"
                              onClick={() => handleCompleteAppointment(apt.id)}
                            >
                              Complete
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* DAILY SCHEDULE PANEL */}
          {activeTab === 'schedule' && (
            <div className="schedule-section">
              <div className="schedule-header">
                <div>
                  <h2>Schedule Overview</h2>
                  <p>View your appointments and availability</p>
                </div>
                <div className="schedule-controls">
                  <div className="view-toggle">
                    <button 
                      className={calendarView === 'day' ? 'toggle-btn active' : 'toggle-btn'} 
                      onClick={() => setCalendarView('day')}
                    >
                      Day View
                    </button>
                    <button 
                      className={calendarView === 'week' ? 'toggle-btn active' : 'toggle-btn'} 
                      onClick={() => setCalendarView('week')}
                    >
                      Week View
                    </button>
                  </div>
                </div>
              </div>

              {calendarView === 'day' ? (
                <div className="day-calendar">
                  <div className="calendar-header">
                    <button 
                      className="nav-btn" 
                      onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 24 * 60 * 60 * 1000))}
                    >
                      ←
                    </button>
                    <h3>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
                    <button 
                      className="nav-btn" 
                      onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000))}
                    >
                      →
                    </button>
                  </div>
                  
                  <div className="time-slots">
                    {generateTimeSlots().map((slot, index) => (
                      <div key={index} className={`time-slot ${slot.isAvailable ? 'available' : 'booked'}`}>
                        <div className="slot-time">{slot.time}</div>
                        <div className="slot-content">
                          {slot.appointment ? (
                            <div className="slot-appointment">
                              <div className="appointment-info">
                                <span className="patient-name">{slot.appointment.patientName}</span>
                                <span className={`status-pill ${(slot.appointment.status || 'PENDING').toLowerCase()}`}>
                                  {displayStatusFromBackend(slot.appointment.status)}
                                </span>
                              </div>
                              {slot.appointment.notes && (
                                <div className="appointment-notes">{slot.appointment.notes}</div>
                              )}
                              <div className="slot-actions">
                                {slot.appointment.status?.toUpperCase() === 'PENDING' && (
                                  <>
                                    <button className="btn-icon confirm" onClick={() => handleConfirmAppointment(slot.appointment.id)} title="Accept">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                      </svg>
                                    </button>
                                    <button className="btn-icon reject" onClick={() => handleRejectAppointment(slot.appointment.id)} title="Reject">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                      </svg>
                                    </button>
                                  </>
                                )}
                                {slot.appointment.status?.toUpperCase() === 'CONFIRMED' && (
                                  <button className="btn-icon complete" onClick={() => handleCompleteAppointment(slot.appointment.id)} title="Complete">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                      <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="slot-available">
                              <span>Available</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="week-calendar">
                  <div className="week-header">
                    <button 
                      className="nav-btn" 
                      onClick={() => setSelectedDate(new Date(selectedDate.getTime() - 7 * 24 * 60 * 60 * 1000))}
                    >
                      ← Week
                    </button>
                    <h3>
                      {new Date(selectedDate.getTime() - selectedDate.getDay() * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - 
                      {new Date(selectedDate.getTime() + (6 - selectedDate.getDay()) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </h3>
                    <button 
                      className="nav-btn" 
                      onClick={() => setSelectedDate(new Date(selectedDate.getTime() + 7 * 24 * 60 * 60 * 1000))}
                    >
                      Week →
                    </button>
                  </div>
                  
                  <div className="week-grid">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, dayIndex) => {
                      const dayDate = new Date(selectedDate);
                      dayDate.setDate(selectedDate.getDate() - selectedDate.getDay() + dayIndex);
                      const dayAppointments = getAppointmentsForDate(dayDate);
                      
                      return (
                        <div key={dayIndex} className="week-day">
                          <div className="day-header">
                            <span className="day-name">{day}</span>
                            <span className="day-date">{dayDate.getDate()}</span>
                          </div>
                          <div className="day-appointments">
                            {dayAppointments.length === 0 ? (
                              <div className="no-appointments">No appointments</div>
                            ) : (
                              dayAppointments.map(apt => (
                                <div key={apt.id} className={`mini-appointment ${(apt.status || 'PENDING').toLowerCase()}`}>
                                  <div className="mini-time">{new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                  <div className="mini-patient">{apt.patientName}</div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ALL APPOINTMENTS PANEL */}
          {activeTab === 'appointments' && (
            <div className="appointments-section">
              <div className="section-header">
                <h2>All Appointments</h2>
                <p>View and manage all your appointments</p>
              </div>

              <div className="filter-bar">
                <div className="search-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search patients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="filter-group">
                  <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                    <option value="all">All Dates</option>
                    <option value="today">Today</option>
                    <option value="week">This Week</option>
                  </select>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="appointments-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Patient</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredAppointments().length === 0 ? (
                      <tr>
                        <td colSpan={6} className="empty-row">
                          No appointments found
                        </td>
                      </tr>
                    ) : (
                      getFilteredAppointments().map((apt) => (
                        <tr key={apt.id}>
                          <td><span className="id-badge">#{apt.id}</span></td>
                          <td>
                            <div className="patient-cell">
                              <div className="cell-avatar">{apt.patientName?.charAt(0) || 'P'}</div>
                              <span>{apt.patientName}</span>
                            </div>
                          </td>
                          <td>{apt.displayDate}</td>
                          <td>{apt.displayTime}</td>
                          <td>
                            <select
                              className="status-dropdown"
                              value={displayStatusFromBackend(apt.status)}
                              onChange={(e) => handleAppointmentStatusChange(apt.id, e.target.value)}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td>
                            <div className="action-buttons">
                              {apt.status?.toUpperCase() === 'PENDING' && (
                                <>
                                  <button className="btn-icon confirm" onClick={() => handleConfirmAppointment(apt.id)} title="Accept">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  </button>
                                  <button className="btn-icon reject" onClick={() => handleRejectAppointment(apt.id)} title="Reject">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                      <line x1="18" y1="6" x2="6" y2="18" />
                                      <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                  </button>
                                </>
                              )}
                              {apt.status?.toUpperCase() === 'CONFIRMED' && (
                                <button className="btn-icon complete" onClick={() => handleCompleteAppointment(apt.id)} title="Complete">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                  </svg>
                                </button>
                              )}
                              <button className="btn-icon record" onClick={() => handleViewMedicalRecord({ id: apt.patientId, name: apt.patientName })} title="View Record">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                  <polyline points="14 2 14 8 20 8" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MY PATIENTS PANEL */}
          {activeTab === 'patients' && (
            <div className="patients-section">
              <div className="section-header">
                <h2>My Patients</h2>
                <p>View patient records and medical history</p>
              </div>

              {patients.length === 0 ? (
                <div className="empty-patients">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  <h3>No Patients Yet</h3>
                  <p>Patients who book appointments with you will appear here.</p>
                </div>
              ) : (
                <div className="patients-grid">
                  {patients.map((patient) => (
                    <div key={patient.id} className="patient-card">
                      <div className="patient-avatar large">
                        {patient.name?.charAt(0) || 'P'}
                      </div>
                      <h4>{patient.name}</h4>
                      <span className="patient-id">Patient ID: #{patient.id}</span>
                      <span className="last-visit">Last visit: {patient.lastVisit || 'N/A'}</span>
                      <button className="view-record-btn" onClick={() => handleViewMedicalRecord(patient)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                        View Medical Record
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Medical Record Modal */}
      {showRecordModal && selectedPatient && (
        <div className="modal-overlay-bg" onClick={() => setShowRecordModal(false)}>
          <div className="modal-dialog-box large-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header medical">
              <div className="modal-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span>Medical Record - {selectedPatient.name}</span>
              </div>
              <button className="close-modal" onClick={() => setShowRecordModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="record-header">
                <div className="patient-summary">
                  <div className="patient-avatar large">{selectedPatient.name?.charAt(0) || 'P'}</div>
                  <div>
                    <h3>{selectedPatient.name}</h3>
                    <span>Patient ID: #{selectedPatient.id}</span>
                  </div>
                </div>
                <button className="add-record-btn" onClick={() => setShowAddRecordModal(true)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Add Record
                </button>
              </div>

              {medicalRecords.length === 0 ? (
                <div className="empty-records">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <p>No medical records found for this patient.</p>
                  <button className="add-record-btn" onClick={() => setShowAddRecordModal(true)}>
                    Add First Record
                  </button>
                </div>
              ) : (
                <div className="records-list">
                  {medicalRecords.map((record, index) => (
                    <div key={index} className="record-card">
                      <div className="record-date">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {new Date(record.date).toLocaleDateString()}
                      </div>
                      {record.vitals && (
                        <div className="vitals-grid">
                          {record.vitals.bloodPressure && (
                            <div className="vital-item">
                              <span className="vital-label">Blood Pressure</span>
                              <span className="vital-value">{record.vitals.bloodPressure}</span>
                            </div>
                          )}
                          {record.vitals.heartRate && (
                            <div className="vital-item">
                              <span className="vital-label">Heart Rate</span>
                              <span className="vital-value">{record.vitals.heartRate} bpm</span>
                            </div>
                          )}
                          {record.vitals.temperature && (
                            <div className="vital-item">
                              <span className="vital-label">Temperature</span>
                              <span className="vital-value">{record.vitals.temperature}°F</span>
                            </div>
                          )}
                          {record.vitals.weight && (
                            <div className="vital-item">
                              <span className="vital-label">Weight</span>
                              <span className="vital-value">{record.vitals.weight} kg</span>
                            </div>
                          )}
                        </div>
                      )}
                      {record.diagnosis && (
                        <div className="record-section">
                          <h5>Diagnosis</h5>
                          <p>{record.diagnosis}</p>
                        </div>
                      )}
                      {record.prescription && (
                        <div className="record-section">
                          <h5>Prescription</h5>
                          <p>{record.prescription}</p>
                        </div>
                      )}
                      {record.notes && (
                        <div className="record-section">
                          <h5>Notes</h5>
                          <p>{record.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowRecordModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Medical Record Modal */}
      {showAddRecordModal && selectedPatient && (
        <div className="modal-overlay-bg" onClick={() => setShowAddRecordModal(false)}>
          <form className="modal-dialog-box" onSubmit={handleAddMedicalRecord} onClick={e => e.stopPropagation()}>
            <div className="modal-header success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Medical Record - {selectedPatient.name}
            </div>
            <div className="modal-body">
              <div className="form-section">
                <h4>Vitals</h4>
                <div className="vitals-form">
                  <div className="form-group">
                    <label>Blood Pressure</label>
                    <input
                      type="text"
                      placeholder="e.g., 120/80"
                      value={recordForm.vitals.bloodPressure}
                      onChange={(e) => setRecordForm({
                        ...recordForm,
                        vitals: { ...recordForm.vitals, bloodPressure: e.target.value }
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Heart Rate (bpm)</label>
                    <input
                      type="text"
                      placeholder="e.g., 72"
                      value={recordForm.vitals.heartRate}
                      onChange={(e) => setRecordForm({
                        ...recordForm,
                        vitals: { ...recordForm.vitals, heartRate: e.target.value }
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Temperature (°F)</label>
                    <input
                      type="text"
                      placeholder="e.g., 98.6"
                      value={recordForm.vitals.temperature}
                      onChange={(e) => setRecordForm({
                        ...recordForm,
                        vitals: { ...recordForm.vitals, temperature: e.target.value }
                      })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Weight (kg)</label>
                    <input
                      type="text"
                      placeholder="e.g., 70"
                      value={recordForm.vitals.weight}
                      onChange={(e) => setRecordForm({
                        ...recordForm,
                        vitals: { ...recordForm.vitals, weight: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Diagnosis</label>
                <textarea
                  placeholder="Enter diagnosis..."
                  value={recordForm.diagnosis}
                  onChange={(e) => setRecordForm({ ...recordForm, diagnosis: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label>Prescription</label>
                <textarea
                  placeholder="Enter prescription..."
                  value={recordForm.prescription}
                  onChange={(e) => setRecordForm({ ...recordForm, prescription: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                  placeholder="Any additional notes..."
                  value={recordForm.notes}
                  onChange={(e) => setRecordForm({ ...recordForm, notes: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowAddRecordModal(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Save Record</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
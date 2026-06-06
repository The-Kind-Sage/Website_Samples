import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getAppointmentsByProvider, 
  getAllAppointments, 
  getAllProviders, 
  addProvider, 
  deleteProvider,
  updateAppointmentStatus,
  deleteAppointment,
  getAllPatientsAdmin,      // ✅ NEW
  updatePatientAdmin,       // ✅ NEW
  deletePatientAdmin,       // ✅ NEW
  getReportSummary          // ✅ NEW
} from '../utils/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<any[]>([]);
  const [providers, setProviders] = useState<any[]>([]);
  const [selectedProviderAppointments, setSelectedProviderAppointments] = useState<any[]>([]);



const [patients, setPatients] = useState<any[]>([]);             // ✅ list of patients
const [report, setReport] = useState<any | null>(null);          // ✅ summary report
const [editingPatient, setEditingPatient] = useState<any | null>(null); // ✅ patient being edited
const [showPatientModal, setShowPatientModal] = useState(false);       // ✅ edit modal toggle
const [showPatientDeleteId, setShowPatientDeleteId] = useState<number | null>(null); // ✅ delete confirm

  
  const [loading, setLoading] = useState(false); 
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(''); 
  const [filterStatus, setFilterStatus] = useState('all'); 
  const [providerIdSearch, setProviderIdSearch] = useState(''); 

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [deleteType, setDeleteType] = useState<'appointment' | 'provider'>('appointment');
  const [showProviderDetail, setShowProviderDetail] = useState<any | null>(null); 
  const [showAddProvider, setShowAddProvider] = useState(false); 

  const [newProvider, setNewProvider] = useState({
    name: '',
    specialty: '',
    experience: '',
    department: '',
    patients: '0'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    
    if (!storedUser) {
      navigate('/');
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      const userRole = (parsed.userType || parsed.role || '').toUpperCase();
      
      if (userRole !== 'ADMIN') {
        if (userRole === 'PATIENT') {
          navigate('/book');
        } else {
          navigate('/');
        }
        return;
      }
      
      setUser(parsed);
      loadAllData();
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

  const loadAllData = async () => {
  setLoading(true);
  setError(null);
  try {
    // ✅ Destructure all 4 results
    const [aptData, provData, patientData, reportData] = await Promise.all([
      getAllAppointments(),    // appointments
      getAllProviders(),       // providers
      getAllPatientsAdmin(),   // patients
      getReportSummary()       // summary report
    ]);

    const formattedApts = (aptData || []).map((apt: any) => ({
      ...apt,
      displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
      displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A',
      doctorName: apt.providerName || `Provider #${apt.providerId}`,
      patientName: apt.patientName || `Patient #${apt.patientId}`,
      status: apt.status || 'Pending'
    }));

    setAppointments(formattedApts);
    setProviders(provData || []);
    setPatients(patientData || []);   // ✅ now defined
    setReport(reportData || null);    // ✅ now defined

  } catch (err: any) {
    console.error('Load error:', err);
    setError("Failed to load data. Please check if backend is running.");
  } finally {
    setTimeout(() => setLoading(false), 300);
  }
};

  useEffect(() => {
    let result = [...appointments];

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(apt => 
        apt.patientName?.toLowerCase().includes(query) ||
        apt.doctorName?.toLowerCase().includes(query) ||
        apt.id?.toString().includes(query)
      );
    }

    if (filterStatus !== 'all') {
      result = result.filter(apt => apt.status === filterStatus);
    }

    setFilteredAppointments(result);
  }, [searchQuery, filterStatus, appointments]);

  const fetchProviderSpecificDetails = async (provider: any) => {
    setShowProviderDetail(provider);
    setDetailsLoading(true);
    setSelectedProviderAppointments([]);
    
    try {
      const data = await getAppointmentsByProvider(provider.id);
      
      const formattedData = (data || []).map((apt: any) => ({
        ...apt,
        patientName: apt.patientName || `Patient #${apt.patientId}`,
        status: apt.status || 'Pending',
        displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
        displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'
      }));
      
      setSelectedProviderAppointments(formattedData);
    } catch (err) {
      setError("Could not retrieve the doctor's schedule.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleAddProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      await addProvider({
        name: newProvider.name,
        specialty: newProvider.specialty,
        department: newProvider.department,
        experience: newProvider.experience,
        patients: parseInt(newProvider.patients) || 0
      });
      
      setShowAddProvider(false);
      setNewProvider({ name: '', specialty: '', experience: '', department: '', patients: '0' });
      setSuccessMsg('Provider registered successfully!');
      await loadAllData();
    } catch (err: any) {
      setError("Failed to register provider: " + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };


const handleSavePatient = async () => {
  if (!editingPatient) return;
  setLoading(true);
  setError(null);
  try {
    await updatePatientAdmin(editingPatient.id, {
      firstName: editingPatient.firstName,
      lastName: editingPatient.lastName,
      phone: editingPatient.phone,
    });
    setSuccessMsg('Patient updated successfully');
    setShowPatientModal(false);
    setEditingPatient(null);
    await loadAllData();
  } catch (err: any) {
    setError('Failed to update patient: ' + (err.message || 'Unknown error'));
  } finally {
    setLoading(false);
  }
};

const handleDeletePatient = async () => {
  if (!showPatientDeleteId) return;
  setLoading(true);
  setError(null);
  try {
    await deletePatientAdmin(showPatientDeleteId);
    setSuccessMsg('Patient deleted successfully');
    setShowPatientDeleteId(null);
    await loadAllData();
  } catch (err: any) {
    setError('Failed to delete patient: ' + (err.message || 'Unknown error'));
  } finally {
    setLoading(false);
  }
};




  const executeDelete = async () => {
    if (showDeleteConfirm === null) return;
    
    setLoading(true);
    setError(null);
    
    try {
      if (deleteType === 'provider') {
        await deleteProvider(showDeleteConfirm);
        setSuccessMsg(`Provider #${showDeleteConfirm} deleted successfully!`);
      } else {
        await deleteAppointment(showDeleteConfirm);
        setSuccessMsg(`Appointment #${showDeleteConfirm} deleted successfully!`);
      }
      
      setShowDeleteConfirm(null);
      await loadAllData();
      
    } catch (err: any) {
      setError("Delete failed: " + (err.message || 'Unknown error'));
      setShowDeleteConfirm(null);
    } finally {
      setLoading(false);
    }
  };

  const openDeleteConfirm = (id: number, type: 'appointment' | 'provider') => {
    setShowDeleteConfirm(id);
    setDeleteType(type);
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await updateAppointmentStatus(id, status);
      setSuccessMsg(`Appointment #${id} updated to ${status}!`);
      setEditingId(null);
      setEditingStatus('');
      await loadAllData();
    } catch (err: any) {
      setError("Update failed: " + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Calculate stats
  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length;
  const completedCount = appointments.filter(a => a.status === 'Completed').length;
  const todayCount = appointments.filter(a => {
    const today = new Date().toDateString();
    return new Date(a.startTime).toDateString() === today;
  }).length;

  if (!user) {
    return (
      <div className="loading-mask">
        <div className="loader-icon"></div>
        <p>Verifying credentials...</p>
      </div>
    );
  }

  return (
    <div className="admin-layout-wrapper">
      
      {/* Background Decorations */}
      <div className="admin-bg-decoration">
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

      <header className="admin-navbar">
       <div className="nav-brand">
  <div className="brand-icon">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  </div>
  MediConnect <span>Officer Panel</span>
</div>
        <div className="nav-user">
          <div className="user-avatar">
            {user.firstName?.charAt(0) || 'A'}
          </div>
          <div className="user-info">
            <span className="user-name">{user.firstName || user.name || 'Admin'}</span>
            <span className="user-role">Administrator</span>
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

      <main className="admin-main-content">
        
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
        <nav className="admin-tabs">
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
            className={activeTab === 'appointments' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('appointments')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Appointments
          </button>
          <button 
            className={activeTab === 'providers' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('providers')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87" />
              <path d="M16 3.13a4 4 0 010 7.75" />
            </svg>
            Providers
          </button>


 {/* ✅ NEW: Patients tab */}
  <button 
    className={activeTab === 'patients' ? 'tab-link active' : 'tab-link'} 
    onClick={() => setActiveTab('patients')}
  >
    Manage Patients
  </button>

  {/* ✅ NEW: Reports tab */}
  <button 
    className={activeTab === 'reports' ? 'tab-link active' : 'tab-link'} 
    onClick={() => setActiveTab('reports')}
  >
    Reports
  </button>

  <button
    onClick={loadAllData}
    disabled={loading}
    className="ml-auto px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center gap-2"
  >
    {loading ? '⟳' : '↻'} Refresh
  </button>
</nav>


       

        <section className="tab-panel-container">



          {/* REPORTS TAB - GENERATE REPORTS */}
{!loading && activeTab === 'reports' && (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
    <h2 className="text-lg font-bold text-gray-800 mb-4">System Reports</h2>
    {report ? (
      <div className="grid md:grid-cols-3 gap-4">
        <div className="overview-card">
          <h4>Total Patients</h4>
          <div className="stat-value">{report.totalPatients}</div>
        </div>
        <div className="overview-card">
          <h4>Total Doctors</h4>
          <div className="stat-value color-indigo">{report.totalDoctors}</div>
        </div>
        <div className="overview-card">
          <h4>Total Appointments</h4>
          <div className="stat-value color-blue">{report.totalAppointments}</div>
        </div>
        <div className="overview-card">
          <h4>Completed Appointments</h4>
          <div className="stat-value color-green">{report.completedAppointments}</div>
        </div>
        <div className="overview-card">
          <h4>Cancelled Appointments</h4>
          <div className="stat-value color-indigo">{report.cancelledAppointments}</div>
        </div>
      </div>
    ) : (
      <p className="text-gray-500">No report data available.</p>
    )}
  </div>
)}


{/* PATIENTS TAB - MANAGE PATIENTS */}
{!loading && activeTab === 'patients' && (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100">
    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
      <div>
        <h2 className="text-lg font-bold text-gray-800">Manage Patients</h2>
        <p className="text-sm text-gray-500">View, edit, and remove patient accounts</p>
      </div>
    </div>

    <div className="overflow-x-auto">
      {patients.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No patients found</p>
      ) : (
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {patients.map((patient: any) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{patient.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {patient.firstName} {patient.lastName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {patient.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {patient.phone || '—'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingPatient(patient); setShowPatientModal(true); }}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setShowPatientDeleteId(patient.id)}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  </div>
)}




{/* Patient Edit Modal */}
{showPatientModal && editingPatient && (
  <div className="modal-overlay-bg">
    <div className="modal-dialog-box">
      <div className="modal-header">
        <h3>Edit Patient #{editingPatient.id}</h3>
        <button className="close-modal" onClick={() => { setShowPatientModal(false); setEditingPatient(null); }}>×</button>
      </div>
      <div className="modal-body form-grid">
        <div className="field">
          <label>First Name</label>
          <input
            value={editingPatient.firstName || ''}
            onChange={(e) => setEditingPatient({ ...editingPatient, firstName: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Last Name</label>
          <input
            value={editingPatient.lastName || ''}
            onChange={(e) => setEditingPatient({ ...editingPatient, lastName: e.target.value })}
          />
        </div>
        <div className="field">
          <label>Phone</label>
          <input
            value={editingPatient.phone || ''}
            onChange={(e) => setEditingPatient({ ...editingPatient, phone: e.target.value })}
          />
        </div>
      </div>
      <div className="modal-footer">
        <button className="btn-secondary" onClick={() => { setShowPatientModal(false); setEditingPatient(null); }}>Cancel</button>
        <button className="btn-primary" onClick={handleSavePatient}>Save Changes</button>
      </div>
    </div>
  </div>
)}

{/* Patient Delete Confirmation */}
{showPatientDeleteId !== null && (
  <div className="modal-overlay-bg">
    <div className="modal-dialog-box delete-confirm">
      <div className="modal-header">Delete Patient</div>
      <div className="modal-body">
        <p>Are you sure you want to delete patient <strong>#{showPatientDeleteId}</strong>?</p>
        <p className="warning-text">⚠️ This action cannot be undone.</p>
      </div>
      <div className="modal-footer">
        <button className="btn-secondary" onClick={() => setShowPatientDeleteId(null)}>Cancel</button>
        <button className="btn-danger" onClick={handleDeletePatient}>Delete</button>
      </div>
    </div>
  </div>
)}




          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="admin-overview">
              
              {/* Welcome Banner */}
              <div className="admin-welcome-banner">
                <div className="welcome-content">
                  <div className="welcome-badge">
                    <span className="pulse-dot"></span>
                    System Online
                  </div>
                  <h1>Welcome back, {user.firstName || 'Admin'}! 👋</h1>
                  <p>Here's what's happening with your healthcare platform today. Monitor appointments, manage providers, and keep everything running smoothly.</p>
                  <div className="welcome-actions">
                    <button className="action-primary" onClick={() => setActiveTab('appointments')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      View Appointments
                    </button>
                    <button className="action-secondary" onClick={() => setShowAddProvider(true)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      Add Provider
                    </button>
                  </div>
                </div>
                <div className="welcome-illustration">
                  <div className="floating-card card-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{completedCount}</span>
                  </div>
                  <div className="floating-card card-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{pendingCount}</span>
                  </div>
                  <div className="floating-card card-3">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                    <span>{providers.length}</span>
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
                    <span className="stat-label">Total Appointments</span>
                    <span className="stat-number">{appointments.length}</span>
                    <span className="stat-trend positive">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                      All time
                    </span>
                  </div>
                  <div className="stat-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeDasharray="100, 100"
                        strokeLinecap="round"
                      />
                    </svg>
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
                    <span className="stat-label">Pending Review</span>
                    <span className="stat-number">{pendingCount}</span>
                    <span className="stat-trend warning">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      Needs attention
                    </span>
                  </div>
                  <div className="stat-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeDasharray={`${(pendingCount / Math.max(appointments.length, 1)) * 100}, 100`}
                        strokeLinecap="round"
                      />
                    </svg>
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
                    <span className="stat-trend positive">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                      Active
                    </span>
                  </div>
                  <div className="stat-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeDasharray={`${(confirmedCount / Math.max(appointments.length, 1)) * 100}, 100`}
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <div className="stat-card stat-info">
                  <div className="stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 00-3-3.87" />
                      <path d="M16 3.13a4 4 0 010 7.75" />
                    </svg>
                  </div>
                  <div className="stat-info">
                    <span className="stat-label">Medical Providers</span>
                    <span className="stat-number">{providers.length}</span>
                    <span className="stat-trend positive">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <line x1="20" y1="8" x2="20" y2="14" />
                        <line x1="23" y1="11" x2="17" y2="11" />
                      </svg>
                      Active doctors
                    </span>
                  </div>
                  <div className="stat-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeDasharray="75, 100"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Recent Activity */}
              <div className="dashboard-grid">
                {/* Quick Actions */}
                <div className="quick-actions-card">
                  <h3>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    Quick Actions
                  </h3>
                  <div className="actions-grid">
                    <button className="quick-action" onClick={() => setActiveTab('appointments')}>
                      <div className="action-icon purple">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                      </div>
                      <span>View All Appointments</span>
                    </button>
                    <button className="quick-action" onClick={() => setShowAddProvider(true)}>
                      <div className="action-icon green">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                          <circle cx="8.5" cy="7" r="4" />
                          <line x1="20" y1="8" x2="20" y2="14" />
                          <line x1="23" y1="11" x2="17" y2="11" />
                        </svg>
                      </div>
                      <span>Register New Doctor</span>
                    </button>
                    <button className="quick-action" onClick={() => setActiveTab('providers')}>
                      <div className="action-icon blue">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 00-3-3.87" />
                          <path d="M16 3.13a4 4 0 010 7.75" />
                        </svg>
                      </div>
                      <span>Manage Providers</span>
                    </button>
                    <button className="quick-action" onClick={loadAllData}>
                      <div className="action-icon orange">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="23 4 23 10 17 10" />
                          <polyline points="1 20 1 14 7 14" />
                          <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                        </svg>
                      </div>
                      <span>Sync Data</span>
                    </button>
                  </div>
                </div>

                {/* Recent Appointments */}
                <div className="recent-activity-card">
                  <div className="card-header">
                    <h3>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      Recent Activity
                    </h3>
                    <button className="view-all-btn" onClick={() => setActiveTab('appointments')}>
                      View All →
                    </button>
                  </div>
                  <div className="activity-list">
                    {appointments.length === 0 ? (
                      <div className="empty-activity">
                        <p>No appointments yet</p>
                      </div>
                    ) : (
                      appointments.slice(0, 5).map((apt) => (
                        <div key={apt.id} className="activity-item">
                          <div className={`activity-indicator ${apt.status?.toLowerCase() || 'pending'}`}></div>
                          <div className="activity-content">
                            <div className="activity-title">
                              <strong>{apt.patientName}</strong>
                              <span className={`status-badge ${apt.status?.toLowerCase() || 'pending'}`}>
                                {apt.status}
                              </span>
                            </div>
                            <div className="activity-meta">
                              <span>{apt.doctorName}</span>
                              <span>•</span>
                              <span>{apt.displayDate} at {apt.displayTime}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* APPOINTMENTS PANEL */}
          {activeTab === 'appointments' && (
            <div className="management-table-area">
              <div className="table-header">
                <h2>Manage Appointments</h2>
                <p>View, edit, and manage all patient appointments</p>
              </div>
              
              <div className="table-controls">
                <div className="search-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input 
                    type="text" 
                    placeholder="Search by patient, doctor, or ID..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                  />
                </div>
                <div className="filter-box">
                  <label>Status:</label>
                  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                    <option value="all">All Records</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="table-wrapper">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Patient</th>
                      <th>Provider</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.length > 0 ? (
                      filteredAppointments.map(apt => (
                        <tr key={apt.id}>
                          <td><span className="id-badge">#{apt.id}</span></td>
                          <td className="patient-cell">
                            <div className="cell-avatar">{apt.patientName?.charAt(0) || 'P'}</div>
                            <span>{apt.patientName}</span>
                          </td>
                          <td>{apt.doctorName}</td>
                          <td>
                            <div className="datetime-cell">
                              <span className="date">{apt.displayDate}</span>
                              <span className="time">{apt.displayTime}</span>
                            </div>
                          </td>
                          <td>
                            <span className={`status-pill ${(apt.status || 'pending').toLowerCase()}`}>
                              {apt.status || 'Pending'}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button 
                                className="btn-icon edit" 
                                onClick={() => { setEditingId(apt.id); setEditingStatus(apt.status || 'Pending'); }}
                                title="Edit Status"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                              </button>
                              <button 
                                className="btn-icon delete" 
                                onClick={() => openDeleteConfirm(apt.id, 'appointment')}
                                title="Delete"
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <polyline points="3 6 5 6 21 6" />
                                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                  <line x1="10" y1="11" x2="10" y2="17" />
                                  <line x1="14" y1="11" x2="14" y2="17" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="no-data">
                          <div className="empty-table">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <p>{appointments.length === 0 ? 'No appointments found' : 'No matching results'}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PROVIDERS PANEL */}
          {activeTab === 'providers' && (
            <div className="provider-management-area">
              <div className="provider-header">
                <div>
                  <h2>Medical Providers</h2>
                  <p>Manage healthcare providers and their information</p>
                </div>
                <button className="add-provider-btn" onClick={() => setShowAddProvider(true)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Add Provider
                </button>
              </div>

              <div className="provider-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input 
                  type="text" 
                  placeholder="Search providers by name or ID..." 
                  value={providerIdSearch} 
                  onChange={(e) => setProviderIdSearch(e.target.value)} 
                />
              </div>

              {providers.length === 0 ? (
                <div className="empty-providers">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 00-3-3.87" />
                    <path d="M16 3.13a4 4 0 010 7.75" />
                  </svg>
                  <h3>No Providers Yet</h3>
                  <p>Start by registering your first healthcare provider</p>
                  <button className="add-provider-btn" onClick={() => setShowAddProvider(true)}>
                    Register Provider
                  </button>
                </div>
              ) : (
                <div className="provider-grid">
                  {providers
                    .filter(p => {
                      if (!providerIdSearch) return true;
                      const search = providerIdSearch.toLowerCase();
                      return p.id?.toString().includes(search) || 
                             p.name?.toLowerCase().includes(search);
                    })
                    .map(doc => (
                      <div key={doc.id} className="provider-card">
                        <button 
                          className="card-delete" 
                          onClick={() => openDeleteConfirm(doc.id, 'provider')} 
                          title="Remove Provider"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                        <div className="provider-avatar">
                          {doc.name?.charAt(0) || 'D'}
                        </div>
                        <h4>Dr. {doc.name}</h4>
                        <span className="provider-specialty">{doc.specialty || 'General Practice'}</span>
                        <span className="provider-id">ID: #{doc.id}</span>
                        {doc.department && <span className="provider-dept">{doc.department}</span>}
                        <button 
                          className="view-schedule-btn" 
                          onClick={() => fetchProviderSpecificDetails(doc)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          View Schedule
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* MODALS */}
      
      {/* Delete Confirmation */}
      {showDeleteConfirm !== null && (
        <div className="modal-overlay-bg" onClick={() => setShowDeleteConfirm(null)}>
          <div className="modal-dialog-box delete-confirm" onClick={e => e.stopPropagation()}>
            <div className="modal-header danger">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              Confirm Deletion
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete {deleteType === 'provider' ? 'provider' : 'appointment'} <strong>#{showDeleteConfirm}</strong>?</p>
              <p className="warning-text">⚠️ This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
              <button className="btn-danger" onClick={executeDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Provider Schedule Modal */}
      {showProviderDetail && (
        <div className="modal-overlay-bg" onClick={() => setShowProviderDetail(null)}>
          <div className="modal-dialog-box large-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span>Schedule for Dr. {showProviderDetail.name}</span>
              <button className="close-modal" onClick={() => setShowProviderDetail(null)}>×</button>
            </div>
            <div className="modal-body">
              {detailsLoading ? (
                <div className="modal-loader">
                  <div className="loader-icon-small"></div>
                  <p>Loading schedule...</p>
                </div>
              ) : selectedProviderAppointments.length > 0 ? (
                <div className="schedule-list">
                  {selectedProviderAppointments.map((a: any) => (
                    <div key={a.id} className="schedule-item">
                      <div className="schedule-patient">
                        <div className="patient-avatar-sm">{a.patientName?.charAt(0) || 'P'}</div>
                        <div>
                          <strong>{a.patientName}</strong>
                          <span>Patient #{a.patientId}</span>
                        </div>
                      </div>
                      <div className="schedule-datetime">
                        <span>{a.displayDate}</span>
                        <span>{a.displayTime}</span>
                      </div>
                      <span className={`status-pill ${(a.status || 'pending').toLowerCase()}`}>
                        {a.status || 'Pending'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-schedule">
                  <p>No appointments scheduled</p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowProviderDetail(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Modal */}
      {editingId !== null && (
        <div className="modal-overlay-bg" onClick={() => setEditingId(null)}>
          <div className="modal-dialog-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              Update Appointment #{editingId}
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>New Status</label>
                <select value={editingStatus} onChange={e => setEditingStatus(e.target.value)}>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="status-preview">
                <span>Preview:</span>
                <span className={`status-pill ${editingStatus.toLowerCase()}`}>{editingStatus}</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              <button className="btn-primary" onClick={() => handleUpdateStatus(editingId, editingStatus)}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Provider Modal */}
      {showAddProvider && (
        <div className="modal-overlay-bg" onClick={() => setShowAddProvider(false)}>
          <form className="modal-dialog-box" onSubmit={handleAddProvider} onClick={e => e.stopPropagation()}>
            <div className="modal-header success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              Register New Provider
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  required 
                  placeholder="Dr. John Smith"
                  value={newProvider.name} 
                  onChange={e => setNewProvider({...newProvider, name: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Specialty *</label>
                <input 
                  required 
                  placeholder="e.g., Cardiology, Pediatrics"
                  value={newProvider.specialty} 
                  onChange={e => setNewProvider({...newProvider, specialty: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <input 
                  placeholder="e.g., Internal Medicine"
                  value={newProvider.department} 
                  onChange={e => setNewProvider({...newProvider, department: e.target.value})} 
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowAddProvider(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Register</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
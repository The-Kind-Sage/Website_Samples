import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getAppointmentsByProvider, 
  getAllAppointments, 
  getAllProviders, 
  addProvider, 
  deleteProvider,
  updateAppointmentStatus 
} from '../utils/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  // --- Auth & User State ---
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  
  // --- Data States ---
  const [appointments, setAppointments] = useState<any[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<any[]>([]);
  const [providers, setProviders] = useState<any[]>([]);
  const [selectedProviderAppointments, setSelectedProviderAppointments] = useState<any[]>([]);
  
  // --- UI & Filter States (All 6 Fixed) ---
  const [loading, setLoading] = useState(false); 
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null); 
  const [searchQuery, setSearchQuery] = useState(''); 
  const [filterStatus, setFilterStatus] = useState('all'); 
  const [providerIdSearch, setProviderIdSearch] = useState(''); 

  // --- Modal & Editing States ---
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null); 
  const [showProviderDetail, setShowProviderDetail] = useState<any | null>(null); 
  const [showAddProvider, setShowAddProvider] = useState(false); 

  // --- Form States ---
  const [newProvider, setNewProvider] = useState({
    name: '',
    specialty: '',
    experience: '',
    department: '',
    patients: '0'
  });

  // Initial Security Check and Data Fetch
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.role !== 'admin') {
        navigate('/patient-dashboard');
      } else {
        setUser(parsed);
        loadAllData();
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  // Comprehensive Data Loading Logic
  const loadAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [aptData, provData] = await Promise.all([
        getAllAppointments(),
        getAllProviders()
      ]);

      // Manually formatting dates to ensure display consistency
      const formattedApts = (aptData || []).map((apt: any) => ({
        ...apt,
        displayDate: new Date(apt.startTime).toLocaleDateString(),
        displayTime: new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        doctorName: apt.providerName || `Dr. ${apt.providerId}`,
      }));

      setAppointments(formattedApts);
      setProviders(provData || []);
    } catch (err: any) {
      setError("Critical Error: Unable to synchronize with the medical database.");
      console.error("Load Error:", err);
    } finally {
      // Adding a slight delay so the loading state is actually visible to the user
      setTimeout(() => setLoading(false), 300);
    }
  };

  // Complex Filtering Logic (Fixes searchQuery and filterStatus warnings)
  useEffect(() => {
    let result = [...appointments];

    if (searchQuery.trim() !== '') {
      result = result.filter(apt => 
        apt.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.doctorName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      result = result.filter(apt => apt.status === filterStatus);
    }

    setFilteredAppointments(result);
  }, [searchQuery, filterStatus, appointments]);

  // Provider Detail Fetcher
  const fetchProviderSpecificDetails = async (provider: any) => {
    setShowProviderDetail(provider);
    setDetailsLoading(true);
    try {
      const data = await getAppointmentsByProvider(provider.id);
      setSelectedProviderAppointments(data || []);
    } catch (err) {
      setError("Could not retrieve the doctor's specific schedule.");
    } finally {
      setDetailsLoading(false);
    }
  };

  // CRUD Operations
  const handleAddProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addProvider(newProvider);
      setShowAddProvider(false);
      setNewProvider({ name: '', specialty: '', experience: '', department: '', patients: '0' });
      await loadAllData(); 
    } catch (err: any) {
      setError("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (showDeleteConfirm === null) return;
    setLoading(true);
    try {
      await deleteProvider(showDeleteConfirm);
      await loadAllData();
      setShowDeleteConfirm(null);
    } catch (err: any) {
      setError("Deletion failed. Please ensure no active appointments are linked.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    setLoading(true);
    try {
      await updateAppointmentStatus(id, status);
      setEditingId(null);
      await loadAllData();
    } catch (err) {
      setError("Update failed. Server rejected the status change.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="admin-layout-wrapper">
      
      {/* 1. Full-Screen Loading Mask */}
      {loading && (
        <div className="loading-mask">
          <div className="loader-icon"></div>
          <p>Syncing Data...</p>
        </div>
      )}

      <header className="admin-navbar">
        <div className="nav-brand">MediConnect <span>Admin Panel</span></div>
        <div className="nav-user">
          <span>Welcome, {user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main-content">
        
        {/* 2. Dynamic Error Notification */}
        {error && (
          <div className="error-alert-box">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button className="close-error" onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {/* Tab Navigation Area */}
        <nav className="admin-tabs">
          <button 
            className={activeTab === 'overview' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('overview')}
          >
            Dashboard Overview
          </button>
          <button 
            className={activeTab === 'appointments' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('appointments')}
          >
            Manage Appointments
          </button>
          <button 
            className={activeTab === 'providers' ? 'tab-link active' : 'tab-link'} 
            onClick={() => setActiveTab('providers')}
          >
            Medical Providers
          </button>
        </nav>

        <section className="tab-panel-container">
          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="overview-card">
                <h4>Total Appointments</h4>
                <div className="stat-value">{appointments.length}</div>
              </div>
              <div className="overview-card">
                <h4>Registered Doctors</h4>
                <div className="stat-value color-indigo">{providers.length}</div>
              </div>
              <div className="overview-card">
                <h4>Unique Patients</h4>
                <div className="stat-value color-blue">
                  {new Set(appointments.map(a => a.patientId)).size}
                </div>
              </div>
            </div>
          )}

          {/* APPOINTMENTS PANEL */}
          {activeTab === 'appointments' && (
            <div className="management-table-area">
              <div className="table-controls">
                <div className="search-box">
                  <label>Search:</label>
                  <input 
                    type="text" 
                    placeholder="By Patient or Doctor name..." 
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
                  </select>
                </div>
              </div>

              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Patient Name</th>
                    <th>Assigned Doctor</th>
                    <th>Date & Time</th>
                    <th>Current Status</th>
                    <th>Control</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length > 0 ? (
                    filteredAppointments.map(apt => (
                      <tr key={apt.id}>
                        <td>#{apt.id}</td>
                        <td className="bold">{apt.patientName}</td>
                        <td>{apt.doctorName}</td>
                        <td>{apt.displayDate} @ {apt.displayTime}</td>
                        <td>
                          <span className={`status-pill ${apt.status.toLowerCase()}`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="action-cell">
                          <button className="edit-action" onClick={() => { setEditingId(apt.id); setEditingStatus(apt.status); }}>Edit</button>
                          <button className="delete-action" onClick={() => setShowDeleteConfirm(apt.id)}>Remove</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={6} className="no-data">No appointments match your criteria.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* PROVIDERS PANEL */}
          {activeTab === 'providers' && (
            <div className="provider-management-area">
              <div className="provider-header-row">
                <div className="id-filter">
                  <input 
                    type="text" 
                    placeholder="Search by Doctor ID..." 
                    value={providerIdSearch} 
                    onChange={(e) => setProviderIdSearch(e.target.value)} 
                  />
                </div>
                <button className="add-doctor-btn" onClick={() => setShowAddProvider(true)}>+ Register New Doctor</button>
              </div>

              <div className="provider-card-list">
                {providers
                  .filter(p => !providerIdSearch || p.id.toString().includes(providerIdSearch))
                  .map(doc => (
                    <div key={doc.id} className="provider-display-card">
                      <button className="card-delete-trigger" onClick={() => setShowDeleteConfirm(doc.id)} title="Remove Provider">×</button>
                      <div className="doc-avatar">{doc.name.charAt(0)}</div>
                      <h5>Dr. {doc.name}</h5>
                      <p className="doc-specialty">{doc.specialty}</p>
                      <p className="doc-id-tag">Internal ID: {doc.id}</p>
                      <button className="view-details-btn" onClick={() => fetchProviderSpecificDetails(doc)}>View Appointments</button>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* --- EXTERNAL UI COMPONENTS (MODALS) --- */}

      {/* 3. Delete Confirmation Overlay */}
      {showDeleteConfirm !== null && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box delete-confirm">
            <div className="modal-header">Confirm Deletion</div>
            <div className="modal-body">
              <p>Are you sure you want to delete record <strong>#{showDeleteConfirm}</strong>?</p>
              <p className="warning-text">This action cannot be undone and will affect database integrity.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
              <button className="btn-danger" onClick={executeDelete}>Yes, Delete Permanently</button>
            </div>
          </div>
        </div>
      )}

      {/* Provider Details View */}
      {showProviderDetail && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box large-modal">
            <div className="modal-header">
              <h3>Schedule for Dr. {showProviderDetail.name}</h3>
              <button className="close-modal" onClick={() => setShowProviderDetail(null)}>×</button>
            </div>
            <div className="modal-body">
              {detailsLoading ? (
                <div className="modal-loader">Retrieving Schedule...</div>
              ) : (
                <div className="schedule-list">
                  {selectedProviderAppointments.length > 0 ? (
                    selectedProviderAppointments.map((a: any) => (
                      <div key={a.id} className="schedule-item">
                        <span className="patient-name">{a.patientName || "Unknown Patient"}</span>
                        <span className="apt-date">{new Date(a.startTime).toLocaleDateString()}</span>
                        <span className={`apt-status ${a.status.toLowerCase()}`}>{a.status}</span>
                      </div>
                    ))
                  ) : <p className="empty-msg">No appointments scheduled for this doctor.</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Interface */}
      {editingId !== null && (
        <div className="modal-overlay-bg">
          <div className="modal-dialog-box status-modal">
            <div className="modal-header">Update Appointment #{editingId}</div>
            <div className="modal-body">
              <label>Select New Status:</label>
              <select value={editingStatus} onChange={e => setEditingStatus(e.target.value)}>
                <option value="Pending">Pending Review</option>
                <option value="Confirmed">Confirmed / Active</option>
                <option value="Completed">Visit Completed</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              <button className="btn-primary" onClick={() => handleUpdateStatus(editingId, editingStatus)}>Apply Change</button>
            </div>
          </div>
        </div>
      )}

      {/* Register Doctor Modal */}
      {showAddProvider && (
        <div className="modal-overlay-bg">
          <form className="modal-dialog-box" onSubmit={handleAddProvider}>
            <div className="modal-header">Register New Provider</div>
            <div className="modal-body form-grid">
              <div className="field">
                <label>Doctor Name</label>
                <input required value={newProvider.name} onChange={e => setNewProvider({...newProvider, name: e.target.value})} />
              </div>
              <div className="field">
                <label>Specialty</label>
                <input required value={newProvider.specialty} onChange={e => setNewProvider({...newProvider, specialty: e.target.value})} />
              </div>
              <div className="field">
                <label>Department</label>
                <input required value={newProvider.department} onChange={e => setNewProvider({...newProvider, department: e.target.value})} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setShowAddProvider(false)}>Close</button>
              <button type="submit" className="btn-primary">Register Doctor</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
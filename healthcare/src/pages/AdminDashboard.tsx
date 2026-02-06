import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getAppointmentsByProvider, 
  getAllAppointments, 
  getAllProviders, 
  addProvider, 
  deleteProvider,
  updateAppointmentStatus,
  deleteAppointment // ✅ ADDED THIS IMPORT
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
  
  // --- UI & Filter States ---
  const [loading, setLoading] = useState(false); 
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null); // ✅ ADDED SUCCESS MESSAGE
  const [searchQuery, setSearchQuery] = useState(''); 
  const [filterStatus, setFilterStatus] = useState('all'); 
  const [providerIdSearch, setProviderIdSearch] = useState(''); 

  // --- Modal & Editing States ---
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatus, setEditingStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [deleteType, setDeleteType] = useState<'appointment' | 'provider'>('appointment'); // ✅ ADDED DELETE TYPE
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
    
    if (!storedUser) {
      navigate('/');
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      console.log('Admin Dashboard - User data:', parsed);
      
      const userRole = (parsed.userType || parsed.role || '').toUpperCase();
      
      if (userRole !== 'ADMIN') {
        console.log('Access denied - User is not admin. Role:', userRole);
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
      console.error('Error parsing user data:', err);
      localStorage.removeItem('user');
      navigate('/');
    }
  }, [navigate]);

  // Auto-hide success message after 3 seconds
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  // Comprehensive Data Loading Logic
  const loadAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [aptData, provData] = await Promise.all([
        getAllAppointments(),
        getAllProviders()
      ]);

      console.log('Loaded appointments:', aptData);
      console.log('Loaded providers:', provData);

      const formattedApts = (aptData || []).map((apt: any) => ({
        ...apt,
        displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
        displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A',
        doctorName: apt.providerName || `Provider #${apt.providerId}`,
        patientName: apt.patientName || `Patient #${apt.patientId}`,
        status: apt.status || 'Pending' // ✅ Default to Pending
      }));

      setAppointments(formattedApts);
      setProviders(provData || []);
    } catch (err: any) {
      setError("Failed to load data. Please check if backend is running.");
      console.error("Load Error:", err);
    } finally {
      setTimeout(() => setLoading(false), 300);
    }
  };

  // Complex Filtering Logic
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

  // Provider Detail Fetcher
  const fetchProviderSpecificDetails = async (provider: any) => {
    setShowProviderDetail(provider);
    setDetailsLoading(true);
    setSelectedProviderAppointments([]);
    
    try {
      console.log('Fetching appointments for provider:', provider.id);
      const data = await getAppointmentsByProvider(provider.id);
      console.log('Provider appointments:', data);
      
      const formattedData = (data || []).map((apt: any) => ({
        ...apt,
        patientName: apt.patientName || `Patient #${apt.patientId}`,
        status: apt.status || 'Pending',
        displayDate: apt.startTime ? new Date(apt.startTime).toLocaleDateString() : 'N/A',
        displayTime: apt.startTime ? new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'
      }));
      
      setSelectedProviderAppointments(formattedData);
    } catch (err) {
      console.error('Error fetching provider appointments:', err);
      setError("Could not retrieve the doctor's schedule.");
    } finally {
      setDetailsLoading(false);
    }
  };

  // CRUD Operations
  const handleAddProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      console.log('Adding provider:', newProvider);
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
      console.error('Error adding provider:', err);
      setError("Failed to register provider: " + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED executeDelete - Now handles both appointments and providers
  const executeDelete = async () => {
    if (showDeleteConfirm === null) return;
    
    console.log('🗑️ Execute delete called');
    console.log('Delete type:', deleteType);
    console.log('ID to delete:', showDeleteConfirm);
    
    setLoading(true);
    setError(null);
    
    try {
      if (deleteType === 'provider') {
        console.log('Deleting provider...');
        await deleteProvider(showDeleteConfirm);
        setSuccessMsg(`Provider #${showDeleteConfirm} deleted successfully!`);
      } else {
        console.log('Deleting appointment...');
        await deleteAppointment(showDeleteConfirm);
        setSuccessMsg(`Appointment #${showDeleteConfirm} deleted successfully!`);
      }
      
      console.log('✅ Delete successful, reloading data...');
      setShowDeleteConfirm(null);
      await loadAllData();
      console.log('✅ Data reloaded');
      
    } catch (err: any) {
      console.error('❌ Delete failed:', err);
      setError("Delete failed: " + (err.message || 'Unknown error'));
      setShowDeleteConfirm(null);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Helper function to open delete modal with correct type
  const openDeleteConfirm = (id: number, type: 'appointment' | 'provider') => {
    setShowDeleteConfirm(id);
    setDeleteType(type);
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Updating appointment status:', id, status);
      await updateAppointmentStatus(id, status);
      setSuccessMsg(`Appointment #${id} updated to ${status}!`);
      setEditingId(null);
      setEditingStatus('');
      await loadAllData();
    } catch (err: any) {
      console.error('Error updating status:', err);
      setError("Update failed: " + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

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
      
      {loading && (
        <div className="loading-mask">
          <div className="loader-icon"></div>
          <p>Processing...</p>
        </div>
      )}

      <header className="admin-navbar">
        <div className="nav-brand">MediConnect <span>Admin Panel</span></div>
        <div className="nav-user">
          <span>Welcome, {user.firstName || user.name || 'Admin'}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-main-content">
        
        {/* ✅ SUCCESS MESSAGE */}
        {successMsg && (
          <div className="success-alert-box">
            <span className="success-icon">✓</span>
            <p>{successMsg}</p>
            <button className="close-success" onClick={() => setSuccessMsg(null)}>×</button>
          </div>
        )}

        {error && (
          <div className="error-alert-box">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button className="close-error" onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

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
          <button 
            className="tab-link refresh-btn" 
            onClick={loadAllData}
            style={{ marginLeft: 'auto', flex: 'none', maxWidth: '120px' }}
          >
            ↻ Refresh
          </button>
        </nav>

        <section className="tab-panel-container">
          
          {/* OVERVIEW PANEL */}
          {activeTab === 'overview' && (
            <div className="overview-grid">
              <div className="overview-card">
                <h4>Total Appointments</h4>
                <div className="stat-value">{appointments.length}</div>
                <p className="stat-subtitle">All time bookings</p>
              </div>
              <div className="overview-card">
                <h4>Registered Doctors</h4>
                <div className="stat-value color-indigo">{providers.length}</div>
                <p className="stat-subtitle">Active providers</p>
              </div>
              <div className="overview-card">
                <h4>Unique Patients</h4>
                <div className="stat-value color-blue">
                  {new Set(appointments.map(a => a.patientId)).size}
                </div>
                <p className="stat-subtitle">Registered patients</p>
              </div>
              <div className="overview-card">
                <h4>Pending Appointments</h4>
                <div className="stat-value color-orange">
                  {appointments.filter(a => a.status === 'Pending').length}
                </div>
                <p className="stat-subtitle">Awaiting confirmation</p>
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
                    placeholder="By Patient, Doctor or ID..." 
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
                          <span className={`status-pill ${(apt.status || 'pending').toLowerCase()}`}>
                            {apt.status || 'Pending'}
                          </span>
                        </td>
                        <td className="action-cell">
                          <button 
                            className="edit-action" 
                            onClick={() => { setEditingId(apt.id); setEditingStatus(apt.status || 'Pending'); }}
                          >
                            Edit
                          </button>
                          {/* ✅ FIXED: Now uses openDeleteConfirm with type */}
                          <button 
                            className="delete-action" 
                            onClick={() => openDeleteConfirm(apt.id, 'appointment')}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="no-data">
                        {appointments.length === 0 
                          ? 'No appointments found.' 
                          : 'No appointments match your search.'}
                      </td>
                    </tr>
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
                    placeholder="Search by Doctor ID or Name..." 
                    value={providerIdSearch} 
                    onChange={(e) => setProviderIdSearch(e.target.value)} 
                  />
                </div>
                <button className="add-doctor-btn" onClick={() => setShowAddProvider(true)}>
                  + Register New Doctor
                </button>
              </div>

              {providers.length === 0 ? (
                <div className="empty-providers">
                  <p>No providers registered yet.</p>
                  <button className="add-doctor-btn" onClick={() => setShowAddProvider(true)}>
                    Register Your First Doctor
                  </button>
                </div>
              ) : (
                <div className="provider-card-list">
                  {providers
                    .filter(p => {
                      if (!providerIdSearch) return true;
                      const search = providerIdSearch.toLowerCase();
                      return p.id?.toString().includes(search) || 
                             p.name?.toLowerCase().includes(search);
                    })
                    .map(doc => (
                      <div key={doc.id} className="provider-display-card">
                        {/* ✅ FIXED: Now uses openDeleteConfirm with type */}
                        <button 
                          className="card-delete-trigger" 
                          onClick={() => openDeleteConfirm(doc.id, 'provider')} 
                          title="Remove Provider"
                        >
                          ×
                        </button>
                        <div className="doc-avatar">{doc.name?.charAt(0) || 'D'}</div>
                        <h5>Dr. {doc.name}</h5>
                        <p className="doc-specialty">{doc.specialty || 'General Practice'}</p>
                        <p className="doc-id-tag">ID: #{doc.id}</p>
                        {doc.department && <p className="doc-department">{doc.department}</p>}
                        <button 
                          className="view-details-btn" 
                          onClick={() => fetchProviderSpecificDetails(doc)}
                        >
                          View Appointments
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm !== null && (
        <div className="modal-overlay-bg" onClick={() => setShowDeleteConfirm(null)}>
          <div className="modal-dialog-box delete-confirm" onClick={e => e.stopPropagation()}>
            <div className="modal-header">Confirm Deletion</div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete {deleteType === 'provider' ? 'provider' : 'appointment'}{' '}
                <strong>#{showDeleteConfirm}</strong>?
              </p>
              <p className="warning-text">
                ⚠️ This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDeleteConfirm(null)}>
                Cancel
              </button>
              <button className="btn-danger" onClick={executeDelete}>
                Yes, Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Provider Details View */}
      {showProviderDetail && (
        <div className="modal-overlay-bg" onClick={() => setShowProviderDetail(null)}>
          <div className="modal-dialog-box large-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Appointments for Dr. {showProviderDetail.name}</h3>
              <button className="close-modal" onClick={() => setShowProviderDetail(null)}>×</button>
            </div>
            <div className="modal-body">
              {detailsLoading ? (
                <div className="modal-loader">
                  <div className="loader-icon-small"></div>
                  <p>Loading appointments...</p>
                </div>
              ) : selectedProviderAppointments.length > 0 ? (
                <div className="schedule-list">
                  <div className="schedule-header">
                    <span>Patient</span>
                    <span>Date & Time</span>
                    <span>Status</span>
                  </div>
                  {selectedProviderAppointments.map((a: any) => (
                    <div key={a.id} className="schedule-item">
                      <span className="patient-name">
                        <strong>{a.patientName}</strong>
                        <small>ID: #{a.patientId}</small>
                      </span>
                      <span className="apt-date">
                        {a.displayDate} @ {a.displayTime}
                      </span>
                      <span className={`apt-status ${(a.status || 'pending').toLowerCase()}`}>
                        {a.status || 'Pending'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-msg">
                  <p>📅 No appointments scheduled for this doctor.</p>
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowProviderDetail(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status Interface */}
      {editingId !== null && (
        <div className="modal-overlay-bg" onClick={() => setEditingId(null)}>
          <div className="modal-dialog-box status-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">Update Appointment #{editingId}</div>
            <div className="modal-body">
              <label>Select New Status:</label>
              <select 
                value={editingStatus} 
                onChange={e => setEditingStatus(e.target.value)}
                className="status-select"
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <div className="status-preview">
                <span>New status will be: </span>
                <span className={`status-pill ${editingStatus.toLowerCase()}`}>
                  {editingStatus}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setEditingId(null)}>
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={() => handleUpdateStatus(editingId, editingStatus)}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Register Doctor Modal */}
      {showAddProvider && (
        <div className="modal-overlay-bg" onClick={() => setShowAddProvider(false)}>
          <form 
            className="modal-dialog-box" 
            onSubmit={handleAddProvider}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">Register New Provider</div>
            <div className="modal-body form-grid">
              <div className="field">
                <label>Doctor Name *</label>
                <input 
                  required 
                  placeholder="Enter full name"
                  value={newProvider.name} 
                  onChange={e => setNewProvider({...newProvider, name: e.target.value})} 
                />
              </div>
              <div className="field">
                <label>Specialty *</label>
                <input 
                  required 
                  placeholder="e.g., Cardiology"
                  value={newProvider.specialty} 
                  onChange={e => setNewProvider({...newProvider, specialty: e.target.value})} 
                />
              </div>
              <div className="field">
                <label>Department</label>
                <input 
                  placeholder="e.g., Internal Medicine"
                  value={newProvider.department} 
                  onChange={e => setNewProvider({...newProvider, department: e.target.value})} 
                />
              </div>
            </div>
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => setShowAddProvider(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Register Doctor
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
const FALLBACK_API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8080/api' : '/api';
export const API_BASE = (import.meta as any).env?.VITE_API_BASE ?? FALLBACK_API_BASE;

/**
 * Helper to ensure dates are in the format Java LocalDateTime expects: YYYY-MM-DDTHH:mm:ss
 */
function formatLocalDateTime(dateInput: any) {
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return dateInput; // Return as-is if invalid
  
  const pad = (n: number) => n.toString().padStart(2, '0');
  
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
}

/**
 * Helper to handle fetch responses and errors consistently
 */
async function handleResponse(res: Response) {
  if (!res.ok) {
    const error = await res.text();
    console.error('API Error Response:', error);
    throw new Error(error || `HTTP ${res.status}`);
  }
  if (res.status === 204 || res.headers.get("content-length") === "0") {
    return null;
  }
  return res.json();
}

// ==========================================
// APPOINTMENT ENDPOINTS
// ==========================================

export async function postAppointment(payload: any) {
  try {
    // FIX: Format the startTime so Java can read it
    const correctedPayload = {
      ...payload,
      startTime: payload.startTime ? formatLocalDateTime(payload.startTime) : payload.startTime
    };

    const res = await fetch(`${API_BASE}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(correctedPayload),
    });
    return handleResponse(res);
  } catch (err: any) {
    console.error('Fetch error:', err);
    throw err;
  }
}

export async function getAppointmentsByProvider(providerId: number) {
  const res = await fetch(`${API_BASE}/appointments/provider/${providerId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getAppointmentsByPatient(patientId: number) {
  const res = await fetch(`${API_BASE}/appointments/patient/${patientId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getAllAppointments() {
  const res = await fetch(`${API_BASE}/appointments`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

// ==========================================
// PROVIDER (DOCTOR) ENDPOINTS
// ==========================================

export async function getAllProviders() {
  const res = await fetch(`${API_BASE}/providers`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function addProvider(payload: any) {
  const res = await fetch(`${API_BASE}/providers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function updateProvider(id: number, payload: any) {
  const res = await fetch(`${API_BASE}/providers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function deleteProvider(id: number) {
  const res = await fetch(`${API_BASE}/providers/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return handleResponse(res);
}

/**
 * Updates an appointment status
 * Fixed URL to use API_BASE and added credentials
 */
export const updateAppointmentStatus = async (id: number, status: string) => {
  const response = await fetch(`${API_BASE}/appointments/${id}/status`, {
    method: 'PUT', // Changed to PUT as is common for Java status updates
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ status }),
  });

  return handleResponse(response);
};

export const signupUser = async (userData: any) => {
  const response = await fetch(`${API_BASE}/auth/signup`, { // or your specific signup endpoint
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
};



export async function deleteAppointment(id: number) {
  console.log('API: Deleting appointment', id);
  const res = await fetch(`${API_BASE}/appointments/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  console.log('API: Delete response status:', res.status);
  return handleResponse(res);
}


// Add these new functions to your existing api.ts file

// ==========================================
// MEDICAL RECORDS ENDPOINTS
// ==========================================

export async function getPatientMedicalRecords(patientId: number) {
  const res = await fetch(`${API_BASE}/medical-records/patient/${patientId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function updateMedicalRecord(data: {
  patientId: number;
  providerId: number;
  diagnosis?: string;
  prescription?: string;
  notes?: string;
  vitals?: {
    bloodPressure?: string;
    heartRate?: string;
    temperature?: string;
    weight?: string;
  };
  date: string;
}) {
  const res = await fetch(`${API_BASE}/medical-records`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function getMedicalRecordById(id: number) {
  const res = await fetch(`${API_BASE}/medical-records/${id}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

// ==========================================
// USER/PATIENT ENDPOINTS
// ==========================================

export async function getAllPatients() {
  const res = await fetch(`${API_BASE}/users?role=PATIENT`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getPatientById(id: number) {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

// ==========================================
// REPORTS ENDPOINTS (FOR ADMIN)
// ==========================================

export async function generateReport(type: string, dateRange?: { from: string; to: string }) {
  const params = new URLSearchParams({ type });
  if (dateRange) {
    params.append('from', dateRange.from);
    params.append('to', dateRange.to);
  }
  
  const res = await fetch(`${API_BASE}/reports?${params.toString()}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}


// Add this function
export async function getProviderByUserId(userId: number) {
  const res = await fetch(`${API_BASE}/providers/user/${userId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getAppointmentsByProviderId(providerId: number) {
  const res = await fetch(`${API_BASE}/appointments/by-provider/${providerId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

// ===== MEDICAL RECORDS =====

export async function getMedicalRecordsByPatient(patientId: number) {
  const res = await fetch(`${API_BASE}/medical-records/patient/${patientId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function getMedicalRecordsByDoctor(doctorId: number) {
  const res = await fetch(`${API_BASE}/medical-records/doctor/${doctorId}`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function createMedicalRecord(payload: any) {
  const res = await fetch(`${API_BASE}/medical-records`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function updateMedicalRecordApi(id: number, payload: any) {
  const res = await fetch(`${API_BASE}/medical-records/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

// ===== RESCHEDULE APPOINTMENT =====

export async function rescheduleAppointment(id: number, startTime: string, endTime: string) {
  const res = await fetch(`${API_BASE}/appointments/${id}/reschedule`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ startTime, endTime }),
  });
  return handleResponse(res);
}

// ===== ADMIN PATIENT MANAGEMENT =====

export async function getAllPatientsAdmin() {
  const res = await fetch(`${API_BASE}/admin/users/patients`, {
    credentials: 'include'
  });
  return handleResponse(res);
}

export async function updatePatientAdmin(id: number, payload: any) {
  const res = await fetch(`${API_BASE}/admin/users/patients/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function deletePatientAdmin(id: number) {
  const res = await fetch(`${API_BASE}/admin/users/patients/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return handleResponse(res);
}

// ===== ADMIN REPORTS =====

export async function getReportSummary() {
  const res = await fetch(`${API_BASE}/reports/summary`, {
    credentials: 'include'
  });
  return handleResponse(res);
}




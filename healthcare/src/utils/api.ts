export const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8080/api' : '/api';

export async function postAppointment(payload: any) {
  try {
    const res = await fetch(`${API_BASE}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const error = await res.text();
      console.error('API Error Response:', error);
      throw new Error(error || `HTTP ${res.status}`);
    }
    return res.json();
  } catch (err: any) {
    console.error('Fetch error:', err);
    throw err;
  }
}

export async function getAppointmentsByProvider(providerId: number) {
  const res = await fetch(`${API_BASE}/appointments/provider/${providerId}`, {
    credentials: 'include'
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAppointmentsByPatient(patientId: number) {
  const res = await fetch(`${API_BASE}/appointments/patient/${patientId}`, {
    credentials: 'include'
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAllAppointments() {
  const res = await fetch(`${API_BASE}/appointments`, {
    credentials: 'include'
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

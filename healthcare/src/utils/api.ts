export const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8080/api' : '/api';

export async function postAppointment(payload: any) {
  const res = await fetch(`${API_BASE}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAppointmentsByProvider(providerId: number) {
  const res = await fetch(`${API_BASE}/appointments/provider/${providerId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getAppointmentsByPatient(patientId: number) {
  const res = await fetch(`${API_BASE}/appointments/patient/${patientId}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

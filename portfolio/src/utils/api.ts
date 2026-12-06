import axios from 'axios';

const _env = (import.meta as any).env || {};
export const API_URL = _env.VITE_API_URL || '/api';
export const API_ORIGIN = String(API_URL).startsWith('http') ? String(API_URL).replace(/\/api\/?$/, '') : '';

const api = axios.create({ baseURL: API_URL });

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const checkHealth = () => api.get('/health').then((r) => r.data);

export const fetchHome = () => api.get('/home').then((r) => r.data);
export const saveHome = (data: Record<string, unknown>) =>
  data._id ? api.put(`/home/${data._id}`, data) : api.put('/home', data);

export const uploadAboutImage = async (file: File) => {
  const form = new FormData();
  form.append('image', file);
  const res = await api.post('/upload/about-image', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return { imageUrl: res.data.imageUrl as string, about: res.data.about };
};

export const uploadHomeImage = async (file: File) => {
  const form = new FormData();
  form.append('image', file);
  const res = await api.post('/upload/home-image', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return { imageUrl: res.data.imageUrl as string, home: res.data.home };
};

export const uploadCv = async (file: File) => {
  const form = new FormData();
  form.append('cv', file);
  const res = await api.post('/upload/cv', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const cvUrl = res.data.cvUrl.startsWith('http')
    ? res.data.cvUrl
    : `${API_ORIGIN}${res.data.cvUrl}`;
  return { cvUrl, home: res.data.home };
};

export const fetchAbout = () => api.get('/about').then((r) => r.data);
export const saveAbout = (data: Record<string, unknown>) =>
  data._id ? api.put(`/about/${data._id}`, data) : api.put('/about', data);

export const fetchContact = () => api.get('/contact').then((r) => r.data);
export const saveContact = (data: Record<string, unknown>) =>
  data._id ? api.put(`/contact/${data._id}`, data) : api.put('/contact', data);

export const fetchSkills = () => api.get('/skills').then((r) => r.data);
export const saveSkill = (data: Record<string, unknown>) =>
  data._id && String(data._id).length === 24
    ? api.put(`/skills/${data._id}`, data)
    : api.post('/skills', data);
export const deleteSkill = (id: string) => api.delete(`/skills/${id}`);

export const fetchProjects = () => api.get('/projects').then((r) => r.data);
export const saveProject = (data: Record<string, unknown>) =>
  data._id && data._id !== 'new'
    ? api.put(`/projects/${data._id}`, data)
    : api.post('/projects', data);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);

export const fetchExperience = () => api.get('/experience').then((r) => r.data);
export const saveExperience = (data: Record<string, unknown>) =>
  data._id && data._id !== 'new'
    ? api.put(`/experience/${data._id}`, data)
    : api.post('/experience', data);
export const deleteExperience = (id: string) => api.delete(`/experience/${id}`);

export const fetchMessages = () => api.get('/messages').then((r) => r.data);
export const deleteMessage = (id: string) => api.delete(`/messages/${id}`);
export const sendMessage = (data: { name: string; email: string; message: string }) =>
  api.post('/messages', data);

export const adminLogin = (username: string, password: string) =>
  api.post('/admin/login', { username, password }).then((r) => r.data);

export const uploadProjectImage = async (file: File) => {
  const form = new FormData();
  form.append('image', file);
  const res = await api.post('/upload/project-image', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return { imageUrl: res.data.imageUrl as string };
};

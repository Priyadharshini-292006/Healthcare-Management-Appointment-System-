import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://8080-bafdbbfafdffcfbcbfceaddfeeeedecdcfdac.premiumproject.examly.io/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchPatients = async () => {
  const response = await api.get('/patients');
  return response.data;
};

export const fetchDoctors = async () => {
  const response = await api.get('/doctors');
  return response.data;
};

export const createAppointment = async (appointmentData) => {
  const response = await api.post('/appointments', appointmentData);
  return response.data;
};

export const fetchAppointmentsByPatient = async (patientId) => {
  const response = await api.get(`/appointments/patient/${patientId}`);
  return response.data;
};

export const updateAppointmentStatus = async (appointmentId, status) => {
  const response = await api.patch(`/appointments/${appointmentId}/status`, {
    status,
  });
  return response.data;
};

export const fetchAppointmentsByDoctor = async (doctorId) => {
  const response = await api.get(`/appointments/doctor/${doctorId}`);
  return response.data;
};

export const fetchAllAppointments = async () => {
  const response = await api.get('/appointments');
  return response.data;
};

export const fetchAppointmentById = async (id) => {
  const response = await api.get(`/appointments/${id}`);
  return response.data;
};

export default api;


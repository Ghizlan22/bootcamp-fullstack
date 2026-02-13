// frontend/src/services/api.ts

import axios from 'axios';
import type { Patient, ApiResponse } from '../types/Patient';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const patientService = {
  getAllPatients: async (): Promise<Patient[]> => {
    const response = await api.get<ApiResponse<Patient[]>>('/patients');
    return response.data.data;
  },

  getPatientById: async (id: number): Promise<Patient> => {
    const response = await api.get<ApiResponse<Patient>>(`/patients/${id}`);
    return response.data.data;
  },

  createPatient: async (patient: Omit<Patient, 'id' | 'createdAt'>): Promise<Patient> => {
    const response = await api.post<ApiResponse<Patient>>('/patients', patient);
    return response.data.data;
  },

  updatePatient: async (id: number, patient: Partial<Patient>): Promise<Patient> => {
    const response = await api.put<ApiResponse<Patient>>(`/patients/${id}`, patient);
    return response.data.data;
  },

  deletePatient: async (id: number): Promise<void> => {
    await api.delete(`/patients/${id}`);
  },
};
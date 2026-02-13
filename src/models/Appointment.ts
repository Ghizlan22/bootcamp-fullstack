// src/models/Appointment.ts

export interface Appointment {
  id: number;
  patientId: number;
  date: string;
  time: string;
  reason: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: Date;
}
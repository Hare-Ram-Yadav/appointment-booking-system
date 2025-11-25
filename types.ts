export type Role = 'ADMIN' | 'DOCTOR' | 'PATIENT';

export interface User {
  id: string;
  email: string;
  password?: string; // In a real app, never store plain text
  name: string;
  role: Role;
  doctorId?: string; // Linked doctor profile if role is DOCTOR
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  gender: 'Male' | 'Female';
  rating: number;
  experience: number;
  consultationFee: number;
  image: string;
  availableSlots: string[];
}

export interface LabTest {
  id: string;
  name: string;
  description: string;
  price: number;
  turnaroundTime: string; // e.g., "24 Hours"
  type: 'ONLINE' | 'VISIT' | 'HOME_COLLECTION';
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetLink?: string;
  paymentStatus: 'pending' | 'completed';
  transactionId?: string; // Added for UPI verification
}

export interface LabBooking {
  id: string;
  testId: string;
  testName: string;
  patientId: string;
  patientName: string;
  date: string;
  status: 'pending' | 'confirmed';
  paymentStatus: 'completed';
  transactionId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ViewState {
  AUTH = 'AUTH',
  HOME = 'HOME',
  DOCTORS = 'DOCTORS',
  LABS = 'LABS',
  CONSULTATION = 'CONSULTATION',
  DOCTOR_CHAT = 'DOCTOR_CHAT',
  APPOINTMENTS = 'APPOINTMENTS',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  DOCTOR_DASHBOARD = 'DOCTOR_DASHBOARD',
  PROFILE = 'PROFILE',
}
export type UserRole = 'super_admin' | 'admin' | 'staff' | 'receptionist' | 'dentist' | 'patient';

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled';

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialization: string;
  avatar: string;
  bio: string;
  languages: string[];
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  workingDays: string[]; // e.g. ["Mon", "Tue", "Wed", "Thu", "Fri"]
  workingHours: { start: string; end: string };
  email: string;
  phone: string;
  isAvailableToday: boolean;
}

export interface DentalService {
  id: string;
  title: string;
  category: 'General' | 'Cosmetic' | 'Surgical' | 'Orthodontics' | 'Preventative' | 'Endodontics' | 'Pediatric' | 'Emergency' | 'Periodontics';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  priceEstimate: string;
  durationMinutes: number;
  popular?: boolean;
  benefits: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  serviceId: string;
  serviceTitle: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM AM/PM
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  cancellationReason?: string;
  isFirstVisit?: boolean;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  lastVisit: string;
  totalVisits: number;
  medicalAlerts?: string[];
  notes?: string;
  status: 'Active' | 'Archived';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  tags: string[];
  isPublished: boolean;
  views: number;
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
  verified: boolean;
  beforeAfterImage?: {
    before: string;
    after: string;
  };
}

export interface AuditLog {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface ClinicSettings {
  clinicName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  cityStateZip: string;
  businessHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  defaultSlotDuration: number; // in minutes
  allowOnlineCancellation: boolean;
  autoConfirmAppointments: boolean;
}

export interface AiSymptomResult {
  summary: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Emergency';
  recommendedServices: string[];
  possibleCauses: string[];
  homeCareTips: string[];
  disclaimer: string;
}

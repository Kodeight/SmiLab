import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  initialAppointments,
  initialDoctors,
  initialServices,
  initialPatients,
  initialBlogs,
  initialTestimonials,
  initialAuditLogs,
  initialSettings,
} from './src/data/mockData.js';
import { Appointment, Doctor, DentalService, Patient, BlogPost, Testimonial, AuditLog, ClinicSettings } from './src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store for persistent updates within server runtime
  let appointmentsData: Appointment[] = [...initialAppointments];
  let doctorsData: Doctor[] = [...initialDoctors];
  let servicesData: DentalService[] = [...initialServices];
  let patientsData: Patient[] = [...initialPatients];
  let blogsData: BlogPost[] = [...initialBlogs];
  let testimonialsData: Testimonial[] = [...initialTestimonials];
  let auditLogsData: AuditLog[] = [...initialAuditLogs];
  let settingsData: ClinicSettings = { ...initialSettings };

  // Helper log generator
  const createAuditLog = (actorName: string, actorRole: any, action: string, details: string, req: Request) => {
    const ip = req.headers['x-forwarded-for']?.toString() || req.socket.remoteAddress || '127.0.0.1';
    const log: AuditLog = {
      id: `log-${Date.now()}`,
      actorName,
      actorRole,
      action,
      details,
      ipAddress: ip,
      timestamp: new Date().toISOString(),
    };
    auditLogsData.unshift(log);
  };

  // ----------------------------------------------------
  // SERVER-SIDE GEMINI API INTEGRATION
  // ----------------------------------------------------
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Health Check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Symptom Checker / Dental Assistant
  app.post('/api/ai/symptom-checker', async (req: Request, res: Response) => {
    try {
      const { description, duration, painLevel } = req.body;
      if (!description) {
        return res.status(400).json({ error: 'Symptom description is required.' });
      }

      const ai = getAiClient();
      if (!ai) {
        // Fallback intelligent response if GEMINI_API_KEY is missing
        return res.json({
          summary: `Based on your symptoms (${description}, pain level: ${painLevel}/10), our dental team recommends a professional oral evaluation.`,
          urgency: painLevel > 7 ? 'High' : painLevel > 4 ? 'Medium' : 'Low',
          recommendedServices: painLevel > 6 ? ['General Dentistry', 'Dental Implants'] : ['General Dentistry', 'Teeth Whitening'],
          possibleCauses: ['Localized enamel or dentin sensitivity', 'Mild gingival tissue inflammation', 'Early stage cavity or micro-fracture'],
          homeCareTips: [
            'Rinse gently with warm saline solution.',
            'Avoid extreme hot or cold beverages.',
            'Use a soft-bristled toothbrush and desensitizing fluoride toothpaste.'
          ],
          disclaimer: 'This AI consultation is for informational triage and does not replace a formal clinical examination by a licensed dentist.'
        });
      }

      const prompt = `
You are an expert, compassionate AI Dental Clinical Triage Assistant for SmiLab Dental Clinic.
A patient has described their dental symptoms:
Description: "${description}"
Duration: "${duration || 'Not specified'}"
Pain Level (1-10): ${painLevel || 3}

Available SmiLab services:
- General Dentistry ($120-$250, 45 mins)
- Teeth Whitening ($350-$550, 60 mins)
- Dental Implants ($1800-$3200, 90 mins)
- Orthodontics & Invisalign ($2500-$4800, 30 mins)
- Cosmetic Dentistry & Veneers ($900-$1600, 75 mins)

Output a strictly valid JSON object with the following fields:
{
  "summary": "Clear, professional 2-3 sentence overview of their symptoms and recommended immediate actions.",
  "urgency": "Low" | "Medium" | "High" | "Emergency",
  "recommendedServices": ["Array of matching SmiLab service titles"],
  "possibleCauses": ["3 potential dental causes in layperson-friendly terms"],
  "homeCareTips": ["3 safe, practical at-home management steps"],
  "disclaimer": "Informational triage statement reminding patient to seek professional care."
}
Do not wrap in backticks or Markdown.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      const responseText = response.text || '';
      const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      createAuditLog('AI Assistant', 'patient', 'AI_SYMPTOM_CHECK', `Checked symptoms: ${description.slice(0, 30)}...`, req);

      return res.json(parsed);
    } catch (error: any) {
      console.error('Gemini Symptom Checker Error:', error);
      return res.status(500).json({
        error: 'AI analysis service encountered an error. Please book an in-person consultation.',
        details: error?.message,
      });
    }
  });

  // ----------------------------------------------------
  // APPOINTMENTS API
  // ----------------------------------------------------
  app.get('/api/appointments', (req: Request, res: Response) => {
    const { doctorId, date, status, search } = req.query;
    let filtered = [...appointmentsData];

    if (doctorId) {
      filtered = filtered.filter(a => a.doctorId === doctorId);
    }
    if (date) {
      filtered = filtered.filter(a => a.date === date);
    }
    if (status) {
      filtered = filtered.filter(a => a.status === status);
    }
    if (search) {
      const q = (search as string).toLowerCase();
      filtered = filtered.filter(
        a =>
          a.patientName.toLowerCase().includes(q) ||
          a.patientEmail.toLowerCase().includes(q) ||
          a.patientPhone.includes(q) ||
          a.id.toLowerCase().includes(q)
      );
    }

    res.json(filtered);
  });

  app.post('/api/appointments', (req: Request, res: Response) => {
    const { patientName, patientEmail, patientPhone, doctorId, serviceId, date, time, notes } = req.body;

    if (!patientName || !patientEmail || !patientPhone || !doctorId || !serviceId || !date || !time) {
      return res.status(400).json({ error: 'Missing required appointment fields.' });
    }

    // Check double booking
    const conflict = appointmentsData.find(
      a => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'cancelled'
    );

    if (conflict) {
      return res.status(409).json({ error: 'The requested doctor is already booked at this date and time slot.' });
    }

    const doctor = doctorsData.find(d => d.id === doctorId);
    const service = servicesData.find(s => s.id === serviceId);

    const newAppointment: Appointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      doctorName: doctor ? doctor.name : 'SmiLab Dentist',
      serviceId,
      serviceTitle: service ? service.title : 'General Care',
      date,
      time,
      status: settingsData.autoConfirmAppointments ? 'confirmed' : 'pending',
      notes,
      createdAt: new Date().toISOString(),
      isFirstVisit: true,
    };

    appointmentsData.unshift(newAppointment);

    // Auto update or create patient record
    let patient = patientsData.find(p => p.email === patientEmail || p.phone === patientPhone);
    if (!patient) {
      patient = {
        id: `pat-${Date.now()}`,
        name: patientName,
        email: patientEmail,
        phone: patientPhone,
        dateOfBirth: '1995-01-01',
        gender: 'Other',
        lastVisit: date,
        totalVisits: 1,
        status: 'Active',
      };
      patientsData.unshift(patient);
    } else {
      patient.totalVisits += 1;
      patient.lastVisit = date;
    }

    createAuditLog(patientName, 'patient', 'APPOINTMENT_BOOKED', `Booked ${newAppointment.id} with ${newAppointment.doctorName}`, req);

    res.status(201).json({
      message: 'Appointment successfully created!',
      appointment: newAppointment,
    });
  });

  app.put('/api/appointments/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const { status, date, time, notes, cancellationReason } = req.body;

    const index = appointmentsData.findIndex(a => a.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Appointment not found.' });
    }

    const appt = appointmentsData[index];
    if (status) appt.status = status;
    if (date) appt.date = date;
    if (time) appt.time = time;
    if (notes !== undefined) appt.notes = notes;
    if (cancellationReason) appt.cancellationReason = cancellationReason;

    createAuditLog('Admin/Staff', 'receptionist', 'APPOINTMENT_UPDATED', `Updated appointment ${id} status to ${appt.status}`, req);

    res.json({ message: 'Appointment updated successfully', appointment: appt });
  });

  app.delete('/api/appointments/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    appointmentsData = appointmentsData.filter(a => a.id !== id);
    createAuditLog('Admin/Staff', 'admin', 'APPOINTMENT_DELETED', `Deleted appointment ${id}`, req);
    res.json({ message: 'Appointment deleted successfully' });
  });

  // Seed / Reset Database with Demo Appointments
  const handleSeedDatabase = (req: Request, res: Response) => {
    appointmentsData = [...initialAppointments];
    doctorsData = [...initialDoctors];
    servicesData = [...initialServices];
    patientsData = [...initialPatients];
    createAuditLog('System Admin', 'admin', 'DATABASE_SEEDED', `Seeded database with ${appointmentsData.length} demo appointments.`, req);
    res.json({
      message: 'Database successfully seeded with demo appointments, doctors, and services!',
      count: appointmentsData.length,
      appointments: appointmentsData,
    });
  };

  app.post('/api/seed', handleSeedDatabase);
  app.post('/api/appointments/seed', handleSeedDatabase);

  // Check Doctor Time Slot Availability
  app.get('/api/availability', (req: Request, res: Response) => {
    const { doctorId, date } = req.query;
    if (!doctorId || !date) {
      return res.status(400).json({ error: 'doctorId and date parameters are required.' });
    }

    const doctor = doctorsData.find(d => d.id === doctorId);
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found.' });
    }

    const allSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];
    const booked = appointmentsData
      .filter(a => a.doctorId === doctorId && a.date === date && a.status !== 'cancelled')
      .map(a => a.time);

    const availableSlots = allSlots.map(time => ({
      time,
      isAvailable: !booked.includes(time),
    }));

    res.json({ doctorId, date, slots: availableSlots });
  });

  // ----------------------------------------------------
  // DOCTORS & SERVICES API
  // ----------------------------------------------------
  app.get('/api/doctors', (req: Request, res: Response) => {
    res.json(doctorsData);
  });

  app.get('/api/services', (req: Request, res: Response) => {
    res.json(servicesData);
  });

  // ----------------------------------------------------
  // PATIENTS MANAGEMENT API
  // ----------------------------------------------------
  app.get('/api/patients', (req: Request, res: Response) => {
    const { search } = req.query;
    let filtered = [...patientsData];
    if (search) {
      const q = (search as string).toLowerCase();
      filtered = filtered.filter(
        p => p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.phone.includes(q)
      );
    }
    res.json(filtered);
  });

  app.post('/api/patients', (req: Request, res: Response) => {
    const { name, email, phone, dateOfBirth, gender, medicalAlerts, notes } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ error: 'Name, email, and phone are required.' });
    }

    const newPatient: Patient = {
      id: `pat-${Date.now()}`,
      name,
      email,
      phone,
      dateOfBirth: dateOfBirth || '1995-01-01',
      gender: gender || 'Other',
      lastVisit: new Date().toISOString().split('T')[0],
      totalVisits: 0,
      medicalAlerts: medicalAlerts || [],
      notes: notes || '',
      status: 'Active',
    };

    patientsData.unshift(newPatient);
    createAuditLog('Admin/Staff', 'receptionist', 'PATIENT_CREATED', `Created patient profile for ${name}`, req);
    res.status(201).json(newPatient);
  });

  app.put('/api/patients/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const index = patientsData.findIndex(p => p.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Patient not found.' });
    }
    patientsData[index] = { ...patientsData[index], ...req.body };
    createAuditLog('Admin/Staff', 'receptionist', 'PATIENT_UPDATED', `Updated patient profile ${id}`, req);
    res.json(patientsData[index]);
  });

  // ----------------------------------------------------
  // BLOG & CONTENT CMS API
  // ----------------------------------------------------
  app.get('/api/blogs', (req: Request, res: Response) => {
    res.json(blogsData);
  });

  app.post('/api/blogs', (req: Request, res: Response) => {
    const { title, excerpt, content, author, category, image, tags } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newPost: BlogPost = {
      id: `blog-${Date.now()}`,
      slug,
      title,
      excerpt,
      content,
      author: author || 'SmiLab Editorial Team',
      authorRole: 'Dental Specialist',
      authorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
      category: category || 'Oral Health',
      publishedAt: new Date().toISOString().split('T')[0],
      readingTime: `${Math.ceil(content.length / 500)} min read`,
      image: image || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80',
      tags: tags || ['Dental', 'Health'],
      isPublished: true,
      views: 1,
    };
    blogsData.unshift(newPost);
    createAuditLog('Editor', 'admin', 'BLOG_POST_PUBLISHED', `Published blog post: ${title}`, req);
    res.status(201).json(newPost);
  });

  // ----------------------------------------------------
  // REVIEWS & TESTIMONIALS API
  // ----------------------------------------------------
  app.get('/api/reviews', (req: Request, res: Response) => {
    res.json(testimonialsData);
  });

  app.post('/api/reviews', (req: Request, res: Response) => {
    const { patientName, treatment, rating, comment } = req.body;
    if (!patientName || !comment) {
      return res.status(400).json({ error: 'Patient name and review comment are required.' });
    }
    const newReview: Testimonial = {
      id: `test-${Date.now()}`,
      patientName,
      treatment: treatment || 'General Care',
      rating: Number(rating) || 5,
      comment,
      avatar: `https://images.unsplash.com/photo-${1530000000000 + Math.floor(Math.random() * 90000)}?auto=format&fit=crop&w=200&q=80`,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    };
    testimonialsData.unshift(newReview);
    createAuditLog(patientName, 'patient', 'REVIEW_SUBMITTED', `Submitted review with rating ${rating}/5`, req);
    res.status(201).json(newReview);
  });

  // ----------------------------------------------------
  // AUDIT & SECURITY LOGS API
  // ----------------------------------------------------
  app.get('/api/audit-logs', (req: Request, res: Response) => {
    res.json(auditLogsData);
  });

  // ----------------------------------------------------
  // CLINIC SETTINGS API
  // ----------------------------------------------------
  app.get('/api/settings', (req: Request, res: Response) => {
    res.json(settingsData);
  });

  app.put('/api/settings', (req: Request, res: Response) => {
    settingsData = { ...settingsData, ...req.body };
    createAuditLog('Super Admin', 'super_admin', 'SETTINGS_UPDATED', 'Updated clinic system settings', req);
    res.json(settingsData);
  });

  // ----------------------------------------------------
  // CONTACT FORM API
  // ----------------------------------------------------
  app.post('/api/contact', (req: Request, res: Response) => {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    createAuditLog(name, 'patient', 'CONTACT_FORM_SUBMITTED', `Inquiry received from ${email}`, req);
    res.json({
      success: true,
      message: 'Thank you for contacting SmiLab! Our patient care team will respond within 2 business hours.',
    });
  });

  // Serve static or Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SmiLab Server] Production ready app listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start SmiLab server:', err);
});

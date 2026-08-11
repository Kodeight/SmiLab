import { Doctor, DentalService, Appointment, Patient, BlogPost, Testimonial, AuditLog, ClinicSettings } from '../types';

export const initialDoctors: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Johnson',
    title: 'DDS, Lead General Dentist',
    specialization: 'General Dentistry',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    bio: 'Dr. Sarah Johnson brings over 12 years of experience in restorative and gentle preventative dentistry. Graduate of Columbia University College of Dental Medicine.',
    languages: ['English', 'Spanish'],
    rating: 4.9,
    reviewsCount: 142,
    experienceYears: 12,
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    workingHours: { start: '09:00', end: '17:00' },
    email: 'sarah.johnson@smilab.com',
    phone: '+1 (212) 555-0192',
    isAvailableToday: true,
  },
  {
    id: 'doc-2',
    name: 'Dr. Michael Lee',
    title: 'DMD, Implantology Specialist',
    specialization: 'Implant Specialist',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    bio: 'Specialist in 3D-guided dental implants and full-mouth rehabilitation. Fellow of the International Congress of Oral Implantologists.',
    languages: ['English', 'Mandarin'],
    rating: 5.0,
    reviewsCount: 198,
    experienceYears: 15,
    workingDays: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'],
    workingHours: { start: '08:30', end: '16:30' },
    email: 'michael.lee@smilab.com',
    phone: '+1 (212) 555-0184',
    isAvailableToday: true,
  },
  {
    id: 'doc-3',
    name: 'Dr. Emily Chen',
    title: 'DDS, MS Orthodontist',
    specialization: 'Orthodontist',
    avatar: 'https://images.unsplash.com/photo-1594824813566-78853d49f05a?auto=format&fit=crop&w=600&q=80',
    bio: 'Expert in Invisalign diamond status provider and clear aligner therapies. Dedicated to crafting healthy, harmonized smiles.',
    languages: ['English', 'French'],
    rating: 4.9,
    reviewsCount: 167,
    experienceYears: 10,
    workingDays: ['Tue', 'Wed', 'Thu', 'Sat'],
    workingHours: { start: '10:00', end: '18:00' },
    email: 'emily.chen@smilab.com',
    phone: '+1 (212) 555-0129',
    isAvailableToday: true,
  },
  {
    id: 'doc-4',
    name: 'Dr. David Wilson',
    title: 'DDS, Cosmetic Architect',
    specialization: 'Cosmetic Dentist',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    bio: 'Master of porcelain veneers, digital smile design, and laser teeth whitening. Renowned for creating natural, flawless aesthetic transformations.',
    languages: ['English'],
    rating: 4.95,
    reviewsCount: 210,
    experienceYears: 14,
    workingDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    workingHours: { start: '09:00', end: '17:30' },
    email: 'david.wilson@smilab.com',
    phone: '+1 (212) 555-0163',
    isAvailableToday: false,
  }
];

export const initialServices: DentalService[] = [
  {
    id: 'srv-1',
    title: 'General Dentistry',
    category: 'General',
    shortDesc: 'Comprehensive dental care to keep your teeth and gums healthy with routine checkups.',
    fullDesc: 'Our general dentistry services cover digital X-ray diagnostics, comprehensive oral examinations, cavity detection using AI technology, and gentle hygiene cleaning.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$120 - $250',
    durationMinutes: 45,
    popular: true,
    benefits: ['Comprehensive 3D Examination', 'Gentle Ultrasonic Polish', 'Fluoride Protection', 'Oral Cancer Screening']
  },
  {
    id: 'srv-2',
    title: 'Teeth Whitening',
    category: 'Cosmetic',
    shortDesc: 'Laser-activated whitening for up to 8 shades brighter in a single 60-minute session.',
    fullDesc: 'Get instant, stunning results with our medical-grade Philips Zoom laser whitening, engineered with enamel-safe formula and desensitizing technology.',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$350 - $550',
    durationMinutes: 60,
    popular: true,
    benefits: ['Up to 8 Shades Brighter', 'Enamel Safe Formulation', 'Zero Sensitivity Protocol', 'Includes Take-home Touch-up Kit']
  },
  {
    id: 'srv-3',
    title: 'Dental Implants',
    category: 'Surgical',
    shortDesc: 'Permanent, natural-looking titanium implants with 3D precision guided surgical placement.',
    fullDesc: 'Replace missing teeth with biocompatible titanium implants topped with custom ceramic crowns that look, feel, and function like natural teeth.',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$1,800 - $3,200',
    durationMinutes: 90,
    popular: true,
    benefits: ['Lifetime Structural Guarantee', '3D Guided Surgical Precision', 'Natural Ceramic Aesthetics', 'Preserves Jawbone Density']
  },
  {
    id: 'srv-4',
    title: 'Orthodontics & Invisalign',
    category: 'Orthodontics',
    shortDesc: 'Clear, virtually invisible aligners engineered for comfortable and swift teeth alignment.',
    fullDesc: 'Transform your smile discreetly without traditional metal braces. Using 3D intraoral scanners, we map out your step-by-step teeth movement.',
    iconName: 'Sparkle',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$2,500 - $4,800',
    durationMinutes: 30,
    popular: false,
    benefits: ['Virtually Invisible Aligners', '3D Digital Simulation Preview', 'Removable for Eating & Brushing', 'Fewer Office Visits Needed']
  },
  {
    id: 'srv-5',
    title: 'Cosmetic Dentistry & Veneers',
    category: 'Cosmetic',
    shortDesc: 'Ultra-thin porcelain veneers crafted to correct discoloration, gaps, and shape imperfections.',
    fullDesc: 'Achieve an iconic Hollywood smile with custom handcrafted porcelain veneers that blend seamlessly with your natural tooth structure and facial symmetry.',
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$900 - $1,600 / tooth',
    durationMinutes: 75,
    popular: false,
    benefits: ['Custom Digital Smile Design', 'Stain Resistant Porcelain', 'Minimal Tooth Preparation', 'Natural Light Translucency']
  },
  {
    id: 'srv-6',
    title: 'Root Canal Therapy',
    category: 'Endodontics',
    shortDesc: 'Microscopic precision endodontic treatment to relieve tooth nerve pain and save natural teeth.',
    fullDesc: 'Save damaged or infected teeth with painless microscopic root canal therapy using gentle laser sterilization and biocompatible sealing.',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$650 - $1,100',
    durationMinutes: 60,
    popular: false,
    benefits: ['Painless Microscopic Precision', 'Saves Natural Tooth Structure', 'Laser Canal Disinfection', 'Same-Day Crown Integration']
  },
  {
    id: 'srv-7',
    title: 'Pediatric Dentistry',
    category: 'Pediatric',
    shortDesc: 'Fun, gentle, and child-friendly dental care designed to foster lifelong healthy smiles.',
    fullDesc: 'Specialized pediatric oral health checks, cavity prevention sealants, gentle cleanings, and anxiety-free visits for children of all ages.',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1594824813566-78853d49f05a?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$90 - $180',
    durationMinutes: 30,
    popular: false,
    benefits: ['Child-Friendly Soothing Lounge', 'Preventative Enamel Sealants', 'Gentle No-Drill Care', 'Fun Educational Rewards']
  },
  {
    id: 'srv-8',
    title: 'Emergency Dental Care',
    category: 'Emergency',
    shortDesc: 'Same-day immediate treatment for severe toothaches, cracked teeth, or oral trauma.',
    fullDesc: 'Immediate relief when you need it most. Our emergency team provides priority same-day scheduling for acute pain, broken crowns, or tooth trauma.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$150 - $300',
    durationMinutes: 45,
    popular: true,
    benefits: ['Priority Same-Day Slots', 'Immediate Pain Relief Protocol', 'On-Site 3D Diagnostics', '24/7 Care Hotline Access']
  },
  {
    id: 'srv-9',
    title: 'Periodontal & Gum Care',
    category: 'Periodontics',
    shortDesc: 'Advanced deep cleaning, laser gum therapy, and periodontal health maintenance.',
    fullDesc: 'Restore gum health and halt periodontal disease with ultrasonic scaling, root planing, and non-invasive diode laser decontamination.',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$200 - $450',
    durationMinutes: 45,
    popular: false,
    benefits: ['Deep Ultrasonic Scaling', 'Laser Gum Therapy', 'Halts Bone Loss', 'Improves Breath Freshness']
  },
  {
    id: 'srv-10',
    title: 'Wisdom Teeth & Extractions',
    category: 'Surgical',
    shortDesc: 'Gentle, comfortable extraction of impacted wisdom teeth or non-restorable teeth.',
    fullDesc: 'Painless removal of impacted wisdom teeth using 3D panoramic imaging and optional conscious sedation for maximum patient comfort.',
    iconName: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80',
    priceEstimate: '$180 - $420',
    durationMinutes: 45,
    popular: false,
    benefits: ['3D Panoramic Nerve Mapping', 'Conscious Sedation Comfort', 'Quick Recovery Protocol', 'Gentle Post-Surgical Care']
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'APT-1001',
    patientName: 'Emma Watson',
    patientEmail: 'emma.w@example.com',
    patientPhone: '+1 (555) 234-5678',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    serviceId: 'srv-1',
    serviceTitle: 'General Dentistry',
    date: '2026-08-06',
    time: '10:30 AM',
    status: 'confirmed',
    notes: 'Routine 6-month checkup and gentle polishing.',
    createdAt: '2026-08-04T10:15:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1002',
    patientName: 'Alexander Wright',
    patientEmail: 'alex.wright@example.com',
    patientPhone: '+1 (555) 876-5432',
    doctorId: 'doc-2',
    doctorName: 'Dr. Michael Lee',
    serviceId: 'srv-3',
    serviceTitle: 'Dental Implants',
    date: '2026-08-06',
    time: '02:00 PM',
    status: 'pending',
    notes: 'Initial consultation for lower molar 3D-guided implant.',
    createdAt: '2026-08-05T08:00:00Z',
    isFirstVisit: true
  },
  {
    id: 'APT-1003',
    patientName: 'Sophia Martinez',
    patientEmail: 'sophia.m@example.com',
    patientPhone: '+1 (555) 345-6789',
    doctorId: 'doc-3',
    doctorName: 'Dr. Emily Chen',
    serviceId: 'srv-4',
    serviceTitle: 'Orthodontics & Invisalign',
    date: '2026-08-07',
    time: '11:00 AM',
    status: 'confirmed',
    notes: 'Invisalign aligner tray #4 progress evaluation.',
    createdAt: '2026-08-02T14:20:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1004',
    patientName: 'James Miller',
    patientEmail: 'james.m@example.com',
    patientPhone: '+1 (555) 987-6543',
    doctorId: 'doc-4',
    doctorName: 'Dr. David Wilson',
    serviceId: 'srv-2',
    serviceTitle: 'Teeth Whitening',
    date: '2026-08-08',
    time: '03:30 PM',
    status: 'completed',
    notes: 'Laser whitening completed with zero sensitivity reported.',
    createdAt: '2026-08-01T09:45:00Z',
    isFirstVisit: true
  },
  {
    id: 'APT-1005',
    patientName: 'Emma Watson',
    patientEmail: 'emma.w@example.com',
    patientPhone: '+1 (555) 234-5678',
    doctorId: 'doc-4',
    doctorName: 'Dr. David Wilson',
    serviceId: 'srv-2',
    serviceTitle: 'Teeth Whitening',
    date: '2026-08-14',
    time: '09:00 AM',
    status: 'pending',
    notes: 'Requested Philips Zoom laser shade brightening session.',
    createdAt: '2026-08-04T16:10:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1006',
    patientName: 'Emma Watson',
    patientEmail: 'emma.w@example.com',
    patientPhone: '+1 (555) 234-5678',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    serviceId: 'srv-1',
    serviceTitle: 'General Dentistry',
    date: '2026-02-12',
    time: '10:00 AM',
    status: 'completed',
    notes: 'Prior hygiene maintenance clean and annual X-rays.',
    createdAt: '2026-02-10T09:00:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1007',
    patientName: 'Alexander Wright',
    patientEmail: 'alex.wright@example.com',
    patientPhone: '+1 (555) 876-5432',
    doctorId: 'doc-2',
    doctorName: 'Dr. Michael Lee',
    serviceId: 'srv-3',
    serviceTitle: 'Dental Implants',
    date: '2026-08-12',
    time: '11:30 AM',
    status: 'confirmed',
    notes: '3D Bone scan imaging and surgical planning.',
    createdAt: '2026-08-03T11:00:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1008',
    patientName: 'Sophia Martinez',
    patientEmail: 'sophia.m@example.com',
    patientPhone: '+1 (555) 345-6789',
    doctorId: 'doc-4',
    doctorName: 'Dr. David Wilson',
    serviceId: 'srv-5',
    serviceTitle: 'Cosmetic Dentistry & Veneers',
    date: '2026-08-18',
    time: '04:00 PM',
    status: 'confirmed',
    notes: 'Porcelain veneer shade matching and digital smile simulation.',
    createdAt: '2026-08-01T15:30:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1009',
    patientName: 'James Miller',
    patientEmail: 'james.m@example.com',
    patientPhone: '+1 (555) 987-6543',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    serviceId: 'srv-1',
    serviceTitle: 'General Dentistry',
    date: '2026-08-11',
    time: '10:00 AM',
    status: 'confirmed',
    notes: 'Wisdom tooth discomfort evaluation & digital panoramic X-ray.',
    createdAt: '2026-08-02T10:00:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1010',
    patientName: 'Michael Scott',
    patientEmail: 'michael.s@example.com',
    patientPhone: '+1 (555) 444-1122',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    serviceId: 'srv-1',
    serviceTitle: 'General Dentistry',
    date: '2026-08-06',
    time: '09:00 AM',
    status: 'confirmed',
    notes: 'Urgent assessment for tooth sensitivity to cold.',
    createdAt: '2026-08-05T07:30:00Z',
    isFirstVisit: true
  },
  {
    id: 'APT-1011',
    patientName: 'Olivia Bennett',
    patientEmail: 'olivia.b@example.com',
    patientPhone: '+1 (555) 666-7788',
    doctorId: 'doc-3',
    doctorName: 'Dr. Emily Chen',
    serviceId: 'srv-4',
    serviceTitle: 'Orthodontics & Invisalign',
    date: '2026-08-15',
    time: '02:00 PM',
    status: 'rescheduled',
    notes: 'Rescheduled clear aligner attachment check.',
    createdAt: '2026-07-28T12:00:00Z',
    isFirstVisit: false
  },
  {
    id: 'APT-1012',
    patientName: 'Lucas Vance',
    patientEmail: 'lucas.v@example.com',
    patientPhone: '+1 (555) 222-9900',
    doctorId: 'doc-2',
    doctorName: 'Dr. Michael Lee',
    serviceId: 'srv-3',
    serviceTitle: 'Dental Implants',
    date: '2026-08-22',
    time: '01:00 PM',
    status: 'pending',
    notes: 'Single crown restoration follow-up.',
    createdAt: '2026-08-04T18:00:00Z',
    isFirstVisit: false
  }
];

export const initialPatients: Patient[] = [
  {
    id: 'pat-1',
    name: 'Emma Watson',
    email: 'emma.w@example.com',
    phone: '+1 (555) 234-5678',
    dateOfBirth: '1992-04-15',
    gender: 'Female',
    lastVisit: '2026-02-12',
    totalVisits: 5,
    medicalAlerts: ['Penicillin Allergy'],
    notes: 'Prefers morning appointments. Mild dental anxiety.',
    status: 'Active'
  },
  {
    id: 'pat-2',
    name: 'Alexander Wright',
    email: 'alex.wright@example.com',
    phone: '+1 (555) 876-5432',
    dateOfBirth: '1985-11-20',
    gender: 'Male',
    lastVisit: '2026-08-05',
    totalVisits: 1,
    medicalAlerts: [],
    notes: 'Interested in implant restoration for tooth #30.',
    status: 'Active'
  },
  {
    id: 'pat-3',
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    phone: '+1 (555) 345-6789',
    dateOfBirth: '1998-07-08',
    gender: 'Female',
    lastVisit: '2026-07-02',
    totalVisits: 8,
    medicalAlerts: ['Latex Sensitivity'],
    notes: 'Invisalign treatment ongoing since Dec 2025.',
    status: 'Active'
  },
  {
    id: 'pat-4',
    name: 'James Miller',
    email: 'james.m@example.com',
    phone: '+1 (555) 987-6543',
    dateOfBirth: '1990-01-30',
    gender: 'Male',
    lastVisit: '2026-08-01',
    totalVisits: 3,
    medicalAlerts: [],
    notes: 'Completed teeth whitening session.',
    status: 'Active'
  }
];

export const initialBlogs: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'the-future-of-pain-free-laser-dentistry',
    title: 'The Future of Pain-Free Laser Dentistry: What You Need to Know',
    excerpt: 'How diode lasers and 3D imaging are eliminating noise, drills, and needle discomfort from modern dental procedures.',
    content: `Laser dentistry represents one of the greatest technological leaps in modern oral health care. Traditional dental procedures often invoked anxiety due to noisy drills, mechanical vibration, and localized numbing injections.

Today, advanced soft-tissue and hard-tissue diode lasers allow dentists to perform precision cavity preparation, gum contouring, and root canal disinfection with virtually zero pain, reduced healing time, and minimal bleeding.

### Key Advantages of Laser Dental Care:
1. **Unmatched Precision:** Lasers operate at microscopic wavelengths, targeting infected tissue while preserving healthy tooth enamel.
2. **Reduced Anxiety:** Eliminates the high-pitched sound of mechanical handpieces.
3. **Faster Healing:** Laser energy promotes cellular regeneration and sterilizes the surgical area instantly.`,
    author: 'Dr. Sarah Johnson',
    authorRole: 'Lead General Dentist',
    authorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
    category: 'Technology',
    publishedAt: '2026-07-28',
    readingTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80',
    tags: ['Laser Dentistry', 'Technology', 'Painless'],
    isPublished: true,
    views: 482
  },
  {
    id: 'blog-2',
    slug: 'invisalign-vs-traditional-braces-cost-benefits',
    title: 'Invisalign vs. Traditional Braces: Comprehensive Guide 2026',
    excerpt: 'Comparing comfort, aesthetic discretion, treatment speed, and long-term retainer retention for adults and teens.',
    content: `Choosing the right orthodontic system is a pivotal decision for your oral health and confidence. While traditional metal braces remain effective for severe structural malocclusions, clear aligners like Invisalign have revolutionized orthodontic care.

### Aesthetic Discretion
Invisalign aligners are constructed from medical-grade SmartTrack thermoplastic material, making them virtually invisible when speaking or smiling.

### Removability & Oral Hygiene
Unlike fixed brackets and wires, clear aligners can be removed easily before meals and daily flossing, preventing plaque buildup around brackets.`,
    author: 'Dr. Emily Chen',
    authorRole: 'MS Orthodontist',
    authorAvatar: 'https://images.unsplash.com/photo-1594824813566-78853d49f05a?auto=format&fit=crop&w=200&q=80',
    category: 'Orthodontics',
    publishedAt: '2026-07-15',
    readingTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80',
    tags: ['Invisalign', 'Orthodontics', 'Smile Makeover'],
    isPublished: true,
    views: 819
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Olivia Harrison',
    treatment: 'Porcelain Veneers & Whitening',
    rating: 5,
    comment: 'SmiLab completely redefined my experience with dental care. The clinic feels like a serene Apple Store or luxury spa. Dr. Wilson and the team were exceptionally gentle!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    date: '2026-07-20',
    verified: true,
    beforeAfterImage: {
      before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
      after: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80'
    }
  },
  {
    id: 'test-2',
    patientName: 'Marcus Vance',
    treatment: '3D Guided Dental Implant',
    rating: 5,
    comment: 'I was extremely terrified of getting a dental implant. Dr. Lee used 3D imaging technology and guided surgery — the entire procedure took under 45 minutes with zero pain!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: '2026-07-10',
    verified: true
  },
  {
    id: 'test-3',
    patientName: 'Sophia Thorne',
    treatment: 'Invisalign Treatment',
    rating: 5,
    comment: 'Smooth online booking, instant SMS reminders, and zero wait time in the clinic. My teeth look better than I could have ever imagined!',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    date: '2026-06-28',
    verified: true
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-101',
    actorName: 'Dr. Sarah Johnson',
    actorRole: 'dentist',
    action: 'APPOINTMENT_COMPLETED',
    details: 'Marked appointment APT-1004 as completed with patient notes.',
    ipAddress: '192.168.1.45',
    timestamp: '2026-08-05T08:30:00Z'
  },
  {
    id: 'log-102',
    actorName: 'Super Admin',
    actorRole: 'super_admin',
    action: 'SETTINGS_UPDATE',
    details: 'Updated default appointment slot duration to 45 minutes.',
    ipAddress: '10.0.0.12',
    timestamp: '2026-08-04T16:10:00Z'
  },
  {
    id: 'log-103',
    actorName: 'Reception Desk',
    actorRole: 'receptionist',
    action: 'APPOINTMENT_CREATE',
    details: 'Created new appointment APT-1002 for Alexander Wright.',
    ipAddress: '192.168.1.20',
    timestamp: '2026-08-05T08:00:00Z'
  }
];

export const initialSettings: ClinicSettings = {
  clinicName: 'SmiLab Dental Clinic',
  tagline: 'Modern Dental Care. Perfectly Scheduled.',
  phone: '+1 (212) 555-1234',
  email: 'hello@smilab.com',
  address: '123 Smile Street, Suite 400',
  cityStateZip: 'New York, NY 10001',
  businessHours: {
    weekdays: '8:00 AM - 7:00 PM',
    saturday: '9:00 AM - 5:00 PM',
    sunday: 'Emergency Only'
  },
  defaultSlotDuration: 45,
  allowOnlineCancellation: true,
  autoConfirmAppointments: false
};

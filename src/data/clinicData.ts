export type TreatmentCategory = 'All' | 'Preventive' | 'Cosmetic' | 'Restorative' | 'Specialty';

export interface Treatment {
  id: string;
  name: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  visits: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  idealFor: string;
}

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  bio: string;
  fullBio: string;
  image: string;
  imageAlt: string;
  languages: string[];
  experience: string;
  availability: string;
  focusAreas: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  spanClass: string;
  heightClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  patientName: string;
  treatment: string;
  source: string;
  rating: number;
}

export interface Milestone {
  value: string;
  label: string;
  detail: string;
}

export const CLINIC_IMAGES = {
  heroSmileCare: '/src/assets/images/hero_smile_care_1798630611722.jpg',
  aboutInterior: '/src/assets/images/about_clinic_interior_1798630613588.jpg',
  treatmentGeneral: '/src/assets/images/treatment_dental_suite_1798630611469.jpg',
  treatmentCosmetic: '/src/assets/images/hero_smile_care_1798630611722.jpg',
  treatmentImplants: '/src/assets/images/about_clinic_interior_1798630613588.jpg',
  galleryEquipment: '/src/assets/images/treatment_dental_suite_1798630611469.jpg',
  treatmentOrthodontics: '/src/assets/images/hero_smile_care_1798630611722.jpg',
  treatmentPediatric: '/src/assets/images/treatment_dental_suite_1798630611469.jpg',
  doctorPortrait1: '/src/assets/images/doctor_elena_vance_1798630611682.jpg',
  doctorPortrait2: '/src/assets/images/doctor_marcus_chen_1798630611833.jpg',
  doctorPortrait3: '/src/assets/images/doctor_priya_nair_1798630611863.jpg',
  galleryReception: '/src/assets/images/about_clinic_interior_1798630613588.jpg',
};

export const CLINIC_INFO = {
  name: 'Smile Art Dental Clinic',
  shortName: 'SMILE ART',
  tagline: 'Dental Clinic',
  address: 'Rajiv Gandhi Bypass, near Malabar Hospital, Opposite New Hyperbudget Hypermarket',
  cityPostal: 'Melakkam, Manjeri, Kerala 676123.',
  phone: '73562 52324',
  phoneHref: 'tel:7356252324',
  whatsappNumber: '919895725469',
  email: 'appointments@smileartdental.example',
  hoursWeekday: 'Mon – Sat: 09:00 AM – 07:00 PM',
  hoursSunday: 'Sunday: By Appointment',
  whatsappDisplay: 'Chat on WhatsApp',
};

export const MILESTONES: Milestone[] = [
  { value: '15+', label: 'Years of Experience', detail: 'Dedicated clinical dentistry' },
  { value: '8,500+', label: 'Happy Patients', detail: 'Individuals and families cared for' },
  { value: '24+', label: 'Dental Treatments', detail: 'Preventive to restorative care' },
  { value: '12', label: 'Expert Professionals', detail: 'Specialists, hygienists & nurses' },
];

export const ABOUT_PILLARS = [
  {
    id: 'comfort',
    title: 'Patient Comfort',
    description: 'Calm suites & gentle techniques',
    icon: 'spa' as const,
  },
  {
    id: 'equipment',
    title: 'Modern Equipment',
    description: 'Digital 3D imaging & precision',
    icon: 'biotech' as const,
  },
  {
    id: 'hygiene',
    title: 'Strict Hygiene',
    description: 'Hospital-grade sterilisation',
    icon: 'shield' as const,
  },
  {
    id: 'care',
    title: 'Personalised Care',
    description: 'Tailored treatment roadmaps',
    icon: 'user' as const,
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    category: 'Preventive',
    shortDescription:
      'Routine examinations, gentle cleanings, and preventive diagnostics to protect lifelong oral health.',
    fullDescription:
      'Our comprehensive general dentistry appointments go beyond a quick check-up. We pair low-radiation digital X-rays and intraoral photography with thorough scaling, polishing, and personalised gum health coaching so small issues are addressed early.',
    duration: '45 – 60 mins',
    visits: 'Every 6 months',
    image: CLINIC_IMAGES.treatmentGeneral,
    imageAlt: 'Modern general dentistry treatment room',
    highlights: [
      'Full oral cancer and periodontal screening',
      'Ultrasonic scaling with warm water for sensitive teeth',
      'Low-dose digital X-rays with chairside visual walkthrough',
      'Preventive sealants and remineralisation guidance',
    ],
    idealFor: 'Adults, teens, and seniors seeking steady preventive care.',
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    category: 'Cosmetic',
    shortDescription:
      'Porcelain veneers, composite bonding, and bespoke smile design crafted for natural harmony.',
    fullDescription:
      'Every smile design begins with digital facial analysis and a conservative mock-up you can preview before any tooth preparation. Whether refining chipped edges or crafting ultra-thin ceramic veneers, our focus stays on natural translucency and balanced proportions.',
    duration: '60 – 90 mins',
    visits: '2 – 3 visits',
    image: CLINIC_IMAGES.treatmentCosmetic,
    imageAlt: 'Smiling patient after natural cosmetic dentistry',
    highlights: [
      'Digital Smile Design preview before treatment begins',
      'Ultra-thin hand-layered porcelain veneers',
      'Minimally invasive edge bonding for chips and small gaps',
      'Shade matching calibrated under natural daylight',
    ],
    idealFor: 'Patients wanting subtle, harmonious smile refinements.',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'Restorative',
    shortDescription:
      'Biocompatible titanium and ceramic implants restoring natural bite strength and aesthetics.',
    fullDescription:
      'Using 3D CBCT scanning and computer-guided surgical templates, our implantology team places single, multiple, or full-arch implants with exceptional accuracy. This reduces healing time and ensures your final ceramic crown integrates effortlessly with adjacent teeth.',
    duration: '60 – 120 mins',
    visits: '2 – 4 visits',
    image: CLINIC_IMAGES.treatmentImplants,
    imageAlt: 'Digital 3D dental implant planning tools',
    highlights: [
      '3D CBCT bone mapping and guided keyhole placement',
      'Swiss-grade biocompatible titanium and zirconia systems',
      'Custom emergence profiles for lifelike gum contours',
      'Comprehensive post-operative comfort and follow-up plan',
    ],
    idealFor: 'Missing teeth where a permanent, natural-feeling replacement is preferred.',
  },
  {
    id: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    category: 'Restorative',
    shortDescription:
      'Precision microscopic endodontics designed to relieve discomfort and preserve natural teeth.',
    fullDescription:
      'Modern root canal therapy is calm, targeted, and comfortable—often completed in a single focused visit. High-magnification endodontic microscopes allow our clinicians to clean intricate root pathways thoroughly while preserving healthy surrounding tooth structure.',
    duration: '60 – 90 mins',
    visits: '1 – 2 visits',
    image: CLINIC_IMAGES.galleryEquipment,
    imageAlt: 'Modern endodontic and diagnostic dental equipment',
    highlights: [
      'Profound local anaesthesia for pain-free treatment',
      'Zeiss-grade microscopic visualisation for accuracy',
      'Flexible rotary instrumentation and ultrasonic disinfection',
      'Protective ceramic reinforcement planning afterward',
    ],
    idealFor: 'Deep decay, cracked teeth, or lingering tooth sensitivity.',
  },
  {
    id: 'orthodontics',
    name: 'Orthodontics',
    category: 'Specialty',
    shortDescription:
      'Clear aligners and modern braces guided by 3D digital scans for comfortable tooth alignment.',
    fullDescription:
      'No messy putty impressions—our intraoral scanner creates a digital 3D model of your bite in minutes. We map out gentle, staged tooth movements with clear aligners or low-profile ceramic braces tailored to both aesthetics and long-term bite stability.',
    duration: '45 mins consult',
    visits: 'Every 6 – 8 weeks',
    image: CLINIC_IMAGES.treatmentOrthodontics,
    imageAlt: 'Patient smiling with clear orthodontic aligner',
    highlights: [
      'Digital intraoral scan with outcome simulation preview',
      'Removable clear aligners for discreet everyday wear',
      'Early interceptive options for growing children and teens',
      'Custom retainer protocol to protect your final alignment',
    ],
    idealFor: 'Crowding, spacing, bite misalignment, and orthodontic relapse.',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    shortDescription:
      'Enamel-safe in-clinic and take-home brightening protocols for noticeable, sensitivity-free results.',
    fullDescription:
      'We tailor every whitening concentration to your enamel thickness and sensitivity profile. Combine a single in-clinic brightening session with custom-fitted take-home trays for luminous, even results that avoid chalky over-whitening.',
    duration: '60 – 75 mins',
    visits: '1 visit',
    image: CLINIC_IMAGES.aboutInterior,
    imageAlt: 'Bright natural smile after professional teeth whitening',
    highlights: [
      'pH-balanced whitening gel with built-in desensitisers',
      'Precision gingival barrier to protect soft gum tissue',
      'Up to 4–6 shades brighter in a single guided session',
      'Custom maintenance trays for long-term shade touch-ups',
    ],
    idealFor: 'Coffee, tea, or age-related staining before events or everyday confidence.',
  },
  {
    id: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    category: 'Preventive',
    shortDescription:
      "Patience-led children's dental care that builds positive lifelong oral hygiene habits early.",
    fullDescription:
      'From a child’s very first tooth check to teen sports mouthguards, our paediatric visits move at your child’s pace. Using calm, age-appropriate language and gentle techniques, we turn dental appointments into reassuring, positive milestones.',
    duration: '30 – 45 mins',
    visits: 'Every 6 months',
    image: CLINIC_IMAGES.treatmentPediatric,
    imageAlt: 'Gentle pediatric dentist interacting with a child',
    highlights: [
      'Tell-show-do introductions for relaxed first visits',
      'Gentle polishing, fluoride varnish, and fissure sealants',
      'Habit and jaw growth monitoring at every check-up',
      'Parent guidance on brushing, nutrition, and cavity prevention',
    ],
    idealFor: 'Infants, toddlers, children, and teenagers up to age 16.',
  },
  {
    id: 'crowns-and-bridges',
    name: 'Crowns and Bridges',
    category: 'Restorative',
    shortDescription:
      'Custom-shaded ceramic restorations engineered to protect damaged teeth and close gaps seamlessly.',
    fullDescription:
      'When a tooth is heavily restored, fractured, or missing, custom lithium-disilicate or zirconia crowns and bridges reinstate full chewing strength. Digital scanning replaces traditional moulds for a snug, comfortable fit that looks unmistakably natural.',
    duration: '60 mins per visit',
    visits: '2 visits',
    image: CLINIC_IMAGES.heroSmileCare,
    imageAlt: 'Restorative crowns and bridges consultation suite',
    highlights: [
      'Metal-free, stain-resistant monolithic and layered ceramics',
      'Digital optical impressions with micron-level precision',
      'Natural translucency blended to adjacent tooth shades',
      'Protective temporary restorations between visits',
    ],
    idealFor: 'Cracked teeth, post-root-canal protection, or replacing missing teeth.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'professionals',
    title: 'Experienced Dental Professionals',
    description:
      'Multidisciplinary specialists collaborating under one roof for cohesive diagnosis and treatment.',
    icon: 'stethoscope' as const,
  },
  {
    id: 'technology',
    title: 'Modern Dental Technology',
    description:
      'Low-radiation digital imaging and intraoral 3D scanning for accurate, comfortable planning.',
    icon: 'cpu' as const,
  },
  {
    id: 'sterilisation',
    title: 'Strict Sterilisation Standards',
    description:
      'Multi-stage autoclave sterilisation and sealed instrument pouches for every single patient visit.',
    icon: 'sparkles' as const,
  },
  {
    id: 'personalised',
    title: 'Personalised Patient Care',
    description:
      'Conservative, custom-paced care plans tailored to your comfort level and oral health goals.',
    icon: 'heart' as const,
  },
  {
    id: 'environment',
    title: 'Comfortable Treatment Environment',
    description:
      'Sunlit, quiet treatment suites designed to ease dental anxiety from the moment you arrive.',
    icon: 'armchair' as const,
  },
  {
    id: 'communication',
    title: 'Transparent Communication',
    description:
      'Clear explanations of every option, timeline, and fee structure before any procedure begins.',
    icon: 'message' as const,
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    credentials: 'BDS, MDS (Prosthodontics)',
    specialty: 'Cosmetic & Restorative Dentistry',
    bio: 'Focuses on minimally invasive smile design, ceramic restorations, and calm patient consultations.',
    fullBio:
      'With over 14 years in restorative and aesthetic practice, Dr. Elena Vance combines prosthodontic precision with an artist’s eye for facial balance. She believes the best dental work looks completely effortless and lasts for decades, always favouring tooth-conserving techniques.',
    image: CLINIC_IMAGES.doctorPortrait1,
    imageAlt: 'Portrait of Dr. Elena Vance, Cosmetic and Restorative Dentist',
    languages: ['English', 'Mandarin'],
    experience: '14 years experience',
    availability: 'Mon, Tue, Thu, Fri',
    focusAreas: [
      'Digital Smile Design & porcelain veneers',
      'Full-mouth ceramic rehabilitation',
      'Complex crown & bridge prosthodontics',
    ],
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen',
    credentials: 'BDS, MDS (Oral Surgery)',
    specialty: 'Implantology & Endodontics',
    bio: 'Specialises in digitally guided dental implants and gentle, microscope-assisted root canal therapy.',
    fullBio:
      'Dr. Marcus Chen is known for his calm chairside manner and steady hands during complex surgical and endodontic procedures. Using 3D CBCT planning and surgical microscopes, he helps anxious patients achieve predictable, comfortable outcomes with minimal downtime.',
    image: CLINIC_IMAGES.doctorPortrait2,
    imageAlt: 'Portrait of Dr. Marcus Chen, Implantology and Endodontics Specialist',
    languages: ['English', 'Cantonese', 'Malay'],
    experience: '12 years experience',
    availability: 'Mon, Wed, Fri, Sat',
    focusAreas: [
      'Computer-guided single & multiple implants',
      'Microscopic endodontic therapy',
      'Gentle wisdom tooth surgery',
    ],
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    credentials: 'BDS, MDS (Orthodontics)',
    specialty: 'Orthodontics & Pediatric Care',
    bio: "Dedicated to clear aligner therapy, early airway-friendly orthodontics, and joyful children's visits.",
    fullBio:
      'Dr. Priya Nair brings warmth and patience to families across generations. From reassuring a toddler’s first check-up to crafting discreet adult clear aligner plans, she emphasises preventive growth guidance and functional bite harmony alongside a confident smile.',
    image: CLINIC_IMAGES.doctorPortrait3,
    imageAlt: 'Portrait of Dr. Priya Nair, Orthodontics and Pediatric Specialist',
    languages: ['English', 'Tamil', 'Hindi'],
    experience: '10 years experience',
    availability: 'Tue, Wed, Thu, Sat',
    focusAreas: [
      'Clear aligners for adults & teens',
      'Early interceptive orthodontics',
      'Anxiety-free paediatric dentistry',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception',
    title: 'Clinic Reception & Lounge',
    caption: 'A sunlit arrival lounge designed with warm timber, soft seating, and calm acoustics.',
    image: CLINIC_IMAGES.galleryReception,
    imageAlt: 'Smile Art Clinic Reception',
    spanClass: 'md:col-span-7',
    heightClass: 'h-72 md:h-80',
  },
  {
    id: 'treatment-room',
    title: 'Private Treatment Rooms',
    caption: 'Enclosed, sound-insulated operatories equipped with ergonomic patient chairs.',
    image: CLINIC_IMAGES.treatmentGeneral,
    imageAlt: 'Private Treatment Room',
    spanClass: 'md:col-span-5',
    heightClass: 'h-72 md:h-80',
  },
  {
    id: 'equipment',
    title: 'Dental Equipment & Sterilisation',
    caption: 'Class-B autoclave sterilisation suites and sealed single-use diagnostic protocols.',
    image: CLINIC_IMAGES.galleryEquipment,
    imageAlt: 'Sterilisation and Dental Equipment',
    spanClass: 'md:col-span-4',
    heightClass: 'h-64',
  },
  {
    id: 'interior',
    title: 'Clinic Interior',
    caption: 'Clean architectural lines and soft mint tones creating a restorative atmosphere.',
    image: CLINIC_IMAGES.aboutInterior,
    imageAlt: 'Sunlit Clinic Interior',
    spanClass: 'md:col-span-4',
    heightClass: 'h-64',
  },
  {
    id: 'patient-care',
    title: 'Patient Care Environment',
    caption: 'Unhurried consultations where digital diagnostics are reviewed side by side.',
    image: CLINIC_IMAGES.heroSmileCare,
    imageAlt: 'Patient Care Environment',
    spanClass: 'md:col-span-4',
    heightClass: 'h-64',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-1',
    quote:
      'The clinic feels calm and spotless from the moment you walk in. Dr. Vance walked me through my digital X-rays and explained every step clearly before starting my treatment.',
    patientName: 'Rachel Lim',
    treatment: 'General Check-up',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-2',
    quote:
      'Booking online was effortless and my clear aligner consultation was unhurried and reassuring. Seeing the 3D scan preview gave me total confidence to begin.',
    patientName: 'Daniel Koh',
    treatment: 'Orthodontics',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-3',
    quote:
      'Truly gentle care for our whole family. Dr. Nair was so patient with both of our kids—they actually look forward to their dental check-ups now.',
    patientName: 'Ananya Sharma',
    treatment: 'Pediatric Dentistry',
    source: 'Google Review',
    rating: 5,
  },
];

export const TIME_SLOTS = [
  'Morning (09:00–12:00)',
  'Afternoon (12:00–16:00)',
  'Evening (16:00–19:00)',
];

export const NAV_LINKS = [
  { href: '#home', label: 'Home', id: 'home' },
  { href: '#about', label: 'About Us', id: 'about' },
  { href: '#treatments', label: 'Treatments', id: 'treatments' },
  { href: '#doctors', label: 'Our Doctors', id: 'doctors' },
  { href: '#gallery', label: 'Gallery', id: 'gallery' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

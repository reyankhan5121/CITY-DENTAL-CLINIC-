export type ServiceCategory = 'all' | 'preventive' | 'restorative' | 'cosmetic';

export type ArchitecturalMotif =
  | 'filling'
  | 'extraction'
  | 'crown'
  | 'cosmetic';

export interface DentalService {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  iconName:
    | 'stethoscope'
    | 'sparkles'
    | 'sun'
    | 'shield-plus'
    | 'layers'
    | 'heart-handshake'
    | 'crown'
    | 'smile'
    | 'shield-check'
    | 'clipboard-check';
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  motif?: ArchitecturalMotif;
}

export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName: 'heart' | 'armchair' | 'microscope' | 'users';
}

export interface PatientReview {
  id: string;
  quote: string;
  source: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  areaLabel: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_suite_1796648148982.jpg',
  reception: '/src/assets/images/clinic_reception_1796648150311.jpg',
  interiorCorridor: '/src/assets/images/clinic_interior_corridor_1796648152755.jpg',
  consultation: '/src/assets/images/dentist_consultation_1796648153743.jpg',
  equipment: '/src/assets/images/dental_equipment_macro_1796648154586.jpg',
  aestheticCare: '/src/assets/images/aesthetic_smile_care_1796648155774.jpg',
} as const;

export const CLINIC_INFO = {
  name: 'CITY DENTAL CLINIC',
  category: 'Dental Clinic',
  shortAddress: 'A-Zone, Durgapur, West Bengal',
  addressLine1: '1/2, Kanishka Rd, A-Zone',
  addressLine2: 'Durgapur, West Bengal 713204, India',
  fullAddress: '1/2, Kanishka Rd, A-Zone, Durgapur, West Bengal 713204, India',
  phoneDisplay: '079082 26319',
  phoneHref: 'tel:+917908226319',
  whatsappNumber: '917908226319',
  googleRating: '4.9',
  googleRatingScale: '5',
  googleReviewCount: 222,
  googleStatus: 'Open',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=CITY+DENTAL+CLINIC+1%2F2+Kanishka+Rd+A-Zone+Durgapur+West+Bengal+713204+India',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=CITY+DENTAL+CLINIC+1%2F2+Kanishka+Rd+A-Zone+Durgapur+West+Bengal+713204+India',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICE_CATEGORIES: ReadonlyArray<{
  id: ServiceCategory;
  label: string;
}> = [
  { id: 'all', label: 'All Treatments' },
  { id: 'preventive', label: 'Preventive' },
  { id: 'restorative', label: 'Restorative' },
  { id: 'cosmetic', label: 'Cosmetic' },
];

export const DENTAL_SERVICES: ReadonlyArray<DentalService> = [
  {
    id: 'general-dentistry',
    index: '01',
    title: 'General Dentistry',
    category: 'preventive',
    categoryLabel: 'Preventive & Routine',
    description:
      'Comprehensive oral check-ups, diagnosis, and everyday dental care tailored to maintain lasting tooth and gum health.',
    iconName: 'stethoscope',
    image: CLINIC_IMAGES.consultation,
    imageAlt: 'Illustrative photograph of a dentist and patient during a dental check-up consultation',
    imagePosition: 'object-top',
  },
  {
    id: 'teeth-cleaning-scaling',
    index: '02',
    title: 'Teeth Cleaning and Scaling',
    category: 'preventive',
    categoryLabel: 'Preventive & Hygiene',
    description:
      'Gentle removal of plaque, tartar, and surface staining to help protect gums and keep your smile fresh and healthy.',
    iconName: 'sparkles',
    image: CLINIC_IMAGES.equipment,
    imageAlt: 'Illustrative photograph of modern dental cleaning and treatment instruments',
    imagePosition: 'object-center',
  },
  {
    id: 'teeth-whitening',
    index: '03',
    title: 'Teeth Whitening',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic Care',
    description:
      'Carefully guided whitening options designed to safely lift discolouration and brighten the natural shade of your teeth.',
    iconName: 'sun',
    image: CLINIC_IMAGES.aestheticCare,
    imageAlt: 'Illustrative photograph of a porcelain dental shade guide used for smile brightening',
    imagePosition: 'object-center',
  },
  {
    id: 'root-canal-treatment',
    index: '04',
    title: 'Root Canal Treatment',
    category: 'restorative',
    categoryLabel: 'Restorative Care',
    description:
      'Focused endodontic care aimed at relieving dental pain, clearing infection, and preserving your natural tooth.',
    iconName: 'shield-plus',
    image: CLINIC_IMAGES.heroSuite,
    imageAlt: 'Illustrative photograph of a serene modern dental treatment suite',
    imagePosition: 'object-[74%_55%]',
  },
  {
    id: 'preventive-dental-care',
    index: '05',
    title: 'Preventive Dental Care',
    category: 'preventive',
    categoryLabel: 'Preventive & Routine',
    description:
      'Proactive examinations and personalised hygiene guidance to help identify concerns early and avoid complex procedures.',
    iconName: 'shield-check',
    image: CLINIC_IMAGES.interiorCorridor,
    imageAlt: 'Illustrative photograph of a bright modern dental clinic hallway and suite',
    imagePosition: 'object-right',
  },
  {
    id: 'dental-consultation',
    index: '06',
    title: 'Dental Consultation',
    category: 'preventive',
    categoryLabel: 'Initial Assessment',
    description:
      'One-on-one discussions to evaluate your dental concerns, review potential treatment options, and plan next steps clearly.',
    iconName: 'clipboard-check',
    image: CLINIC_IMAGES.reception,
    imageAlt: 'Illustrative photograph of a calm modern dental clinic reception area',
    imagePosition: 'object-right',
  },
  {
    id: 'dental-fillings',
    index: '07',
    title: 'Dental Fillings',
    category: 'restorative',
    categoryLabel: 'Restorative Care',
    description:
      'Conservative restorations intended to repair cavities or minor tooth wear while blending naturally with surrounding enamel.',
    iconName: 'layers',
    motif: 'filling',
  },
  {
    id: 'tooth-extraction',
    index: '08',
    title: 'Tooth Extraction',
    category: 'restorative',
    categoryLabel: 'Restorative Care',
    description:
      'Careful, patient-centred removal of severely damaged or troublesome teeth with attentive comfort and aftercare advice.',
    iconName: 'heart-handshake',
    motif: 'extraction',
  },
  {
    id: 'dental-crowns-bridges',
    index: '09',
    title: 'Dental Crowns and Bridges',
    category: 'restorative',
    categoryLabel: 'Restorative & Prosthetic',
    description:
      'Custom-fitted restorations designed to strengthen weakened teeth or bridge gaps for natural bite comfort and appearance.',
    iconName: 'crown',
    motif: 'crown',
  },
  {
    id: 'cosmetic-dentistry',
    index: '10',
    title: 'Cosmetic Dentistry',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic Care',
    description:
      'Thoughtful aesthetic treatments focused on harmonising tooth shade, contour, and alignment for a confident smile.',
    iconName: 'smile',
    motif: 'cosmetic',
  },
];

export const WHY_CHOOSE_ITEMS: ReadonlyArray<WhyChooseItem> = [
  {
    id: 'patient-focused',
    index: '01',
    title: 'Patient-Focused Care',
    description:
      'Every appointment centres on listening carefully to your concerns, explaining options clearly, and pacing treatment around your comfort.',
    iconName: 'heart',
  },
  {
    id: 'comfortable-environment',
    index: '02',
    title: 'Comfortable Environment',
    description:
      'A calm, hygienic, and welcoming clinic setting designed to help patients of all ages feel relaxed from arrival through aftercare.',
    iconName: 'armchair',
  },
  {
    id: 'quality-equipment',
    index: '03',
    title: 'Quality Dental Equipment',
    description:
      'Well-maintained clinical equipment praised by visiting patients, supporting attentive, accurate, and dependable dental treatment.',
    iconName: 'microscope',
  },
  {
    id: 'friendly-staff',
    index: '04',
    title: 'Friendly and Supportive Staff',
    description:
      'Courteous doctors and supportive clinic staff known among Durgapur patients for respectful communication and genuine care.',
    iconName: 'users',
  },
];

// Exact real Google review excerpts provided in the business brief — no invented names or extra reviews.
export const PATIENT_REVIEWS: ReadonlyArray<PatientReview> = [
  {
    id: 'review-1',
    quote: 'Excellent treatment... great behaviour of doctors and staff.',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-2',
    quote: 'Best quality equipment and good behaviour of their staff.',
    source: 'Google Review',
    rating: 5,
  },
  {
    id: 'review-3',
    quote: 'Kudos to both the dentist, keep up the good work!',
    source: 'Google Review',
    rating: 5,
  },
];

export const GALLERY_ITEMS: ReadonlyArray<GalleryItem> = [
  {
    id: 'clinic-interior',
    title: 'Dental Clinic Interior',
    areaLabel: 'Illustrative Visual · 01',
    caption: 'Tranquil architectural hallway leading into glass-enclosed private treatment suites.',
    image: CLINIC_IMAGES.interiorCorridor,
    alt: 'Illustrative photograph of a bright modern dental clinic interior corridor with glass treatment room',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
  },
  {
    id: 'reception-area',
    title: 'Reception Area',
    areaLabel: 'Illustrative Visual · 02',
    caption: 'Welcoming front desk and serene lounge atmosphere designed for calm arrivals.',
    image: CLINIC_IMAGES.reception,
    alt: 'Illustrative photograph of a luxury marble dental clinic reception desk and quiet waiting lounge',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'treatment-room',
    title: 'Dental Treatment Room',
    areaLabel: 'Illustrative Visual · 03',
    caption: 'Sunlit treatment suite featuring ergonomic seating and clean, minimalist surfaces.',
    image: CLINIC_IMAGES.heroSuite,
    alt: 'Illustrative photograph of a sunlit modern dental treatment room with ivory ergonomic chair',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dental-equipment',
    title: 'Dental Equipment',
    areaLabel: 'Illustrative Visual · 04',
    caption: 'Cleanly arranged clinical handpieces and operating illumination prepared for care.',
    image: CLINIC_IMAGES.equipment,
    alt: 'Illustrative photograph of modern stainless-steel dental handpieces and overhead LED light',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dentist-consultation',
    title: 'Dentist-Patient Consultation',
    areaLabel: 'Illustrative Visual · 05',
    caption: 'Unrushed, clear conversations focused on patient comfort and informed dental care.',
    image: CLINIC_IMAGES.consultation,
    alt: 'Illustrative photograph of a dentist discussing a treatment plan on a tablet with a smiling patient',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
];

export const PREFERRED_TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Early Afternoon (12:00 PM – 3:00 PM)',
  'Late Afternoon (3:00 PM – 6:00 PM)',
  'Evening (6:00 PM – 8:30 PM)',
  'Flexible — Please suggest available time',
] as const;

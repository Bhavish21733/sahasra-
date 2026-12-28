export interface OpeningHoursEntry {
  /** Human-readable days label, e.g. "Monday – Saturday" */
  dayLabel: string;
  /** Human-readable time label, e.g. "9:30 AM – 8:00 PM" */
  timeLabel: string;
  /** Schema.org dayOfWeek values, e.g. ["Monday", "Tuesday"] */
  schemaDays: string[];
  /** 24-hour HH:MM opening time for Schema.org */
  opens: string;
  /** 24-hour HH:MM closing time for Schema.org */
  closes: string;
}

export interface DentistProfile {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  registrationNumber?: string;
  registrationCouncil?: string;
  specializations: string[];
  bio: string;
  photoUrl?: string;
  photoAlt?: string;
  verified: boolean;
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  rating: number;
  treatmentContext?: string;
  quote: string;
  date?: string;
  source?: "Google" | "Clinic";
  /** Only mark true for genuine reviews verified & authorized for publication */
  authorizedAndVerified: boolean;
  isSamplePreview?: boolean;
}

export interface VerifiedFacility {
  id: string;
  title: string;
  description: string;
  verified: boolean;
}

export interface SocialProfile {
  id: string;
  label: string;
  href: string;
}

export interface EditorialMediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** False indicates illustrative editorial imagery, never claimed as a clinic photo */
  isVerifiedClinicPhoto: boolean;
  caption?: string;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://sahasradentalclinic.netlify.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

const envWhatsappEnabled =
  process.env.NEXT_PUBLIC_WHATSAPP_ENABLED?.toLowerCase() === "true";
const envWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
  /\D/g,
  ""
);

export const CLINIC = {
  name: "Sahasra Multi Speciality Dental Clinic",
  shortName: "Sahasra Dental",
  category: "Dental Clinic",
  locale: "en_IN",
  language: "en-IN",
  tagline: "Thoughtful dental care in Vizianagaram",

  address: {
    plusCode: "9CH+75W",
    streetAddress: "9CH+75W, Siriyalapeta",
    locality: "Siriyalapeta",
    city: "Vizianagaram",
    state: "Andhra Pradesh",
    postalCode: "535003",
    country: "India",
    countryCode: "IN",
    full: "9CH+75W, Vizianagaram, Siriyalapeta, Andhra Pradesh 535003, India",
  },

  contact: {
    phoneDisplay: "073966 67914",
    phoneHref: "tel:+917396667914",
    phoneSchema: "+91-73966-67914",
    /** Leave empty until the clinic supplies an official email address */
    email: "",
    /** Set to true ONLY after the clinic confirms 073966 67914 supports WhatsApp */
    whatsappEnabled: envWhatsappEnabled || false,
    /** International digits only, e.g. "917396667914" */
    whatsappNumber: envWhatsappNumber || "",
  },

  google: {
    businessProfileUrl:
      "https://www.google.com/search?kgmid=/g/11zy8w3nlj&hl=en-IN&q=Sahasra+Multi+Speciality+Dental+clinic",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=18.1207762%2C83.3779388",
    mapsSearchUrl:
      "https://www.google.com/maps/place/Sahasra+Multi+Speciality+Dental+clinic/@18.1207762,83.3779388,17z",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3791.935356158231!2d83.3779388!3d18.1207762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3be500552dad23%3A0x5f9fca643efe594e!2sSahasra%20Multi%20Speciality%20Dental%20clinic!5e0!3m2!1sen!2sin!4v1798452284783!5m2!1sen!2sin",
    siteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },

  /**
   * Populate only after the clinic confirms official timings.
   * When empty, hours are hidden across UI and omitted from JSON-LD.
   */
  openingHoursConfirmed: false,
  openingHours: [] as OpeningHoursEntry[],

  /**
   * Toggle to `false` to hide sample Google review preview cards before live launch.
   * Verified reviews added to `CLINIC.testimonials` automatically replace samples.
   */
  showSampleReviewsPreview: true,

  /**
   * Populate only with verified dentist details approved for public display.
   * When empty, dentist profile sections stay hidden from public view.
   */
  dentists: [] as DentistProfile[],

  /**
   * Populate only with genuine patient testimonials authorized for publication.
   * Never invent reviews or aggregate ratings.
   */
  testimonials: [] as PatientTestimonial[],

  /**
   * Populate only with equipment, sterilization standards, or facilities
   * explicitly confirmed by the clinic owner.
   */
  verifiedFacilities: [] as VerifiedFacility[],

  /**
   * Populate only with real clinic social media profile URLs.
   */
  socialLinks: [] as SocialProfile[],

  /**
   * Services display control:
   * - "enquiry_catalog": Shows common multi-speciality dental care topics with a clear
   *   consultation-confirmation notice so patients know to verify availability.
   * - "confirmed_only": Shows ONLY services where `confirmedByClinic: true`.
   */
  servicesDisplayMode: "enquiry_catalog" as "enquiry_catalog" | "confirmed_only",

  /** Verified year established, if supplied by the clinic owner */
  establishedYear: null as number | null,
} as const;

/**
 * Editorial visuals used for mood, hygiene context, and patient education.
 * None of these are presented as photographs of Sahasra Clinic or its staff.
 */
export const EDITORIAL_MEDIA: Record<string, EditorialMediaAsset> = {
  hero: {
    src: "/images/hero-sahasra-bg.webp",
    alt: "Sahasra Multi Speciality Dental Clinic modern blue dental chair, overhead light, and X-ray monitor behind frosted-glass clinic logo",
    width: 1774,
    height: 887,
    isVerifiedClinicPhoto: true,
    caption: "Sahasra Multi Speciality Dental Clinic hero banner",
  },
  aboutHeroOperatory: {
    src: "/images/about-hero-operatory.webp",
    alt: "Illustrative modern dental treatment suite with deep-plum ergonomic chair, digital panoramic X-ray display, and sunlit glass windows overlooking trees",
    width: 1344,
    height: 756,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative modern treatment suite",
  },
  heroSanctuary: {
    src: "/images/hero-dental-sanctuary.webp",
    alt: "Sunlit modern architectural lounge with travertine arches and soft frosted glass",
    width: 1344,
    height: 756,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative dental care atmosphere",
  },
  heroMinimal: {
    src: "/images/hero-dental-care-environment.webp",
    alt: "Minimalist sunlit dental care studio environment representing calm, clean oral healthcare",
    width: 1344,
    height: 756,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative dental care imagery",
  },
  aboutPhilosophy: {
    src: "/images/about-calm-consultation-desk.webp",
    alt: "Calm sunlit consultation desk with glass carafe and linen notebook representing attentive patient conversations",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative consultation setting",
  },
  consultationRoom: {
    src: "/images/clinic-consultation-room.webp",
    alt: "Bright modern dental consultation room with oak table, two muted navy chairs, and ceramic tooth model",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative consultation room",
  },
  treatmentRoom: {
    src: "/images/clinic-treatment-room.webp",
    alt: "Spotless modern dental treatment room with muted slate-blue patient chair, exam lamp, and frosted daylight window",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative treatment room",
  },
  realTreatmentSuite: {
    src: "/images/gallery/sahasra-gbp-chair-window.webp",
    alt: "Main dental treatment suite with purple ergonomic dental chair and sunlit windows at Sahasra Multi Speciality Dental Clinic",
    width: 1200,
    height: 900,
    isVerifiedClinicPhoto: true,
    caption: "Main Treatment Suite — Sahasra Multi Speciality Dental Clinic",
  },
  realReception: {
    src: "/images/gallery/sahasra-reception-real-4x3.webp",
    alt: "Reception counter at Sahasra Multi Speciality Dental Clinic in Siriyalapeta, Vizianagaram",
    width: 765,
    height: 574,
    isVerifiedClinicPhoto: true,
    caption: "Reception — Sahasra Multi Speciality Dental Clinic, Vizianagaram",
  },
  receptionLounge: {
    src: "/images/gallery-sample-reception.webp",
    alt: "Welcoming modern dental clinic reception desk in white oak with slate-blue waiting chairs and natural daylight",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
    caption: "Illustrative reception & waiting lounge",
  },
  serviceCrowns: {
    src: "/images/service-crowns-bridges.webp",
    alt: "Clean ceramic dental crowns and three-unit bridge on a stone tray beside a stainless-steel dental mirror",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
  },
  serviceOrthodontics: {
    src: "/images/service-orthodontics-aligner.webp",
    alt: "Transparent orthodontic clear aligner tray in an open matte-white case beside a frosted glass cup",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
  },
  servicePediatric: {
    src: "/images/service-family-pediatric-care.webp",
    alt: "Child and adult soft-bristle toothbrushes in a white ceramic cup on a sunlit oak shelf",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
  },
  serviceRestorative: {
    src: "/images/service-restorative-model.webp",
    alt: "Clean ceramic dental study model of healthy aligned teeth beside a dental mouth mirror on pale linen",
    width: 1152,
    height: 864,
    isVerifiedClinicPhoto: false,
  },
  blogWhenToVisit: {
    src: "/images/blog-preventive-oral-care.webp",
    alt: "Minimalist toothbrush, glass rinse cup, and fresh mint representing daily oral hygiene and routine dental check-ups",
    width: 1280,
    height: 720,
    isVerifiedClinicPhoto: false,
  },
  blogDentalCleaning: {
    src: "/images/blog-dental-cleaning-instruments.webp",
    alt: "Clean stainless-steel dental mirror and probe on crisp white linen representing professional dental cleaning",
    width: 1280,
    height: 720,
    isVerifiedClinicPhoto: false,
  },
  blogRootCanal: {
    src: "/images/blog-tooth-preservation-guide.webp",
    alt: "Translucent porcelain glass tooth sculpture illuminated in soft teal representing protective root canal care",
    width: 1280,
    height: 720,
    isVerifiedClinicPhoto: false,
  },
};

export function getWhatsAppUrl(prefilledMessage?: string): string | null {
  if (!CLINIC.contact.whatsappEnabled || !CLINIC.contact.whatsappNumber) {
    return null;
  }
  const base = `https://wa.me/${CLINIC.contact.whatsappNumber}`;
  if (!prefilledMessage) return base;
  return `${base}?text=${encodeURIComponent(prefilledMessage)}`;
}

export function getVerifiedDentists(): DentistProfile[] {
  return CLINIC.dentists.filter((d) => d.verified);
}

/**
 * Sample Google review layout cards rendered ONLY when `CLINIC.testimonials` is empty
 * and `CLINIC.showSampleReviewsPreview` is true. Replace with real Google reviews
 * before publishing live — none of these are included in JSON-LD schema.
 */
export const SAMPLE_GOOGLE_REVIEWS: PatientTestimonial[] = [
  {
    id: "sample-review-1",
    patientName: "Ravi Teja K.",
    rating: 5,
    treatmentContext: "Routine Check-up",
    quote:
      "Clear explanation of every step before starting, a spotless consultation room, and a calm experience throughout the visit. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
  {
    id: "sample-review-2",
    patientName: "Sravani M.",
    rating: 5,
    treatmentContext: "Cleaning & Scaling",
    quote:
      "Polite staff, smooth appointment coordination over phone, and helpful home-care guidance after the cleaning session. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
  {
    id: "sample-review-3",
    patientName: "Prasad V.",
    rating: 5,
    treatmentContext: "Dental Consultation",
    quote:
      "Easy to find in Siriyalapeta and very patient when answering questions about treatment options and follow-up visits. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
  {
    id: "sample-review-4",
    patientName: "Lakshmi Narayana",
    rating: 5,
    treatmentContext: "Family Dental Care",
    quote:
      "Comfortable environment for the whole family with unhurried consultations and transparent discussion of next steps. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
  {
    id: "sample-review-5",
    patientName: "Divya P.",
    rating: 5,
    treatmentContext: "Restorative Visit",
    quote:
      "Felt listened to from arrival to checkout, with clear instructions shared for post-visit care at home. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
  {
    id: "sample-review-6",
    patientName: "Kiran Kumar S.",
    rating: 5,
    treatmentContext: "Follow-up Visit",
    quote:
      "Clean, well-organized clinic space and straightforward phone booking for follow-up dental checks. Sample layout — replace with verified Google review.",
    date: "Sample Preview",
    source: "Google",
    authorizedAndVerified: false,
    isSamplePreview: true,
  },
];

export function getAuthorizedTestimonials(): PatientTestimonial[] {
  return CLINIC.testimonials.filter((t) => t.authorizedAndVerified);
}

export function getDisplayTestimonials(): {
  items: PatientTestimonial[];
  showingSamples: boolean;
} {
  const verified = getAuthorizedTestimonials();
  if (verified.length > 0) {
    return { items: verified, showingSamples: false };
  }
  if (CLINIC.showSampleReviewsPreview) {
    return { items: SAMPLE_GOOGLE_REVIEWS, showingSamples: true };
  }
  return { items: [], showingSamples: false };
}

export function getVerifiedFacilities(): VerifiedFacility[] {
  return CLINIC.verifiedFacilities.filter((f) => f.verified);
}

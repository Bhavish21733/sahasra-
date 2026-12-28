export type GalleryCategoryId =
  | "all"
  | "interior"
  | "reception"
  | "treatment-rooms"
  | "equipment"
  | "team"
  | "other";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
  description: string;
}

export interface GalleryImageItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption?: string;
  category: Exclude<GalleryCategoryId, "all">;
  width: number;
  height: number;
  /**
   * True ONLY for genuine photographs of Sahasra Multi Speciality Dental Clinic.
   */
  isGenuineClinicPhoto: boolean;
  isSampleShowcase?: boolean;
}

export const SHOW_SAMPLE_GALLERY_PREVIEW = false;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: "all",
    label: "All Photographs",
    description: "Every published photograph of Sahasra Multi Speciality Dental Clinic.",
  },
  {
    id: "reception",
    label: "Reception",
    description: "Front desk and patient check-in area in Siriyalapeta.",
  },
  {
    id: "treatment-rooms",
    label: "Treatment Rooms",
    description: "Dental chairs and operatory suites inside the clinic.",
  },
  {
    id: "interior",
    label: "Clinic Interior",
    description: "Consultation room and utility/sterilization spaces.",
  },
  {
    id: "equipment",
    label: "Dental Equipment",
    description: "Verified clinical instruments and equipment inside the clinic.",
  },
  {
    id: "team",
    label: "Doctors and Team",
    description: "Authorized portraits of dentists and clinic staff.",
  },
  {
    id: "other",
    label: "Exterior & Details",
    description: "Clinic facade signage and welcoming interior details.",
  },
];

/**
 * Genuine photographs of Sahasra Multi Speciality Dental Clinic supplied by the
 * clinic owner and sourced from the clinic's public Google Business Profile.
 * People-identifiable photos are intentionally excluded pending explicit consent.
 */
export const GENUINE_GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: "gbp-chair-window",
    src: "/images/gallery/sahasra-gbp-chair-window.webp",
    alt: "Purple ergonomic dental chair, stool, and mounted display beside sunlit glass windows at Sahasra Multi Speciality Dental Clinic",
    title: "Main Treatment Suite",
    caption: "Dental chair & operatory beside natural-light windows",
    category: "treatment-rooms",
    width: 1200,
    height: 900,
    isGenuineClinicPhoto: true,
  },
  {
    id: "owner-reception-front",
    src: "/images/gallery/sahasra-reception-real-4x3.webp",
    alt: "Reception desk at Sahasra Multi Speciality Dental Clinic with fluted panel, plant, and Buddha figurine",
    title: "Reception Desk",
    caption: "Front desk & patient check-in counter",
    category: "reception",
    width: 765,
    height: 574,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-operatory-twin",
    src: "/images/gallery/sahasra-gbp-operatory-twin.webp",
    alt: "Two purple dental treatment chairs and overhead exam lights inside Sahasra Multi Speciality Dental Clinic",
    title: "Dual-Chair Operatory",
    caption: "Two dental treatment units inside the glass-partitioned suite",
    category: "treatment-rooms",
    width: 1200,
    height: 675,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-consultation-room",
    src: "/images/gallery/sahasra-gbp-consultation-room.webp",
    alt: "Consultation room with L-shaped desk and patient seating inside Sahasra Multi Speciality Dental Clinic",
    title: "Consultation Room",
    caption: "Private consultation desk and visitor seating",
    category: "interior",
    width: 1200,
    height: 675,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-reception-angle",
    src: "/images/gallery/sahasra-gbp-reception-angle.webp",
    alt: "Side angle of the reception counter and glass entrance door reading Sahasra Dental",
    title: "Reception & Glass Entrance",
    caption: "Check-in area leading into the clinic",
    category: "reception",
    width: 1200,
    height: 675,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-exterior-sign",
    src: "/images/gallery/sahasra-gbp-exterior-sign.webp",
    alt: "Exterior signboard reading Sahasra Multispeciality Dental Clinic in Siriyalapeta, Vizianagaram",
    title: "Clinic Exterior & Signage",
    caption: "Main entrance signboard in Siriyalapeta, Vizianagaram",
    category: "other",
    width: 1200,
    height: 909,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-treatment-suite",
    src: "/images/gallery/sahasra-gbp-treatment-suite.webp",
    alt: "Glass-walled treatment room with purple dental chair, overhead lamp, and mounted monitor",
    title: "Operatory & Monitor View",
    caption: "Glass-partitioned dental care room",
    category: "treatment-rooms",
    width: 765,
    height: 1020,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-operatory-view",
    src: "/images/gallery/sahasra-gbp-operatory-view.webp",
    alt: "Inside view of the dental treatment unit and lighting at Sahasra Multi Speciality Dental Clinic",
    title: "Treatment Unit Close-Up",
    caption: "Dental chair and overhead examination lamp",
    category: "treatment-rooms",
    width: 765,
    height: 1020,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-utility-room",
    src: "/images/gallery/sahasra-gbp-utility-room.webp",
    alt: "Glass-partitioned clinic utility and sink room inside Sahasra Multi Speciality Dental Clinic",
    title: "Utility & Sink Area",
    caption: "Dedicated interior utility room",
    category: "interior",
    width: 1200,
    height: 675,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-led-sign",
    src: "/images/gallery/sahasra-gbp-led-sign.webp",
    alt: "Illuminated roadside LED signboard directing visitors to Sahasra Dental Clinic in Vizianagaram",
    title: "Roadside LED Signboard",
    caption: "Evening visibility near Siriyalapeta",
    category: "other",
    width: 1200,
    height: 900,
    isGenuineClinicPhoto: true,
  },
  {
    id: "gbp-buddha-detail",
    src: "/images/gallery/sahasra-gbp-buddha-detail.webp",
    alt: "White and gold Buddha figurine beside an indoor plant at Sahasra Multi Speciality Dental Clinic reception",
    title: "Welcoming Reception Detail",
    caption: "Published by clinic owner on Google",
    category: "other",
    width: 765,
    height: 1020,
    isGenuineClinicPhoto: true,
  },
];

export const SAMPLE_SHOWCASE_IMAGES: GalleryImageItem[] = [];

export function getVerifiedGalleryImages(): GalleryImageItem[] {
  return GENUINE_GALLERY_IMAGES.filter((item) => item.isGenuineClinicPhoto);
}

export function getDisplayGalleryImages(): {
  images: GalleryImageItem[];
  showingSamples: boolean;
} {
  const verified = getVerifiedGalleryImages();
  if (verified.length > 0) {
    return { images: verified, showingSamples: false };
  }
  if (SHOW_SAMPLE_GALLERY_PREVIEW) {
    return { images: SAMPLE_SHOWCASE_IMAGES, showingSamples: true };
  }
  return { images: [], showingSamples: false };
}

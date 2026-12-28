import { CLINIC, EDITORIAL_MEDIA, type EditorialMediaAsset } from "./clinic";

export type ServiceCategoryId =
  | "preventive"
  | "restorative"
  | "oral-surgery"
  | "prosthodontics"
  | "orthodontics-cosmetic";

export type ServiceIconName =
  | "stethoscope"
  | "sparkles"
  | "shield-plus"
  | "layers"
  | "scissors"
  | "crown"
  | "anchor"
  | "smile"
  | "sun"
  | "baby"
  | "heart-pulse"
  | "component";

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  description: string;
}

export interface DentalService {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategoryId;
  iconName: ServiceIconName;
  featuredOnHome: boolean;
  image: EditorialMediaAsset;
  shortDescription: string;
  overview: string;
  concernsAddressed: string[];
  whatToExpect: string[];
  relatedBlogSlugs: string[];
  /**
   * Toggle to `true` once the clinic owner confirms this treatment is offered.
   * Switch `CLINIC.servicesDisplayMode` to "confirmed_only" to hide unconfirmed items.
   */
  confirmedByClinic: boolean;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "preventive",
    label: "Preventive & Family Care",
    description:
      "Routine evaluations, oral hygiene guidance, and early-stage monitoring to help protect teeth and gums over time.",
  },
  {
    id: "restorative",
    label: "Restorative & Gum Care",
    description:
      "Treatments designed to address tooth decay, inner-tooth sensitivity or infection, and gum health concerns.",
  },
  {
    id: "prosthodontics",
    label: "Tooth Replacement & Support",
    description:
      "Options discussed with a dentist when strengthening damaged teeth or replacing one or more missing teeth.",
  },
  {
    id: "orthodontics-cosmetic",
    label: "Alignment & Smile Aesthetics",
    description:
      "Consultations exploring tooth alignment, bite balance, and appearance-focused dental goals.",
  },
  {
    id: "oral-surgery",
    label: "Oral Surgical Care",
    description:
      "Clinical evaluation when a damaged, impacted, or severely compromised tooth may need careful removal.",
  },
];

export const ALL_SERVICES: DentalService[] = [
  {
    id: "general-dental-checkups",
    slug: "general-dental-checkups",
    name: "General Dental Check-ups",
    shortName: "Dental Check-ups",
    category: "preventive",
    iconName: "stethoscope",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.consultationRoom,
    shortDescription:
      "Routine oral examinations to review tooth health, gums, and early concerns before they become uncomfortable.",
    overview:
      "A general dental consultation provides a structured review of your teeth, gums, bite, and existing dental work. Regular check-ups help catch small cavities, enamel wear, or gum irritation early and allow you to ask questions about daily oral hygiene.",
    concernsAddressed: [
      "Routine preventive evaluation for adults and families",
      "Mild tooth sensitivity, rough edges, or bleeding while brushing",
      "Questions about oral hygiene habits or past dental restorations",
    ],
    whatToExpect: [
      "Conversation about your dental history, comfort, and current concerns",
      "Visual examination of teeth, gums, and oral tissues",
      "Discussion of recommended next steps, preventive guidance, or further assessment if needed",
    ],
    relatedBlogSlugs: ["when-to-visit-a-dentist-common-signs"],
    confirmedByClinic: false,
  },
  {
    id: "teeth-cleaning-and-scaling",
    slug: "teeth-cleaning-and-scaling",
    name: "Teeth Cleaning and Scaling",
    shortName: "Cleaning & Scaling",
    category: "preventive",
    iconName: "sparkles",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.blogDentalCleaning,
    shortDescription:
      "Professional removal of plaque and hardened tartar build-up along the teeth and gumline.",
    overview:
      "Even thorough daily brushing and flossing can leave hardened deposits (tartar or calculus) in hard-to-reach spots along the gumline. Professional dental scaling carefully lifts these deposits so gums can remain healthier and easier to care for at home.",
    concernsAddressed: [
      "Yellowish or rough tartar deposits near the gumline",
      "Persistent bad breath linked to plaque build-up",
      "Gums that appear swollen or bleed occasionally during brushing",
    ],
    whatToExpect: [
      "Brief assessment of gum condition and deposit build-up",
      "Controlled removal of plaque and tartar above and gently around the gumline",
      "Guidance on brushing technique, interdental cleaning, and follow-up intervals",
    ],
    relatedBlogSlugs: [
      "dental-cleaning-and-scaling-what-to-expect",
      "when-to-visit-a-dentist-common-signs",
    ],
    confirmedByClinic: false,
  },
  {
    id: "root-canal-treatment",
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortName: "Root Canal Care",
    category: "restorative",
    iconName: "shield-plus",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.blogRootCanal,
    shortDescription:
      "Endodontic care aimed at addressing infected or inflamed inner tooth tissue to help retain the natural tooth.",
    overview:
      "When deep decay, cracks, or trauma reach the inner pulp of a tooth, root canal treatment may be discussed as a way to clean the interior canals, manage infection, and seal the tooth. A dentist evaluates each tooth individually to advise whether endodontic care is appropriate.",
    concernsAddressed: [
      "Lingering discomfort with hot or cold foods and drinks",
      "Persistent throbbing toothache or discomfort while biting",
      "Deep cavities or fractured teeth affecting the inner pulp",
    ],
    whatToExpect: [
      "Clinical evaluation and diagnostic review of the affected tooth",
      "Step-by-step explanation of the procedure, comfort measures, and expected visits",
      "Discussion of protective restoration options—such as a filling or crown—after completion",
    ],
    relatedBlogSlugs: [
      "root-canal-treatment-explained",
      "when-to-visit-a-dentist-common-signs",
    ],
    confirmedByClinic: false,
  },
  {
    id: "dental-fillings",
    slug: "dental-fillings",
    name: "Dental Fillings",
    shortName: "Dental Fillings",
    category: "restorative",
    iconName: "layers",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.serviceRestorative,
    shortDescription:
      "Restorative fillings to repair minor cavities, chipped surfaces, or worn tooth structure.",
    overview:
      "Dental fillings restore teeth affected by small to moderate decay or minor fractures. Closing the cavity helps protect deeper layers of the tooth from bacteria and restores a smoother chewing surface. Material suitability is decided during consultation.",
    concernsAddressed: [
      "Early cavities or dark spots on chewing surfaces",
      "Small chips or minor enamel wear",
      "Loose, cracked, or worn older fillings requiring review",
    ],
    whatToExpect: [
      "Examination to determine the depth and extent of decay or wear",
      "Gentle removal of decayed tooth material and cleaning of the area",
      "Placement and shaping of a suitable restorative material for a comfortable bite",
    ],
    relatedBlogSlugs: [
      "when-to-visit-a-dentist-common-signs",
      "root-canal-treatment-explained",
    ],
    confirmedByClinic: false,
  },
  {
    id: "tooth-extraction",
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    shortName: "Tooth Extraction",
    category: "oral-surgery",
    iconName: "scissors",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.treatmentRoom,
    shortDescription:
      "Careful clinical removal of teeth that cannot be comfortably or predictably restored.",
    overview:
      "Dentists generally aim to preserve natural teeth whenever practical. When a tooth is severely damaged, extensively decayed, loose due to gum loss, or impacted, extraction may be recommended. Post-extraction care instructions are always explained clearly.",
    concernsAddressed: [
      "Severely broken or unrestorable teeth",
      "Troublesome or impacted wisdom teeth evaluated clinically",
      "Loose teeth where supporting structures are significantly compromised",
    ],
    whatToExpect: [
      "Careful assessment of the tooth, surrounding gums, and medical history",
      "Clear explanation of why removal is suggested and alternative options if any exist",
      "Written or verbal aftercare guidance covering diet, hygiene, and follow-up review",
    ],
    relatedBlogSlugs: ["when-to-visit-a-dentist-common-signs"],
    confirmedByClinic: false,
  },
  {
    id: "dental-crowns-and-bridges",
    slug: "dental-crowns-and-bridges",
    name: "Dental Crowns and Bridges",
    shortName: "Crowns & Bridges",
    category: "prosthodontics",
    iconName: "crown",
    featuredOnHome: true,
    image: EDITORIAL_MEDIA.serviceCrowns,
    shortDescription:
      "Custom-fitted caps and fixed bridges designed to support weakened teeth or span gaps from missing teeth.",
    overview:
      "A dental crown covers a structurally weakened or restored tooth to help protect it during everyday chewing, while a dental bridge uses adjacent teeth to fill a gap created by missing teeth. Suitability, materials, and care depend on each patient's clinical evaluation.",
    concernsAddressed: [
      "Protecting a tooth after root canal therapy or a large fracture",
      "Restoring shape and chewing function on heavily worn teeth",
      "Replacing one or more missing teeth with a fixed option",
    ],
    whatToExpect: [
      "Assessment of supporting teeth, bite alignment, and gum health",
      "Discussion of crown or bridge design options and realistic maintenance expectations",
      "Impressions or records, fitting checks, and hygiene guidance for long-term care",
    ],
    relatedBlogSlugs: ["root-canal-treatment-explained"],
    confirmedByClinic: false,
  },
  {
    id: "dental-implants",
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Dental Implants",
    category: "prosthodontics",
    iconName: "anchor",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.serviceCrowns,
    shortDescription:
      "Consultation on implant-supported options for replacing missing teeth where clinically suitable.",
    overview:
      "Dental implants are biocompatible posts placed into the jawbone to support replacement crowns or prostheses. Because bone quality, overall health, and healing factors vary between individuals, suitability is determined only after a comprehensive clinical evaluation.",
    concernsAddressed: [
      "Exploring fixed replacement options for single or multiple missing teeth",
      "Discussing alternatives to removable dentures",
      "Understanding long-term hygiene and review requirements for replacement teeth",
    ],
    whatToExpect: [
      "Detailed medical and dental evaluation prior to considering any surgical plan",
      "Transparent discussion of timelines, stages, alternatives, and suitability criteria",
      "Emphasis on ongoing oral hygiene and scheduled review visits",
    ],
    relatedBlogSlugs: ["when-to-visit-a-dentist-common-signs"],
    confirmedByClinic: false,
  },
  {
    id: "braces-and-orthodontics",
    slug: "braces-and-orthodontics",
    name: "Braces and Orthodontic Treatment",
    shortName: "Braces & Orthodontics",
    category: "orthodontics-cosmetic",
    iconName: "smile",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.serviceOrthodontics,
    shortDescription:
      "Assessment and orthodontic guidance for crowding, spacing, and bite alignment concerns.",
    overview:
      "Orthodontic care focuses on gradually aligning teeth and improving bite relationships over time. Treatment recommendations vary by age, tooth position, and jaw alignment, and are discussed clearly during an orthodontic consultation.",
    concernsAddressed: [
      "Crowded, rotated, or spaced teeth",
      "Bite concerns such as overbite, underbite, or crossbite",
      "Questions regarding timing of orthodontic evaluation for teens or adults",
    ],
    whatToExpect: [
      "Review of tooth alignment, jaw balance, and oral hygiene readiness",
      "Explanation of appropriate alignment approaches and periodic review schedules",
      "Guidance on keeping teeth and gums clean during and after orthodontic care",
    ],
    relatedBlogSlugs: ["dental-cleaning-and-scaling-what-to-expect"],
    confirmedByClinic: false,
  },
  {
    id: "cosmetic-dentistry",
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic Dentistry",
    category: "orthodontics-cosmetic",
    iconName: "sun",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.hero,
    shortDescription:
      "Conservative appearance-focused consultations discussing tooth shade, shape, and smile balance.",
    overview:
      "Cosmetic dental consultations look at healthy ways to enhance the appearance of teeth—such as addressing surface staining, uneven edges, or small gaps—while always prioritizing enamel health and realistic outcomes.",
    concernsAddressed: [
      "External tooth staining or uneven tooth colour",
      "Small gaps, worn corners, or asymmetrical front teeth",
      "Interest in combining preventive health with subtle smile refinements",
    ],
    whatToExpect: [
      "Oral health check first to make sure teeth and gums are healthy",
      "Conversation about your aesthetic goals and conservative care options",
      "Clear overview of suitability, limitations, and ongoing enamel maintenance",
    ],
    relatedBlogSlugs: ["dental-cleaning-and-scaling-what-to-expect"],
    confirmedByClinic: false,
  },
  {
    id: "pediatric-dental-care",
    slug: "pediatric-dental-care",
    name: "Pediatric Dental Care",
    shortName: "Pediatric Care",
    category: "preventive",
    iconName: "baby",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.servicePediatric,
    shortDescription:
      "Calm, age-appropriate dental check-ups and preventive habits for children and growing smiles.",
    overview:
      "Early dental visits help children become comfortable in a clinic setting while allowing dentists to monitor jaw growth, erupting teeth, and cavity risk. Parents receive practical, everyday guidance on brushing, nutrition, and enamel protection.",
    concernsAddressed: [
      "First dental check-ups and monitoring baby or mixed teeth",
      "Early cavities, tooth sensitivity, or accidental knocks to teeth",
      "Guidance on brushing routines and dietary habits for children",
    ],
    whatToExpect: [
      "Unhurried, child-friendly introduction to the consultation environment",
      "Gentle review of developing teeth and gums",
      "Clear discussion with parents regarding prevention and follow-up visits",
    ],
    relatedBlogSlugs: ["when-to-visit-a-dentist-common-signs"],
    confirmedByClinic: false,
  },
  {
    id: "gum-care",
    slug: "gum-care",
    name: "Gum Care",
    shortName: "Gum Care",
    category: "restorative",
    iconName: "heart-pulse",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.blogWhenToVisit,
    shortDescription:
      "Evaluation and management guidance for bleeding, tender, swollen, or receding gums.",
    overview:
      "Healthy gums support every tooth. Gum irritation often starts quietly with plaque accumulation and mild bleeding during brushing. Timely dental evaluation helps identify contributing factors and guide appropriate periodontal care and home maintenance.",
    concernsAddressed: [
      "Gums that bleed easily when brushing or flossing",
      "Tenderness, redness, or swelling along the gumline",
      "Receding gums or persistent bad breath",
    ],
    whatToExpect: [
      "Gentle check of gum pockets, plaque build-up, and tooth stability",
      "Recommendation of appropriate cleaning or follow-up gum care",
      "Personalized home-care tips to support long-term gum health",
    ],
    relatedBlogSlugs: [
      "dental-cleaning-and-scaling-what-to-expect",
      "when-to-visit-a-dentist-common-signs",
    ],
    confirmedByClinic: false,
  },
  {
    id: "dentures",
    slug: "dentures",
    name: "Dentures",
    shortName: "Dentures",
    category: "prosthodontics",
    iconName: "component",
    featuredOnHome: false,
    image: EDITORIAL_MEDIA.serviceRestorative,
    shortDescription:
      "Removable partial and complete denture consultations for restoring daily comfort, speech, and chewing.",
    overview:
      "Partial or complete dentures provide a removable approach to replacing several or all missing teeth. Careful measurements and follow-up adjustments are key to helping patients adapt comfortably and care for both the denture and underlying gums.",
    concernsAddressed: [
      "Replacing several missing teeth or a full arch of teeth",
      "Reviewing older dentures that feel loose or cause sore spots",
      "Understanding daily cleaning, storage, and adjustment care",
    ],
    whatToExpect: [
      "Examination of gum ridges and any remaining natural teeth",
      "Discussion of partial versus full denture considerations",
      "Follow-up guidance for gradual adaptation and comfortable fit checks",
    ],
    relatedBlogSlugs: ["when-to-visit-a-dentist-common-signs"],
    confirmedByClinic: false,
  },
];

export function getVisibleServices(): DentalService[] {
  if (CLINIC.servicesDisplayMode === "confirmed_only") {
    return ALL_SERVICES.filter((s) => s.confirmedByClinic);
  }
  return ALL_SERVICES;
}

export function getFeaturedServices(): DentalService[] {
  return getVisibleServices().filter((s) => s.featuredOnHome);
}

export function getServiceById(id: string): DentalService | undefined {
  return ALL_SERVICES.find((s) => s.id === id);
}

export function getServicesByCategory(
  categoryId: ServiceCategoryId
): DentalService[] {
  return getVisibleServices().filter((s) => s.category === categoryId);
}

import { CLINIC } from "./clinic";

export interface FaqLink {
  label: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  /** Plain-text answer used directly for FAQPage JSON-LD & body copy */
  answer: string;
  /** Helpful contextual internal links rendered beneath the expanded FAQ answer */
  links?: FaqLink[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: "best-dental-clinic-vizianagaram",
    question: "How do I choose a reliable dentist or dental clinic in Vizianagaram?",
    answer: `When searching for a dentist in Vizianagaram or a dental clinic near Siriyalapeta, look for clear communication, thorough clinical examinations, transparent treatment discussions, and convenient access for follow-up visits. At ${CLINIC.name} (${CLINIC.address.full}), every appointment starts with listening to your concerns before outlining suitable options.`,
    links: [
      { label: "About Sahasra Dental", href: "/about" },
      { label: "View Clinic Photos", href: "/gallery" },
      { label: "Contact & Location", href: "/contact" },
    ],
  },
  {
    id: "book-appointment",
    question: "How can I book a dental consultation in Vizianagaram?",
    answer: `You can call ${CLINIC.contact.phoneDisplay} directly or submit an online enquiry on our Contact page. Online enquiries are requests only—our team will contact you to confirm an available date and time.`,
    links: [
      { label: "Go to Contact & Enquiry", href: "/contact#enquiry" },
    ],
  },
  {
    id: "root-canal-vizianagaram",
    question: "Can I enquire about root canal treatment in Vizianagaram?",
    answer: `Yes—patients experiencing lingering sensitivity to hot or cold, discomfort while chewing, or deep decay often enquire about root canal treatment in Vizianagaram. Suitability and treatment availability are confirmed after an in-clinic evaluation. Call ${CLINIC.contact.phoneDisplay} before visiting to confirm scheduling.`,
    links: [
      { label: "Root Canal Overview", href: "/services#root-canal-treatment" },
      { label: "Read Root Canal Guide", href: "/blog/root-canal-treatment-explained" },
    ],
  },
  {
    id: "teeth-cleaning-scaling",
    question: "When should I consider teeth cleaning and scaling in Vizianagaram?",
    answer:
      "Hardened tartar build-up along the gumline, persistent bad breath, or gums that bleed easily during brushing are common reasons people ask about professional teeth cleaning and scaling. Routine evaluations help determine how often preventive cleaning is helpful for you.",
    links: [
      { label: "Teeth Cleaning & Scaling", href: "/services#teeth-cleaning-and-scaling" },
      { label: "What Happens During Cleaning?", href: "/blog/dental-cleaning-and-scaling-what-to-expect" },
    ],
  },
  {
    id: "dental-implants-crowns-braces",
    question: "Which general and multi-speciality dental treatments can I ask about?",
    answer: `Common consultation topics include dental check-ups, scaling, dental fillings, root canal care, tooth extraction, dental crowns and bridges, dental implants, braces and orthodontic treatment, cosmetic dentistry, pediatric dental care, gum care, and dentures. Please call ${CLINIC.contact.phoneDisplay} to confirm availability for any specific procedure.`,
    links: [
      { label: "All Dental Services", href: "/services" },
      { label: "Crowns & Bridges", href: "/services#dental-crowns-and-bridges" },
      { label: "Dental Implants", href: "/services#dental-implants" },
      { label: "Braces & Orthodontics", href: "/services#braces-and-orthodontics" },
    ],
  },
  {
    id: "location-siriyalapeta",
    question: "Where is Sahasra Multi Speciality Dental Clinic near Siriyalapeta located?",
    answer: `We are located at ${CLINIC.address.full}, easily reachable from Siriyalapeta and nearby neighbourhoods across Vizianagaram, Andhra Pradesh. Use our Contact page map for turn-by-turn Google Maps directions.`,
    links: [
      { label: "Open Map & Directions", href: "/contact" },
      { label: "When to Visit a Dentist", href: "/blog/when-to-visit-a-dentist-common-signs" },
    ],
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    id: "confirm-treatment",
    question: "Are all listed treatments confirmed as available on every visit?",
    answer: `Specific treatment availability and scheduling can vary. Please call ${CLINIC.contact.phoneDisplay} or submit an enquiry before visiting so the clinic can confirm availability and advise whether an initial consultation is needed first.`,
    links: [{ label: "Contact Clinic", href: "/contact#enquiry" }],
  },
  {
    id: "treatment-planning",
    question: "How will I know which dental treatment is right for me?",
    answer:
      "Treatment recommendations are made only after an in-clinic examination and discussion of your concerns, medical history, and goals. You will have the opportunity to ask questions about alternatives, timelines, and aftercare before deciding how to proceed.",
    links: [
      { label: "Common Warning Signs", href: "/blog/when-to-visit-a-dentist-common-signs" },
      { label: "About Our Clinic", href: "/about" },
    ],
  },
  {
    id: "treatment-fees",
    question: "How can I ask about treatment charges or estimated visits?",
    answer: `Because every tooth and patient situation is different, meaningful estimates are shared after clinical assessment. You are welcome to call ${CLINIC.contact.phoneDisplay} for general enquiry information before scheduling your visit.`,
    links: [{ label: "Call or Enquire", href: "/contact" }],
  },
  {
    id: "comfort-anxiety",
    question: "What if I feel nervous about visiting a dentist?",
    answer:
      "Feeling hesitant before a dental visit is completely understandable. Let the clinic know when you call or during check-in so your consultation can move at a calm pace with clear explanations of each step.",
    links: [
      { label: "Cleaning & Scaling Walkthrough", href: "/blog/dental-cleaning-and-scaling-what-to-expect" },
    ],
  },
];

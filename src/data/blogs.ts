import { EDITORIAL_MEDIA, type EditorialMediaAsset } from "./clinic";

export type BlogContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readingTimeMinutes: number;
  publishedDate: string;
  updatedDate: string;
  excerpt: string;
  image: EditorialMediaAsset;
  /** Populate ONLY with a verified author's name */
  authorName: string;
  /** Populate ONLY with a qualified, verified dental professional's name & credentials */
  clinicalReviewer: string;
  clinicalReviewerCredentials?: string;
  /** Toggle to true once reviewed by a qualified dentist */
  clinicallyReviewed: boolean;
  /** Optional treatment service ID for confirmation tracking */
  relatedServiceIds: string[];
  relatedBlogSlugs: string[];
  content: BlogContentBlock[];
  faqs: BlogFaq[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "when-to-visit-a-dentist-common-signs",
    title: "When Should You Visit a Dentist? Common Signs You Shouldn't Ignore",
    seoTitle: "When to Visit a Dentist: Common Signs | Sahasra Dental",
    metaDescription:
      "Learn everyday dental symptoms that warrant a check-up—from lingering sensitivity and bleeding gums to jaw discomfort—and how routine visits help.",
    category: "Preventive Care",
    readingTimeMinutes: 5,
    publishedDate: "2026-12-28",
    updatedDate: "2026-12-28",
    excerpt:
      "Many dental concerns begin quietly before they cause noticeable discomfort. Recognizing early signals helps you seek timely advice instead of waiting for pain to worsen.",
    image: EDITORIAL_MEDIA.blogWhenToVisit,
    authorName: "",
    clinicalReviewer: "",
    clinicalReviewerCredentials: "",
    clinicallyReviewed: false,
    relatedServiceIds: [
      "general-dental-checkups",
      "gum-care",
      "teeth-cleaning-and-scaling",
    ],
    relatedBlogSlugs: [
      "dental-cleaning-and-scaling-what-to-expect",
      "root-canal-treatment-explained",
    ],
    content: [
      {
        type: "p",
        text: "It is common to put off a dental visit until a tooth begins to ache. Yet most cavities, gum irritation, and enamel wear progress gradually—often without obvious pain in their earliest stages. Paying attention to subtle changes in your mouth allows a dentist to evaluate issues early, when care is usually simpler and more conservative.",
      },
      {
        type: "h2",
        id: "common-warning-signs",
        text: "Common Signs It May Be Time for a Dental Check-up",
      },
      {
        type: "p",
        text: "While only a qualified dental professional can diagnose the cause of any symptom, the following signs are good reasons to schedule an evaluation rather than waiting to see if they disappear on their own:",
      },
      {
        type: "h3",
        text: "1. Tooth Sensitivity That Lingers",
      },
      {
        type: "p",
        text: "Brief sensitivity to very cold water can happen occasionally with exposed enamel. However, sensitivity to hot, cold, or sweet foods that lingers for several seconds—or occurs in one specific tooth—may indicate worn enamel, a cavity, a small crack, or irritation of the inner tooth tissue.",
      },
      {
        type: "h3",
        text: "2. Gums That Bleed While Brushing or Flossing",
      },
      {
        type: "p",
        text: "Healthy gums generally do not bleed easily during gentle brushing. Noticeable redness, tenderness, swelling, or recurring bleeding on your toothbrush is frequently an early signal of plaque build-up and gum irritation. Timely evaluation and professional cleaning help prevent gum concerns from advancing.",
      },
      {
        type: "h3",
        text: "3. Persistent Bad Breath or an Unusual Taste",
      },
      {
        type: "p",
        text: "Morning breath fades after brushing and drinking water. When bad breath or a metallic/unpleasant taste lingers throughout the day despite regular brushing, trapped food deposits, hardened tartar, untreated decay, or gum infection could be contributing factors.",
      },
      {
        type: "h3",
        text: "4. Discomfort While Biting or Chewing",
      },
      {
        type: "p",
        text: "A sharp twinge or dull pressure when biting down can point to a loose filling, a hairline crack, deep decay, or inflammation around the root tip. Avoiding that side of the mouth may temporarily mask the feeling, but it does not resolve the underlying issue.",
      },
      {
        type: "h3",
        text: "5. Chipped Teeth, Rough Edges, or Loose Restorations",
      },
      {
        type: "p",
        text: "Even a small chip or rough spot on a filling can trap bacteria and irritate your tongue or cheek. Having it checked promptly helps protect the remaining healthy tooth structure.",
      },
      {
        type: "h3",
        text: "6. Mouth Sores or Patches That Do Not Heal",
      },
      {
        type: "p",
        text: "Minor ulcers from accidentally biting your cheek typically settle within a week or two. Any sore, swelling, or persistent white or red patch that remains beyond two weeks deserves a professional look.",
      },
      {
        type: "h2",
        id: "when-to-seek-urgent-review",
        text: "When Prompt Attention Matters",
      },
      {
        type: "ul",
        items: [
          "Visible swelling in the gums, cheek, or jaw area.",
          "Severe, persistent tooth pain that disrupts sleep or daily activities.",
          "A knocked-out, loosened, or broken tooth following an injury.",
          "Fever or difficulty swallowing accompanying dental swelling (seek urgent medical care immediately).",
        ],
      },
      {
        type: "h2",
        id: "why-routine-visits-help",
        text: "Why Routine Check-ups Still Matter Without Pain",
      },
      {
        type: "p",
        text: "Scheduling periodic check-ups even when everything feels comfortable gives your dentist a chance to spot small concerns before they turn urgent. A general evaluation also includes reviewing brushing habits, cleaning away tartar that home brushing misses, and discussing any questions you may have about long-term oral health.",
      },
      {
        type: "callout",
        title: "Preparing for Your First Visit",
        text: "Before visiting a dental clinic, jot down when the symptom began, what seems to trigger it (such as cold drinks or chewing), and a list of any current medications or health conditions. Sharing these details helps your dentist conduct a more thorough consultation.",
      },
    ],
    faqs: [
      {
        question: "How often should adults visit a dentist for a routine check-up?",
        answer:
          "Many adults benefit from a routine dental evaluation roughly every six months, though the ideal interval varies depending on cavity risk, gum health, and existing dental work. Your dentist can recommend a schedule tailored to your needs.",
      },
      {
        question: "Should I still see a dentist if a toothache stops on its own?",
        answer:
          "Yes, it is wise to have it assessed. Sometimes pain subsides temporarily even when decay or nerve irritation remains active underneath. A brief check-up helps clarify whether follow-up care is needed.",
      },
      {
        question: "Can home remedies cure a cavity or swollen gums?",
        answer:
          "Warm saltwater rinses or careful brushing can offer mild comfort temporarily, but home remedies cannot remove hardened tartar or reverse structural tooth decay. Only a clinical examination and appropriate care address the cause.",
      },
    ],
  },
  {
    slug: "dental-cleaning-and-scaling-what-to-expect",
    title: "Dental Cleaning and Scaling: What Happens During a Professional Cleaning?",
    seoTitle: "Dental Cleaning & Scaling Guide | Sahasra Dental Clinic",
    metaDescription:
      "Understand why plaque hardens into tartar, what typically happens during a dental cleaning and scaling visit, and simple ways to care for your gums afterward.",
    category: "Oral Hygiene",
    readingTimeMinutes: 5,
    publishedDate: "2026-12-28",
    updatedDate: "2026-12-28",
    excerpt:
      "Many patients feel more relaxed once they know what happens during a routine cleaning. Here is a calm, straightforward walkthrough of scaling, polishing, and aftercare.",
    image: EDITORIAL_MEDIA.blogDentalCleaning,
    authorName: "",
    clinicalReviewer: "",
    clinicalReviewerCredentials: "",
    clinicallyReviewed: false,
    relatedServiceIds: ["teeth-cleaning-and-scaling", "gum-care"],
    relatedBlogSlugs: [
      "when-to-visit-a-dentist-common-signs",
      "root-canal-treatment-explained",
    ],
    content: [
      {
        type: "p",
        text: "Even if you brush twice a day and floss regularly, narrow spaces between teeth and along the gumline are easy to miss. Over time, soft plaque absorbs minerals from saliva and hardens into tartar (also called dental calculus). Once hardened, tartar bonds firmly to enamel and cannot be brushed off at home—which is where professional teeth cleaning and scaling come in.",
      },
      {
        type: "h2",
        id: "plaque-vs-tartar",
        text: "Plaque vs. Tartar: Why Home Brushing Isn't Always Enough",
      },
      {
        type: "ul",
        items: [
          "Plaque is a soft, sticky film of bacteria that forms continuously on teeth and can be cleared daily with gentle brushing and flossing.",
          "Tartar (calculus) is mineralized, hardened plaque that often appears yellow or brownish along the lower front teeth or back molars. It irritates gum tissue and requires professional instruments to lift safely.",
        ],
      },
      {
        type: "h2",
        id: "what-happens-step-by-step",
        text: "What Typically Happens During a Professional Cleaning Visit",
      },
      {
        type: "p",
        text: "Exact steps vary depending on the amount of build-up and your gum sensitivity, but most scaling appointments follow a calm, predictable sequence:",
      },
      {
        type: "ol",
        items: [
          "Initial Oral Check: A dentist inspects your teeth and gums to identify tartar build-up, areas of gum inflammation, and any spots that need gentler care or separate follow-up.",
          "Scaling (Deposit Removal): Using fine hand instruments and/or an ultrasonic scaling tip with a light water spray, the clinician carefully lifts plaque and hardened tartar from tooth surfaces and just along the gumline.",
          "Polishing: Once deposits are cleared, teeth may be lightly polished to smooth minor surface roughness and help lift everyday tea, coffee, or food stains.",
          "Rinsing and Hygiene Guidance: You rinse thoroughly, and the dentist shares practical pointers tailored to areas where plaque tends to gather in your mouth.",
        ],
      },
      {
        type: "h2",
        id: "common-myths",
        text: "Addressing Two Common Questions About Scaling",
      },
      {
        type: "h3",
        text: "Does scaling weaken teeth or cause gaps?",
      },
      {
        type: "p",
        text: "Properly performed scaling removes external tartar rather than healthy tooth enamel. Some people notice small spaces between teeth immediately after a cleaning—not because teeth were shaved down, but because hardened tartar that was previously filling those spaces and pushing gums away has been cleared.",
      },
      {
        type: "h3",
        text: "Will teeth feel sensitive afterward?",
      },
      {
        type: "p",
        text: "Mild, temporary sensitivity to cool water or light gum tenderness can occur for a day or two, particularly if there was heavier build-up or inflamed gums before the visit. Comfort varies from person to person, so always let your dentist know if you prefer breaks or have sensitive spots.",
      },
      {
        type: "h2",
        id: "caring-for-teeth-after-scaling",
        text: "Simple Aftercare Following a Cleaning",
      },
      {
        type: "ul",
        items: [
          "Continue brushing gently twice daily with a soft-bristled brush angled toward the gumline.",
          "Clean between teeth once a day using floss or dentist-recommended interdental brushes.",
          "Drink plenty of water after meals and tea or coffee to help limit new staining.",
          "Ask your dentist when your next preventive review should be scheduled based on your gum health.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does a dental cleaning and scaling appointment take?",
        answer:
          "Many routine cleanings take around 30 to 45 minutes, though heavier tartar accumulation or deeper gum care needs may require additional time or a follow-up visit.",
      },
      {
        question: "Does teeth cleaning whiten teeth permanently?",
        answer:
          "Professional cleaning and polishing help remove external plaque, tartar, and surface staining, leaving teeth feeling smoother and cleaner. It does not change the intrinsic natural shade of your enamel.",
      },
      {
        question: "Can I confirm whether cleaning and scaling is available before visiting?",
        answer:
          "Yes. You can call Sahasra Multi Speciality Dental Clinic at 073966 67914 or send an enquiry via our Contact page to confirm appointment availability and suitability.",
      },
    ],
  },
  {
    slug: "root-canal-treatment-explained",
    title: "Root Canal Treatment Explained: What Patients Should Know",
    seoTitle: "Root Canal Treatment Explained | Sahasra Dental Clinic",
    metaDescription:
      "A clear, reassuring guide to why a dentist may recommend root canal treatment, the general stages involved, aftercare tips, and helpful questions to ask.",
    category: "Restorative Care",
    readingTimeMinutes: 6,
    publishedDate: "2026-12-28",
    updatedDate: "2026-12-28",
    excerpt:
      "Hearing the words 'root canal' often sparks unnecessary worry. Understanding what the treatment actually aims to do helps you have an informed conversation with your dentist.",
    image: EDITORIAL_MEDIA.blogRootCanal,
    authorName: "",
    clinicalReviewer: "",
    clinicalReviewerCredentials: "",
    clinicallyReviewed: false,
    relatedServiceIds: [
      "root-canal-treatment",
      "dental-crowns-and-bridges",
      "dental-fillings",
    ],
    relatedBlogSlugs: [
      "when-to-visit-a-dentist-common-signs",
      "dental-cleaning-and-scaling-what-to-expect",
    ],
    content: [
      {
        type: "p",
        text: "Few dental phrases cause as much hesitation as “root canal treatment.” In reality, the goal of endodontic care is straightforward and conservative: to address infection or inflammation inside a tooth so that the natural tooth structure can often be preserved rather than removed.",
      },
      {
        type: "h2",
        id: "inside-a-tooth",
        text: "Why Root Canal Treatment Is Sometimes Recommended",
      },
      {
        type: "p",
        text: "Beneath the hard outer enamel and dentin lies a small inner chamber containing soft tissue called the dental pulp (nerves and blood vessels). When deep tooth decay, repeated procedures, a crack, or a physical blow allows bacteria to reach the pulp, inflammation or infection can develop.",
      },
      {
        type: "p",
        text: "Signs a dentist may investigate include lingering pain with hot or cold foods, spontaneous throbbing, tenderness when chewing, darkening of a single tooth, or a small tender bump on the nearby gum. Because symptoms vary—and occasionally do not appear at all—clinical examination and appropriate imaging guide the diagnosis.",
      },
      {
        type: "h2",
        id: "general-stages",
        text: "General Stages of a Root Canal Treatment",
      },
      {
        type: "p",
        text: "Every tooth anatomy is unique, so the exact approach and number of visits depend on the dentist's clinical assessment. Broadly, treatment involves these stages:",
      },
      {
        type: "ol",
        items: [
          "Evaluation and Comfort Planning: Your dentist examines the tooth, discusses the findings clearly, and explains local numbing and comfort options before starting.",
          "Accessing and Cleaning the Canals: After the area is numbed, a small opening is created to carefully remove the inflamed or infected pulp tissue from inside the tooth's root canals.",
          "Shaping and Disinfecting: The fine interior canals are gently shaped, cleaned, and rinsed to reduce bacteria inside the space.",
          "Sealing the Tooth: Once ready, the cleaned canals are filled and sealed with a biocompatible material to help prevent bacteria from re-entering.",
          "Final Restoration: A temporary or permanent filling closes the access opening. Depending on how much tooth structure remains—especially on back chewing teeth—your dentist may discuss a protective crown.",
        ],
      },
      {
        type: "h2",
        id: "post-visit-care",
        text: "Looking After the Tooth Afterward",
      },
      {
        type: "ul",
        items: [
          "Wait until local numbness completely wears off before eating so you do not accidentally bite your cheek or tongue.",
          "Avoid chewing hard, sticky, or crunchy foods on the treated side until your dentist confirms the final filling or crown is complete.",
          "Follow any medication or home-care instructions given specifically by your treating dentist.",
          "Contact the clinic promptly if a temporary filling feels loose, your bite feels uneven, or swelling develops.",
        ],
      },
      {
        type: "h2",
        id: "questions-to-ask-your-dentist",
        text: "Helpful Questions to Ask During Your Consultation",
      },
      {
        type: "ul",
        items: [
          "Is root canal treatment suitable for my tooth, or are there other options to consider?",
          "Approximately how many appointments might my case require?",
          "Will a protective dental crown be advisable once the tooth is sealed?",
          "What should I expect while healing, and when should I return for review?",
        ],
      },
      {
        type: "callout",
        title: "Confirming Treatment Availability",
        text: "Availability of endodontic treatment and protective restorations depends on individual assessment and clinic scheduling. Please contact Sahasra Multi Speciality Dental Clinic on 073966 67914 to confirm availability and arrange a consultation.",
      },
    ],
    faqs: [
      {
        question: "Is root canal treatment always painful?",
        answer:
          "Experience differs from person to person, and discomfort cannot be guaranteed absent for every case. Local numbing is commonly used to help keep the visit comfortable, and mild post-visit tenderness is often discussed ahead of time by your dentist.",
      },
      {
        question: "Does every tooth need a crown after a root canal?",
        answer:
          "Not always, though back teeth that carry heavy chewing forces frequently benefit from a protective crown or onlay to reduce the chance of fracture. Your dentist advises based on the remaining tooth strength.",
      },
      {
        question: "What happens if an infected tooth is left untreated?",
        answer:
          "Ignoring persistent deep decay or pulp infection can allow bacteria to spread deeper around the root tip, potentially causing swelling, worsening discomfort, or eventual tooth loss. Timely evaluation helps clarify your safest options.",
      },
    ],
  },
];

export function getAllBlogs(): BlogArticle[] {
  return BLOG_ARTICLES;
}

export function getLatestBlogs(count = 3): BlogArticle[] {
  return [...BLOG_ARTICLES]
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, count);
}

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((b) => b.slug === slug);
}

export function getRelatedBlogs(slugs: string[]): BlogArticle[] {
  return slugs
    .map((s) => getBlogBySlug(s))
    .filter((b): b is BlogArticle => Boolean(b));
}

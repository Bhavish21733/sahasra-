import type { Metadata } from "next";
import { CLINIC, SITE_URL } from "./clinic";
import { MAINTENANCE_CONTACT, MAINTENANCE_MODE } from "@/lib/maintenance";

export interface PageSeoConfig {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const SEO_MAP = {
  home: {
    path: "/",
    title: "Dental Clinic in Vizianagaram | Sahasra Dental Clinic",
    description:
      "Attentive dental care and patient-focused consultations at Sahasra Multi Speciality Dental Clinic in Siriyalapeta, Vizianagaram. Call 073966 67914.",
    primaryKeyword: "Dental Clinic in Vizianagaram",
    secondaryKeywords: [
      "Dentist in Vizianagaram",
      "Multi Speciality Dental Clinic in Vizianagaram",
      "Dental Care in Vizianagaram",
      "Dental Clinic near Siriyalapeta",
    ],
  },
  about: {
    path: "/about",
    title: "About Sahasra Multi Speciality Dental Clinic",
    description:
      "Learn about the patient-focused dental care philosophy at Sahasra Multi Speciality Dental Clinic in Siriyalapeta, Vizianagaram, Andhra Pradesh.",
    primaryKeyword: "Sahasra Multi Speciality Dental Clinic",
    secondaryKeywords: [
      "Dental Clinic in Siriyalapeta",
      "Vizianagaram dental care approach",
    ],
  },
  services: {
    path: "/services",
    title: "Dental Treatments in Vizianagaram | Sahasra Dental",
    description:
      "Explore general and multi-speciality dental care topics—check-ups, cleaning, root canal, fillings, crowns, and more—in Vizianagaram. Call to confirm.",
    primaryKeyword: "Dental Treatments in Vizianagaram",
    secondaryKeywords: [
      "Teeth Cleaning in Vizianagaram",
      "Root Canal Treatment in Vizianagaram",
      "Dental Consultation in Vizianagaram",
    ],
  },
  blog: {
    path: "/blog",
    title: "Dental Health Blog & Guides | Sahasra Dental Clinic",
    description:
      "Patient-friendly dental education articles covering routine check-ups, teeth cleaning and scaling, and root canal care from Sahasra Dental Clinic.",
    primaryKeyword: "Dental Health Education Blog",
    secondaryKeywords: [
      "when to visit a dentist",
      "dental cleaning and scaling guide",
      "root canal treatment explained",
    ],
  },
  gallery: {
    path: "/gallery",
    title: "Sahasra Dental Clinic Photos & Tour | Vizianagaram",
    description:
      "Verified photography gallery for Sahasra Multi Speciality Dental Clinic in Siriyalapeta, Vizianagaram. Only genuine clinic photos are published here.",
    primaryKeyword: "Sahasra Dental Clinic Photos",
    secondaryKeywords: ["Sahasra Dental Clinic Vizianagaram interior"],
  },
  contact: {
    path: "/contact",
    title: "Contact & Location | Sahasra Dental, Vizianagaram",
    description:
      "Reach Sahasra Multi Speciality Dental Clinic at 9CH+75W, Siriyalapeta, Vizianagaram 535003. Call 073966 67914, get directions, or send an appointment enquiry.",
    primaryKeyword: "Sahasra Multi Speciality Dental Clinic Contact",
    secondaryKeywords: [
      "Dental Clinic near Siriyalapeta address",
      "Sahasra Dental Clinic phone number",
    ],
  },
} satisfies Record<string, PageSeoConfig>;

export function buildPageMetadata(config: {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  imagePath?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const canonicalUrl =
    config.path === "/" ? SITE_URL : `${SITE_URL}${config.path}`;
  const ogImageUrl = config.imagePath
    ? `${SITE_URL}${config.imagePath}`
    : `${SITE_URL}/opengraph-image`;

  if (MAINTENANCE_MODE) {
    return {
      title: {
        absolute: `Under Maintenance | ${CLINIC.name}`,
      },
      description: `${CLINIC.name} website is currently under maintenance. Please contact ${MAINTENANCE_CONTACT.phoneDisplay} or visit ${MAINTENANCE_CONTACT.agencyLabel}.`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: {
      absolute: config.title,
    },
    description: config.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: CLINIC.name,
      locale: CLINIC.locale,
      type: config.ogType ?? "website",
      images: [
        {
          url: ogImageUrl,
          alt: config.imageAlt ?? `${CLINIC.name} in ${CLINIC.address.city}`,
        },
      ],
      ...(config.ogType === "article" && config.publishedTime
        ? {
            publishedTime: config.publishedTime,
            modifiedTime: config.modifiedTime ?? config.publishedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

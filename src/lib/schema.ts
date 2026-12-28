import { CLINIC, SITE_URL } from "@/data/clinic";
import type { BlogArticle } from "@/data/blogs";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Generates conservative, factual Dentist / LocalBusiness JSON-LD.
 * Intentionally omits unverified ratings, reviews, hours, awards, or credentials.
 */
export function buildDentistSchema() {
  const sameAs = [
    CLINIC.google.businessProfileUrl,
    ...CLINIC.socialLinks.map((s) => s.href),
  ].filter(Boolean);

  const openingHoursSpecification =
    CLINIC.openingHoursConfirmed && CLINIC.openingHours.length > 0
      ? CLINIC.openingHours.map((entry) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: entry.schemaDays,
          opens: entry.opens,
          closes: entry.closes,
        }))
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${SITE_URL}/#dentist`,
    name: CLINIC.name,
    url: SITE_URL,
    telephone: CLINIC.contact.phoneSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.streetAddress,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.state,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.countryCode,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Vizianagaram",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
    ],
    hasMap: CLINIC.google.mapsSearchUrl,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(openingHoursSpecification ? { openingHoursSpecification } : {}),
    ...(CLINIC.contact.email ? { email: CLINIC.contact.email } : {}),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: CLINIC.name,
    inLanguage: CLINIC.language,
    publisher: {
      "@id": `${SITE_URL}/#dentist`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleSchema(article: BlogArticle) {
  const url = `${SITE_URL}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.title,
    description: article.metaDescription,
    image: `${SITE_URL}${article.image.src}`,
    datePublished: article.publishedDate,
    dateModified: article.updatedDate,
    inLanguage: CLINIC.language,
    ...(article.authorName
      ? {
          author: {
            "@type": "Person",
            name: article.authorName,
          },
        }
      : {
          author: {
            "@type": "Organization",
            name: CLINIC.name,
            url: SITE_URL,
          },
        }),
    publisher: {
      "@type": "Organization",
      name: CLINIC.name,
      url: SITE_URL,
    },
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

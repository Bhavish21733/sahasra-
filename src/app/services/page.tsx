import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CalendarCheck, Info, Phone } from "lucide-react";
import { CLINIC, EDITORIAL_MEDIA } from "@/data/clinic";
import {
  SERVICE_CATEGORIES,
  getServicesByCategory,
} from "@/data/services";
import { getBlogBySlug, getAllBlogs } from "@/data/blogs";
import { SERVICES_FAQS } from "@/data/faqs";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FaqSideCard } from "@/components/sections/FaqSideCard";
import { PageHero } from "@/components/sections/PageHero";
import { BlogCard } from "@/components/sections/BlogCard";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata = buildPageMetadata({
  title: SEO_MAP.services.title,
  description: SEO_MAP.services.description,
  path: SEO_MAP.services.path,
});

export default function ServicesPage() {
  const allBlogs = getAllBlogs();

  return (
    <>
      <JsonLd data={buildFaqSchema(SERVICES_FAQS)} />

      <PageHero
        title="Comprehensive Dental"
        titleHighlight="Treatments"
        description="Understand common general and multi-speciality dental care areas in plain language before arranging your consultation in Vizianagaram."
        backgroundImage={EDITORIAL_MEDIA.blogDentalCleaning}
        primaryCta={{
          label: "Request Consultation",
          href: "/contact#enquiry",
          icon: "calendar",
        }}
        secondaryCta={{
          label: "Call to Confirm",
          href: CLINIC.contact.phoneHref,
          icon: "phone",
        }}
        features={[
          { top: "12 Dental", bottom: "Care Topics", icon: "layers" },
          { top: "Consultation", bottom: "First Care", icon: "stethoscope" },
          { top: "Plain-Language", bottom: "Guidance", icon: "message" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      {/* Honest availability notice */}
      <section className="border-b border-border bg-teal-50/65">
        <div className="container-page py-5">
          <div className="flex items-start gap-3 text-sm leading-relaxed text-navy-900">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold">Consultation &amp; Availability Note:</strong>{" "}
              Information on this page is general patient education and does not diagnose dental conditions or guarantee treatment outcomes. Please call{" "}
              <a
                href={CLINIC.contact.phoneHref}
                className="font-semibold underline decoration-teal-700/50 underline-offset-4 hover:text-teal-800"
              >
                {CLINIC.contact.phoneDisplay}
              </a>{" "}
              or submit an enquiry to confirm specific treatment availability and suitability during your consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Treatment categories & detailed cards */}
      <div className="py-12 sm:py-16 lg:py-20">
        <div className="container-page space-y-20">
          {SERVICE_CATEGORIES.map((category) => {
            const categoryServices = getServicesByCategory(category.id);
            if (categoryServices.length === 0) return null;

            return (
              <section
                key={category.id}
                id={`category-${category.id}`}
                aria-labelledby={`heading-${category.id}`}
              >
                <div className="max-w-2xl border-b border-border pb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                    Care Category
                  </p>
                  <h2
                    id={`heading-${category.id}`}
                    className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-3xl"
                  >
                    {category.label}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-8 space-y-6">
                  {categoryServices.map((service) => {
                    const relatedBlogs = service.relatedBlogSlugs
                      .map((slug) => getBlogBySlug(slug))
                      .filter((b): b is NonNullable<typeof b> => Boolean(b));

                    return (
                      <article
                        key={service.id}
                        id={service.slug}
                        className="rounded-3xl border border-border bg-white p-6 shadow-[0_1px_2px_rgba(8,26,48,0.04)] sm:p-8 lg:p-10"
                      >
                        <div className="grid gap-8 lg:grid-cols-12">
                          <div className="lg:col-span-5">
                            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-subtle">
                              <Image
                                src={service.image.src}
                                alt={service.image.alt}
                                fill
                                sizes="(max-width: 1023px) 100vw, 40vw"
                                className="object-cover"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-teal-700 shadow-sm ring-1 ring-border/80 backdrop-blur-sm"
                              >
                                <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold tracking-[-0.02em] text-navy-950">
                              {service.name}
                            </h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                              {service.overview}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                              <Link
                                href="/contact#enquiry"
                                className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                              >
                                <CalendarCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                                <span>Enquire</span>
                              </Link>
                              <a
                                href={CLINIC.contact.phoneHref}
                                className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-surface-subtle px-4 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-50"
                              >
                                <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                                <span>Confirm Availability</span>
                              </a>
                            </div>
                          </div>

                          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                            <div className="rounded-2xl bg-surface-subtle p-5 sm:p-6">
                              <h4 className="text-sm font-semibold text-navy-950">
                                Concerns It May Address
                              </h4>
                              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                                {service.concernsAddressed.map((point) => (
                                  <li key={point} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-2xl bg-surface-subtle p-5 sm:p-6">
                              <h4 className="text-sm font-semibold text-navy-950">
                                General Overview
                              </h4>
                              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                                {service.whatToExpect.map((step) => (
                                  <li key={step} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700"
                                    />
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {relatedBlogs.length > 0 && (
                              <div className="flex flex-wrap items-center gap-3 border-t border-border/80 pt-4 sm:col-span-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                                  <BookOpen className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                                  Related Reading:
                                </span>
                                {relatedBlogs.map((blog) => (
                                  <Link
                                    key={blog.slug}
                                    href={`/blog/${blog.slug}`}
                                    className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-navy-900 hover:underline underline-offset-4"
                                  >
                                    <span>{blog.title.split(":")[0]}</span>
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Services FAQs */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container-page">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <FaqSideCard
                eyebrow="Before You Visit"
                heading="Treatment & Consultation FAQs"
                description="Common questions patients ask before scheduling a dental evaluation in Vizianagaram."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={SERVICES_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Blog Articles */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
                Patient Guides
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-navy-950">
                Helpful Dental Education Articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900"
            >
              <span>Browse Blog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {allBlogs.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Questions About a Specific Dental Concern?"
        description="Call Sahasra Multi Speciality Dental Clinic to confirm treatment availability or request a consultation date in Siriyalapeta, Vizianagaram."
      />
    </>
  );
}

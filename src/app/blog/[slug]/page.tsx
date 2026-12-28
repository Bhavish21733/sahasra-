import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck,
  Clock,
  Info,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { CLINIC } from "@/data/clinic";
import {
  getAllBlogs,
  getBlogBySlug,
  getRelatedBlogs,
  type BlogContentBlock,
} from "@/data/blogs";
import { getServiceById } from "@/data/services";
import { buildPageMetadata } from "@/data/seo";
import { buildArticleSchema, buildFaqSchema } from "@/lib/schema";
import { formatReadableDate } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogs().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    ogType: "article",
    imagePath: article.image.src,
    imageAlt: article.image.alt,
    publishedTime: article.publishedDate,
    modifiedTime: article.updatedDate,
  });
}

function renderBlock(block: BlogContentBlock, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={block.id}
          id={block.id}
          className="font-display mt-10 scroll-mt-24 text-2xl font-bold tracking-[-0.02em] text-navy-950 sm:text-[27px]"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={`${index}-${block.text}`}
          className="mt-7 text-lg font-bold text-navy-900 sm:text-xl"
        >
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p
          key={index}
          className="mt-4 text-[16px] leading-[1.75] text-ink-secondary"
        >
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul
          key={index}
          className="mt-4 space-y-2.5 pl-1 text-[16px] leading-[1.7] text-ink-secondary"
        >
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol
          key={index}
          className="mt-5 space-y-3.5 text-[16px] leading-[1.7] text-ink-secondary"
        >
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-white">
                {i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div
          key={index}
          className="mt-8 rounded-2xl border border-teal-600/20 bg-teal-50/70 p-6"
        >
          <p className="flex items-center gap-2 text-sm font-bold text-navy-950">
            <Info className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>{block.title}</span>
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
            {block.text}
          </p>
        </div>
      );
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const relatedServices = article.relatedServiceIds
    .map((id) => getServiceById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const recentPosts = getRelatedBlogs(article.relatedBlogSlugs);

  return (
    <>
      <JsonLd data={buildArticleSchema(article)} />
      {article.faqs.length > 0 && <JsonLd data={buildFaqSchema(article.faqs)} />}

      {/* Matching About Us style PageHero — zero breadcrumbs */}
      <PageHero
        badgeLabel={article.category}
        title={article.title}
        description={article.excerpt}
        backgroundImage={article.image}
        primaryCta={{
          label: "Book an Appointment",
          href: "/contact#enquiry",
          icon: "calendar",
        }}
        secondaryCta={{
          label: `Call ${CLINIC.contact.phoneDisplay}`,
          href: CLINIC.contact.phoneHref,
          icon: "phone",
        }}
        features={[
          { top: `${article.readingTimeMinutes} Minute`, bottom: "Easy Read", icon: "book" },
          { top: "Patient", bottom: "Education", icon: "sparkles" },
          { top: "Published", bottom: formatReadableDate(article.publishedDate), icon: "clipboard" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.category, path: `/blog/${article.slug}` },
        ]}
      />

      {/* Main Article + Sticky Right Sidebar */}
      <article className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Featured Image + Full Content */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-surface-subtle shadow-[0_18px_42px_-26px_rgba(7,36,72,0.22)]">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-5 text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <time dateTime={article.publishedDate}>
                    Published {formatReadableDate(article.publishedDate)}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  {article.readingTimeMinutes} min read
                </span>
                {article.authorName && (
                  <span>
                    Author:{" "}
                    <strong className="font-semibold text-navy-950">
                      {article.authorName}
                    </strong>
                  </span>
                )}
                {article.clinicallyReviewed && article.clinicalReviewer && (
                  <span>
                    Reviewed by:{" "}
                    <strong className="font-semibold text-navy-950">
                      {article.clinicalReviewer}
                      {article.clinicalReviewerCredentials
                        ? `, ${article.clinicalReviewerCredentials}`
                        : ""}
                    </strong>
                  </span>
                )}
              </div>

              <div className="mt-2">
                {article.content.map((block, idx) => renderBlock(block, idx))}
              </div>

              {/* Related Services Internal Links */}
              {relatedServices.length > 0 && (
                <div className="mt-12 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-7">
                  <h2 className="font-display text-lg font-bold text-navy-950">
                    Related Dental Care Topics
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Explore general overviews or call to confirm availability with the clinic.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {relatedServices.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-4 py-2 text-xs font-bold text-navy-950 transition-colors hover:border-teal-600 hover:text-teal-700 sm:text-sm"
                      >
                        <span>{service.name}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Educational Disclaimer */}
              <div className="mt-8 rounded-2xl border border-border bg-white p-6">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed text-ink-secondary">
                    <p className="font-bold text-navy-950">
                      Medical Information Disclaimer
                    </p>
                    <p className="mt-1">
                      This article is intended purely for general oral-health education. It is not medical advice, diagnosis, or a guarantee of any treatment availability or outcome.
                      {!article.clinicallyReviewed &&
                        " Qualified dental professional review should be completed before relying on treatment-specific guidance."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Article FAQs */}
              {article.faqs.length > 0 && (
                <section className="mt-12" aria-labelledby="article-faq-heading">
                  <h2
                    id="article-faq-heading"
                    className="font-display mb-5 text-2xl font-extrabold tracking-[-0.02em] text-navy-950"
                  >
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion items={article.faqs} />
                </section>
              )}

              <div className="mt-10 border-t border-border pt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-navy-950"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to All Articles</span>
                </Link>
              </div>
            </div>

            {/* RIGHT STICKY SIDEBAR: Recent Posts + 2 CTAs */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              {/* Recent Posts card */}
              {recentPosts.length > 0 && (
                <div className="rounded-3xl border border-border bg-surface-subtle p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
                    Keep Reading
                  </p>
                  <h2 className="font-display mt-1.5 text-xl font-extrabold text-navy-950">
                    Recent Posts
                  </h2>
                  <ul className="mt-5 space-y-4">
                    {recentPosts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group flex items-start gap-3.5 rounded-2xl border border-border bg-white p-3 transition-all hover:border-teal-600/40 hover:shadow-sm"
                        >
                          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-tinted">
                            <Image
                              src={post.image.src}
                              alt={post.image.alt}
                              fill
                              sizes="80px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-teal-700">
                              {post.category}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug text-navy-950 group-hover:text-teal-700">
                              {post.title}
                            </p>
                            <p className="mt-1 text-[11px] text-ink-muted">
                              {post.readingTimeMinutes} min read
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 2 Sticky CTAs card */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-teal-700 p-6 text-white shadow-[0_18px_40px_-22px_rgba(7,36,72,0.45)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/20 blur-2xl"
                />
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
                  {CLINIC.address.locality}, {CLINIC.address.city}
                </p>
                <h2 className="font-display mt-2 text-xl font-extrabold text-white">
                  Have Questions About Your Smile?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/90">
                  Reach {CLINIC.shortName} directly to confirm treatment availability or request a consultation.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/contact#enquiry"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-navy-950 transition-colors hover:bg-surface-subtle"
                  >
                    <CalendarCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>Book an Appointment</span>
                    <ArrowRight className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  </Link>
                  <a
                    href={CLINIC.contact.phoneHref}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Call {CLINIC.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <ContactCtaSection />
    </>
  );
}

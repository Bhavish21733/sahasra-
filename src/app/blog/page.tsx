import React from "react";
import { ShieldAlert } from "lucide-react";
import { EDITORIAL_MEDIA } from "@/data/clinic";
import { getAllBlogs } from "@/data/blogs";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";
import { BlogCard } from "@/components/sections/BlogCard";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata = buildPageMetadata({
  title: SEO_MAP.blog.title,
  description: SEO_MAP.blog.description,
  path: SEO_MAP.blog.path,
});

export default function BlogPage() {
  const articles = getAllBlogs();

  return (
    <>
      <PageHero
        title="Dental Health"
        titleHighlight="Blog & Guides"
        description="Clear, practical oral health articles written to help patients understand everyday warning signs, routine cleanings, and common dental care questions."
        backgroundImage={EDITORIAL_MEDIA.blogWhenToVisit}
        features={[
          { top: "Patient", bottom: "Education", icon: "book" },
          { top: "Practical", bottom: "Oral Tips", icon: "sparkles" },
          { top: "Easy to", bottom: "Understand", icon: "clipboard" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-surface-subtle p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-ink-secondary">
                <p className="font-semibold text-navy-950">
                  Educational Content Disclaimer
                </p>
                <p className="mt-1">
                  Articles published here are for general patient education only and do not substitute for an in-person dental examination, diagnosis, or personalized medical advice. Always consult a qualified dental professional regarding symptoms or treatment decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Have Questions After Reading?"
        description="Schedule a consultation or call Sahasra Multi Speciality Dental Clinic in Vizianagaram to discuss your oral health concerns directly."
      />
    </>
  );
}

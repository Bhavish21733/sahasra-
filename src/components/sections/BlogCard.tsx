import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogArticle } from "@/data/blogs";
import { formatReadableDate } from "@/lib/utils";

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(8,26,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/35 hover:shadow-[0_14px_32px_-20px_rgba(12,41,75,0.22)]">
      <Link
        href={`/blog/${article.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-surface-subtle"
        aria-label={`Read article: ${article.title}`}
      >
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-teal-800 ring-1 ring-teal-600/15">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h3 className="mt-4 text-[18px] font-bold leading-snug tracking-[-0.015em] text-navy-950">
          <Link
            href={`/blog/${article.slug}`}
            className="transition-colors group-hover:text-teal-700"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-secondary">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-xs">
          <time dateTime={article.publishedDate} className="text-ink-muted">
            {formatReadableDate(article.publishedDate)}
          </time>
          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
          >
            <span>Read Article</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

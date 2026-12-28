import React from "react";
import { EDITORIAL_MEDIA } from "@/data/clinic";
import { getDisplayGalleryImages } from "@/data/gallery";
import { SEO_MAP, buildPageMetadata } from "@/data/seo";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryViewer } from "@/components/gallery/GalleryViewer";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata = buildPageMetadata({
  title: SEO_MAP.gallery.title,
  description: SEO_MAP.gallery.description,
  path: SEO_MAP.gallery.path,
});

export default function GalleryPage() {
  const { images, showingSamples } = getDisplayGalleryImages();

  return (
    <>
      <PageHero
        title="Inside Sahasra"
        titleHighlight="Clinic Gallery"
        description={
          showingSamples
            ? "Explore a preview gallery layout showcasing dental interior, instrument, and oral care visuals while genuine clinic photos are prepared."
            : "Verified photographs of our reception, consultation spaces, treatment rooms, equipment, and team in Siriyalapeta, Vizianagaram."
        }
        backgroundImage={EDITORIAL_MEDIA.realTreatmentSuite}
        features={[
          { top: "Genuine Clinic", bottom: "Photographs", icon: "camera" },
          { top: "Filter by", bottom: "Category", icon: "filter" },
          { top: "Full-Screen", bottom: "Lightbox", icon: "expand" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <GalleryViewer images={images} showingSamples={showingSamples} />
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}

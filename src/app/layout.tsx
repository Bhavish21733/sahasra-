import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { MaintenanceScreen } from "@/components/layout/MaintenanceScreen";
import { DentalLoader } from "@/components/ui/DentalLoader";
import { ScrollWhatsAppPopup } from "@/components/forms/ScrollWhatsAppPopup";
import { JsonLd } from "@/components/ui/JsonLd";
import { CLINIC, SITE_URL } from "@/data/clinic";
import { MAINTENANCE_CONTACT, MAINTENANCE_MODE } from "@/lib/maintenance";
import { buildDentistSchema, buildWebsiteSchema } from "@/lib/schema";

const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-variable.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const viewport: Viewport = {
  themeColor: "#072448",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = MAINTENANCE_MODE
  ? {
      metadataBase: new URL(SITE_URL),
      title: {
        default: `Under Maintenance | ${CLINIC.name}`,
        template: `%s | ${CLINIC.name}`,
      },
      description: `${CLINIC.name} website is currently under maintenance. Please contact ${MAINTENANCE_CONTACT.phoneDisplay} or visit ${MAINTENANCE_CONTACT.agencyLabel}.`,
      applicationName: CLINIC.name,
      robots: {
        index: false,
        follow: false,
      },
    }
  : {
      metadataBase: new URL(SITE_URL),
      title: {
        default: `Dental Clinic in Vizianagaram | ${CLINIC.shortName} Clinic`,
        template: `%s | ${CLINIC.name}`,
      },
      description:
        "Attentive dental care and patient-focused consultations at Sahasra Multi Speciality Dental Clinic in Siriyalapeta, Vizianagaram, Andhra Pradesh.",
      applicationName: CLINIC.name,
      formatDetection: {
        telephone: true,
        address: true,
      },
      ...(CLINIC.google.siteVerification
        ? {
            verification: {
              google: CLINIC.google.siteVerification,
            },
          }
        : {}),
    };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-dvh flex-col bg-surface text-ink font-sans antialiased">
        {MAINTENANCE_MODE ? (
          <MaintenanceScreen />
        ) : (
          <>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-950 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
            >
              Skip to main content
            </a>
            <DentalLoader />
            <JsonLd data={buildDentistSchema()} />
            <JsonLd data={buildWebsiteSchema()} />
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <MobileStickyBar />
            <ScrollWhatsAppPopup />
          </>
        )}
      </body>
    </html>
  );
}

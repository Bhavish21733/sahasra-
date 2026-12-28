import { ImageResponse } from "next/og";
import { CLINIC } from "@/data/clinic";

export const alt = `${CLINIC.name} — Dental Clinic in Vizianagaram`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(125deg, #072448 0%, #0d3e7a 58%, #1a7fd4 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "22px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#6cd6f8",
            fontWeight: 700,
          }}
        >
          <span>Siriyalapeta, Vizianagaram</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
              color: "#ffffff",
            }}
          >
            Sahasra Multi Speciality Dental Clinic
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#e2effc",
              lineHeight: 1.4,
              maxWidth: "820px",
              fontWeight: 400,
            }}
          >
            Complete dental care for you and your family in Vizianagaram, Andhra Pradesh.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(108,214,248,0.32)",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#eef6fd",
          }}
        >
          <span>Phone: {CLINIC.contact.phoneDisplay}</span>
          <span>9CH+75W • PIN 535003</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

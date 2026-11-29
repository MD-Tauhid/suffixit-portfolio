import React from "react";

interface BadgeItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

// ─────────────────────────────────────────────────────────────
// Suffix IT — Footer Accreditations & Strategic Partners
// Perfectly balanced optical scale across all rows
// ─────────────────────────────────────────────────────────────

// Group 1: International ISO Standards (3 badges) - Identical 82px x 82px
const isoRow: BadgeItem[] = [
  {
    src: "/assets/img/iso-9001.png",
    alt: "ISO 9001:2015",
    width: 70,
    height: 70,
    className: "img-cer1",
  },
  {
    src: "/assets/img/iso-27001.png",
    alt: "ISO 27001:2022",
    width: 70,
    height: 70,
    className: "img-cer2",
  },
  {
    src: "/assets/img/iso-20000.png",
    alt: "ISO 20000-1:2018",
    width: 65,
    height: 70,
    className: "img-iso20000",
  },
];

// Group 2: Industry Associations (2 badges) - Uniform 38px height
const assocRow: BadgeItem[] = [
  {
    src: "/assets/img/basis.png",
    alt: "BASIS - Bangladesh Association of Software and Information Services",
    width: 100,
    height: 38,
    className: "img-basis",
  },
  {
    src: "/assets/img/bacco.png",
    alt: "BACCO - Bangladesh Association of Contact Center & Outsourcing",
    width: 140,
    height: 50,
    className: "img-bacco",
  },
];

// Group 3: Cybersecurity & Technology Partners (3 badges)
// Normalized for optical balance so Cisco, Fortinet, and Sophos all look equally prominent
const partnerRow: BadgeItem[] = [
  {
    src: "/assets/img/cisco.png",
    alt: "Cisco",
    width: 99,
    height: 50,
    className: "img-cisco",
  },
  {
    src: "/assets/img/fortinet.png",
    alt: "Fortinet",
    width: 99,
    height: 60,
    className: "img-fort",
  },
  {
    src: "/assets/img/sophos.png",
    alt: "Sophos",
    width: 148,
    height: 24,
    className: "img-sophos",
  },
];

export default function FooterBadges() {
  return (
    <div className="cert-wrapper !gap-3.5">
      {/* Category 1: Certifications */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-xs">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-block rounded-full  px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-xs">
            Certifications
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="iso-grid grid-3">
          {isoRow.map((item) => (
            <div key={item.alt} className="iso-item" style={{ height: "64px" }}>
              <img
                src={item.src}
                alt={item.alt}
                className={`ft-badge-img ${item.className || ""}`}
                style={{
                  width: `${Math.round(item.width * 0.85)}px`,
                  height: `${Math.round(item.height * 0.85)}px`,
                  maxWidth: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Category 2: Memberships */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-xs">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-block rounded-full  px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-xs">
            Memberships
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="iso-grid grid-2">
          {assocRow.map((item) => (
            <div key={item.alt} className="iso-item" style={{ height: "42px" }}>
              <img
                src={item.src}
                alt={item.alt}
                className={`ft-badge-img ${item.className || ""}`}
                style={{
                  width: `${Math.round(item.width * 0.9)}px`,
                  height: `${Math.round(item.height * 0.9)}px`,
                  maxWidth: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Category 3: Partnerships */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-xs">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-block rounded-full  px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-xs">
            Partnerships
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div
          className="iso-grid grid-3"
          style={{
            gridTemplateColumns: "1fr 0.85fr 1.45fr",
          }}
        >
          {partnerRow.map((item) => (
            <div key={item.alt} className="iso-item" style={{ height: "42px" }}>
              <img
                src={item.src}
                alt={item.alt}
                className={`ft-badge-img ${item.className || ""}`}
                style={{
                  width: `${Math.round(item.width * 0.9)}px`,
                  height: `${Math.round(item.height * 0.9)}px`,
                  maxWidth: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import Icon from "@/components/ui/Icon";

const services = [
  {
    "icon": "code",
    "title": "Custom Software",
    "desc": "Bespoke business platforms, web applications, and scalable core engines engineered around your organization's precise operating workflows.",
    "tags": [
      "Enterprise Architecture"
    ],
    "gradientFrom": "#0284c7",
    "gradientTo": "#0072bc",
    "href": "/services/custom-software"
  },
  {
    "icon": "smartphone",
    "title": "Mobile Apps",
    "desc": "High-performance native and Flutter mobile apps with offline-first local SQLite sync, push notifications, and biometric authentication.",
    "tags": [
      "iOS & Android"
    ],
    "gradientFrom": "#8b5cf6",
    "gradientTo": "#6366f1",
    "href": "/services/mobile-apps"
  },
  {
    "icon": "globe",
    "title": "Web & E-Commerce",
    "desc": "Blazing-fast digital storefronts, member portals, and headless commerce platforms with automated checkout and real-time inventory.",
    "tags": [
      "High-Conversion"
    ],
    "gradientFrom": "#f59e0b",
    "gradientTo": "#ea580c",
    "href": "/services/web-ecommerce"
  },
  {
    "icon": "cpu",
    "title": "IoT Solutions",
    "desc": "Connected hardware sensors, GPS vehicle tracking telematics, and real-time operational telemetry streams directly into live dashboards.",
    "tags": [
      "Smart Telemetry"
    ],
    "gradientFrom": "#06b6d4",
    "gradientTo": "#0284c7",
    "href": "/services/iot-solutions"
  },
  {
    "icon": "cloud",
    "title": "Hosting & Cloud",
    "desc": "Reliable enterprise domain registration, high-speed managed cloud hosting, automated SSL, AWS cloud infrastructure, and 24/7 server monitoring.",
    "tags": [
      "99.9% Uptime SLA"
    ],
    "gradientFrom": "#10b981",
    "gradientTo": "#059669",
    "href": "/services/cloud-hosting"
  },
  {
    "icon": "database",
    "title": "Storage & Backup",
    "desc": "Keep enterprise databases safe, encrypted, and backed up with automated daily snapshots and rapid point-in-time recovery protocols.",
    "tags": [
      "Disaster Recovery"
    ],
    "gradientFrom": "#3b82f6",
    "gradientTo": "#4f46e5",
    "href": "/services/storage-backup"
  },
  {
    "icon": "layers",
    "title": "ERP Consulting",
    "desc": "Expert guidance to select, configure, and scale ERP and HCM suites across your entire supply chain, accounting, and multi-branch operations.",
    "tags": [
      "Digital Transformation"
    ],
    "gradientFrom": "#ec4899",
    "gradientTo": "#8b5cf6",
    "href": "/services/erp-consulting"
  },
  {
    "icon": "handshake",
    "title": "BPO & Staffing",
    "desc": "Extend your workforce with dedicated Suffix developers, QA specialists, and support engineers working seamlessly as part of your team.",
    "tags": [
      "Dedicated Tech Talent"
    ],
    "gradientFrom": "#0284c7",
    "gradientTo": "#0072bc",
    "href": "/services/dedicated-teams"
  }
];

export default function Services() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    if (!mq.matches || !carouselRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.serviceIdx);
            if (!Number.isNaN(idx)) setActiveMobileIndex(idx);
          }
        });
      },
      { root: carouselRef.current, threshold: 0.65 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="service-glass-section py-10 sm:py-12 relative bg-[#f8fbfe] overflow-hidden scroll-mt-20" aria-label="Our services">
      {/* Ambient soft background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-tr from-[#0072bc]/5 to-[#3cb4f0]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 md:mb-10 text-center max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Services"
            text="Software, infrastructure and specialist teams to support your business from planning to everyday operation."
          >
            Everything to <em>build and run</em> your digital business
          </SectionHeader>
        </div>

        {/* ========================================================
            SKEWED GRADIENT GLASS CARD SHOWCASE GRID (LIGHT LUXURY)
            Mobile: Smooth Horizontal Snap Carousel | Desktop: 2/4-Col Grid
           ======================================================== */}
        <div
          ref={carouselRef}
          className="mx-auto flex max-w-7xl overflow-x-auto snap-x snap-mandatory gap-6 py-6 px-4 no-scrollbar md:mx-auto md:px-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:justify-items-center md:py-8 rv-stagger"
          style={{
            rowGap: "clamp(28px, 3vw, 40px)",
            columnGap: "clamp(24px, 2.5vw, 36px)",
          }}
        >
          {services.map((item, index) => {
            const isMobileFocused = index === activeMobileIndex;
            return (
            <div
              key={item.title}
              ref={(el) => { cardRefs.current[index] = el; }}
              data-service-idx={index}
              className={`group relative w-[80vw] max-w-[295px] shrink-0 snap-center md:w-full md:max-w-none md:shrink min-h-[280px] md:min-h-[330px] transition-all duration-500 rv-up stagger-${(index % 4) + 1}`}
            >
              {/* Skewed gradient panel 1 */}
              <span
                className={`block absolute top-0 left-[35px] w-1/2 h-full rounded-2xl transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[15px] group-hover:w-[calc(100%-30px)] pointer-events-none ${
                  isMobileFocused ? "max-md:skew-x-0 max-md:left-[15px] max-md:w-[calc(100%-30px)]" : ""
                }`}
                style={{
                  background: `linear-gradient(315deg, ${item.gradientFrom}, ${item.gradientTo})`,
                }}
              />

              {/* Skewed gradient panel 2 */}
              <span
                className={`block absolute top-0 left-[35px] w-1/2 h-full rounded-2xl transform skew-x-[15deg] blur-[28px] opacity-40 transition-all duration-500 group-hover:skew-x-0 group-hover:left-[15px] group-hover:w-[calc(100%-30px)] group-hover:opacity-70 pointer-events-none ${
                  isMobileFocused ? "max-md:skew-x-0 max-md:left-[15px] max-md:w-[calc(100%-30px)] max-md:opacity-70" : ""
                }`}
                style={{
                  background: `linear-gradient(315deg, ${item.gradientFrom}, ${item.gradientTo})`,
                }}
              />

              {/* Animated Floating Glossy Glass Blobs */}
              <span className="pointer-events-none absolute inset-0 z-10">
                <span className="absolute top-0 left-0 w-0 h-0 rounded-2xl opacity-0 bg-white/85 backdrop-blur-[10px] shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white transition-all duration-300 animate-blob group-hover:top-[-26px] group-hover:left-[18px] group-hover:w-[65px] group-hover:h-[65px] group-hover:opacity-100" />
                <span className="absolute bottom-0 right-0 w-0 h-0 rounded-2xl opacity-0 bg-white/85 backdrop-blur-[10px] shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-white transition-all duration-500 animate-blob animation-delay-1000 group-hover:bottom-[-26px] group-hover:right-[18px] group-hover:w-[65px] group-hover:h-[65px] group-hover:opacity-100" />
              </span>

              {/* Frosted Glass Content Card (Light Luxury) */}
              <div className={`relative z-20 h-full p-5 sm:p-6 md:p-7 bg-white/90 backdrop-blur-[16px] border border-white/80 rounded-2xl text-[#17162a] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.08)] flex flex-col justify-between transition-all duration-500 group-hover:translate-x-[-10px] group-hover:-translate-y-2 group-focus-within:-translate-y-2 group-hover:border-white group-hover:bg-white/95 group-hover:shadow-[0_22px_45px_-10px_rgba(0,0,0,0.12)] ${
                isMobileFocused ? "max-md:-translate-y-1.5 max-md:bg-white/95 max-md:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)]" : ""
              }`}>
                <div>
                  {/* Top: Icon + Tags */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})`,
                      }}
                    >
                      <Icon name={item.icon} size={22} />
                    </div>
                    <div className="flex gap-1.5 flex-wrap justify-end">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#f0f6fd] text-[#0072bc] border border-[#d2e4f7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#17162a] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[#515978] text-sm leading-relaxed mb-6 font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Action CTA */}
                <div className="pt-4 border-t border-[#f0f4f9] flex items-center justify-between">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0072bc] bg-[#f0f6fd] hover:bg-[#0072bc] hover:text-white px-4 py-2 rounded-xl border border-[#d2e4f7] transition-all duration-300 shadow-sm group-hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072bc]"
                  >
                    <span>Explore service</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                  
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

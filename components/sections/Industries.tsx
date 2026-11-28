"use client";

import { Landmark, RadioTower, Hotel, ShoppingBasket, Shirt, Zap } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { ExpandingCards, type CardItem } from "@/components/ui/expanding-cards";

const industries: CardItem[] = [
  {
    id: "government", title: "Government", badge: "Public services",
    description: "Digital service portals, document workflows and connected systems for public-sector operations.",
    imgSrc: "/assets/services/custom-software.jpg", icon: <Landmark size={22} />,
    linkHref: "/services/custom-software", ctaText: "Explore solutions",
  },
  {
    id: "telecom", title: "Telecom", badge: "Communication systems",
    description: "Interconnect billing, CDR processing and business messaging for telecom operations.",
    imgSrc: "/assets/stories/story-telecom-icx.jpg", icon: <RadioTower size={22} />,
    linkHref: "/products/interconnect-billing", ctaText: "Explore solutions",
  },
  {
    id: "hospitality", title: "Hospitality", badge: "Guest operations",
    description: "Bring reservations, front-desk operations, housekeeping and restaurant billing together.",
    imgSrc: "/assets/products/hero-hotel-booking-portrait.jpg", icon: <Hotel size={22} />,
    linkHref: "/products/hotel-booking", ctaText: "Explore solutions",
  },
  {
    id: "fmcg", title: "FMCG", badge: "Sales & distribution",
    description: "Connect distributors and field teams with mobile ordering, route planning and inventory visibility.",
    imgSrc: "/assets/stories/story-field-force.jpg", icon: <ShoppingBasket size={22} />,
    linkHref: "/products/field-force", ctaText: "Explore solutions",
  },
  {
    id: "rmg", title: "RMG", badge: "Factory operations",
    description: "Support garment operations with workforce management, payroll, procurement and inventory systems.",
    imgSrc: "/assets/stories/story-enterprise-erp.jpg", icon: <Shirt size={22} />,
    linkHref: "/products/rupantar-erp", ctaText: "Explore solutions",
  },
  {
    id: "power", title: "Power", badge: "Connected monitoring",
    description: "Monitor energy use and equipment through connected meters, operational dashboards and alerts.",
    imgSrc: "/assets/services/iot-solutions.jpg", icon: <Zap size={22} />,
    linkHref: "/services/industrial-energy-monitoring", ctaText: "Explore solutions",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="industry-showcase relative overflow-hidden bg-[#f5f9fe] py-10 sm:py-12 scroll-mt-20" aria-label="Industries we serve">
      <div className="w relative">
        <div className="mx-auto mb-8 max-w-3xl [&_.sh]:mb-0">
          <SectionHeader eyebrow="Industries" text="Purpose-built solutions for the people, systems and everyday work in your industry.">
            Built around <em>your industry</em>
          </SectionHeader>
        </div>
        {/* Mobile: Clean 2-column visual card grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden rv-up">
          {industries.map((item) => (
            <a
              key={item.id}
              href={item.linkHref}
              className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-slate-200/80 bg-[#070e1c] p-3.5 min-h-[168px] shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imgSrc}
                alt={item.title}
                className="absolute inset-0 size-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031326]/95 via-[#031326]/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-1.5">
                <div className="inline-flex size-8 items-center justify-center rounded-xl bg-white/15 text-sky-300 backdrop-blur-md border border-white/20">
                  {item.icon}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                  {item.badge}
                </span>
                <h3 className="m-0 text-sm font-bold text-white leading-tight">
                  {item.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Desktop: Original Expanding Cards Accordion */}
        <div className="hidden md:block rv-up">
          <ExpandingCards items={industries} defaultActiveIndex={0} className="!h-[680px] md:!h-[440px] lg:!h-[460px]" />
        </div>
      </div>
    </section>
  );
}

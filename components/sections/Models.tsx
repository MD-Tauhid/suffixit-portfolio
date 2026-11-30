"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface EngagementModel {
  num: string;
  name: string;
  subtitle: string;
  description: string;
  tags?: string[];
  clipId: string;
  image: string;
  accentColor: string;
  href: string;
}

const engagementModels: EngagementModel[] = [
  {
    num: "01",
    name: "Ready-made Products",
    subtitle: "Turnkey Enterprise Platforms",
    description: "License proven solutions like Field Force (FFMS), Rupantar HCM and ERP to go live immediately with zero R&D delays.",
    tags: ["Field Force", "Rupantar ERP", "Smart POS"],
    clipId: "clip-original",
    image: "/assets/models/products.jpg",
    accentColor: "#0068B5",
    href: "#products",
  },
  {
    num: "02",
    name: "Custom Development",
    subtitle: "Tailored Web, Mobile & Cloud",
    description: "Architecting bespoke digital platforms, mission-critical portals, and mobile apps engineered around your exact operational workflows.",
    tags: ["Web Platforms", "Mobile Apps", "Custom APIs"],
    clipId: "clip-hexagons",
    image: "/assets/models/custom.jpg",
    accentColor: "#0068B5",
    href: "#services",
  },
  {
    num: "03",
    name: "Dedicated Team",
    subtitle: "Senior Engineering Squads",
    description: "Extend your engineering capacity with dedicated Suffix software developers, UI/UX designers, and QA specialists working as your in-house team.",
    tags: ["Full-Stack Devs", "UI/UX Designers", "QA Specialists"],
    clipId: "clip-pixels",
    image: "/assets/models/team.jpg",
    accentColor: "#0068B5",
    href: "#contact",
  },
  {
    num: "04",
    name: "Hosting & Support",
    subtitle: "24/7 Cloud Operations & SLA",
    description: "Enterprise AWS cloud hosting, automated disaster recovery backups, security hardening, and proactive round-the-clock maintenance handled for you.",
    tags: ["Cloud Infra", "Automated Backups", "24/7 SLA"],
    clipId: "clip-quad",
    image: "/assets/models/hosting.jpg",
    accentColor: "#0068B5",
    href: "#contact",
  },
];

export default function Models() {
  const [activeIndex, setActiveIndex] = useState(1); // Default to '02 Custom Development'
  const trackRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const imageRef = useRef<SVGImageElement>(null);
  const fullImageRef = useRef<SVGImageElement>(null);
  const mainGroupRef = useRef<SVGGElement>(null);
  const masterTl = useRef<gsap.core.Timeline | null>(null);

  // Reveal through the SVG shapes, then keep the complete image visible.
  const createLoop = (index: number) => {
    const item = engagementModels[index];
    if (!item) return;
    const selector = `#${item.clipId} .path`;

    if (masterTl.current) masterTl.current.kill();

    if (imageRef.current) imageRef.current.setAttribute("href", item.image);
    if (fullImageRef.current) fullImageRef.current.setAttribute("href", item.image);
    if (mainGroupRef.current) mainGroupRef.current.setAttribute("clip-path", `url(#${item.clipId})`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(fullImageRef.current, { opacity: 1 });
      gsap.set(selector, { scale: 1, transformOrigin: "50% 50%" });
      return;
    }

    gsap.set(fullImageRef.current, { opacity: 0 });
    gsap.set(selector, { scale: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline();

    tl.to(selector, {
      scale: 1,
      duration: 0.85,
      stagger: { amount: 0.35, from: "random" },
      ease: "power3.out",
    }).to(fullImageRef.current, {
      opacity: 1,
      duration: 0.7,
      ease: "sine.inOut",
    }, 0.35);

    masterTl.current = tl;
  };

  const handleItemClick = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    createLoop(index);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      createLoop(1);

      const isMobile = window.innerWidth < 768;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isMobile || reduceMotion) {
        if (portalRef.current) {
          portalRef.current.style.clipPath = "circle(150% at 50% 50%)";
        }
        return;
      }

      // Initial state for desktop circular portal reveal from exact center (50% 50%)
      gsap.set(portalRef.current, { clipPath: "circle(0% at 50% 50%)" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top 50%",
          end: "top 10%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // Expand portal outwards smoothly as the section scrolls into view
      tl.fromTo(
        portalRef.current,
        { clipPath: "circle(0% at 50% 50%)" },
        {
          clipPath: "circle(150% at 50% 50%)",
          ease: "power2.out",
          duration: 1,
        }
      );
    }, trackRef);

    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);

    return () => {
      clearTimeout(refreshId);
      if (masterTl.current) masterTl.current.kill();
      ctx.revert();
    };
  }, []);

  // Mobile scroll-position activation: whichever card enters the center band becomes active
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    if (!mq.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.modelIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="models" ref={trackRef} className="relative w-full p-0 bg-[#03152E]">
      {/* Natural-height stage; only the circular mask animates. */}
      <div
        className="relative w-full overflow-hidden flex items-center justify-center"
        style={{
          background: "radial-gradient(circle at 50% 50%, #0068B5 0%, #03152E 100%)",
        }}
      >
        {/* Circular Reveal Layer */}
        <div
          ref={portalRef}
          className="relative z-10 w-full h-full flex items-center justify-center bg-[#e2edf7] py-10 md:py-12 will-change-[clip-path]"
        >
          {/* Inner Content Container - Viewport Fitted, Balanced & Slightly More Spacious */}
          <div
            className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
          >
            {/* Compact Section Header */}
            <div className="mb-6 lg:mb-7 text-center shrink-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/15 bg-[#e8f4fd]/90 px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.13em] text-[#0068B5] uppercase mb-2.5">
                <span className="size-1.5 rounded-full bg-[#0072bc]" aria-hidden="true" />
                WHY WORK WITH SUFFIX IT
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] leading-tight font-black text-slate-900 tracking-tight">
                Four models, <span className="font-serif italic font-normal text-[#0068B5]">one</span> trusted partner
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl mx-auto">
                Pick the engagement that matches your stage and budget.
              </p>
            </div>

            {/* 2-Column Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left Column: 4 Suffix IT Engagement Cards */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                {engagementModels.map((item, index) => {
                  const isActive = activeIndex === index;

                  if (isActive) {
                    return (
                      <div
                        key={item.num}
                        ref={(el) => { cardRefs.current[index] = el; }}
                        data-model-index={index}
                        onClick={() => handleItemClick(index)}
                        className="py-4 px-5 rounded-2xl bg-white border-l-4 border-l-[#0068B5] border border-slate-200/90 shadow-[0_10px_30px_rgba(0,104,181,0.08)] transition-all cursor-pointer"
                      >
                        <div className="flex items-start gap-4">
                          <span className="text-xl font-black text-[#0068B5] mt-0.5 shrink-0">
                            {item.num}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                                {item.name}
                              </h3>
                              <span className="text-[11px] tracking-wider uppercase font-bold text-[#0068B5] shrink-0">
                                {item.subtitle}
                              </span>
                            </div>
                            <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
                              {item.description}
                            </p>
                            {item.tags && item.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2.5">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 border border-slate-200/60"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Inline Visual Preview inside Active Card on Mobile / Tablet */}
                        <div className="lg:hidden mt-3.5 relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                          <span className="absolute bottom-2.5 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-[#0068B5]/90 px-2.5 py-1 rounded-full">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                    );
                  }

                  // Inactive Card
                  return (
                    <div
                      key={item.num}
                      ref={(el) => { cardRefs.current[index] = el; }}
                      data-model-index={index}
                      onClick={() => handleItemClick(index)}
                      onMouseEnter={() => handleItemClick(index)}
                      className="py-3 sm:py-3.5 px-5 rounded-2xl bg-white/85 border border-slate-200/80 transition-all cursor-pointer hover:bg-white hover:border-[#0068B5]/40 hover:shadow-xs"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-bold text-slate-400 shrink-0">
                          {item.num}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate max-w-full">
                              {item.name}
                            </h3>
                            <span className="text-[11px] tracking-wider uppercase font-semibold text-slate-400 shrink-0">
                              {item.subtitle}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: 3D Isometric Illustration Wrapper */}
              <div className="lg:col-span-5 hidden lg:flex items-center justify-center">
                <div className="relative max-h-[360px] xl:max-h-[410px] w-full max-w-[410px] aspect-square flex items-center justify-center">
                  {/* Dynamic Ambient Glow */}
                  <div
                    className="absolute w-[85%] h-[85%] blur-3xl rounded-full pointer-events-none transition-all duration-700 opacity-30"
                    style={{
                      background: "radial-gradient(circle, #0068B5 0%, transparent 70%)",
                    }}
                  />

                  <svg
                    viewBox="0 0 500 500"
                    className="w-full h-full object-contain z-10 drop-shadow-[0_20px_35px_rgba(0,104,181,0.14)]"
                  >
                    <defs>
                      {/* Shape 01: Modern SaaS Dashboard Window (Ready-made Products) */}
                      <clipPath id="clip-original">
                        <rect className="path" x="25" y="25" width="450" height="65" rx="16" />
                        <rect className="path" x="25" y="105" width="285" height="245" rx="18" />
                        <rect className="path" x="325" y="105" width="150" height="115" rx="16" />
                        <rect className="path" x="325" y="235" width="150" height="115" rx="16" />
                        <rect className="path" x="25" y="365" width="450" height="110" rx="18" />
                      </clipPath>

                      {/* Shape 02: Bento Grid Architecture (Custom Development) */}
                      <clipPath id="clip-hexagons">
                        <rect className="path" x="25" y="25" width="215" height="265" rx="20" />
                        <rect className="path" x="255" y="25" width="220" height="125" rx="18" />
                        <rect className="path" x="255" y="165" width="102" height="160" rx="16" />
                        <rect className="path" x="372" y="165" width="103" height="160" rx="16" />
                        <rect className="path" x="25" y="305" width="215" height="170" rx="20" />
                        <rect className="path" x="255" y="340" width="220" height="135" rx="18" />
                      </clipPath>

                      {/* Shape 03: 3x3 Microservices & Squad Matrix (Dedicated Team) */}
                      <clipPath id="clip-pixels">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <rect
                            key={i}
                            className="path"
                            x={(i % 3) * 155 + 25}
                            y={Math.floor(i / 3) * 155 + 25}
                            width="140"
                            height="140"
                            rx="22"
                          />
                        ))}
                      </clipPath>

                      {/* Shape 04: Cloud Infrastructure Quadrants & Core Hub (Hosting & Support) */}
                      <clipPath id="clip-quad">
                        <rect className="path" x="25" y="25" width="215" height="215" rx="30" />
                        <rect className="path" x="260" y="25" width="215" height="215" rx="30" />
                        <rect className="path" x="25" y="260" width="215" height="215" rx="30" />
                        <rect className="path" x="260" y="260" width="215" height="215" rx="30" />
                        <rect className="path" x="215" y="215" width="70" height="70" rx="20" />
                      </clipPath>
                    </defs>

                    {/* The full image fades in beneath the animated shapes without removing their mask. */}
                    <image
                      ref={fullImageRef}
                      href={engagementModels[activeIndex]?.image}
                      width="500"
                      height="500"
                      preserveAspectRatio="xMidYMid meet"
                      opacity="0"
                    />
                    <g ref={mainGroupRef} clipPath={`url(#${engagementModels[activeIndex]?.clipId || "clip-hexagons"})`}>
                      <image
                        ref={imageRef}
                        href={engagementModels[activeIndex]?.image}
                        width="500"
                        height="500"
                        preserveAspectRatio="xMidYMid meet"
                      />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

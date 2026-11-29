"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, Activity, Headphones } from "lucide-react";
import { coreProducts } from "@/lib/fieldforce";

const productIcons: Record<string, React.ReactNode> = {
  ffms: <MapPin className="h-3.5 w-3.5 shrink-0" />,
  "industry-monitoring": <Activity className="h-3.5 w-3.5 shrink-0" />,
  "call-center": <Headphones className="h-3.5 w-3.5 shrink-0" />,
};

/**
 * Interactive Core Products showcase: product switcher + feature tabs drive the web dashboard,
 * the phone screen, the tab bar and the floating status pill.
 * Auto-advances every 5.2s, restarting on click.
 */
export default function FieldForceDemo() {
  const [productIndex, setProductIndex] = useState(0);
  const [active, setActive] = useState(0);
  const [mobileView, setMobileView] = useState<"web" | "phone">("web");
  const root = useRef<HTMLDivElement>(null);

  const currentProduct = coreProducts[productIndex];
  const { featureTabs, dashboardViews, phoneScreens, tabIcons } = currentProduct;

  const handleProductSelect = (index: number) => {
    setProductIndex(index);
    setActive(0);
  };

  useEffect(() => {
    const id = setTimeout(() => setActive((i) => (i + 1) % featureTabs.length), 5200);
    return () => clearTimeout(id);
  }, [active, featureTabs.length, productIndex]);

  // Live "working time" counter on the attendance screen (FFMS).
  useEffect(() => {
    if (!currentProduct.liveTimerSelector) return;
    let seconds = 24138;
    const id = setInterval(() => {
      seconds++;
      const el = root.current?.querySelector(currentProduct.liveTimerSelector!);
      if (el) {
        el.textContent = [(seconds / 3600) | 0, (seconds / 60) % 60 | 0, seconds % 60]
          .map((x) => String(x).padStart(2, "0"))
          .join(":");
      }
    }, 1000);
    return () => clearInterval(id);
  }, [currentProduct.liveTimerSelector, productIndex]);

  return (
    <div>
      {/* Core Products Capsule Switcher */}
      <div className="mb-5 md:mb-6 flex justify-center">
        <div
          className="inline-flex flex-wrap justify-center items-center gap-1.5 rounded-2xl sm:rounded-full border border-[#0072bc]/15 bg-gradient-to-b from-white to-[#f4f9ff] p-1.5 shadow-[0_10px_32px_-8px_rgba(0,114,188,0.16),0_2px_8px_rgba(15,23,42,0.04)] backdrop-blur-md"
          role="tablist"
          aria-label="Core Products"
        >
          {coreProducts.map((prod, idx) => {
            const isSelected = idx === productIndex;
            return (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleProductSelect(idx)}
                className={`group relative inline-flex items-center gap-2 rounded-xl sm:rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "text-white"
                    : "text-slate-700 hover:text-[#0072bc] hover:bg-[#0072bc]/[0.05]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="coreProductActivePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#0ea5e9] shadow-[0_6px_18px_-4px_rgba(0,114,188,0.5)] ring-1 ring-inset ring-white/25"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span
                    className={`transition-colors duration-200 ${
                      isSelected
                        ? "text-white"
                        : "text-[#0072bc]/75 group-hover:text-[#0072bc]"
                    }`}
                  >
                    {productIcons[prod.id]}
                  </span>
                  <span>{prod.shortName}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="ffl" ref={root}>
        <div className="rv-left">
          <div className="tabs" id="tabs" style={{ marginTop: 0 }}>
            {featureTabs.map(([title, text], i) => (
              <button
                type="button"
                key={title}
                className={`tb${i === active ? " on" : ""}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <b>{title}</b>
                <span>{text}</span>
              </button>
            ))}
          </div>
          <Link className="btn p" style={{ marginTop: 18 }} href={currentProduct.ctaHref}>
            {currentProduct.ctaLabel}
          </Link>
        </div>

        <div className="w-full">
          {/* Mobile-only Web vs Mobile App view switcher to prevent overlap on small screens */}
          <div className="mb-4 flex justify-center md:hidden">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setMobileView("web")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === "web"
                    ? "bg-[#0072bc] text-white shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Web Dashboard
              </button>
              <button
                type="button"
                onClick={() => setMobileView("phone")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === "phone"
                    ? "bg-[#0072bc] text-white shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Mobile App
              </button>
            </div>
          </div>

          <div
            className={`fxs rv-right ${
              mobileView === "web" ? "mobile-show-web" : "mobile-show-phone"
            }`}
            aria-hidden="true"
          >
          <div className="fxw">
            <div className="bar">
              <i></i>
              <i></i>
              <i></i>
              <span>{currentProduct.domain}</span>
            </div>
            <div className="bd" id="dvs">
              {dashboardViews.map((html, i) => (
                <div
                  key={i}
                  className={`dv${i === active ? " on" : ""}`}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))}
            </div>
          </div>
          {/* key restarts the pill's CSS animation whenever the tab changes */}
          <div className="fxk" id="pill" key={`${currentProduct.id}-${active}`}>
            <s></s>
            <span>{featureTabs[active][2]}</span>
          </div>
          <div className="fxp">
            <div className="in">
              <div className="isl"></div>
              <div className="sbar">
                <span>9:41</span>
                <span>5G ▮▮▮ 82%</span>
              </div>
              <div id="scs">
                {phoneScreens.map((html, i) => (
                  <div
                    key={i}
                    className={`scn${currentProduct.id === "ffms" || i > 0 ? ` s${i + 1}` : ""}${i === active ? " on" : ""}`}
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                ))}
              </div>
              <div className="tbar" id="tbr">
                {tabIcons.map((t, i) => (
                  <span key={t.label} className={i === active ? "a" : undefined}>
                    <svg viewBox="0 0 24 24">
                      {t.rect && <rect x="4" y="5" width="16" height="15" rx="3" />}
                      {t.paths.map((d) => (
                        <path key={d} d={d} />
                      ))}
                      {t.circle && <circle cx="12" cy="10" r="2.5" />}
                    </svg>
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="hi"></div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

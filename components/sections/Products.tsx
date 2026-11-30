"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion } from "motion/react";
import Icon from "@/components/ui/Icon";
import styles from "./Products.module.css";
import { productDetails } from "@/lib/products";

const productTabs = [
  { id: "enterprise", label: "Enterprise Software", icon: "layers" },
  { id: "telecom", label: "Telecom & Communication", icon: "radio-tower" },
  { id: "sales", label: "Sales & Distribution", icon: "store" },
  { id: "iot", label: "IoT Operations / Solutions", icon: "cpu" },
  { id: "digital", label: "Digital & Customer Solutions", icon: "globe" },
  { id: "ai", label: "AI-related Products", icon: "sparkles" },
] as const;

type FilterCategory = (typeof productTabs)[number]["id"];

const productTones: Record<FilterCategory, string> = {
  enterprise: "#0072bc",
  telecom: "#0068B5",
  sales: "#0284c7",
  iot: "#005a96",
  digital: "#0072bc",
  ai: "#004e89",
};

// Color shades derived directly from Services.tsx cards
const serviceCardShades = [
  { from: "#0284c7", to: "#0072bc", bg: "linear-gradient(145deg, #ffffff 0%, #f0f8ff 55%, #e2f1fd 100%)", border: "rgba(2, 132, 199, 0.24)" },
  { from: "#8b5cf6", to: "#6366f1", bg: "linear-gradient(145deg, #ffffff 0%, #f5f3ff 55%, #ebe7ff 100%)", border: "rgba(139, 92, 246, 0.24)" },
  { from: "#f59e0b", to: "#ea580c", bg: "linear-gradient(145deg, #ffffff 0%, #fff8eb 55%, #ffedd5 100%)", border: "rgba(245, 158, 11, 0.26)" },
  { from: "#06b6d4", to: "#0284c7", bg: "linear-gradient(145deg, #ffffff 0%, #ecfeff 55%, #dff7fc 100%)", border: "rgba(6, 182, 212, 0.24)" },
  { from: "#10b981", to: "#059669", bg: "linear-gradient(145deg, #ffffff 0%, #ecfdf5 55%, #dcfce7 100%)", border: "rgba(16, 185, 129, 0.24)" },
  { from: "#3b82f6", to: "#4f46e5", bg: "linear-gradient(145deg, #ffffff 0%, #eff6ff 55%, #e0e7ff 100%)", border: "rgba(59, 130, 246, 0.24)" },
  { from: "#ec4899", to: "#8b5cf6", bg: "linear-gradient(145deg, #ffffff 0%, #fdf2f8 55%, #f3e8ff 100%)", border: "rgba(236, 72, 153, 0.24)" },
];

interface ProductItem {
  id: string;
  category: FilterCategory;
  title: string;
  icon: string;
  description: string;
  checklist: string[];
  techTags: string[];
  actionLabel: string;
  actionHref: string;
}

// Solution portfolio supplied by SuffixIT; links use existing solution pages.
const portfolioProducts: ProductItem[] = [
  {
    "id": "erp-consulting",
    "category": "enterprise",
    "title": "ERP Consulting",
    "icon": "target",
    "description": "Plan ERP selection, configuration and rollout around your business processes and reporting needs.",
    "checklist": [
      "ERP requirements & process review",
      "Configuration & rollout planning",
      "Training & implementation support"
    ],
    "techTags": [
      "ERP Planning",
      "Configuration",
      "Support"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/erp-consulting"
  },
  {
    "id": "inventory",
    "category": "enterprise",
    "title": "Inventory & Requisition Management",
    "icon": "store",
    "description": "Connect stock records, internal requisitions and warehouse movements in one operational workflow.",
    "checklist": [
      "Stock visibility across warehouses",
      "Internal requisitions & approvals",
      "Reorder alerts & stock reporting"
    ],
    "techTags": [
      "Inventory",
      "Requisitions",
      "Warehouses"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/products/rupantor-inventory"
  },
  {
    "id": "odms",
    "category": "sales",
    "title": "Order & Distributor Management",
    "icon": "shopping-bag",
    "description": "Coordinate distributor orders, fulfilment and sales visibility across your distribution network.",
    "checklist": [
      "Distributor order management",
      "Delivery & fulfilment tracking",
      "Sales & stock reporting"
    ],
    "techTags": [
      "ODMS",
      "Distributors",
      "Order Tracking"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "call-center",
    "category": "telecom",
    "title": "Call Center, Voice Blast & SMS",
    "icon": "phone",
    "description": "Bring customer calls, voice campaigns and business messaging into a coordinated communication workflow.",
    "checklist": [
      "Call center workflow management",
      "Voice & SMS campaign planning",
      "Agent activity & campaign reports"
    ],
    "techTags": [
      "Call Center",
      "Voice Blast",
      "SMS"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "consumer-survey",
    "category": "telecom",
    "title": "Consumer Contact & Survey",
    "icon": "users",
    "description": "Organise customer outreach, collect survey responses and turn feedback into useful reports.",
    "checklist": [
      "Customer contact management",
      "Survey forms & response capture",
      "Feedback analysis & reporting"
    ],
    "techTags": [
      "Customer Outreach",
      "Surveys",
      "Reports"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "video-conferencing",
    "category": "telecom",
    "title": "Video Conferencing",
    "icon": "video",
    "description": "Connect teams and customers through online meetings and browser-based collaboration.",
    "checklist": [
      "Online video meeting rooms",
      "Screen sharing & collaboration",
      "Team & customer communication"
    ],
    "techTags": [
      "Video Meetings",
      "Collaboration",
      "WebRTC"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/video-conferencing"
  },
  {
    "id": "energy-monitoring",
    "category": "iot",
    "title": "Industrial Energy Monitoring",
    "icon": "cpu",
    "description": "Bring power quality, load telemetry and energy billing information into a connected monitoring view.",
    "checklist": [
      "Energy & load data collection",
      "Power quality monitoring",
      "Usage reports & billing insights"
    ],
    "techTags": [
      "Energy",
      "Load Telemetry",
      "Monitoring"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/industrial-energy-monitoring"
  },
  {
    "id": "automation-iot",
    "category": "iot",
    "title": "Automation & IoT",
    "icon": "settings",
    "description": "Connect smart hardware, sensors and telematics with the systems used by your operations team.",
    "checklist": [
      "Smart sensor & hardware integration",
      "Operational data & monitoring",
      "Automation workflows & alerts"
    ],
    "techTags": [
      "Sensors",
      "Automation",
      "Telematics"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/iot-solutions"
  },
  {
    "id": "vehicle-management",
    "category": "iot",
    "title": "Vehicle Management",
    "icon": "compass",
    "description": "Coordinate vehicle activity, fleet records and maintenance needs through connected operational tools.",
    "checklist": [
      "Vehicle location & activity tracking",
      "Fleet records & trip management",
      "Maintenance schedules & reporting"
    ],
    "techTags": [
      "Fleet Operations",
      "Telematics",
      "Maintenance"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "meeting-room",
    "category": "iot",
    "title": "Meeting Room Management",
    "icon": "monitor",
    "description": "Organise room availability, reservations and meeting schedules for shared office spaces.",
    "checklist": [
      "Room availability & booking",
      "Meeting schedule management",
      "Room usage & occupancy reporting"
    ],
    "techTags": [
      "Room Booking",
      "Scheduling",
      "Occupancy"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "custom-apps",
    "category": "digital",
    "title": "Custom Applications",
    "icon": "code",
    "description": "Build business applications around your workflows, users and existing systems.",
    "checklist": [
      "Workflow & requirements discovery",
      "Custom business applications",
      "Integration & ongoing support"
    ],
    "techTags": [
      "Custom Software",
      "Workflows",
      "Integration"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/custom-software"
  },
  {
    "id": "android-ios",
    "category": "digital",
    "title": "Android & iOS Apps",
    "icon": "smartphone",
    "description": "Create mobile experiences for your customers and teams, connected to your business systems.",
    "checklist": [
      "Android & iOS application delivery",
      "Business system & API integration",
      "Mobile workflow & usability design"
    ],
    "techTags": [
      "Android",
      "iOS",
      "Mobile Apps"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/mobile-apps"
  },
  {
    "id": "domain-hosting",
    "category": "digital",
    "title": "Domain & Hosting",
    "icon": "cloud",
    "description": "Support your online presence with domain services, hosting and infrastructure maintenance.",
    "checklist": [
      "Domain registration & management",
      "Managed application hosting",
      "Infrastructure monitoring & support"
    ],
    "techTags": [
      "Domains",
      "Hosting",
      "Infrastructure"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/cloud-hosting"
  }
];

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("enterprise");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // Products grouped in the category order from the website brief.
  // ─────────────────────────────────────────────────────────────
  const allProducts: ProductItem[] = useMemo(
    () => [
      // 1. FFMS
      {
        id: "ffms",
        category: "sales",
        title: "Field Force Management (FFMS)",
        icon: "map-pin",
        description:
          "Complete field operations suite: real-time GPS tracking across all 64 districts, offline-first mobile order booking, beat plan adherence, and distributor stock sync.",
        checklist: [
          "99.2% GPS geofencing & beat adherence",
          "Full offline mode with SQLite local auto-sync",
          "Instant DSR order booking & receipt printing",
        ],
        techTags: ["Flutter Mobile", "Offline SQLite", "Geofencing", "DSR Booking"],
        actionLabel: "View Product Details",
        actionHref: "/products/field-force",
      },

      // 2. Rupantar ERP Suite
      {
        id: "erp",
        category: "enterprise",
        title: "Rupantar ERP Suite",
        icon: "layers",
        description:
          "Unified enterprise resource planning: multi-warehouse inventory stock tracking, purchase procurement approvals, automated sales invoicing, and compliant double-entry general ledger.",
        checklist: [
          "Real-time central inventory across all branches",
          "Procurement PO creation & 3-way matching",
          "Automated NBR compliant VAT & Tax invoicing",
        ],
        techTags: ["Multi-Warehouse", "Sales & Billing", "Procurement PO", "General Ledger"],
        actionLabel: "View Product Details",
        actionHref: "/products/rupantar-erp",
      },

      // 3. Rupantar HCM & Payroll
      {
        id: "hcm",
        category: "enterprise",
        title: "Rupantar HCM & Payroll",
        icon: "users",
        description:
          "End-to-end employee lifecycle, biometric attendance machines integration, automated statutory payroll, and employee self-service mobile app.",
        checklist: [
          "Biometric device sync (ZKTeco/Hikvision)",
          "Provident fund & tax slab calculation",
          "Leave approval & shift roaster workflows",
        ],
        techTags: ["Biometric Sync", "BEFTN Bank", "Tax Slabs", "Employee Portal"],
        actionLabel: "View Product Details",
        actionHref: "/products/rupantar-hcm",
      },

      // 4. Smart POS & Billing
      {
        id: "pos",
        category: "sales",
        title: "Smart POS & Billing",
        icon: "receipt",
        description:
          "Rapid barcode checkout, thermal receipt printing, offline sale preservation, and multi-counter cash drawer reconciliation.",
        checklist: [
          "Works offline during internet cuts",
          "Instant daily shift end & cash auditing",
          "Touch-screen & barcode terminal ready",
        ],
        techTags: ["Thermal Print", "Daily Ledger", "Touch POS", "Cash Drawer"],
        actionLabel: "View Product Details",
        actionHref: "/products/smart-pos",
      },

      // 5. Suffix E-commerce
      {
        id: "ecom",
        category: "sales",
        title: "Suffix E-commerce",
        icon: "shopping-cart",
        description:
          "High-converting digital storefront, multi-currency cart, payment gateways integration, and automated courier API dispatch.",
        checklist: [
          "Headless high-speed Next.js storefront",
          "Real-time warehouse stock reservation",
          "Abandoned cart recovery & automated SMS",
        ],
        techTags: ["Next.js Fast", "Courier API", "Multi-Currency", "Stock Sync"],
        actionLabel: "View Product Details",
        actionHref: "/products/ecommerce",
      },

      // 6. Suffix Provident Fund
      {
        id: "pf",
        category: "enterprise",
        title: "Suffix Provident Fund",
        icon: "landmark",
        description:
          "Statutory provident fund accounting: member ledgers, automated monthly interest accrual, loan against PF, and annual audit reports.",
        checklist: [
          "Individual employee online ledger statements",
          "Configurable interest rates & profit sharing",
          "Loan application & installment deduction",
        ],
        techTags: ["Member Portal", "Loan Engine", "Statutory Audit", "Profit Sharing"],
        actionLabel: "View Product Details",
        actionHref: "/products/provident-fund",
      },

      // 7. Interconnect Billing (ICX)
      {
        id: "icx",
        category: "telecom",
        title: "Interconnect Billing (ICX)",
        icon: "radio-tower",
        description:
          "Carrier-grade CDR rating engine handling millions of concurrent calls, SMS settlements, interconnect tariffs, and regulatory invoices.",
        checklist: [
          "Multi-tier peak/off-peak tariff matrices",
          "Real-time fraud traffic detection & alert",
          "BTRC & ANS/ICX automated reconciliation",
        ],
        techTags: ["High CDR", "Carrier Invoice", "Tariff Matrix", "BTRC Audit"],
        actionLabel: "View Product Details",
        actionHref: "/products/interconnect-billing",
      },

      // 8. Hotel & Resort Booking Suite
      {
        id: "hotel",
        category: "digital",
        title: "Hotel & Resort Booking Suite",
        icon: "hotel",
        description:
          "End-to-end hotel operations: interactive room booking calendar, guest front-desk check-in, housekeeping status, restaurant POS, and online booking engine.",
        checklist: [
          "Interactive drag-and-drop room reservation grid",
          "Guest identity card scan & folio management",
          "Restaurant & banquet bill sync to room folio",
        ],
        techTags: ["Room Calendar", "Front Desk Check-in", "Housekeeping", "Restaurant POS"],
        actionLabel: "View Product Details",
        actionHref: "/products/hotel-booking",
      },

      // 9. Bulk SMS & WebRTC Meeting
      {
        id: "sms",
        category: "telecom",
        title: "Bulk SMS & WebRTC Meeting",
        icon: "message-square",
        description:
          "Telecom-grade transactional SMS gateway API with 99.99% OTP delivery rates, combined with encrypted WebRTC video conference rooms for remote teams.",
        checklist: [
          "Sub-second OTP delivery with direct operator SMPP",
          "Masking & non-masking campaign dashboard",
          "Zero-install HD browser video rooms & screen share",
        ],
        techTags: ["Direct SMPP", "OTP Instant", "WebRTC Video", "End-to-End Encrypted"],
        actionLabel: "View Product Details",
        actionHref: "/products/bulk-sms-meeting",
      },
      ...productDetails.filter((product) => product.kind === "iot").map((product): ProductItem => ({
        id: product.slug,
        category: "iot",
        title: product.name,
        icon: "cpu",
        description: product.summary,
        checklist: product.features.slice(0, 3),
        techTags: ["Industrial IoT", "Monitoring", "Alerts"],
        actionLabel: "View Product Details",
        actionHref: `/products/${product.slug}`,
      })),
      ...portfolioProducts,
    ],
    []
  );

  // Filtered Products
  const displayedProducts = useMemo(() => {
    return allProducts.filter((p) => p.category === activeFilter);
  }, [activeFilter, allProducts]);

  const totalCards = displayedProducts.length;

  // ─────────────────────────────────────────────────────────────
  // HORIZONTAL SCROLL ENGINE (PINNED STICKY SYNCHRONIZATION)
  const needsHorizontalScroll = totalCards > 4;

  // ─────────────────────────────────────────────────────────────
  // The outer container is tall enough to allow smooth vertical scrolling
  // when there are more than 4 cards on desktop.
  // When totalCards <= 4, render as a clean static grid without horizontal scroll.
  // ─────────────────────────────────────────────────────────────
  const updateScroll = useCallback(() => {
    if (window.innerWidth < 768 || !needsHorizontalScroll) {
      setTranslateX(0);
      setScrollProgress(0);
      return;
    }
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight || 800;
    const trackWidth = track.scrollWidth;

    // Calculate maximum horizontal travel distance
    const maxTranslate = Math.max(0, trackWidth - viewportWidth + 64);

    const rect = container.getBoundingClientRect();
    const scrollableDistance = container.offsetHeight - viewportHeight;

    if (scrollableDistance <= 0) {
      setScrollProgress(0);
      setTranslateX(0);
      return;
    }

    // rect.top is 0 when sticky starts, and -scrollableDistance when sticky ends
    const currentScroll = -rect.top;
    const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));

    // Dedicate full scroll range for horizontal sliding of cards
    // (Industries zoom reveal is disabled, so no transition zone needed)
    const HORIZONTAL_LIMIT = 1.0;
    const horizontalProgress = Math.min(1, progress / HORIZONTAL_LIMIT);

    setScrollProgress(progress);
    setTranslateX(horizontalProgress * maxTranslate);
  }, [needsHorizontalScroll]);

  useEffect(() => {
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        updateScroll();
        rafId = null;
      });
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateScroll, displayedProducts]);

  // Active Card Index (0 to totalCards - 1, calibrated to horizontal limit)
  const HORIZONTAL_LIMIT = 1.0;
  const horizontalRatio = Math.min(1, scrollProgress / HORIZONTAL_LIMIT);
  const activeCardIndex = Math.min(
    Math.max(0, totalCards - 1),
    Math.max(0, Math.round(horizontalRatio * (totalCards - 1)))
  );

  // Programmatic Jump to Card
  const scrollToCard = (index: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const currentScrollY = window.scrollY;
    const containerTop = currentScrollY + rect.top;
    const scrollableDistance = container.offsetHeight - window.innerHeight;
    const targetProgress =
      (totalCards > 1 ? index / (totalCards - 1) : 0) * HORIZONTAL_LIMIT;
    const targetY = containerTop + targetProgress * scrollableDistance;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  // Natural scroll height on desktop only when > 4 cards; auto height when <= 4 cards or on mobile
  const outerHeight = isMobile || !needsHorizontalScroll
    ? "auto"
    : "300vh";

  const staticGridClass =
    "flex flex-wrap lg:flex-nowrap justify-center items-stretch gap-4 xl:gap-5 max-w-[1380px] mx-auto px-4 sm:px-6 py-4";

  return (
    <section
      id="products"
      ref={containerRef}
      className="relative bg-[#fafcfe] scroll-mt-20"
      style={{ height: outerHeight }}
    >
      {/* Pinned Viewport Container on Desktop (when > 4 cards); Natural flow when <= 4 cards or Mobile */}
      <div
        className={
          isMobile || !needsHorizontalScroll
            ? "relative w-full overflow-hidden flex flex-col justify-between py-10 lg:py-14"
            : "sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-[72px] sm:pt-[76px] lg:pt-[82px] pb-4 sm:pb-4 lg:pb-5"
        }
      >
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/3 w-[800px] h-[400px] bg-gradient-to-tr from-[#0072bc]/5 via-[#3cb4f0]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[350px] bg-gradient-to-tl from-[#0072bc]/5 via-[#38bdf8]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

        {/* ========================================================
            TOP BAR: SECTION HEADER & CATEGORY TABS & PROGRESS CONTROLS
           ======================================================== */}
        <div className="w-full px-4 sm:px-8 lg:px-12 shrink-0">
          <div className="flex flex-col items-stretch justify-between gap-4 max-w-7xl mx-auto border-b border-[#e5eef8] pb-4">
            {/* Centered Header */}
            <div className="section-heading rv text-center flex flex-col items-center">
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <span className="ey">
                  OUR PRODUCTS
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-[#17162a]">
                Ready-made software
              </h2>
            </div>

            <div className={styles.navigation}>
              <div className={styles.tabList} role="tablist" aria-label="Product categories">
                {productTabs.map((tab, tabIndex) => {
                  const isSelected = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`product-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="product-category-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        if (activeFilter === tab.id) return;
                        setActiveFilter(tab.id);
                        const container = containerRef.current;
                        if (container) {
                          const rect = container.getBoundingClientRect();
                          if (rect.top < -20) {
                            window.scrollTo({ top: container.offsetTop, behavior: "instant" });
                          } else {
                            setScrollProgress(0);
                            setTranslateX(0);
                          }
                        }
                      }}
                      onKeyDown={(event) => {
                        let next = tabIndex;
                        if (event.key === "ArrowRight") next = (tabIndex + 1) % productTabs.length;
                        else if (event.key === "ArrowLeft") next = (tabIndex - 1 + productTabs.length) % productTabs.length;
                        else if (event.key === "Home") next = 0;
                        else if (event.key === "End") next = productTabs.length - 1;
                        else return;
                        event.preventDefault();
                        const target = document.getElementById(`product-tab-${productTabs[next].id}`);
                        target?.focus({ preventScroll: true });
                        target?.click();
                        target?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
                      }}
                      className={styles.tab}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="activeProductFilterPill"
                          className={styles.activePill}
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                      <span className={styles.tabIcon}>
                        <Icon name={tab.icon === "sparkles" ? "cpu" : tab.icon} size={14} aria-hidden="true" />
                      </span>
                      <span className={styles.tabLabel}>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            MIDDLE: HORIZONTAL SCROLL SHOWCASE TRACK
           ======================================================== */}
        <div
          id="product-category-panel"
          role="tabpanel"
          aria-labelledby={`product-tab-${activeFilter}`}
          tabIndex={0}
          className={`w-full my-auto py-2 ${isMobile ? "overflow-x-auto snap-x snap-mandatory no-scrollbar" : "overflow-hidden"
            }`}
        >
          {totalCards === 0 && (
            <div className={styles.emptyState}>
              <Icon name="cpu" size={30} aria-hidden="true" />
              <h3>Looking for an AI solution?</h3>
              <p>Discuss your AI product requirements with our team.</p>
              <a href="/contact">Talk to our team <span aria-hidden="true">→</span></a>
            </div>
          )}
          <div
            ref={trackRef}
            className={
              !isMobile && !needsHorizontalScroll
                ? staticGridClass
                : "flex items-stretch gap-4 sm:gap-6 px-4 sm:pl-10 lg:pl-16 sm:pr-20 py-4 will-change-transform w-max md:w-auto"
            }
            style={
              isMobile || !needsHorizontalScroll
                ? undefined
                : {
                  transform: `translateX(-${translateX}px) translateZ(0)`,
                  transition: "transform 0.05s linear",
                }
            }
          >
            {displayedProducts.map((prod, index) => {
              const isCurrent = activeCardIndex === index;
              const shade = serviceCardShades[index % serviceCardShades.length];
              const categoryLabel =
                productTabs.find((t) => t.id === prod.category)?.label ?? prod.category;

              return (
                <article
                  key={prod.id}
                  style={{
                    background: shade.bg,
                    borderColor: isCurrent ? shade.to : shade.border,
                  }}
                  className={`group relative overflow-hidden snap-center w-[290px] sm:w-[300px] lg:w-[238px] xl:w-[296px] 2xl:w-[310px] min-h-[370px] shrink-0 rounded-2xl p-5 xl:p-6 backdrop-blur-[16px] border text-[#17162a] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.025] hover:shadow-[0_28px_56px_-12px_rgba(0,114,188,0.22)] ${
                    isCurrent
                      ? "shadow-[0_22px_45px_-10px_rgba(0,0,0,0.12)] scale-[1.01]"
                      : "shadow-[0_12px_32px_-8px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {/* Sweeping Light Sheen on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                  />

                  {/* Subtle Top-Right Ambient Highlight on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-2xl"
                    style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                  />

                  {/* Card Content Top */}
                  <div className="relative z-10">
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl text-white flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                          style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                        >
                          <Icon name={prod.icon} size={19} />
                        </div>
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider truncate border transition-transform duration-300 group-hover:translate-x-0.5"
                          style={{
                            backgroundColor: "rgba(255, 255, 255, 0.85)",
                            color: shade.to,
                            borderColor: shade.border,
                          }}
                        >
                          {categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-[17px] xl:text-[19px] font-extrabold tracking-tight text-[#17162a] mb-2 leading-snug transition-colors duration-200 group-hover:text-[#004e89]">
                      {prod.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[#515978] text-xs xl:text-[13px] leading-relaxed mb-4 font-normal">
                      {prod.description}
                    </p>

                    {/* Checklist */}
                    <div className="space-y-1.5 text-xs">
                      {prod.checklist.map((pt) => (
                        <div key={pt} className="flex items-start gap-2 font-semibold text-[#17162a]">
                          <span
                            className="w-3.5 h-3.5 mt-0.5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                            style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                          >
                            ✓
                          </span>
                          <span className="leading-snug">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="relative z-10 pt-4 mt-5 border-t border-black/5 flex items-center justify-between">
                    <a
                      href={prod.actionHref}
                      className="inline-flex items-center gap-2 text-xs font-bold bg-white/85 hover:text-white px-4 py-2 rounded-xl border transition-all duration-300 shadow-sm group-hover:shadow-md"
                      style={{
                        color: shade.to,
                        borderColor: shade.border,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${shade.from}, ${shade.to})`;
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.85)";
                        e.currentTarget.style.color = shade.to;
                      }}
                    >
                      <span>{prod.actionLabel}</span>
                      <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                        <Icon name="arrow-right" size={14} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ========================================================
            BOTTOM BAR: INTERACTIVE TIMELINE SCRUBBER & SCROLL HINT
           ======================================================== */}
        {needsHorizontalScroll && !isMobile && (
          <div className="w-full px-4 sm:px-8 lg:px-12 shrink-0 rv-up">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#e5eef8]">
              {/* Progress Bar & Indicators */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs font-mono font-black text-[#0072bc] min-w-[50px]">
                  {String(totalCards ? activeCardIndex + 1 : 0).padStart(2, "0")} / {String(totalCards).padStart(2, "0")}
                </span>

                {/* Scrub Line */}
                <div className="w-48 sm:w-64 h-1.5 bg-[#e1edf9] rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-full bg-[#0072bc] transition-[width] duration-75 rounded-full"
                    style={{ width: `${totalCards <= 1 ? (totalCards ? 100 : 0) : Math.max(8, horizontalRatio * 100)}%` }}
                  />
                </div>

                <span className="text-[11px] text-[#838fa6] font-medium hidden md:inline truncate max-w-[200px]">
                  {displayedProducts[activeCardIndex]?.title}
                </span>
              </div>

              {/* Scroll Direction / Status Hint */}
              <div className="flex items-center gap-2 text-xs font-bold text-[#515978]">
                <span className="inline-flex items-center gap-1.5 text-[#0072bc] bg-[#f0f7fe] px-3 py-1 rounded-full border border-[#d2e4f7]">
                  <span className="animate-pulse">⇄</span>
                  <span>Scroll down to slide horizontally</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

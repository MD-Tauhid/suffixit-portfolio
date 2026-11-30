"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, LayoutGroup } from "motion/react";
import {
  Layout,
  Server,
  Smartphone,
  Database,
  Cloud,
  Cpu,
  Code2,
  Flame,
  ShieldCheck,
  GitBranch,
  Radio,
  Bot,
  Zap,
  Layers,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  FrostedFolderLookbook,
  type FolderSheet,
} from "@/components/ui/frosted-folder-lookbook";

type TechCategoryId =
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "cloud"
  | "iot-ai";

interface TechCategory {
  id: TechCategoryId;
  num: string;
  label: string;
  shortTag: string;
  folderTitle: string;
  folderSubtitle: string;
  folderLine: string;
  wordmark: string;
  tint: string;
  coverFrom: string;
  coverTo: string;
  summary: string;
  coverIcon: React.ReactNode;
  sheets: FolderSheet[];
}

const techCategories: TechCategory[] = [
  {
    id: "frontend",
    num: "01",
    label: "Frontend & UI",
    shortTag: "Web & Portals",
    folderTitle: "Frontend & UI",
    folderSubtitle: "Web Portals & Dashboards",
    folderLine: "Suffix IT · Stack 01",
    wordmark: "Frontend",
    tint: "#0072bc",
    coverFrom: "rgba(0, 114, 188, 0.92)",
    coverTo: "rgba(14, 165, 233, 0.88)",
    summary:
      "Fast, accessible web portals, admin dashboards, and interactive client interfaces.",
    coverIcon: <Layout className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "UI",
        title: "React 19",
        detail: "ERP dashboards & live telemetry views",
        usedIn: "ERP · HCM",
        icon: (
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-8 h-8">
            <circle cx="0" cy="0" r="2.05" fill="#0891b2" />
            <g stroke="#0891b2" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        ),
      },
      {
        code: "SSR",
        title: "Next.js",
        detail: "SEO-ready portals & storefronts",
        usedIn: "Web · SaaS",
        icon: (
          <svg viewBox="0 0 180 180" className="w-8 h-8">
            <circle cx="90" cy="90" r="90" fill="#0f172a" />
            <path
              d="M149.508 157.438L69.147 54H54V125.97H66.2136V69.3837L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z"
              fill="#fff"
            />
            <rect x="115" y="54" width="12" height="72" fill="#fff" />
          </svg>
        ),
      },
      {
        code: "Types",
        title: "TypeScript",
        detail: "Strict API contracts & scalability",
        usedIn: "All Web",
        icon: <Code2 className="w-8 h-8 text-[#2563eb]" />,
      },
      {
        code: "Design",
        title: "Tailwind CSS",
        detail: "Responsive UI & design tokens",
        usedIn: "UI Systems",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#06B6D4]">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    num: "02",
    label: "Backend & APIs",
    shortTag: "APIs & Logic",
    folderTitle: "Backend & APIs",
    folderSubtitle: "Core Engines & Microservices",
    folderLine: "Suffix IT · Stack 02",
    wordmark: "Backend",
    tint: "#0284c7",
    coverFrom: "rgba(3, 105, 161, 0.92)",
    coverTo: "rgba(56, 189, 248, 0.88)",
    summary:
      "High-concurrency business logic, billing engines, payroll runs, and secure REST/gRPC APIs.",
    coverIcon: <Server className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "Realtime",
        title: "Node.js",
        detail: "Live telemetry & high-speed APIs",
        usedIn: "FFMS · IoT",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#5FA04E]">
            <path d="M12 10.157c-.452 0-.825.132-1.121.396-.296.264-.444.627-.444 1.089 0 .445.148.802.444 1.07.296.268.669.402 1.121.402.453 0 .826-.134 1.12-.402.295-.268.442-.625.442-1.07 0-.462-.147-.825-.442-1.089-.294-.264-.667-.396-1.12-.396zm0-10.157L1.608 6v12L12 24l10.392-6V6L12 0zm7.886 16.505l-7.886 4.553-7.886-4.553V7.495l7.886-4.553 7.886 4.553v9.01z" />
          </svg>
        ),
      },
      {
        code: "PHP Core",
        title: "Laravel",
        detail: "Enterprise portals & CRM engines",
        usedIn: "ERP · CRM",
        icon: (
          <img
            src="/assets/Tech-we-use/Laravel-Logo.wine.png"
            alt="Laravel"
            className="w-9 h-9 object-contain"
          />
        ),
      },
      {
        code: "FinTech",
        title: ".NET Core",
        detail: "Payroll & banking ledger APIs",
        usedIn: "Payroll · PF",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#512BD4]">
            <path d="M3.167 7.566v8.748h1.023v-6.325a8.98 8.98 0 0 0-.049-1.2h.038a2.91 2.91 0 0 0 .279.547l4.497 6.978h1.257V7.566H9.19v6.152a9.26 9.26 0 0 0 .062 1.286h-.023c-.055-.105-.173-.3-.356-.585L4.496 7.566zm9.315 0v8.748h4.65l.005-.96H13.53v-3.033h3.158V11.4h-3.158V8.492h3.388v-.926zm5.438 0v.926h2.514v7.822h1.022v-7.822H24v-.926zM.653 15.067a.643.643 0 0 0-.456.206.672.672 0 0 0-.197.48c0 .185.066.345.197.48a.648.648 0 0 0 .48.201.662.662 0 0 0 .48-.201.658.658 0 0 0 .201-.48.667.667 0 0 0-.2-.48.658.658 0 0 0-.48-.206z" />
          </svg>
        ),
      },
      {
        code: "Data",
        title: "Python FastAPI",
        detail: "ETL pipelines & AI service APIs",
        usedIn: "Analytics · AI",
        icon: <Zap className="w-8 h-8 text-[#0284c7]" />,
      },
    ],
  },
  {
    id: "mobile",
    num: "03",
    label: "Mobile Apps",
    shortTag: "iOS & Android",
    folderTitle: "Mobile Apps",
    folderSubtitle: "iOS, Android & Offline Sync",
    folderLine: "Suffix IT · Stack 03",
    wordmark: "Mobile",
    tint: "#0ea5e9",
    coverFrom: "rgba(0, 114, 188, 0.92)",
    coverTo: "rgba(6, 182, 212, 0.88)",
    summary:
      "Offline-first field force, attendance, retail POS, and consumer mobile applications.",
    coverIcon: <Smartphone className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "Hybrid",
        title: "Flutter",
        detail: "60fps iOS & Android from one codebase",
        usedIn: "FFMS · HCM",
        icon: (
          <img
            src="/assets/Tech-we-use/Flutter Logo - Colored - 833x1024 - zonalogo.com.png"
            alt="Flutter"
            className="w-8 h-8 object-contain"
          />
        ),
      },
      {
        code: "Android",
        title: "Kotlin Native",
        detail: "POS printers, scanners & GPS sync",
        usedIn: "POS · Field",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#3DDC84]">
            <path d="M17.523 15.341c-.551 0-.999-.448-.999-1s.448-1 .999-1c.551 0 .999.448.999 1 0 .552-.448 1-.999 1m-11.046 0c-.551 0-.999-.448-.999-1s.448-1 .999-1c.551 0 .999.448.999 1 0 .552-.448 1-.999 1m11.405-6.02l1.997-3.46a.416.416 0 0 0-.152-.568.416.416 0 0 0-.568.152l-2.022 3.503C15.59 8.411 13.853 8.083 12 8.083s-3.59.328-5.137.867L4.841 5.447a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.568l1.997 3.46C2.689 11.187.343 14.659 0 18.761h24c-.343-4.102-2.689-7.574-6.119-9.44" />
          </svg>
        ),
      },
      {
        code: "Apple",
        title: "iOS Swift",
        detail: "Executive dashboards & FaceID",
        usedIn: "iPhone · iPad",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-slate-900">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.88c.66-.8 1.11-1.92.99-3.04-.96.04-2.12.64-2.8 1.44-.59.69-1.11 1.83-.97 2.92 1.07.08 2.16-.54 2.78-1.32z" />
          </svg>
        ),
      },
      {
        code: "Offline",
        title: "SQLite Sync",
        detail: "Zero-signal field order queueing",
        usedIn: "Offline Apps",
        icon: <Layers className="w-8 h-8 text-[#0072bc]" />,
      },
    ],
  },
  {
    id: "database",
    num: "04",
    label: "Database & Cache",
    shortTag: "SQL & Cache",
    folderTitle: "Database & Cache",
    folderSubtitle: "Ledgers & Real-Time Storage",
    folderLine: "Suffix IT · Stack 04",
    wordmark: "Data",
    tint: "#2563eb",
    coverFrom: "rgba(29, 78, 216, 0.92)",
    coverTo: "rgba(56, 189, 248, 0.88)",
    summary:
      "ACID-compliant financial ledgers, high-speed queries, and real-time telemetry caching.",
    coverIcon: <Database className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "SQL",
        title: "PostgreSQL",
        detail: "Multi-branch ERP & audit ledgers",
        usedIn: "ERP · Billing",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#4169E1]">
            <path d="M23.559 14.723a.527.527 0 0 0-.056-.119c-.139-.263-.477-.342-1.007-.232-1.653.341-2.294.131-2.526-.019 1.342-2.048 2.445-4.522 3.041-6.83.271-1.05.798-3.523.122-4.731a1.564 1.564 0 0 0-.15-.235C21.693.909 19.801.025 17.51 0c-1.495-.016-2.77.346-3.116.48a9.45 9.45 0 0 0-.516-.082 8.044 8.044 0 0 0-1.311-.128c-1.183-.018-2.204.264-3.05.84-.858-.32-4.79-1.644-7.222.08C.936 2.152.309 3.873.43 6.304c.041.818.507 3.334 1.242 5.744.46 1.506.939 2.702 1.434 3.582.553.994 1.126 1.593 1.714 1.79.447.148 1.133.143 1.858-.729.801-.963 1.59-1.826 1.945-2.207.435.236.906.363 1.39.378.007 0 .007.004.007.004-.088.106-.174.208-.254.305-.339.43-.41.52-1.5.745-.31.064-1.135.234-1.147.811a.576.576 0 0 0 .092.327c.227.423.922.61 1.015.633 1.335.334 2.505.092 3.372-.678-.017 2.23.077 4.417.345 5.087.221.553.762 1.905 2.47 1.905.25 0 .526-.03.829-.095 1.782-.382 2.556-1.17 2.855-2.906.15-.87.402-2.875.539-4.1.017-.07.036-.121.057-.137.001 0 .07-.047.427.03a.367.367 0 0 0 .045.008l.254.022c.846.038 1.911-.143 2.53-.431.645-.299 1.806-1.032 1.596-1.67z" />
          </svg>
        ),
      },
      {
        code: "Web DB",
        title: "MySQL",
        detail: "E-commerce & high-uptime portals",
        usedIn: "Web · CRM",
        icon: (
          <img
            src="/assets/Tech-we-use/MySQL-Logo.wine.png"
            alt="MySQL"
            className="w-9 h-9 object-contain"
          />
        ),
      },
      {
        code: "Cache",
        title: "Redis",
        detail: "Sub-50ms sessions & job queues",
        usedIn: "OTP · Queue",
        icon: <Flame className="w-8 h-8 text-[#dc2626]" />,
      },
      {
        code: "Logs",
        title: "Time-Series",
        detail: "Millions of IoT & CDR records",
        usedIn: "IoT · ICX",
        icon: <Database className="w-8 h-8 text-[#0d9488]" />,
      },
    ],
  },
  {
    id: "cloud",
    num: "05",
    label: "Cloud & DevOps",
    shortTag: "99.98% SLA",
    folderTitle: "Cloud & DevOps",
    folderSubtitle: "Hosting, CI/CD & Security",
    folderLine: "Suffix IT · Stack 05",
    wordmark: "Cloud",
    tint: "#0072bc",
    coverFrom: "rgba(0, 90, 150, 0.92)",
    coverTo: "rgba(56, 189, 248, 0.88)",
    summary:
      "Zero-downtime deployments, containerized scaling, and ISO 27001 security.",
    coverIcon: <Cloud className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "Cloud",
        title: "AWS Multi-AZ",
        detail: "Auto-scaling & S3 disaster backups",
        usedIn: "99.98% SLA",
        icon: (
          <img
            src="/assets/Tech-we-use/Amazon_Web_Services-Logo.wine.png"
            alt="AWS"
            className="w-9 h-9 object-contain"
          />
        ),
      },
      {
        code: "Containers",
        title: "Docker",
        detail: "Consistent dev-to-prod containers",
        usedIn: "Microservices",
        icon: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#2496ED]">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
          </svg>
        ),
      },
      {
        code: "Release",
        title: "CI/CD Pipelines",
        detail: "Automated QA & zero-downtime deploy",
        usedIn: "GitHub Actions",
        icon: <GitBranch className="w-8 h-8 text-[#7c3aed]" />,
      },
      {
        code: "Security",
        title: "Zero-Trust WAF",
        detail: "DDoS protection & firewall rules",
        usedIn: "Fortinet · Sophos",
        icon: <ShieldCheck className="w-8 h-8 text-[#059669]" />,
      },
    ],
  },
  {
    id: "iot-ai",
    num: "06",
    label: "IoT, Telecom & AI",
    shortTag: "Sensors & AI",
    folderTitle: "IoT, Telecom & AI",
    folderSubtitle: "Sensors, Voice & Applied AI",
    folderLine: "Suffix IT · Stack 06",
    wordmark: "IoT · AI",
    tint: "#0891b2",
    coverFrom: "rgba(14, 116, 144, 0.92)",
    coverTo: "rgba(34, 211, 238, 0.88)",
    summary:
      "Industrial hardware telemetry, omnichannel voice/SIP, and intelligent AI workflows.",
    coverIcon: <Cpu className="h-4 w-4 sm:h-5 sm:w-5" />,
    sheets: [
      {
        code: "IoT",
        title: "MQTT & Modbus",
        detail: "Real-time substation & grid sensors",
        usedIn: "Energy Monitor",
        icon: <Cpu className="w-8 h-8 text-[#0072bc]" />,
      },
      {
        code: "Voice",
        title: "WebRTC & SIP",
        detail: "Omnichannel call center & video",
        usedIn: "Call Center",
        icon: <Radio className="w-8 h-8 text-[#0891b2]" />,
      },
      {
        code: "SMS",
        title: "Direct SMPP",
        detail: "Sub-second OTP & bulk alerts",
        usedIn: "Bulk SMS",
        icon: <Zap className="w-8 h-8 text-[#059669]" />,
      },
      {
        code: "AI",
        title: "LLM Pipelines",
        detail: "Smart support & anomaly alerts",
        usedIn: "AI Automation",
        icon: <Bot className="w-8 h-8 text-[#6366f1]" />,
      },
    ],
  },
];

export default function Tech() {
  const [activeTab, setActiveTab] = useState<TechCategoryId | null>("frontend");
  const [queueIds, setQueueIds] = useState<TechCategoryId[]>([
    "backend",
    "mobile",
    "database",
    "cloud",
    "iot-ai",
  ]);
  const [isClosing, setIsClosing] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const shelfCategories = queueIds
    .map((id) => techCategories.find((cat) => cat.id === id))
    .filter((cat): cat is TechCategory => Boolean(cat));
  const currentCategory =
    techCategories.find((cat) => cat.id === activeTab) || null;

  const switchToDiary = React.useCallback(
    (nextId: TechCategoryId | null) => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }

      if (activeTab === nextId) return;

      const applyQueueRotation = (prevTab: TechCategoryId | null, targetId: TechCategoryId | null) => {
        setQueueIds((prev) => {
          const filtered = targetId ? prev.filter((id) => id !== targetId) : [...prev];
          if (prevTab && !filtered.includes(prevTab)) {
            return [...filtered, prevTab];
          }
          return filtered;
        });
        setActiveTab(targetId);
      };

      if (activeTab !== null) {
        // First physically close the open diary (sheets in -> cover shut -> clip on)
        setIsClosing(true);
        closeTimerRef.current = window.setTimeout(() => {
          applyQueueRotation(activeTab, nextId);
          setIsClosing(false);
          closeTimerRef.current = null;
        }, 780);
      } else {
        setIsClosing(false);
        applyQueueRotation(null, nextId);
      }
    },
    [activeTab]
  );

  // Clean up pending close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // Automatically advance to the front diary in the queue every 2.8 seconds
  useEffect(() => {
    if (isClosing) return;
    const timer = window.setTimeout(() => {
      const nextId = queueIds[0] ?? techCategories[0].id;
      switchToDiary(nextId);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [activeTab, queueIds, isClosing, switchToDiary]);

  const handleDiaryClick = (id: TechCategoryId) => {
    switchToDiary(id);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setTimeout(() => {
        stageRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 120);
    }
  };

  return (
    <section
      className="tech-section sec-trans-section py-12 md:py-16 bg-gradient-to-b from-white via-[#f4f9ff] to-white"
      id="tech"
    >
      <div className="w max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-7 md:mb-9">
          <SectionHeader eyebrow="Technology stack">
            Built on <em>proven</em> technology
          </SectionHeader>
          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            Click any closed diary below to bring it down and unfold its technology stack.
          </p>
        </div>

        <LayoutGroup>
          {/* Closed Diaries Shelf: remaining diaries smoothly rearrange with justify-around */}
          <motion.div
            layout
            className="flex flex-wrap justify-around items-center gap-4 sm:gap-6 py-3 [perspective:1200px]"
            role="tablist"
            aria-label="Technology Stack Diaries"
          >
            {shelfCategories.map((cat) => (
              <motion.button
                key={cat.id}
                layout="position"
                initial={{ opacity: 0, x: 36, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                whileHover={{ y: -8, rotateY: -6, rotateX: 3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  layout: { type: "spring", stiffness: 220, damping: 24 },
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                  mass: 0.9,
                }}
                type="button"
                role="tab"
                aria-selected={false}
                onClick={() => handleDiaryClick(cat.id)}
                className="group relative w-[126px] sm:w-[142px] lg:w-[152px] aspect-[3/4] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc] rounded-xl [transform-style:preserve-3d]"
              >
                {/* Ground Table Shadow */}
                <div
                  className="pointer-events-none absolute -bottom-3 inset-x-3 h-4 rounded-full bg-[#005a96]/25 blur-md transition-all duration-300 group-hover:bg-[#005a96]/35 group-hover:blur-lg"
                  aria-hidden="true"
                />

                {/* 3 Stacked Peeking Paper Pages */}
                <div
                  className="pointer-events-none absolute -top-1.5 right-1.5 bottom-1.5 left-3 rounded-[2px_6px_6px_2px] bg-[#f8fbff] border border-sky-200/80 shadow-xs rotate-[-2.2deg] transition-transform duration-300 group-hover:-translate-y-1.5"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-1 right-1 bottom-1 left-2.5 rounded-[2px_6px_6px_2px] bg-white border border-sky-200/80 shadow-xs rotate-[1.4deg] transition-transform duration-300 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-0.5 right-0.5 bottom-0.5 left-2 rounded-[2px_6px_6px_2px] bg-gradient-to-b from-white to-sky-50 border border-sky-200/90 shadow-xs rotate-[-0.4deg] transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />

                {/* Frosted Plastic Diary Cover */}
                <div
                  className="relative h-full w-full rounded-[3px_12px_12px_3px] overflow-hidden p-3 pl-5 flex flex-col justify-between text-white border border-sky-200/60 shadow-[0_18px_36px_-12px_rgba(0,90,160,0.45),inset_0_0_28px_rgba(255,255,255,0.14)] backdrop-blur-md"
                  style={{
                    background: `linear-gradient(155deg, ${cat.coverFrom} 0%, ${cat.coverTo} 100%)`,
                  }}
                >
                  {/* Ribbed Frosted Metallic Spine */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-[8.5%] border-r border-white/40"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.75) 35%, rgba(240,249,255,0.85) 55%, rgba(125,211,252,0.45) 100%)",
                      boxShadow: "inset 1px 0 0 rgba(255,255,255,0.9), 2px 0 8px rgba(0,40,90,0.18)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Subtle Embossed Inner Frame */}
                  <div
                    className="pointer-events-none absolute inset-y-2.5 right-2 left-[12%] rounded-[7px] border border-white/20"
                    aria-hidden="true"
                  />

                  {/* Sweeping Light Sheen on Hover */}
                  <div
                    className="pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                    aria-hidden="true"
                  />

                  {/* Ambient Top-Left Glow */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_35%_20%,rgba(255,255,255,0.28),transparent_70%)]"
                    aria-hidden="true"
                  />

                  {/* Realistic Paperclip SVG (Top Left) */}
                  <svg
                    viewBox="0 0 24 94"
                    className="pointer-events-none absolute -top-2 left-3 w-3 h-10 drop-shadow-sm"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 26V72a4.5 4.5 0 0 0 9 0V12a8 8 0 0 0-16 0V80a10 10 0 0 0 20 0V30"
                      fill="none"
                      stroke="#f0f9ff"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Realistic Binder Clip SVG (Right Edge) */}
                  <svg
                    viewBox="0 0 120 64"
                    className="pointer-events-none absolute -right-1 top-[42%] w-8 h-4.5 drop-shadow-md transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path
                      d="M80 15C60 19 46 27 31 23.5a9 9 0 1 0 0 17C46 37 60 45 80 49"
                      fill="none"
                      stroke="#e2f1fa"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z" fill="#0f172a" />
                    <rect x="85" y="5" width="7" height="54" fill="rgba(255,255,255,0.22)" />
                    <path d="M76 5v54" stroke="#475569" strokeWidth="1.6" />
                  </svg>

                  {/* Top Row: Icon Medallion + Stack Number */}
                  <div className="relative z-10 flex items-center justify-between pt-2.5 pr-1">
                    <span className="flex size-8 sm:size-9 items-center justify-center rounded-xl bg-white/22 border border-white/40 backdrop-blur-xs shadow-sm transition-transform duration-300 group-hover:scale-110">
                      {cat.coverIcon}
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-mono font-bold tracking-widest text-white border border-white/25">
                      {cat.num}
                    </span>
                  </div>

                  {/* Middle Cover Typography */}
                  <div className="relative z-10 pr-3.5">
                    <div className="text-[8.5px] font-bold uppercase tracking-[0.22em] text-sky-100/85 mb-0.5">
                      Stack {cat.num}
                    </div>
                    <div className="text-xs sm:text-[13px] font-extrabold uppercase tracking-wider leading-tight text-white drop-shadow-xs">
                      {cat.label}
                    </div>
                    <div className="mt-1 text-[10px] font-medium text-sky-100/90">
                      {cat.shortTag}
                    </div>
                  </div>

                  {/* Bottom Wordmark + 4-Sheet Dot Indicator */}
                  <div className="relative z-10 flex items-center justify-between border-t border-white/25 pt-1.5 pr-1">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="size-1.5 rounded-full bg-white/90" />
                      <span className="size-1.5 rounded-full bg-white/65" />
                      <span className="size-1.5 rounded-full bg-white/45" />
                      <span className="size-1.5 rounded-full bg-white/30" />
                    </div>
                    <span className="font-black italic tracking-normal text-[10px] text-white/95">
                      {cat.wordmark}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Active Diary Stage Below: Slides Down & Unfolds Cinematically with NO boxy background */}
          <div ref={stageRef} className="mt-8 relative [perspective:1600px]">
            {currentCategory && (
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: -26, scale: 0.95 }}
                animate={{
                  opacity: isClosing ? 0.85 : 1,
                  y: isClosing ? -14 : 0,
                  scale: isClosing ? 0.97 : 1,
                }}
                transition={{ type: "spring", stiffness: 250, damping: 26, mass: 0.9 }}
                className="relative flex flex-col items-center"
              >
                {/* Sleek Floating Info Pill Above the Open Diary */}
                <div className="mb-2 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0072bc]/18 px-4 py-1.5 shadow-[0_8px_24px_-8px_rgba(0,114,188,0.18)] text-xs">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#004e89] to-[#0072bc] text-white shadow-xs">
                    {currentCategory.coverIcon}
                  </span>
                  <span className="font-extrabold text-[#061c32]">
                    {currentCategory.label}
                  </span>
                  <span className="hidden sm:inline text-slate-300">|</span>
                  <span className="hidden sm:inline text-slate-600 max-w-md truncate">
                    {currentCategory.summary}
                  </span>
                  <button
                    type="button"
                    onClick={() => switchToDiary(null)}
                    className="ml-1 shrink-0 rounded-full border border-[#0072bc]/20 bg-[#f0f7fe] hover:bg-[#0072bc] text-[#0072bc] hover:text-white px-2.5 py-0.5 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    Return ↑
                  </button>
                </div>

                {/* Realistic Soft Studio Table Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[78%] max-w-[680px] h-10 rounded-full bg-[#061c32]/12 blur-2xl"
                />

                <div className="w-full">
                  <FrostedFolderLookbook
                    theme="light"
                    title={currentCategory.folderTitle}
                    subtitle={currentCategory.folderSubtitle}
                    line={currentCategory.folderLine}
                    footer="Suffix IT Stack"
                    wordmark={currentCategory.wordmark}
                    coverIcon={currentCategory.coverIcon}
                    sheets={currentCategory.sheets}
                    openLabel="Unfold diary"
                    closeLabel="Return diary to shelf"
                    tint={currentCategory.tint}
                    paper="#ffffff"
                    background="transparent"
                    defaultOpen={false}
                    autoOpenDelay={160}
                    forceOpen={isClosing ? false : undefined}
                    onOpenChange={(isOpen) => {
                      if (!isOpen && !isClosing) {
                        switchToDiary(null);
                      }
                    }}
                    height="clamp(400px, 55vh, 500px)"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "automating-nbr-vat-and-erp-accounting-in-bangladesh",
    title: "Automating NBR VAT & Multi-Branch ERP Accounting for Growing Enterprises",
    category: "Enterprise ERP",
    date: "November 2026",
    readTime: "5 min read",
    author: "Engr. Tanvir Morshed",
    authorRole: "Principal Systems Architect",
    excerpt:
      "How unified general ledger automation eliminates month-end spreadsheet reconciliation and keeps multi-warehouse operations compliant.",
    image: "/assets/products/flagship-erp.jpg",
    sections: [
      {
        heading: "Why Manual Reconciliation Breaks at Scale",
        body: "When an enterprise grows beyond two warehouses or multiple retail branches, disconnected spreadsheets create silent inventory drift and delayed financial closing. Real-time ledger posting ensures every purchase order, stock transfer, and sales invoice updates the general ledger immediately.",
      },
      {
        heading: "Built-In Statutory Compliance",
        body: "With automated VAT mushak generation, configurable tax slabs, and role-based approval chains, finance teams spend less time auditing manual entries and more time analyzing margin performance across branches.",
      },
    ],
  },
  {
    slug: "offline-first-field-force-gps-telemetry-architecture",
    title: "Designing Offline-First Field Force Apps for Low-Connectivity Regions",
    category: "Field Operations",
    date: "November 2026",
    readTime: "4 min read",
    author: "Nusrat Jahan",
    authorRole: "Mobile Engineering Lead",
    excerpt:
      "Inside our SQLite local-queue sync engine that keeps sales orders, outlet check-ins, and GPS routes reliable even without mobile data.",
    image: "/assets/products/flagship-field-force.jpg",
    sections: [
      {
        heading: "Zero Lost Orders in Rural & Indoor Zones",
        body: "Field sales representatives frequently visit markets with unstable 3G/4G coverage. Our mobile architecture persists every order, visit photo, and geofenced check-in locally first, then synchronizes idempotently as soon as connectivity returns.",
      },
      {
        heading: "Battery-Friendly Telemetry",
        body: "By batching location pings and adapting polling intervals based on movement state, field teams get full-shift battery life while operations managers retain accurate route visibility.",
      },
    ],
  },
  {
    slug: "real-time-industrial-iot-transformer-and-energy-monitoring",
    title: "Preventing Factory Downtime with Real-Time Transformer & Energy Telemetry",
    category: "Industrial IoT",
    date: "October 2026",
    readTime: "6 min read",
    author: "Suffix IoT Lab",
    authorRole: "Industrial Telemetry Team",
    excerpt:
      "How continuous Modbus/MQTT monitoring catches thermal drift, phase imbalance, and power factor penalties before equipment fails.",
    image: "/assets/products/card-transformer-monitoring.jpg",
    sections: [
      {
        heading: "From Reactive Repairs to Predictive Alerts",
        body: "Waiting for a breaker trip or transformer fault costs factories hours of lost production. Continuous polling of voltage, harmonic distortion, and oil temperature detects abnormal drift hours or days in advance.",
      },
      {
        heading: "ISO 50001 Ready Audit Trails",
        body: "Automated shift-wise energy reports and instant SMS/dashboard alerts empower plant engineers to balance feeder loads and cut peak demand charges.",
      },
    ],
  },
  {
    slug: "omnichannel-call-center-and-direct-smpp-messaging",
    title: "Scaling Omnichannel Support: WebRTC Voice Queues & Direct SMPP OTPs",
    category: "Telecom & Cloud",
    date: "October 2026",
    readTime: "4 min read",
    author: "Suffix Cloud Engineering",
    authorRole: "Telecom Infrastructure Team",
    excerpt:
      "Combining SIP/WebRTC call routing, CRM screen-pops, and high-throughput transactional SMS for sub-second customer responsiveness.",
    image: "/assets/products/hero-sms-meeting-portrait.jpg",
    sections: [
      {
        heading: "Unified Context for Every Agent",
        body: "When a customer calls, instant CRM screen-pops surface past tickets, order history, and SLA tier before the agent says hello—cutting average handle time and boosting first-call resolution.",
      },
      {
        heading: "Sub-Second OTP Delivery",
        body: "Direct operator SMPP binds paired with automatic fallback routing ensure critical authentication OTPs and banking alerts arrive reliably under peak load.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

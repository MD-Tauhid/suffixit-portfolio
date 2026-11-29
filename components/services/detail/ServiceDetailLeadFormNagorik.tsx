"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  CheckCircle2,
  Send,
  ShieldCheck,
  Clock,
  Lock,
  User,
  Building2,
  Mail,
  Phone,
  FileText,
  Check,
} from "lucide-react";

export default function ServiceDetailLeadFormNagorik({
  serviceName,
}: {
  serviceName: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    details: "",
  });

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const formY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [30, 0, -20]);
  const formScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.96, 1, 0.98]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="lead-form"
      ref={sectionRef}
      className="relative !py-20 md:!py-28 bg-gradient-to-b from-[#f8fcff] via-[#f0f7fe] to-[#f8fcff] text-[#0f172a] overflow-hidden scroll-mt-12 border-b border-sky-100"
    >
      <div id="consultation-form" className="absolute -top-12 opacity-0 pointer-events-none" />

      {/* Radiant ambient atmospheric lights */}
      <div
        className="pointer-events-none absolute -top-40 right-10 size-[650px] rounded-full bg-gradient-to-br from-sky-200/35 via-blue-100/20 to-transparent blur-[140px] -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-10 size-[550px] rounded-full bg-gradient-to-tr from-sky-100/50 via-[#0072bc]/5 to-transparent blur-[130px] -z-10"
        aria-hidden="true"
      />

      {/* Subtle modern dot-grid background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] -z-10"
        style={{
          backgroundImage: "radial-gradient(#0072bc 0.75px, transparent 0.75px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 items-center">
          {/* Left Column: Premium Value Proposition & Corporate Trust */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-sky-200/90 px-3.5 py-1.5 text-xs font-bold text-[#0072bc] mb-5 shadow-xs backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#0072bc] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#0072bc]" />
              </span>
              <span>Enterprise Solutions Advisory</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0f172a] tracking-tight leading-[1.14]">
              Have an Idea?
              <br />
              <span className="bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#0ea5e9] bg-clip-text text-transparent">
                Let&apos;s Engineer It Right.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed max-w-lg">
              Direct access to Suffix IT enterprise architects and systems engineers. We analyze your tech stack, system bottlenecks, and delivery timeline to build an executable technical roadmap.
            </p>

            {/* Value Highlights */}
            <div className="mt-7 space-y-3 max-w-lg">
              {[
                {
                  title: "Tailored Architecture & Tech Stack Scoping",
                  desc: "Comprehensive engineering roadmap tailored to your existing data infrastructure and scaling targets.",
                },
                {
                  title: "End-to-End Delivery & SLA Ownership",
                  desc: "Direct principal oversight with transparent sprint milestones, clear deliverables, and high-availability guarantees.",
                },
                {
                  title: "Enterprise Grade Scalability & Compliance",
                  desc: "Battle-tested production standards adhering to industry security protocols and high-throughput architectures.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-3.5 p-3 rounded-2xl bg-white/80 hover:bg-white border border-sky-100/90 hover:border-sky-200 shadow-2xs hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#f0f7fe] text-[#0072bc] group-hover:bg-[#0072bc] group-hover:text-white transition-colors mt-0.5">
                    <CheckCircle2 size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#0f172a]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-0.5 font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Corporate Enterprise Desk Trust Card (No Personal Names) */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-sky-100/90 bg-white/95 backdrop-blur-md p-4 sm:p-4.5 max-w-lg shadow-[0_12px_32px_-10px_rgba(0,114,188,0.08)]">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0072bc] to-[#0ea5e9] text-white shadow-md shadow-[#0072bc]/25">
                <ShieldCheck size={24} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-extrabold text-[#0f172a]">
                    Suffix IT Solutions Desk
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200/60">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Senior Led
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-[#0072bc] font-semibold">
                  solutions@suffixit.com • Corporate HQ, Dhaka
                </div>
                <div className="mt-1 flex items-center gap-2.5 text-[11px] text-slate-400 font-medium flex-wrap">
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-[#0072bc]" />
                    Review within 24 business hours
                  </span>
                  <span>•</span>
                  <span>Strict NDA Protected</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Converting Enterprise Lead Capture Form */}
          <motion.div
            style={{ y: formY, scale: formScale }}
            initial={{ opacity: 0, x: 70, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[28px] sm:rounded-[32px] bg-white p-6 sm:p-9 text-slate-900 border border-sky-100 shadow-[0_25px_65px_-15px_rgba(0,114,188,0.14)] relative overflow-hidden will-change-transform"
          >
            {/* Top Glowing Gradient Accent Ribbon */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#38bdf8]" />

            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
                  <Check size={34} strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Technical Consultation Requested!</h3>
                <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you! Our Senior Solutions Architecture team will review your {serviceName} specifications and connect within 24 business hours.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 border border-slate-200/80">
                  <ShieldCheck size={14} className="text-[#0072bc]" />
                  <span>Confirmation logged to solutions@suffixit.com</span>
                </div>
              </div>
            ) : (
              <div>
                {/* Form Card Header */}
                <div className="mb-6 pb-4 border-b border-slate-100">
                  <h3 className="text-xl sm:text-2xl font-black text-[#0f172a] tracking-tight">
                    Request a Technical Strategy Session
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the form below to receive a customized technical roadmap for {serviceName}.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <User size={13} className="text-[#0072bc]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Tanvir Ahmed"
                      className="w-full rounded-xl border border-slate-200/90 bg-[#f8fbff] px-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0072bc] focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Building2 size={13} className="text-[#0072bc]" />
                      <span>Company Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Apex Holdings Ltd."
                      className="w-full rounded-xl border border-slate-200/90 bg-[#f8fbff] px-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0072bc] focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Email & Phone Dual Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <Mail size={13} className="text-[#0072bc]" />
                        <span>Business Email *</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-slate-200/90 bg-[#f8fbff] px-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0072bc] focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <Phone size={13} className="text-[#0072bc]" />
                        <span>Phone / WhatsApp *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1711-XXXXXX"
                        className="w-full rounded-xl border border-slate-200/90 bg-[#f8fbff] px-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0072bc] focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Project Scope & Requirements */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <FileText size={13} className="text-[#0072bc]" />
                      <span>Project Scope &amp; Architecture Needs</span>
                    </label>
                    <textarea
                      rows={3}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder={`Tell us about your ${serviceName} timeline, system scale, or existing stack...`}
                      className="w-full rounded-xl border border-slate-200/90 bg-[#f8fbff] px-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0072bc] focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full group mt-3 flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#0ea5e9] hover:from-[#005a96] hover:to-[#0284c7] py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-[#0072bc]/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                  >
                    <span>Request Technical Strategy Session</span>
                    <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* Privacy & Guarantee note */}
                  <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-400 font-medium">
                    <Lock size={12} className="text-[#0072bc]" />
                    <span>100% Confidential • Non-Disclosure Protected • No Spam</span>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

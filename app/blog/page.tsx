import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calendar, Clock, Sparkles } from "lucide-react";
import ServiceShell, { ServiceCTA, serviceContainer } from "@/components/services/ServiceShell";
import { blogPosts } from "@/lib/blog";
import { servicePalette } from "@/lib/service-palette";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights | Suffix IT Limited",
  description:
    "Technical articles, architecture notes, and product insights from Suffix IT on ERP, Field Force, Industrial IoT, Cloud, and Telecom systems.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <ServiceShell>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-[#0072bc]/10 !pt-16 !pb-10 md:!pt-24 md:!pb-16"
        style={{ backgroundColor: servicePalette.blue }}
      >
        <div className={serviceContainer}>
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/15 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0072bc] shadow-xs">
              <Sparkles size={13} />
              <span>Suffix IT Journal</span>
            </div>
            <h1 className="text-[32px] sm:text-5xl font-black tracking-tight text-[#062b43] leading-[1.1]">
              Engineering insights &amp;{" "}
              <span className="font-serif italic font-normal text-[#0072bc]">
                field notes
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#17162a]/75 leading-relaxed">
              Practical lessons from building enterprise ERP, offline-first mobile apps, industrial IoT telemetry, and telecom infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Featured + Grid */}
      <section className="py-12 md:py-16 bg-[#f8fbfe]">
        <div className={serviceContainer}>
          {/* Featured Post */}
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="group mb-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/40 hover:shadow-xl"
            >
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-slate-900 overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-3">
                    <span className="rounded-full bg-sky-50 border border-sky-200/80 px-3 py-1 text-[11px] font-bold text-[#0072bc]">
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={13} /> {featured.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} /> {featured.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight group-hover:text-[#0072bc] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{featured.author}</div>
                    <div className="text-[11px] text-slate-500">{featured.authorRole}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0072bc]">
                    Read article <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Remaining Articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/40 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 mb-2.5">
                      <span className="rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 font-bold text-[#0072bc]">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#0072bc] transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0072bc]">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1">
                    Read more <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ServiceCTA title="Want to discuss architecture or a custom software project?" />
    </ServiceShell>
  );
}

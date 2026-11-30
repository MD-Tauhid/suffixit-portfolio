import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import ServiceShell, { ServiceCTA, serviceContainer } from "@/components/services/ServiceShell";
import { blogPosts, getBlogPost } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Suffix IT Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <ServiceShell>
      <article className="py-12 md:py-20 bg-gradient-to-b from-[#f4f9ff] via-white to-white">
        <div className={serviceContainer}>
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0072bc] hover:underline mb-6"
            >
              <ArrowLeft size={14} />
              <span>Back to all articles</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-3">
              <span className="rounded-full bg-sky-50 border border-sky-200/80 px-3 py-1 text-[11px] font-bold text-[#0072bc]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar size={13} /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} /> {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-900 leading-[1.15]">
              {post.title}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-5 flex items-center gap-3 pb-6 border-b border-slate-200/80">
              <div>
                <div className="text-xs font-bold text-slate-900">{post.author}</div>
                <div className="text-[11px] text-slate-500">{post.authorRole}</div>
              </div>
            </div>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-sm">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="mt-8 space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2.5">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>

      <ServiceCTA title="Ready to put these architectures to work for your business?" />
    </ServiceShell>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, CheckCircle2, Clock, ShieldCheck, User } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { articles, getArticle } from "@/lib/articles";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.excerpt,
      publishedTime: a.date,
      modifiedTime: a.reviewed,
      authors: ["Dr. Pritesh Junagade"],
      images: [{ url: a.image, alt: a.imageAlt }],
    },
  };
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    image: a.image,
    datePublished: a.date,
    dateModified: a.reviewed,
    author: { "@type": "Person", name: "Dr. Pritesh Junagade", jobTitle: "Haematologist" },
    publisher: { "@type": "Organization", name: "Dr. Pritesh Junagade" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article>
        {/* Article header */}
        <header className="hero-rays relative overflow-hidden border-b border-line/70 bg-cloud">
          <div className="container-x relative pb-12 pt-8 sm:pb-14 lg:pt-10">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: a.title }]} />
            <div className="mx-auto mt-9 max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full bg-brand-soft px-4 py-1.5 font-display text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-brand">
                {a.category}
              </span>
              <h1 className="mt-5 font-display text-[clamp(2.05rem,4.8vw,3.3rem)] font-extrabold leading-[1.1] text-ink">
                {a.title}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{a.excerpt}</p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-muted">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4 text-brand" />
                  Dr. Pritesh Junagade
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-brand" />
                  Medically reviewed {formatDate(a.reviewed)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand" />
                  {a.readTime}
                </span>
              </div>
            </div>

            <Reveal className="mx-auto mt-10 max-w-4xl" delay={0.1}>
              <div className="img-zoom relative aspect-[16/9] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-[0_36px_70px_-42px_rgba(16,24,40,0.55)]">
                <Image src={a.image} alt={a.imageAlt} fill priority sizes="(min-width: 1024px) 900px, 94vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </header>

        {/* Article body */}
        <section className="section-pad bg-white">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <div className="space-y-10">
                {a.sections.map((section) => (
                  <Reveal key={section.heading}>
                    <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.75rem)] font-extrabold leading-snug text-ink">
                      {section.heading}
                    </h2>
                    <div className="prose-brand mt-4 text-[16px]">
                      {section.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-5 grid gap-3 rounded-3xl border border-line bg-cloud p-5 sm:p-6">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/85">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                ))}
              </div>

              {/* Key takeaways */}
              <Reveal className="mt-12">
                <div className="relative overflow-hidden rounded-[2rem] border border-brand/15 bg-brand-soft p-6 sm:p-8">
                  <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -right-3 -top-3 h-32 w-32 opacity-50" />
                  <span className="eyebrow relative">Key takeaways</span>
                  <ul className="relative mt-5 space-y-3.5">
                    {a.takeaways.map((t) => (
                      <li key={t} className="flex items-start gap-3 text-[15.5px] font-medium leading-relaxed text-ink">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* FAQs */}
              <div className="mt-12">
                <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.75rem)] font-extrabold text-ink">
                  Frequently asked questions
                </h2>
                <div className="mt-5">
                  <Accordion items={a.faqs} />
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mt-10 flex items-start gap-3.5 rounded-2xl border border-line bg-cloud px-5 py-4 text-[13.5px] leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <p>
                  <span className="font-semibold text-ink">Medical disclaimer:</span> this article is
                  for general education and does not replace medical advice. Always consult a
                  qualified doctor about your own situation. In an emergency, go to the nearest
                  hospital.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <Link href="/blog" className="link-arrow">
                  <ArrowLeft className="h-4 w-4" />
                  Back to all articles
                </Link>
                <Link href="/appointment" className="btn-primary">
                  <CalendarCheck className="h-4 w-4" />
                  Book an Appointment
                </Link>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* Related reading */}
      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            eyebrow="Keep reading"
            title="Related articles."
            description="More plain-language guidance from Dr. Junagade's team."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <ArticleCard key={r.slug} article={r} />
            ))}
          </div>
          <Reveal className="mt-8">
            <Link href="/blog" className="link-arrow">
              <BookOpen className="h-4 w-4" />
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}

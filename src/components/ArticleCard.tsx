import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-[0_28px_50px_-30px_rgba(194,45,45,0.4)]"
    >
      <div className="img-zoom relative aspect-[16/10] w-full bg-cloud">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 font-display text-[11.5px] font-bold uppercase tracking-wider text-brand shadow-sm backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-[12.5px] font-medium text-muted">
          <Clock className="h-3.5 w-3.5 text-brand" />
          {article.readTime}
        </div>
        <h3 className="mt-3 font-display text-[1.15rem] font-extrabold leading-snug text-ink transition-colors group-hover:text-brand">
          {article.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-muted">{article.excerpt}</p>
        <span className="link-arrow mt-5">
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";

import { Strokes } from "@/components/brand";
import type { Article } from "@/content/news";
import { dayOf, plainDate } from "@/lib/dates";

/** The article's photo, or its lettering (a score, a number) on the shirt pattern. */
export function ArticlePicture({ article, sizes, large = false }: { article: Article; sizes: string; large?: boolean }) {
  if (article.image) {
    return (
      <Image
        src={article.image.src}
        alt={article.image.alt}
        fill
        sizes={sizes}
        className={`object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none ${article.image.height > article.image.width ? "object-[50%_12%]" : ""}`}
      />
    );
  }
  return (
    <span aria-hidden className="absolute inset-0 isolate grid place-items-center overflow-hidden bg-royal text-white">
      <Strokes />
      <span className={`poster outlined ${large ? "text-[9rem] md:text-[14rem]" : "text-5xl sm:text-7xl"}`}>{article.lettering}</span>
    </span>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="font-semibold text-quiet">
      <span className="text-leaf">{article.category}</span>, <time dateTime={article.date}>{plainDate(dayOf(article.date))}</time>
    </p>
  );
}

export function LeadArticle({ article }: { article: Article }) {
  return (
    <article className="group relative">
      <div className="relative aspect-3/2 overflow-hidden rounded-3xl bg-mist">
        <ArticlePicture article={article} sizes="(min-width: 1024px) 720px, 100vw" large />
      </div>
      <div className="mt-5">
        <ArticleMeta article={article} />
        <h3 className="poster mt-2 text-4xl text-royal md:text-5xl">
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-4 group-hover:underline-offset-8">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-[60ch] text-lg">{article.summary}</p>
      </div>
    </article>
  );
}

export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group relative grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-5 first:pt-0 last:border-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
      <div className="relative aspect-4/3 self-start overflow-hidden rounded-2xl bg-mist">
        <ArticlePicture article={article} sizes="176px" />
      </div>
      <div>
        <ArticleMeta article={article} />
        <h3 className="mt-1 text-lg font-bold leading-snug sm:text-xl">
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mt-1 hidden text-quiet sm:block">{article.summary}</p>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonAnchor } from "@/components/brand";
import { MatchList } from "@/components/matches";
import { ArticleMeta, ArticlePicture, ArticleRow } from "@/components/news";
import { SITE_URL } from "@/content/club";
import { NEWS } from "@/content/news";
import { findMatch } from "@/lib/matches";

const findArticle = (slug: string) => NEWS.find((article) => article.slug === slug);

export function generateStaticParams() {
  return NEWS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      type: "article",
      publishedTime: article.date,
      ...(article.image && { images: [{ url: article.image.src, alt: article.image.alt }] }),
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  "use cache";
  cacheLife("hours");

  const article = findArticle((await params).slug);
  if (!article) notFound();

  const match = article.matchId ? findMatch(article.matchId) : undefined;
  const more = NEWS.filter((other) => other !== article).slice(0, 3);
  const share = `https://wa.me/?text=${encodeURIComponent(`${article.title} ${SITE_URL}/news/${article.slug}`)}`;

  return (
    <>
      <article className="shell pt-10 md:pt-16">
        <header className="max-w-4xl">
          <ArticleMeta article={article} />
          <h1 className="poster mt-3 text-5xl text-royal md:text-7xl">{article.title}</h1>
          <p className="mt-5 max-w-[56ch] text-xl md:text-2xl">{article.summary}</p>
        </header>
        <div className="relative mt-8 aspect-3/2 overflow-hidden rounded-3xl bg-mist md:mt-12 md:aspect-21/9">
          <ArticlePicture article={article} sizes="(min-width: 1280px) 1216px, 100vw" large />
        </div>
        <div className="grid gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,38rem)_1fr] lg:gap-20">
          <div>
            <div className="space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ButtonAnchor look="royal" href={share} target="_blank" rel="noopener" className="mt-8">
              Share on WhatsApp
            </ButtonAnchor>
          </div>
          {match && (
            <aside aria-label="About this match">
              <MatchList matches={[match]} />
            </aside>
          )}
        </div>
      </article>
      <section className="bg-mist">
        <div className="shell py-14">
          <h2 className="poster mb-8 text-3xl text-royal">More news</h2>
          <div className="max-w-3xl">
            {more.map((other) => (
              <ArticleRow key={other.slug} article={other} />
            ))}
          </div>
          <Link href="/news" className="mt-6 inline-block font-semibold underline decoration-2 underline-offset-4 hover:decoration-leaf">
            All news
          </Link>
        </div>
      </section>
    </>
  );
}

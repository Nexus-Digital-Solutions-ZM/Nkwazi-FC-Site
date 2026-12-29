import type { Metadata } from "next";

import { PageHeader } from "@/components/brand";
import { ArticleRow, LeadArticle } from "@/components/news";
import { NEWS } from "@/content/news";

export const metadata: Metadata = {
  title: "News",
  description: "Previews, reports and stories from Nkwazi Football Club.",
};

export default function NewsPage() {
  const [lead, ...others] = NEWS;
  return (
    <>
      <PageHeader solid="Club" outline="news" />
      <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <LeadArticle article={lead} />
        <div>
          {others.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </>
  );
}

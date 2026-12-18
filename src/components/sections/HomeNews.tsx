import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import NewsArticleCard from '@/components/NewsArticleCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { NEWS_ARTICLES } from '@/constants/news'

export default function HomeNews() {
  return (
    <section aria-labelledby="home-news-title" className="mx-auto max-w-6xl py-12 sm:py-16">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
        <SectionHeader
          id="home-news-title"
          eyebrow="Press & News"
          title="언론에 소개된 용스다이닝"
        />
        <Link href="/news" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-red-600 hover:underline">
          전체 소식 보기 <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      <div className="grid gap-5">
        {NEWS_ARTICLES.slice(0, 2).map((article) => (
          <NewsArticleCard key={article.url} article={article} />
        ))}
      </div>
    </section>
  )
}

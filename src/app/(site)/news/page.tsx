import type { Metadata } from 'next'
import NewsArticleCard from '@/components/NewsArticleCard'
import { NEWS_ARTICLES } from '@/constants/news'
import { SITE_URL } from '@/constants/seo'

const title = '용스 소식 | 용스다이닝포차 언론보도'
const description = '성남 모란역 용스다이닝포차의 언론 보도와 매장 소식을 만나보세요.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/news/` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/news/`,
    siteName: '용스다이닝포차',
    images: NEWS_ARTICLES.slice(0, 1).map((article) => ({ url: article.image, alt: article.imageAlt })),
    locale: 'ko_KR',
    type: 'website',
  },
}

export default function NewsPage() {
  return (
    <section aria-labelledby="news-title" className="mx-auto max-w-6xl pb-20 pt-12 sm:pb-28 sm:pt-16">
      <header className="mb-10 border-b border-stone-300 pb-8 sm:mb-14 sm:pb-12">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-600">Press &amp; News</p>
        <h1 id="news-title" className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">용스 소식</h1>
        <p className="mt-4 break-keep text-base leading-7 text-neutral-600 sm:text-lg">언론에 소개된 용스다이닝의 이야기와 매장 소식을 전합니다.</p>
      </header>
      <section aria-labelledby="press-title">
        <h2 id="press-title" className="mb-5 text-2xl font-bold text-neutral-950 sm:mb-7">언론 보도</h2>
        <div className="grid gap-6">
          {NEWS_ARTICLES.map((article) => (
            <NewsArticleCard key={article.url} article={article} />
          ))}
        </div>
      </section>
    </section>
  )
}

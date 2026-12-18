import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ActionLink } from '@/components/ui/ActionLink'
import type { NewsArticle } from '@/constants/news'

export default function NewsArticleCard({ article }: { article: NewsArticle }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="relative min-h-56 sm:min-h-72">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
          <span className="font-bold text-red-600">{article.publisher}</span>
          <time dateTime={article.date}>{article.date.replaceAll('-', '.')}</time>
          <span>{article.author}</span>
        </p>
        <h3 className="mt-4 break-keep text-xl font-bold leading-snug text-neutral-950 sm:text-2xl lg:text-3xl">
          {article.title}
        </h3>
        <p className="mt-4 break-keep text-sm leading-7 text-neutral-600 sm:text-base">
          {article.summary}
        </p>
        <ActionLink
          href={article.url}
          external
          variant="dark"
          icon={<ArrowUpRight size={18} />}
          className="mt-6"
        >
          기사 원문 보기
        </ActionLink>
      </div>
    </article>
  )
}

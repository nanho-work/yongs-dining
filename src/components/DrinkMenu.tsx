'use client'

import Image from 'next/image'
import {
  DRINK_CATEGORY_LABEL,
  DRINK_CATEGORY_ORDER,
  DRINK_ITEMS,
  type DrinkItem,
} from '@/data/drinkData'

function DrinkDetails({ drink }: { drink: DrinkItem }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="break-keep text-sm font-bold sm:text-base">{drink.title}</h3>
        {drink.badge && (
          <span className="rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white">{drink.badge}</span>
        )}
      </div>
      {drink.description && <p className="mt-2 break-keep text-xs leading-relaxed sm:text-sm">{drink.description}</p>}
      <p className="mt-2 text-sm font-semibold">{drink.price}</p>
    </>
  )
}

export default function DrinkMenu() {
  return (
    <div className="space-y-12">
      {DRINK_CATEGORY_ORDER.map((category) => {
        const items = DRINK_ITEMS.filter((drink) => drink.category === category)
        if (items.length === 0) return null

        const pictured = items.filter((drink) => drink.image)
        const textOnly = items.filter((drink) => !drink.image)

        return (
          <section key={category} className="space-y-4">
            <h2 className="border-b-2 border-red-300 pb-2 text-xl font-bold text-gray-800">
              {DRINK_CATEGORY_LABEL[category]}
            </h2>
            {category === 'CRAFT' && (
              <p className="break-keep text-sm leading-6 text-neutral-700">남한산성 인근 베베양조에서 경험 많은 양조사가 만드는 개성 있는 수제맥주를 소개합니다.</p>
            )}
            {category === '전통주' && (
              <p className="break-keep text-sm leading-6 text-neutral-700">음식에 어울리는 우리술을 사장님이 직접 추천해드립니다. 계절에 따라 주류 목록은 변경될 수 있습니다.</p>
            )}
            {pictured.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {pictured.map((drink) => (
                  <article key={drink.id} className="flex flex-col overflow-hidden rounded-xl border border-amber-100 bg-gradient-to-b from-amber-50 to-orange-100/80 shadow-sm">
                    {drink.image && (
                      <div className="relative aspect-[4/5] w-full bg-white/30">
                        <Image
                          src={`/${drink.image}`}
                          alt={drink.title}
                          fill
                          sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
                          className="object-contain p-3"
                        />
                      </div>
                    )}
                    <div className="flex-1 bg-neutral-900/85 p-3 text-white sm:p-4">
                      <DrinkDetails drink={drink} />
                    </div>
                  </article>
                ))}
              </div>
            )}
            {textOnly.length > 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {textOnly.map((drink) => (
                  <article key={drink.id} className="rounded-xl border border-amber-200 bg-white/90 p-4 text-neutral-800 shadow-sm">
                    <DrinkDetails drink={drink} />
                  </article>
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

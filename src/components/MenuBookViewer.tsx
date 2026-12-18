'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'
import { A11y, Keyboard, Zoom } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperInstance } from 'swiper'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const pages = [
  { image: '00-new-arrivals.webp', title: '신메뉴', width: 1086, height: 1448 },
  { image: '04-tofu.webp', title: '두부요리', width: 1086, height: 1448 },
  { image: '05-specials-sides.webp', title: '별미요리 · 사이드', width: 1086, height: 1448 },
  { image: '06-solo-sets.webp', title: '혼술 · 추천 세트', width: 1086, height: 1448 },
  { image: '07-drinks.webp', title: '소주 · 하이볼 · 맥주', width: 1152, height: 1536 },
  { image: '08-premium-beer-wine.webp', title: '프리미엄 맥주 · 와인', width: 1152, height: 1536 },
  { image: '09-craft-beer.webp', title: '크래프트비어', width: 1152, height: 1536 },
  { image: '10-korean-liquor.webp', title: '우리술', width: 1086, height: 1448 },
]

const MAX_ZOOM = 3
const controlClass = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/40 text-white shadow-sm transition-colors hover:bg-black/70 focus-visible:outline-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-black/40'

export default function MenuBookViewer() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const swiperRef = useRef<SwiperInstance | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [scale, setScale] = useState(1)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const openViewer = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    setIsOpen(true)
  }

  const closeViewer = () => {
    setIsOpen(false)
    setCurrentPage(0)
    setScale(1)
    swiperRef.current = null
  }

  const goToPage = (page: number) => {
    const swiper = swiperRef.current
    if (!swiper || page < 0 || page >= pages.length || page === swiper.activeIndex) return
    if (swiper.zoom.scale > 1) swiper.zoom.out()
    swiper.slideTo(page, prefersReducedMotion ? 0 : 250)
  }

  const changeZoom = (direction: number) => {
    const zoom = swiperRef.current?.zoom
    if (!zoom) return
    const nextScale = Math.max(1, Math.min(MAX_ZOOM, zoom.scale + direction * 0.5))
    if (nextScale === 1) zoom.out()
    else zoom.in(nextScale)
  }

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={openViewer}
          aria-haspopup="dialog"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-700 shadow-sm transition-colors hover:bg-red-50"
        >
          <BookOpen size={19} aria-hidden /> 메뉴판 보기
        </button>
      </div>

      <dialog
        ref={dialogRef}
        onClose={closeViewer}
        aria-labelledby="menu-book-title"
        className="m-auto h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-transparent text-white backdrop:bg-black/70"
      >
        {isOpen && (
          <div className="flex h-full min-h-0 flex-col">
            <header className="flex shrink-0 items-center justify-between gap-2 px-3 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
              <h2 id="menu-book-title" className="rounded-full bg-black/35 px-3 py-2 text-sm font-bold sm:text-base">메뉴판 보기</h2>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button type="button" aria-label="축소" onClick={() => changeZoom(-1)} disabled={scale <= 1.01} className={controlClass}>
                  <Minus size={21} aria-hidden />
                </button>
                <button type="button" aria-label="화면에 맞추기" onClick={() => swiperRef.current?.zoom.out()} className="min-h-11 rounded-full bg-black/40 px-2.5 text-xs font-bold text-white transition-colors hover:bg-black/70 sm:px-3 sm:text-sm">
                  {Math.round(scale * 100)}%
                </button>
                <button type="button" aria-label="확대" onClick={() => changeZoom(1)} disabled={scale >= MAX_ZOOM - 0.01} className={controlClass}>
                  <Plus size={21} aria-hidden />
                </button>
                <button type="button" onClick={() => dialogRef.current?.close()} aria-label="메뉴판 닫기" className={controlClass}>
                  <X size={25} aria-hidden />
                </button>
              </div>
            </header>

            <div className="relative min-h-0 flex-1 overflow-hidden px-2 sm:px-20">
              <Swiper
                modules={[Zoom, Keyboard, A11y]}
                zoom={{ maxRatio: MAX_ZOOM, minRatio: 1, toggle: true, panOnMouseMove: true }}
                keyboard={{ enabled: true, onlyInViewport: true, pageUpDown: false }}
                a11y={{ containerMessage: '메뉴판 보기', slideRole: 'group', slideLabelMessage: '{{index}} / {{slidesLength}}' }}
                slidesPerView={1}
                speed={prefersReducedMotion ? 0 : 250}
                onSwiper={(swiper) => { swiperRef.current = swiper }}
                onSlideChange={(swiper) => setCurrentPage(swiper.activeIndex)}
                onZoomChange={(_, zoomScale) => setScale(zoomScale)}
                className="h-full w-full"
              >
                {pages.map((page) => (
                  <SwiperSlide key={page.image}>
                    <div
                      className="swiper-zoom-container"
                      onClick={(event) => {
                        if (event.target === event.currentTarget && scale <= 1) {
                          dialogRef.current?.close()
                        }
                      }}
                    >
                      <Image
                        src={`/menu-book/${page.image}`}
                        alt={`${page.title} 메뉴판. 메뉴명과 가격은 홈페이지 메뉴 목록에서도 확인할 수 있습니다.`}
                        width={page.width}
                        height={page.height}
                        draggable={false}
                        className="h-auto max-h-full w-auto max-w-full select-none object-contain"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 0} aria-label="이전 페이지" className={`${controlClass} absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 sm:inline-flex sm:h-14 sm:w-14 lg:left-8`}>
                <ChevronLeft size={34} strokeWidth={1.8} aria-hidden />
              </button>
              <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === pages.length - 1} aria-label="다음 페이지" className={`${controlClass} absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 sm:inline-flex sm:h-14 sm:w-14 lg:right-8`}>
                <ChevronRight size={34} strokeWidth={1.8} aria-hidden />
              </button>
            </div>

            <footer className="shrink-0 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
              <div className="mx-auto flex w-fit max-w-full items-center justify-center gap-2">
                <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 0} aria-label="이전 페이지" className={`${controlClass} sm:hidden`}>
                  <ChevronLeft size={21} aria-hidden />
                </button>
                <select
                  aria-label="메뉴판 페이지 선택"
                  value={currentPage}
                  onChange={(event) => goToPage(Number(event.target.value))}
                  className="min-h-11 min-w-0 max-w-[calc(100vw-8rem)] rounded-full bg-black/50 px-3 text-center text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:min-w-52"
                >
                  {pages.map((page, index) => (
                    <option key={page.image} value={index}>{index + 1} / {pages.length} · {page.title}</option>
                  ))}
                </select>
                <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === pages.length - 1} aria-label="다음 페이지" className={`${controlClass} sm:hidden`}>
                  <ChevronRight size={21} aria-hidden />
                </button>
              </div>
              <p className="mt-2 text-center text-xs font-medium text-white drop-shadow-md sm:hidden">좌우로 넘기기 · 두 손가락 또는 두 번 탭으로 확대</p>
            </footer>
          </div>
        )}
      </dialog>
    </>
  )
}

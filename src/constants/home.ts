import { STORE_INFO } from '@/constants/store'

export const HOME_HERO_IMAGES = [
  {
    src: '/menu-hanwoo-tofu-jeongol.webp',
    alt: '용스다이닝포차 한우 두부전골',
  },
  {
    src: '/menu-octopus-bossam.webp',
    alt: '용스다이닝포차 용스 문어보쌈 4합',
  },
] as const

export const HOME_HERO_POINTS = [
  STORE_INFO.neighborhood,
  '대표 메뉴 한우두부전골',
] as const

export const FEATURED_MENU_IDS = [
  'real-hanwoo-tofu-jeongol',
  'bomb-tofu-duruchigi',
  'octopus-bossam',
] as const

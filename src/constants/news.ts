export type NewsArticle = {
  title: string
  publisher: string
  date: string
  author: string
  summary: string
  url: string
  image: string
  imageAlt: string
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    title: '성남 모란 용스다이닝포차, 두부 요리와 주류 페어링을 선보이는 한식 주점',
    publisher: '뉴스파인더',
    date: '2026-12-17',
    author: '윤수지 기자',
    summary: '두부 요리 경력 8년의 대표가 직접 운영하는 모란의 작은 한식 포차. 72시간 숙성한 다대기와 주문 즉시 조리하는 방식, 음식과 술을 함께 즐기는 용스다이닝의 이야기를 소개합니다.',
    url: 'https://www.newsfinder.co.kr/news/articleView.html?idxno=223454',
    image: '/menu-gopchang-tofu-jeongol.webp',
    imageAlt: '용스다이닝포차 통곱창 두부전골',
  },
]

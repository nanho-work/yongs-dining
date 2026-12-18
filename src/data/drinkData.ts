export type DrinkCategory = 'DRINK' | 'HIGHBALL' | 'BEER' | 'PREMIUM' | 'CRAFT' | 'WINE' | 'NONALCOHOL' | '전통주'

export type DrinkItem = {
  id: string
  title: string
  description: string
  price: string
  image?: string
  category: DrinkCategory
  badge?: string
}

export const DRINK_CATEGORY_ORDER: DrinkCategory[] = ['DRINK', 'HIGHBALL', 'BEER', 'PREMIUM', 'WINE', 'NONALCOHOL', 'CRAFT', '전통주']

export const DRINK_CATEGORY_LABEL: Record<DrinkCategory, string> = {
  DRINK: '소주 · 기타',
  HIGHBALL: '하이볼',
  BEER: '맥주',
  PREMIUM: '프리미엄 맥주',
  CRAFT: '크래프트비어',
  WINE: '와인',
  NONALCOHOL: '논알콜 맥주',
  전통주: '우리술',
}

export const DRINK_ITEMS: DrinkItem[] = [
  { id: 'chamisul', title: '참이슬', description: '', price: '5,000원', image: 'drink-chamisul.png', category: 'DRINK' },
  { id: 'cheoeum', title: '처음처럼', description: '', price: '5,000원', image: 'drink-cheoeumcheoreom.png', category: 'DRINK' },
  { id: 'jinro', title: '진로', description: '', price: '5,000원', image: 'drink-jinro.png', category: 'DRINK' },
  { id: 'saero', title: '새로', description: '', price: '5,000원', image: 'drink-saero.png', category: 'DRINK' },
  { id: 'cheongha', title: '청하', description: '', price: '6,000원', image: 'drink-cheongha.png', category: 'DRINK' },
  { id: 'donghae-soju', title: '동해소주', description: '17.5도 · 청량하고 향긋한 증류소주', price: '6,000원', category: 'DRINK' },
  { id: 'malgeun-gangwon-soju', title: '맑은강원소주', description: '19도', price: '6,000원', category: 'DRINK' },
  { id: 'seohae-bambada', title: '서해밤바다', description: '17.1도 · 은은한 매실향과 깔끔한 목넘김', price: '6,000원', category: 'DRINK' },
  { id: 'tonic', title: '토닉워터', description: '', price: '2,000원', image: 'drink-tonic-water.png', category: 'DRINK' },
  { id: 'lemon-slice', title: '레몬 슬라이스', description: '', price: '2,000원', category: 'DRINK' },
  { id: 'soft-drink', title: '음료', description: '', price: '2,000원', category: 'DRINK' },

  {
    id: 'whisky-highball',
    title: '위스키 하이볼',
    description: '(진저, 토닉 택 가능)',
    price: '8,000원',
    image: 'highball-whisky.jpeg',
    category: 'HIGHBALL',
  },
  {
    id: 'cassis-highball',
    title: '카시스 하이볼',
    description: '블루베리가 들어있어 상큼한 하이볼',
    price: '8,500원',
    image: 'highball-cassis.jpeg',
    category: 'HIGHBALL',
  },
  {
    id: 'maesil-highball',
    title: '매실 하이볼',
    description: '한식요리에 잘 어울리는 하이볼',
    price: '8,500원',
    category: 'HIGHBALL',
  },

  { id: 'cass', title: '카스', description: '', price: '5,000원', image: 'beer-cass.png', category: 'BEER' },
  { id: 'terra', title: '테라', description: '', price: '5,000원', image: 'beer-terra.png', category: 'BEER' },
  { id: 'hoegaarden', title: '호가든', description: '수제맥주입문자, 부드러운 맛', price: '6,000원', image: 'beer-hoegaarden.png', category: 'BEER' },
  { id: 'stella', title: '스텔라', description: '청량한 산미, 깔끔한 맛', price: '7,000원', image: 'beer-stella.png', category: 'BEER' },
  {
    id: 'kozel-dark',
    title: '코젤다크',
    description: '체코식 필스너, 부드럽고 균형 잡힌 맛',
    price: '8,000원',
    image: 'beer-kozel-dark.png',
    category: 'BEER',
    badge: 'BEST',
  },
  {
    id: 'indica-ipa',
    title: '인디카 IPA',
    description: '미국식 하이 홉 IPA 스타일',
    price: '9,000원',
    image: 'beer-indica-ipa.png',
    category: 'BEER',
    badge: 'BEST',
  },
  {
    id: 'watermelon-wheat',
    title: '워터멜론 위트에일',
    description: '상큼한 수박향이 느껴지는 수제맥주',
    price: '9,000원',
    image: 'beer-watermelon-wheat.png',
    category: 'BEER',
    badge: 'HIT',
  },
  { id: 'bavik-super-pils', title: '바빅 슈퍼 필스', description: '5.2도 · 벨기에 프리미엄 필스너. 꽃과 꿀의 화사한 향과 깔끔하고 쌉쌀한 맛.', price: '10,000원', category: 'BEER' },

  {
    id: 'duchesse-750',
    title: '듀체스 드 브르고뉴',
    description: '6.2도 · 오크배럴에서 숙성한 벨기에 사워에일. 산뜻한 산미와 풍부한 체리 풍미.',
    price: '33,000원 (750ml)',
    image: 'beer-duchesse-de-bourgogne.png',
    category: 'PREMIUM',
    badge: 'BEST',
  },
  {
    id: 'la-trappe-quad-330',
    title: '라트라페 쿼드루펠',
    description: '10도 · 건포도, 바닐라, 견과류, 커피와 초콜릿의 풍미를 즐기는 다크비어.',
    price: '10,000원 (330ml)',
    image: 'beer-la-trappe-quadrupel.png',
    category: 'PREMIUM',
  },
  {
    id: 'la-trappe-quad-750',
    title: '라트라페 쿼드루펠',
    description: '10도 · 건포도, 바닐라, 견과류, 커피와 초콜릿의 풍미를 즐기는 다크비어.',
    price: '30,000원 (750ml)',
    image: 'beer-la-trappe-quadrupel.png',
    category: 'PREMIUM',
  },
  { id: 'st-bernardus-abt12', title: '세인트 버나두스 앱12', description: '10도 · 체리, 몰티한 오크 풍미와 묵직하고 달콤쌉쌀한 벨기에 쿼드루펠.', price: '33,000원 (750ml)', category: 'PREMIUM' },
  { id: 'delirium-tremens', title: '델리리움 트레멘스', description: '8.5도 · 섬세하고 깔끔한 벨기에 골든에일. 은은한 과일향과 드라이한 마무리.', price: '10,000원 (330ml) / 30,000원', category: 'PREMIUM' },
  {
    id: 'delirium-red-330',
    title: '델리리움 레드',
    description: '8도 · 체리를 듬뿍 넣은 벨기에 프룻비어. 풍부한 체리향과 새콤달콤한 맛.',
    price: '10,000원 (330ml)',
    image: 'beer-delirium-red.png',
    category: 'PREMIUM',
  },
  {
    id: 'delirium-xmas-330',
    title: '델리리움 크리스마스 맥주',
    description: '10도 · 레드와인색의 벨기에 윈터에일. 캐러멜, 체리, 감초의 복합적인 풍미.',
    price: '10,000원 (330ml)',
    image: 'beer-delirium-christmas.png',
    category: 'PREMIUM',
    badge: 'HIT',
  },
  {
    id: 'delirium-xmas-750',
    title: '델리리움 크리스마스 맥주',
    description: '10도 · 레드와인색의 벨기에 윈터에일. 캐러멜, 체리, 감초의 복합적인 풍미.',
    price: '30,000원 (750ml)',
    image: 'beer-delirium-christmas.png',
    category: 'PREMIUM',
  },
  { id: 'delirium-xmas-gift', title: '델리리움 크리스마스 한정판 에디션 선물세트', description: '', price: '330ml 45,000원 / 750ml 65,000원', category: 'PREMIUM' },

  { id: 'quinta-ermizio-bonbon', title: '퀸타도 에르미지오 봉봉', description: '11.5도 · 포르투갈 화이트 와인. 청사과, 천도복숭아, 감귤류의 상큼한 산도와 과일향.', price: '39,000원', category: 'WINE' },
  { id: 'bird-of-prey-ipa', title: '버드 오브 프레이 IPA', description: '0.2도 · 89.1kcal', price: '7,000원', category: 'NONALCOHOL' },

  { id: 'namhansanseong-golden-ale', title: '남한산성 골든에일', description: '330ml · 4.5도 · 청량하고 깔끔한 골든에일.', price: '7,000원', category: 'CRAFT' },
  { id: 'bebe-weizen', title: '베베 바이젠', description: '330ml · 5.3도 · 풍부하고 상쾌한 바나나향과 부드러운 풍미.', price: '7,000원', category: 'CRAFT' },
  { id: 'yeongdong-goje', title: '영동고제', description: '330ml · 4.6도 · 독일식 사워에일. 레몬 같은 산미, 시트러스향과 가벼운 짠맛.', price: '7,000원', category: 'CRAFT' },
  { id: 'bebe-original-stout', title: '베베 오리지널 스타우트', description: '330ml · 4.5도 · 초콜릿과 로스트 몰트향. 드라이하고 진한 흑맥주.', price: '7,000원', category: 'CRAFT' },
  { id: 'seolleung-pale-ale', title: '선릉 페일에일', description: '330ml · 4.8도 · 열대과일향과 균형 잡힌 홉 풍미.', price: '7,000원', category: 'CRAFT' },
  { id: 'buam-beer', title: '부암비어', description: '330ml · 4.6도 · 국내산 쑥분말, 시트라홉의 과일향과 심코홉의 허브향을 담은 골든에일.', price: '7,000원', category: 'CRAFT' },

  {
    id: 'old-dongdongju',
    title: '옛날 동동주',
    description: '8도 · 나주 전통 막걸리, 쌀알 동동, 자연스러운 천연탄산.',
    price: '6,000원 (750ml)',
    image: 'makgeolli-old-dongdongju.png',
    category: '전통주',
  },
  {
    id: 'salmatnane',
    title: '세 번 빚은 살맛나네',
    description: '7도 · 햅쌀 누룩의 고소함과 숙성에 따른 풍미.',
    price: '9,000원 (750ml)',
    image: 'makgeolli-salmatnane.png',
    category: '전통주',
    badge: 'HIT',
  },
  {
    id: 'booja-premium',
    title: '부자 프리미엄 막걸리',
    description: '10도 · 무감미료 막걸리로 불용성 식이섬유를 함유합니다.',
    price: '8,000원 (375ml)',
    image: 'makgeolli-booja-premium.png',
    category: '전통주',
  },
  { id: 'golden-barley-soju', title: '황금보리소주', description: '17도 · 보리로 빚은 부드럽고 구수한 풍미. 추천 페어링: 전골, 전류, 보쌈.', price: '10,000원 (375ml)', category: '전통주' },
  { id: 'saranghalttae', title: '사랑할때', description: '12도 / 20도 · 충주사과 100% 발효주. 추천 페어링: 오징어초무침, 한우 두부전골.', price: '9,000원 (300ml)', category: '전통주' },
  { id: 'mildam', title: '밀담', description: '17도 · 예천 토종 단수수를 세 번 증류한 은은한 향의 한국식 럼.', price: '9,000원 (360ml)', category: '전통주', badge: 'BEST' },
  { id: 'deogyu-muju-merlot', title: '덕유무주산머루주', description: '16도 · 달콤함과 산미의 전통주 와인. 추천 페어링: 10cm 수제두부완자, 문어보쌈 4합, 들기름 두부구이.', price: '9,000원 (360ml)', category: '전통주' },
]

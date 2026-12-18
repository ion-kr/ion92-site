// 사이트 전역 사실 정보의 단일 원천입니다.
// 빈 문자열('')인 항목은 화면에 표시되지 않습니다. 사실 확인 후 채우세요.
export const site = {
  name: 'on company',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  product: {
    name: 'on',
    tagline: '프리랜서 기획자를 위한 협업 플랫폼',
  },
  title: 'on company | 프리랜서 기획자를 위한 협업 플랫폼',
  description:
    'on company는 프리랜서 기획자가 클라이언트, 협업자와 기획 업무를 한곳에서 진행하도록 돕는 협업 플랫폼을 만듭니다.',
  ogImage: '/og-placeholder.svg',
  company: {
    legalName: 'on company',
    foundedYear: '2026',
    location: '서울',
    entityType: '',
    stage: '개발 중',
  },
  founder: {
    name: '이온',
    role: '창업자',
    bio: '1년 경력 기획자',
    links: [] as { label: string; href: string }[],
  },
  contact: {
    email: 'me@ion92.cloud',
    responseTime: '영업일 기준 2일 이내에 답변드립니다.',
    links: [] as { label: string; href: string }[],
  },
  nav: [
    { label: '홈', href: '/' },
    { label: '소개', href: '/about/' },
    { label: '문의', href: '/contact/' },
  ],
  footer: '© 2026 on company. All rights reserved.',
};

// 사이트 전역 사실 정보의 단일 원천입니다.
// 빈 문자열('')인 항목은 화면에 표시되지 않습니다. 사실 확인 후 채우세요.
export const site = {
  name: 'On',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  title: 'On | 프리랜서 기획자',
  description: 'On은 서울에서 활동하는 프리랜서 기획자입니다. 기획이 필요한 프로젝트가 있다면 협업을 요청해 주세요.',
  ogImage: '/og.png',
  company: {
    legalName: 'On Studio',
    business: '프리랜서 기획',
    foundedYear: '2026',
    location: '서울',
    entityType: '',
    stage: '',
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
    { label: '협업 요청', href: '/contact/' },
  ],
  footer: '© 2026 On Studio. All rights reserved.',
};

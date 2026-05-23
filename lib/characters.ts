export type Gender = 'male' | 'female';

export interface Character {
  name: string;
  position: string;
  description: string;
  traits: string[];
  imagePrompt: string;
  color: string;
}

export const maleCharacters: Record<string, Character> = {
  영수: {
    name: '영수',
    position: '브레인·엘리트',
    description:
      '브레인·엘리트 포지션. 고학력·전문직 비율이 높고 말이 논리적인 편. 자기 기준이 뚜렷해서 호불호도 갈림.',
    traits: ['논리적', '엘리트', '자기 기준 명확', '전문적', '호불호 뚜렷'],
    imagePrompt:
      'handsome Korean man 30s, professional intellectual, business casual, confident sharp expression, clean white background, portrait photography, realistic',
    color: '#4F46E5',
  },
  영호: {
    name: '영호',
    position: '무난한 인기남',
    description:
      '무난한 인기남 타입. 배려형·훈남 이미지가 많고 초반 호감도 안정적. 다만 존재감이 약하면 묻히기도 함.',
    traits: ['배려심', '따뜻함', '훈남', '안정적', '친화력'],
    imagePrompt:
      'handsome Korean man 28s, warm friendly smile, casual attire, approachable kind expression, clean background, portrait photography, realistic',
    color: '#059669',
  },
  영식: {
    name: '영식',
    position: '직진형·상남자',
    description:
      '직진형·상남자 캐릭터. 마음 정하면 적극적으로 밀어붙이는 스타일. 행동력이 강하지만 때로 부담스럽다는 반응도 있음.',
    traits: ['직진형', '적극적', '행동력', '강한 의지', '카리스마'],
    imagePrompt:
      'handsome Korean man 30s, confident strong jawline, athletic build, direct assertive gaze, stylish casual outfit, portrait photography, realistic',
    color: '#DC2626',
  },
  영철: {
    name: '영철',
    position: '예능 캐릭터',
    description:
      '예능 캐릭터 담당 느낌. 텐션 높고 드립·리액션이 강함. 분위기 메이커 역할이 많고 호감/비호감이 극단적으로 갈리기도.',
    traits: ['유머러스', '텐션 높음', '분위기 메이커', '리액션 강함', '사교적'],
    imagePrompt:
      'handsome Korean man 28s, big bright smile, energetic fun expression, trendy casual clothes, social charismatic look, portrait photography, realistic',
    color: '#D97706',
  },
  광수: {
    name: '광수',
    position: '밈화된 개성파',
    description:
      '가장 밈화된 포지션. 고스펙인데 독특한 사고방식이나 사회성(?)으로 화제가 되는 경우 많음. "이상하지만 매력 있음" 캐릭터가 자주 나옴.',
    traits: ['독특한 매력', '고스펙', '개성강함', '독창적 사고', '기묘한 매력'],
    imagePrompt:
      'handsome Korean man 30s, unique quirky intellectual style, interesting personality expression, individual fashion, smart yet eccentric look, portrait photography, realistic',
    color: '#7C3AED',
  },
  상철: {
    name: '상철',
    position: '듬직·우직',
    description:
      '듬직·우직·미국형(?) 이미지. 말수 적지만 현실감 있고 안정적인 느낌. 후반부 갈수록 재평가되는 경우 많음.',
    traits: ['듬직함', '말수 적음', '안정적', '믿음직', '묵묵히 최선'],
    imagePrompt:
      'handsome Korean man 32s, calm steady expression, mature reliable look, well-built, trustworthy serious face, clean background, portrait photography, realistic',
    color: '#0369A1',
  },
};

export const femaleCharacters: Record<string, Character> = {
  영자: {
    name: '영자',
    position: '밝고 생활력 있는',
    description:
      '여성 출연자 중 밝고 생활력 있는 느낌. 친화력 좋고 리액션 좋음. 남자 출연자들과 두루 잘 지내는 편.',
    traits: ['친화력', '밝음', '생활력', '좋은 리액션', '두루두루 친함'],
    imagePrompt:
      'beautiful Korean woman 28s, bright cheerful smile, friendly warm expression, casual chic outfit, social energetic vibe, clean background, portrait photography, realistic',
    color: '#DB2777',
  },
  옥순: {
    name: '옥순',
    position: '대표 인기녀',
    description:
      '대표 인기녀 포지션. 외모·분위기·자기표현 능력으로 주목받는 경우 많음. 삼각관계 중심에 서는 시즌도 많음.',
    traits: ['매력적', '분위기 있음', '자기표현 능력', '주목받음', '자신감'],
    imagePrompt:
      'beautiful Korean woman 27s, stunning confident charismatic, fashionable stylish, center of attention, glamorous expression, portrait photography, realistic',
    color: '#DC2626',
  },
  순자: {
    name: '순자',
    position: '순하고 안정적',
    description:
      '순하고 안정적인 이미지. 현실 연애감 있다는 평가를 자주 받음. 조용하지만 꾸준히 인기 있는 타입.',
    traits: ['순함', '안정적', '현실감', '조용한 매력', '꾸준한 인기'],
    imagePrompt:
      'beautiful Korean woman 28s, gentle calm smile, natural beauty, wholesome girl next door, simple elegant outfit, soft expression, portrait photography, realistic',
    color: '#059669',
  },
  영숙: {
    name: '영숙',
    position: '커리어·자존감 강한',
    description:
      '커리어·자존감 강한 누나 느낌. 주관이 뚜렷하고 연애관 명확. 리더형 이미지가 자주 붙음.',
    traits: ['커리어 우선', '자존감 강함', '주관 뚜렷', '리더십', '독립적'],
    imagePrompt:
      'beautiful Korean woman 32s, professional career woman, strong confident presence, elegant business attire, decisive expression, portrait photography, realistic',
    color: '#7C3AED',
  },
  정숙: {
    name: '정숙',
    position: '단아·현실 결혼상',
    description:
      '단아·현실 결혼상 느낌. 차분하고 배려심 있는 캐릭터가 많음. "부모님이 좋아할 스타일"이라는 반응 자주 나옴.',
    traits: ['단아함', '배려심', '차분함', '결혼감', '예의 바름'],
    imagePrompt:
      'beautiful Korean woman 29s, elegant refined gentle expression, traditional classic beauty, sophisticated graceful style, soft smile, portrait photography, realistic',
    color: '#0369A1',
  },
  현숙: {
    name: '현숙',
    position: '지적·감성형',
    description:
      '지적·감성형 캐릭터. 대화 스타일이 섬세하고 분위기 있는 경우 많음. 조용한 인기 포지션.',
    traits: ['지적임', '감성적', '섬세함', '분위기 있음', '조용한 인기'],
    imagePrompt:
      'beautiful Korean woman 29s, intellectual artistic look, thoughtful sensitive expression, refined taste, subtle elegant beauty, soft light, portrait photography, realistic',
    color: '#D97706',
  },
};

export interface Question {
  id: number;
  question: string;
  options: {
    label: string;
    text: string;
    scores: { male: Partial<Record<string, number>>; female: Partial<Record<string, number>> };
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: '처음 만난 자리에서 나는?',
    options: [
      {
        label: 'A',
        text: '대화를 주도하며 논리적으로 이야기한다',
        scores: {
          male: { 영수: 3, 광수: 1 },
          female: { 영숙: 3, 현숙: 1 },
        },
      },
      {
        label: 'B',
        text: '상대방을 배려하며 편안하게 맞춰준다',
        scores: {
          male: { 영호: 3, 상철: 1 },
          female: { 순자: 2, 정숙: 3 },
        },
      },
      {
        label: 'C',
        text: '분위기를 띄우며 농담을 건넨다',
        scores: {
          male: { 영철: 3, 영자: 0 },
          female: { 영자: 3, 옥순: 1 },
        },
      },
      {
        label: 'D',
        text: '말수가 적지만 진지하게 임한다',
        scores: {
          male: { 상철: 3, 영호: 1 },
          female: { 현숙: 3, 순자: 1 },
        },
      },
    ],
  },
  {
    id: 2,
    question: '좋아하는 사람이 생겼을 때 나는?',
    options: [
      {
        label: 'A',
        text: '바로 직접 다가가서 표현한다',
        scores: {
          male: { 영식: 3, 영철: 1 },
          female: { 영숙: 2, 옥순: 2 },
        },
      },
      {
        label: 'B',
        text: '천천히 친해지며 자연스럽게 기회를 본다',
        scores: {
          male: { 영호: 3, 상철: 1 },
          female: { 순자: 3, 정숙: 1 },
        },
      },
      {
        label: 'C',
        text: '상대를 분석하고 전략적으로 접근한다',
        scores: {
          male: { 영수: 3, 광수: 2 },
          female: { 현숙: 2, 영숙: 2 },
        },
      },
      {
        label: 'D',
        text: '친구처럼 편하게 지내다 자연스럽게 다가간다',
        scores: {
          male: { 영호: 1, 영철: 2 },
          female: { 영자: 3, 정숙: 1 },
        },
      },
    ],
  },
  {
    id: 3,
    question: '내 가장 큰 강점은?',
    options: [
      {
        label: 'A',
        text: '지식과 전문성',
        scores: {
          male: { 영수: 3, 광수: 1 },
          female: { 현숙: 2, 영숙: 2 },
        },
      },
      {
        label: 'B',
        text: '따뜻함과 배려심',
        scores: {
          male: { 영호: 3, 상철: 1 },
          female: { 순자: 2, 정숙: 3 },
        },
      },
      {
        label: 'C',
        text: '유머와 에너지',
        scores: {
          male: { 영철: 3, 영식: 1 },
          female: { 영자: 3, 옥순: 1 },
        },
      },
      {
        label: 'D',
        text: '독특한 매력과 개성',
        scores: {
          male: { 광수: 3, 영수: 1 },
          female: { 옥순: 2, 현숙: 2 },
        },
      },
    ],
  },
  {
    id: 4,
    question: '친구들이 나를 가장 많이 표현하는 말은?',
    options: [
      {
        label: 'A',
        text: '"믿음직해, 네 말은 믿어"',
        scores: {
          male: { 상철: 3, 영호: 1 },
          female: { 정숙: 3, 순자: 1 },
        },
      },
      {
        label: 'B',
        text: '"너 있으면 진짜 재밌어"',
        scores: {
          male: { 영철: 3, 영식: 1 },
          female: { 영자: 3, 옥순: 1 },
        },
      },
      {
        label: 'C',
        text: '"진짜 멋있다/예쁘다"',
        scores: {
          male: { 영식: 2, 영수: 1, 광수: 1 },
          female: { 옥순: 3, 영숙: 1 },
        },
      },
      {
        label: 'D',
        text: '"너는 진짜 특이해, 근데 매력 있어"',
        scores: {
          male: { 광수: 3, 영수: 1 },
          female: { 현숙: 3, 영숙: 1 },
        },
      },
    ],
  },
  {
    id: 5,
    question: '갈등 상황에서 나는?',
    options: [
      {
        label: 'A',
        text: '논리적으로 상황을 정리하고 해결한다',
        scores: {
          male: { 영수: 3, 광수: 1 },
          female: { 영숙: 3, 현숙: 1 },
        },
      },
      {
        label: 'B',
        text: '감정을 솔직하게 바로 표현한다',
        scores: {
          male: { 영식: 3, 영철: 1 },
          female: { 영자: 2, 옥순: 2 },
        },
      },
      {
        label: 'C',
        text: '최대한 평화롭게 해결하려 한다',
        scores: {
          male: { 영호: 3, 상철: 1 },
          female: { 순자: 3, 정숙: 1 },
        },
      },
      {
        label: 'D',
        text: '조용히 혼자 감정을 삭힌다',
        scores: {
          male: { 상철: 2, 영호: 1, 광수: 1 },
          female: { 현숙: 3, 순자: 1 },
        },
      },
    ],
  },
  {
    id: 6,
    question: '나의 이상적인 연애 스타일은?',
    options: [
      {
        label: 'A',
        text: '열정적이고 드라마틱한 연애',
        scores: {
          male: { 영식: 3, 영철: 1 },
          female: { 옥순: 3, 영숙: 1 },
        },
      },
      {
        label: 'B',
        text: '안정적이고 편안한 연애',
        scores: {
          male: { 영호: 3, 상철: 1 },
          female: { 순자: 2, 정숙: 2 },
        },
      },
      {
        label: 'C',
        text: '지적 교류가 있는 깊은 대화의 연애',
        scores: {
          male: { 영수: 3, 광수: 1 },
          female: { 현숙: 3, 영숙: 1 },
        },
      },
      {
        label: 'D',
        text: '즐겁고 유쾌한 친구 같은 연애',
        scores: {
          male: { 영철: 2, 영호: 1, 광수: 1 },
          female: { 영자: 3, 옥순: 1 },
        },
      },
    ],
  },
  {
    id: 7,
    question: '내 인생 모토에 가장 가까운 것은?',
    options: [
      {
        label: 'A',
        text: '"할 거면 제대로, 끝까지 밀어붙인다"',
        scores: {
          male: { 영식: 3, 영수: 1 },
          female: { 영숙: 3, 옥순: 1 },
        },
      },
      {
        label: 'B',
        text: '"사람이 먼저다, 관계가 전부다"',
        scores: {
          male: { 영호: 3, 영철: 1 },
          female: { 영자: 2, 정숙: 2 },
        },
      },
      {
        label: 'C',
        text: '"나만의 길을 간다, 남들과 달라도 괜찮아"',
        scores: {
          male: { 광수: 3, 영수: 1 },
          female: { 현숙: 2, 영숙: 1, 옥순: 1 },
        },
      },
      {
        label: 'D',
        text: '"묵묵히 최선을 다하면 언젠간 빛난다"',
        scores: {
          male: { 상철: 3, 영호: 1 },
          female: { 순자: 2, 정숙: 2 },
        },
      },
    ],
  },
];

export function calculateResult(
  gender: Gender,
  answers: number[]
): { character: Character; scores: Record<string, number> } {
  const characters = gender === 'male' ? maleCharacters : femaleCharacters;
  const scores: Record<string, number> = {};

  Object.keys(characters).forEach((name) => {
    scores[name] = 0;
  });

  answers.forEach((answerIndex, questionIndex) => {
    const option = questions[questionIndex].options[answerIndex];
    const genderScores = gender === 'male' ? option.scores.male : option.scores.female;

    Object.entries(genderScores).forEach(([name, score]) => {
      if (name in scores && score !== undefined) {
        scores[name] += score;
      }
    });
  });

  const topName = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return { character: characters[topName], scores };
}

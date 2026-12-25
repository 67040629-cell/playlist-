export type ChoiceKey = 'A' | 'B' | 'C' | 'D';

export interface QuizOption {
  key: ChoiceKey;
  text: string;
}

export interface QuizQuestion {
  id: number;
  trackLabel: string;
  question: string;
  options: QuizOption[];
}

export interface PersonalityResult {
  key: ChoiceKey;
  emoji: string;
  title: string;
  genre: string;
  shortLabel: string;
  description: string;
  compatible: string;
  moodLine: string;
  accentHex: string;
  accentSecondaryHex: string;
  accentBg: string;
  accentBorder: string;
  glowGradient: string;
  wrappedGradient: string;
  hashtags: string[];
  trackTitle: string;
  trackArtist: string;
  trackDurationSec: number;
  coverImage: string;
  coverAlt: string;
}

export const HERO_COVER_IMAGE = '/src/assets/images/hero_playlist_cover_1798194119980.jpg';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    trackLabel: 'Track 01',
    question: 'เวลาเปิดแอปฟังเพลง สิ่งแรกที่กดเข้าไปคือ?',
    options: [
      { key: 'A', text: 'เพลงนอกกระแสที่เพิ่งค้นพบ' },
      { key: 'B', text: 'ชาร์ตเพลงฮิตติดเทรนด์ หรือเพลงเมน' },
      { key: 'C', text: 'เพลงบีตหนักๆ ปลุกพลัง' },
      { key: 'D', text: 'เพลงเก่าคุ้นหู หรือเพลงคลอเบาๆ' },
    ],
  },
  {
    id: 2,
    trackLabel: 'Track 02',
    question: 'ถ้าได้ไปคอนเสิร์ตศิลปินที่ชอบ คุณจะเป็นคนแบบไหน?',
    options: [
      { key: 'A', text: 'ยืนโยกเบาๆ มุมสงบๆ อินกับดนตรี' },
      { key: 'B', text: 'จัดเต็มพร็อพ ร้องตามได้ทุกท่อน' },
      { key: 'C', text: 'กระโดดสุดตัวอยู่แถวหน้า ปลดปล่อยพลัง' },
      { key: 'D', text: 'นั่งฟังสบายๆ ซึมซับเสียงร้องสด' },
    ],
  },
  {
    id: 3,
    trackLabel: 'Track 03',
    question: 'ท่อนไหนของเพลงที่ทำให้คุณตกหลุมรักได้ง่ายที่สุด?',
    options: [
      { key: 'A', text: 'เนื้อเพลงความหมายลึกซึ้ง ตีความได้' },
      { key: 'B', text: 'ท่อนฮุคติดหู ร้องตามได้เลย' },
      { key: 'C', text: 'จังหวะดนตรีเดือดๆ หรือท่อนแร็ปโฟลว์ลื่นๆ' },
      { key: 'D', text: 'เสียงร้องนุ่มๆ ใสๆ กับเมโลดี้อบอุ่น' },
    ],
  },
  {
    id: 4,
    trackLabel: 'Track 04',
    question: 'เวลาเจอเรื่องนอยด์ๆ คุณจะเลือกเปิดเพลงแบบไหน?',
    options: [
      { key: 'A', text: 'เพลงเศร้าดิ่งๆ เอาให้สุด' },
      { key: 'B', text: 'เพลงจังหวะสนุกๆ ให้ลืมเรื่องเครียด' },
      { key: 'C', text: 'เพลงจังหวะหนักๆ ระบายอารมณ์' },
      { key: 'D', text: 'เพลงความหมายดีๆ เหมือนมีเพื่อนปลอบ' },
    ],
  },
  {
    id: 5,
    trackLabel: 'Track 05',
    question: 'ถ้าต้องแชร์เพลงลงสตอรี่ คุณมักจะเลือกเพลงแบบไหน?',
    options: [
      { key: 'A', text: 'เพลงที่คนไม่ค่อยรู้จัก แต่รู้สึกว่านี่แหละตัวเรา' },
      { key: 'B', text: 'เพลงไวรัล หรือเพลงคัฟเวอร์เพราะๆ' },
      { key: 'C', text: 'เพลงเท่ๆ เข้ากับมู้ดรูปถ่าย' },
      { key: 'D', text: 'เพลงบรรยากาศดีๆ บอกความในใจเนียนๆ' },
    ],
  },
];

export const PERSONALITY_RESULTS: Record<ChoiceKey, PersonalityResult> = {
  A: {
    key: 'A',
    emoji: '🎧',
    title: 'นักเดินทางในโลกส่วนตัว',
    genre: 'สายอินดี้',
    shortLabel: 'อินดี้',
    description:
      'ช่างสังเกต โลกส่วนตัวสูง มีรสนิยมชัดเจน ไม่ตามกระแส แต่จริงใจสุดๆ',
    compatible: 'สายชิลล์ R&B',
    moodLine: 'ชอบเก็บรายละเอียดเล็กๆ ที่คนอื่นมองข้าม ผ่านเสียงเพลงที่ตรงกับความรู้สึกจริงๆ',
    accentHex: '#2DD4BF',
    accentSecondaryHex: '#38BDF8',
    accentBg: 'rgba(45, 212, 191, 0.14)',
    accentBorder: 'rgba(45, 212, 191, 0.4)',
    glowGradient:
      'radial-gradient(circle at 18% 12%, rgba(45, 212, 191, 0.30), transparent 52%), radial-gradient(circle at 86% 84%, rgba(56, 189, 248, 0.18), transparent 55%)',
    wrappedGradient:
      'linear-gradient(155deg, #0D2F32 0%, #101926 48%, #0B0D12 100%)',
    hashtags: ['#เพลย์ลิสต์บอกนิสัย', '#สายอินดี้', '#นักเดินทางในโลกส่วนตัว'],
    trackTitle: 'Midnight Train & Earphones',
    trackArtist: 'Indie Mood · 03:42',
    trackDurationSec: 222,
    coverImage: '/src/assets/images/result_indie_traveler_1798194121550.jpg',
    coverAlt: 'หน้าต่างรถไฟยามเย็นท่ามกลางสายฝนพร้อมหูฟังสายคลาสสิก',
  },
  B: {
    key: 'B',
    emoji: '✨',
    title: 'ตัวตึงสายเอนเตอร์เทน',
    genre: 'สายป็อป/ไอดอล',
    shortLabel: 'ป็อป/ไอดอล',
    description:
      'สดใส มีพลังบวก ใส่ใจคนรอบข้าง รักใครทุ่มเทเต็มร้อย',
    compatible: 'สายร็อก/ฮิปฮอป',
    moodLine: 'ไม่ว่าไปที่ไหนก็พาความสดใสไปด้วยเสมอ ชอบแชร์ช่วงเวลาดีๆ ให้คนรอบตัว',
    accentHex: '#FB7185',
    accentSecondaryHex: '#FBBF24',
    accentBg: 'rgba(251, 113, 133, 0.14)',
    accentBorder: 'rgba(251, 113, 133, 0.4)',
    glowGradient:
      'radial-gradient(circle at 18% 12%, rgba(251, 113, 133, 0.30), transparent 52%), radial-gradient(circle at 86% 84%, rgba(251, 191, 36, 0.16), transparent 55%)',
    wrappedGradient:
      'linear-gradient(155deg, #3A1525 0%, #231426 48%, #0B0D12 100%)',
    hashtags: ['#เพลย์ลิสต์บอกนิสัย', '#สายป็อปไอดอล', '#ตัวตึงสายเอนเตอร์เทน'],
    trackTitle: 'Encore Lights & Confetti',
    trackArtist: 'Pop Anthem · 03:16',
    trackDurationSec: 196,
    coverImage: '/src/assets/images/result_pop_entertainer_1798194121180.jpg',
    coverAlt: 'บรรยากาศแสงไฟคอนเสิร์ตป็อปอันสดใสและอบอุ่น',
  },
  C: {
    key: 'C',
    emoji: '🔥',
    title: 'นักสู้ผู้ตรงไปตรงมา',
    genre: 'สายร็อก/ฮิปฮอป',
    shortLabel: 'ร็อก/ฮิปฮอป',
    description:
      'ชัดเจน รักอิสระ กล้าแสดงออก ลุยสุดทางและรักเพื่อนมาก',
    compatible: 'สายป็อป/ไอดอล',
    moodLine: 'ซื่อตรงกับหัวใจตัวเอง คิดยังไงพูดอย่างนั้น พร้อมยืนหยัดเพื่อคนที่แคร์เสมอ',
    accentHex: '#F97316',
    accentSecondaryHex: '#EF4444',
    accentBg: 'rgba(249, 115, 22, 0.15)',
    accentBorder: 'rgba(249, 115, 22, 0.42)',
    glowGradient:
      'radial-gradient(circle at 18% 12%, rgba(249, 115, 22, 0.32), transparent 52%), radial-gradient(circle at 86% 84%, rgba(239, 68, 68, 0.18), transparent 55%)',
    wrappedGradient:
      'linear-gradient(155deg, #3B1B0D 0%, #241214 48%, #0B0D12 100%)',
    hashtags: ['#เพลย์ลิสต์บอกนิสัย', '#สายร็อกฮิปฮอป', '#นักสู้ผู้ตรงไปตรงมา'],
    trackTitle: 'Front Row Overdrive',
    trackArtist: 'Heavy Beat · 02:58',
    trackDurationSec: 178,
    coverImage: '/src/assets/images/result_rock_fighter_1798194120581.jpg',
    coverAlt: 'เงากีตาร์ไฟฟ้าและไมโครโฟนบนเวทีท่ามกลางแสงไฟสีส้มร้อนแรง',
  },
  D: {
    key: 'D',
    emoji: '☕',
    title: 'ที่พักใจของทุกคน',
    genre: 'สาย R&B/โซล',
    shortLabel: 'R&B/โซล',
    description:
      'อบอุ่น ใจเย็น เป็นผู้ฟังที่ดี อยู่ใกล้แล้วสบายใจ',
    compatible: 'สายอินดี้',
    moodLine: 'ไม่ต้องพูดอะไรเยอะก็ทำให้คนข้างๆ รู้สึกปลอดภัย เหมือนเพลงโปรดที่เปิดฟังตอนดึก',
    accentHex: '#EAB308',
    accentSecondaryHex: '#F59E0B',
    accentBg: 'rgba(234, 179, 8, 0.14)',
    accentBorder: 'rgba(234, 179, 8, 0.4)',
    glowGradient:
      'radial-gradient(circle at 18% 12%, rgba(234, 179, 8, 0.28), transparent 52%), radial-gradient(circle at 86% 84%, rgba(245, 158, 11, 0.15), transparent 55%)',
    wrappedGradient:
      'linear-gradient(155deg, #32240C 0%, #1F1812 48%, #0B0D12 100%)',
    hashtags: ['#เพลย์ลิสต์บอกนิสัย', '#สายRNBโซล', '#ที่พักใจของทุกคน'],
    trackTitle: 'Warm Latte After Rain',
    trackArtist: 'Soul Comfort · 04:05',
    trackDurationSec: 245,
    coverImage: '/src/assets/images/result_rnb_comfort_1798194123235.jpg',
    coverAlt: 'แก้วกาแฟอุ่นๆ คู่กับเครื่องเล่นแผ่นเสียงใต้แสงโคมไฟสีอำพัน',
  },
};

export interface ScoreSummary {
  winner: ChoiceKey;
  counts: Record<ChoiceKey, number>;
  wasTieBrokenByQ5: boolean;
}

export function calculateQuizResult(answers: ChoiceKey[]): ScoreSummary {
  const counts: Record<ChoiceKey, number> = { A: 0, B: 0, C: 0, D: 0 };
  for (const ans of answers) {
    counts[ans] += 1;
  }

  const maxCount = Math.max(counts.A, counts.B, counts.C, counts.D);
  const leaders = (['A', 'B', 'C', 'D'] as ChoiceKey[]).filter(
    (key) => counts[key] === maxCount
  );

  // If tied, use Question 5's answer (index 4) as the tie-breaker per spec
  if (leaders.length > 1) {
    const q5Answer = answers[4] ?? leaders[0];
    return {
      winner: q5Answer,
      counts,
      wasTieBrokenByQ5: true,
    };
  }

  return {
    winner: leaders[0],
    counts,
    wasTieBrokenByQ5: false,
  };
}

export function buildShareMessage(
  result: PersonalityResult,
  playerName: string
): string {
  const trimmed = playerName.trim();
  const intro = trimmed
    ? `ผลทายนิสัยจากเพลย์ลิสต์ของ "${trimmed}"`
    : 'ผลทายนิสัยจากเพลย์ลิสต์ของฉัน';

  return [
    `${intro} 🎵`,
    `ได้ฉายา: ${result.emoji} ${result.title} (${result.genre})`,
    `"${result.description}"`,
    `คู่หูที่เข้ากันได้ดี: ${result.compatible}`,
    result.hashtags.join(' '),
    '',
    'ลองเล่นกันดูนะ: เพลย์ลิสต์บอกนิสัย — ลึกๆ แล้วคุณเป็นคนแบบไหน?',
  ].join('\n');
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

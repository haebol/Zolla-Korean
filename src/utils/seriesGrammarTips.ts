import type { UiLang } from '../context/I18nContext';
import type { UnifiedTipContent } from '../components/UnifiedStageTipBox';
import { toSafeTipLang } from '../components/UnifiedStageTipBox';

type L4 = Record<UiLang, string>;

interface LocalizedRuleEntry {
  badge: L4;
  desc: L4;
}

const pickL4 = (map: L4, lang: UiLang): string => map[lang] ?? map.ko;

// ============================================================================
// 1. BASIC CONSONANTS (14)
// ============================================================================
const CONSONANT_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '기본 자음 14자',
    en: '14 Basic Consonants',
    vi: '14 phụ âm cơ bản',
    bn: '১৪টি মৌলিক ব্যঞ্জনবর্ণ',
  },
  desc: {
    ko: '발음 기관의 모양을 본뜬 기본 자음 ㄱ~ㅎ! 자음을 눌러 소리와 단어를 확인해 보세요.',
    en: 'Tap any basic consonant (ㄱ–ㅎ) to hear how its shape reflects speech organs and sound.',
    vi: 'Chạm vào phụ âm cơ bản (ㄱ–ㅎ) để nghe âm thanh và xem từ vựng minh họa.',
    bn: 'যেকোনো মৌলিক ব্যঞ্জনবর্ণে (ㄱ–ㅎ) ট্যাপ করে উচ্চারণ ও উদাহরণ শব্দ দেখুন।',
  },
};

const CONSONANT_TIPS: Record<string, LocalizedRuleEntry> = {
  ㄱ: {
    badge: { ko: '기역 [초성 g · 받침 k]', en: 'Giyeok [Initial g · Final k]', vi: 'Giyeok [Đầu g · Cuối k]', bn: 'গিয়ক [শুরু g · শেষ k]' },
    desc: {
      ko: "첫소리(초성)에서는 [g], 받침(종성) 자리에서는 목을 막고 닫는 [k] 소리가 납니다.",
      en: "Pronounced [g] as an initial consonant, and stops silently as [k] in the final (batchim) position.",
      vi: "Ở đầu âm tiết đọc là [g], khi làm phụ âm cuối (patchim) thì chặn hơi như [k].",
      bn: "শুরুতে [g] এবং নিচে পাদচিম হিসেবে বসলে বাতাস আটকে [k] উচ্চারিত হয়।",
    },
  },
  ㄴ: {
    badge: { ko: '니은 [n]', en: 'Nieun [n]', vi: 'Nieun [n]', bn: 'নিউন [n]' },
    desc: {
      ko: "혀끝을 윗잇몸에 대고 코로 울리는 맑은 콧소리 [n]입니다.",
      en: "A clear nasal [n] made by touching your tongue tip to the upper gum ridge.",
      vi: "Âm mũi [n] trong trẻo khi đầu lưỡi chạm nhẹ vào lợi trên.",
      bn: "জিহ্বার আগা উপরের মাড়িতে ছুঁয়ে পরিষ্কার নাসিক্য ধ্বনি [n] উচ্চারণ হয়।",
    },
  },
  ㄷ: {
    badge: { ko: '디귿 [초성 d · 받침 t]', en: 'Digeut [Initial d · Final t]', vi: 'Digeut [Đầu d · Cuối t]', bn: 'দিগুত [শুরু d · শেষ t]' },
    desc: {
      ko: "첫소리(초성)에서는 부드러운 [d], 받침(종성) 자리에서는 혀끝을 막아 멈추는 [t] 소리가 납니다.",
      en: "Pronounced [d] at the start of a syllable, and stops cleanly as [t] in final (batchim) position.",
      vi: "Ở đầu âm tiết đọc là [d], khi làm phụ âm cuối (patchim) thì chặn đầu lưỡi như [t].",
      bn: "শুরুতে [d] এবং পাদচিম হিসেবে বসলে জিহ্বা দিয়ে আটকে [t] উচ্চারিত হয়।",
    },
  },
  ㄹ: {
    badge: { ko: '리을 [초성 r · 받침 l]', en: 'Rieul [Initial r · Final l]', vi: 'Rieul [Đầu r · Cuối l]', bn: 'রিউল [শুরু r · শেষ l]' },
    desc: {
      ko: "모음 앞 첫소리에서는 가볍게 튕기는 [r], 받침에서는 부드러운 [l] 소리가 납니다.",
      en: "Flaps like a light [r] before a vowel and becomes a smooth [l] as a final (batchim) consonant.",
      vi: "Ở đầu âm tiết nghe như [r] lướt nhẹ, khi làm phụ âm cuối đọc như [l].",
      bn: "স্বরের আগে হালকা [r] এবং পাদচিম হিসেবে কোমল [l] শোনায়।",
    },
  },
  ㅁ: {
    badge: { ko: '미음 [m]', en: 'Mieum [m]', vi: 'Mieum [m]', bn: 'মিউম [m]' },
    desc: {
      ko: "네모난 입 모양처럼 두 입술을 다물었다 떼며 내는 [m] 소리입니다.",
      en: "Shaped like a mouth; press both lips gently together to make the [m] sound.",
      vi: "Hình vuông giống đôi môi khép lại khi phát âm mũi [m].",
      bn: "মুখের আকৃতির মতো দুই ঠোঁট মিলিয়ে [m] ধ্বনি উচ্চারিত হয়।",
    },
  },
  ㅂ: {
    badge: { ko: '비읍 [초성 b · 받침 p]', en: 'Bieup [Initial b · Final p]', vi: 'Bieup [Đầu b · Cuối p]', bn: 'বিউপ [শুরু b · শেষ p]' },
    desc: {
      ko: "첫소리(초성)에서는 부드러운 [b], 받침(종성) 자리에서는 입술을 닫고 멈추는 [p] 소리가 납니다.",
      en: "Pronounced [b] at the start of a syllable, and closes the lips silently as [p] in final position.",
      vi: "Ở đầu âm tiết đọc là [b], khi làm phụ âm cuối thì mím môi ngắt hơi như [p].",
      bn: "শুরুতে [b] এবং পাদচিম হিসেবে দুই ঠোঁট বন্ধ করে [p] উচ্চারণ হয়।",
    },
  },
  ㅅ: {
    badge: { ko: '시옷 [초성 s · 받침 t]', en: 'Siot [Initial s · Final t]', vi: 'Siot [Đầu s · Cuối t]', bn: 'শিওত [শুরু s · শেষ t]' },
    desc: {
      ko: "첫소리에서는 [s] 소리('ㅣ' 앞에서는 영어 sh에 가까운 소리)이며, 받침에서는 [t]로 멈춥니다.",
      en: "Pronounced [s] initially (softer before 'ㅣ' like 'sh', written 'si'), and stops as [t] in batchim.",
      vi: "Ở đầu âm tiết đọc là [s] (trước 'ㅣ' nghe gần 'sh'), khi làm patchim đọc như [t].",
      bn: "শুরুতে [s] ('ㅣ'-এর আগে 'sh'-এর মতো, রোমান হরফে s) এবং পাদচিম হিসেবে [t] হয়।",
    },
  },
  ㅇ: {
    badge: { ko: '이응 [초성 무음 · 받침 ng]', en: 'Ieung [Initial silent · Final ng]', vi: 'Ieung [Đầu câm · Cuối ng]', bn: 'ইয়ুং [শুরু নিঃশব্দ · শেষ ng]' },
    desc: {
      ko: "첫소리에 오면 소리가 없고, 받침 자리에 올 때만 콧소리 [ng]가 납니다.",
      en: "Completely silent as an initial consonant, and pronounced [ng] only in final (batchim) position.",
      vi: "Đứng đầu âm tiết thì câm, chỉ phát âm [ng] khi đứng ở vị trí patchim.",
      bn: "শুরুতে থাকলে এর কোনো শব্দ নেই; কেবল নিচে পাদচিম হিসেবে বসলে [ng] উচ্চারণ হয়।",
    },
  },
  ㅈ: {
    badge: { ko: '지읒 [초성 j · 받침 t]', en: 'Jieut [Initial j · Final t]', vi: 'Jieut [Đầu j · Cuối t]', bn: 'জিউত [শুরু j · শেষ t]' },
    desc: {
      ko: "첫소리에서는 부드러운 [j] 소리이며, 받침 자리에 오면 혀끝을 막아 [t]로 멈춥니다.",
      en: "A clean [j] as an initial consonant; neutralizes to an unreleased [t] stop in batchim.",
      vi: "Ở đầu âm tiết đọc là [j] nhẹ; khi làm patchim thì chặn đầu lưỡi thành [t].",
      bn: "শুরুতে হালকা [j] এবং পাদচিম হিসেবে বসলে [t] ধ্বনিতে থেমে যায়।",
    },
  },
  ㅊ: {
    badge: { ko: '치읓 [초성 ch · 받침 t]', en: 'Chieut [Initial ch · Final t]', vi: 'Chieut [Đầu ch · Cuối t]', bn: 'চিউত [শুরু ch · শেষ t]' },
    desc: {
      ko: "첫소리에서는 공기를 강하게 내뿜는 [ch] 소리이며, 받침 자리에 오면 [t]로 멈춥니다.",
      en: "Strong aspirated [ch] at the start of a syllable; stops without breath as [t] in batchim.",
      vi: "Ở đầu âm tiết là âm bật hơi [ch]; khi làm patchim thì ngắt hơi thành [t].",
      bn: "শুরুতে জোরালো বাতাসসহ [ch] এবং পাদচিম হিসেবে [t] উচ্চারিত হয়।",
    },
  },
  ㅋ: {
    badge: { ko: '키읔 [k]', en: 'Kieuk [k]', vi: 'Kieuk [k]', bn: 'কিউক [k]' },
    desc: {
      ko: "첫소리에서는 공기를 힘껏 터뜨리는 거센 [k], 받침에서는 숨을 멈추고 [k]로 닫습니다.",
      en: "Released with a strong puff of air [k] at the start, and closed cleanly as [k] in batchim.",
      vi: "Ở đầu âm tiết bật hơi mạnh [k], khi làm patchim thì chặn hơi gọn như [k].",
      bn: "শুরুতে জোরালো বাতাসসহ [k] এবং পাদচিম হিসেবে বাতাস আটকে [k] হয়।",
    },
  },
  ㅌ: {
    badge: { ko: '티읕 [t]', en: 'Tieut [t]', vi: 'Tieut [t]', bn: 'তিউত [t]' },
    desc: {
      ko: "첫소리에서는 바람을 강하게 터뜨리는 [t], 받침에서는 혀끝을 막아 [t]로 닫습니다.",
      en: "Aspirated [t] with a crisp air puff initially, and an unreleased [t] stop in batchim.",
      vi: "Ở đầu âm tiết bật hơi mạnh [t], khi làm patchim thì chặn đầu lưỡi thành [t].",
      bn: "শুরুতে জোরালো [t] এবং পাদচিম হিসেবে জিহ্বা দিয়ে আটকে [t] হয়।",
    },
  },
  ㅍ: {
    badge: { ko: '피읖 [p]', en: 'Pieup [p]', vi: 'Pieup [p]', bn: 'পিউপ [p]' },
    desc: {
      ko: "첫소리에서는 입술에서 바람을 뿜는 [p], 받침에서는 입술을 다물어 [p]로 닫습니다.",
      en: "Pops both lips with a burst of breath [p] initially, and closes cleanly as [p] in batchim.",
      vi: "Ở đầu âm tiết bật hơi mạnh [p], khi làm patchim thì khép môi ngắt âm [p].",
      bn: "শুরুতে দুই ঠোঁট থেকে জোরালো [p] এবং পাদচিমে ঠোঁট বন্ধ করে [p] হয়।",
    },
  },
  ㅎ: {
    badge: { ko: '히읗 [초성 h · 받침 t]', en: 'Hieut [Initial h · Final t]', vi: 'Hieut [Đầu h · Cuối t]', bn: 'হিউত [শুরু h · শেষ t]' },
    desc: {
      ko: "첫소리에서는 목에서 숨을 내쉬는 [h]이며, 단독 음절 끝 받침 자리에 오면 [t]로 멈춥니다.",
      en: "A breathy [h] at the start of a syllable; neutralizes to [t] at the end of a standalone syllable.",
      vi: "Ở đầu âm tiết là âm thổi hơi [h]; đứng cuối âm tiết độc lập đọc như [t].",
      bn: "শুরুতে শ্বাস ছেড়ে [h] এবং স্বতন্ত্র শব্দের শেষে পাদচিম হিসেবে [t] হয়।",
    },
  },
};

export function getConsonantTip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  triggerWord: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(CONSONANT_OVERVIEW.badge, safeLang),
      desc: pickL4(CONSONANT_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-rose-700',
    };
  }
  const entry = CONSONANT_TIPS[char] ?? CONSONANT_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${char} · ${triggerWord}`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-rose-700',
  };
}

// ============================================================================
// 2. BASIC VOWELS (10)
// ============================================================================
const VOWEL_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '기본 모음 10자',
    en: '10 Basic Vowels',
    vi: '10 nguyên âm cơ bản',
    bn: '১০টি মৌলিক স্বরবর্ণ',
  },
  desc: {
    ko: '[하늘(·)], [땅(ㅡ)], [사람(ㅣ)]을 조합한 모음 [ㅏ~ㅣ]! 모음 앞에 무음 ㅇ을 붙여 소리 냅니다.',
    en: 'Built from [sky (·)], [earth (ㅡ)], and [human (ㅣ)]. Pair a vowel with silent ㅇ to read it!',
    vi: 'Cấu tạo từ [trời], [đất (ㅡ)], [người (ㅣ)]. Ghép nguyên âm với phụ âm câm ㅇ để đọc.',
    bn: '[আকাশ], [ভূমি (ㅡ)], [মানুষ (ㅣ)]-এর সমন্বয়ে গঠিত। নিঃশব্দ ㅇ যোগ করে পড়া হয়।',
  },
};

const VOWEL_TIPS: Record<string, LocalizedRuleEntry> = {
  ㅏ: {
    badge: { ko: '기본 모음 [a]', en: 'Vowel ㅏ [a]', vi: 'Nguyên âm ㅏ [a]', bn: 'স্বরবর্ণ ㅏ [a]' },
    desc: { ko: "입을 크게 벌리고 밝고 맑게 '아' 하고 발음합니다.", en: "Open your mouth wide for a bright, clear [a] as in 'father'.", vi: "Mở rộng miệng, phát âm sáng và rõ như [a].", bn: "মুখ বড় করে খুলে পরিষ্কার [a] উচ্চারণ করুন।" },
  },
  ㅑ: {
    badge: { ko: '이중 모음 느낌 [ya]', en: 'Vowel ㅑ [ya]', vi: 'Nguyên âm ㅑ [ya]', bn: 'স্বরবর্ণ ㅑ [ya]' },
    desc: { ko: "'ㅏ'에 짧은 획이 하나 더해져 [y]가 붙은 '야' 소리가 납니다.", en: "Add one extra stroke to ㅏ to prepend a [y] glide: [ya].", vi: "Thêm một nét vào ㅏ để thêm âm lướt [y], đọc là [ya].", bn: "ㅏ-তে আরেকটি দাগ যোগ হয়ে [y] ধ্বনিসহ 'য়া' [ya] হয়।" },
  },
  ㅓ: {
    badge: { ko: '기본 모음 [eo]', en: 'Vowel ㅓ [eo]', vi: 'Nguyên âm ㅓ [ơ]', bn: 'স্বরবর্ণ ㅓ [eo]' },
    desc: { ko: "입술을 둥글리지 않고 입안을 살짝 열어 편안히 '어' 발음합니다.", en: "Relax your lips and open slightly for a deep, rounded-free [eo] ('uh').", vi: "Thả lỏng môi, không tròn môi, mở nhẹ phát âm như [ơ].", bn: "ঠোঁট গোল না করে আলতো খুলে [eo] ('অ') উচ্চারণ করুন।" },
  },
  ㅕ: {
    badge: { ko: '획 추가 [yeo]', en: 'Vowel ㅕ [yeo]', vi: 'Nguyên âm ㅕ [yơ]', bn: 'স্বরবর্ণ ㅕ [yeo]' },
    desc: { ko: "'ㅓ'에 획이 하나 더해져 [y]가 붙은 '여' 소리가 납니다.", en: "Add one extra stroke to ㅓ for the [y] glide: [yeo].", vi: "Thêm một nét vào ㅓ tạo âm lướt [y], đọc là [yơ].", bn: "ㅓ-তে একটি দাগ বাড়িয়ে [yeo] ('ইয়') উচ্চারিত হয়।" },
  },
  ㅗ: {
    badge: { ko: '원순 모음 [o]', en: 'Vowel ㅗ [o]', vi: 'Nguyên âm ㅗ [ô]', bn: 'স্বরবর্ণ ㅗ [o]' },
    desc: { ko: "입술을 작고 동그랗게 오므려 '오' 하고 소리 냅니다.", en: "Round your lips into a small circle for a crisp [o].", vi: "Tròn môi gọn và đẩy âm [ô] rõ ràng.", bn: "ঠোঁট ছোট গোল করে পরিষ্কার [o] উচ্চারণ করুন।" },
  },
  ㅛ: {
    badge: { ko: '획 추가 [yo]', en: 'Vowel ㅛ [yo]', vi: 'Nguyên âm ㅛ [yô]', bn: 'স্বরবর্ণ ㅛ [yo]' },
    desc: { ko: "'ㅗ'에 획을 더해 둥근 입술로 '요' 하고 발음합니다.", en: "Add one stroke to ㅗ for [yo] with rounded lips.", vi: "Thêm một nét vào ㅗ với môi tròn để đọc là [yô].", bn: "ㅗ-তে একটি দাগ যোগ করে গোল ঠোঁটে [yo] উচ্চারণ করুন।" },
  },
  ㅜ: {
    badge: { ko: '원순 모음 [u]', en: 'Vowel ㅜ [u]', vi: 'Nguyên âm ㅜ [u]', bn: 'স্বরবর্ণ ㅜ [u]' },
    desc: { ko: "입술을 앞으로 쭉 내밀어 둥글게 '우' 발음합니다.", en: "Push rounded lips slightly forward to pronounce [u] ('oo').", vi: "Chu nhẹ môi về phía trước để phát âm [u].", bn: "গোল ঠোঁট সামান্য সামনে বাড়িয়ে [u] ('উ') উচ্চারণ করুন।" },
  },
  ㅠ: {
    badge: { ko: '획 추가 [yu]', en: 'Vowel ㅠ [yu]', vi: 'Nguyên âm ㅠ [yu]', bn: 'স্বরবর্ণ ㅠ [yu]' },
    desc: { ko: "'ㅜ'에 획을 하나 더해 '유' 소리를 냅니다.", en: "Add one stroke to ㅜ to pronounce [yu] ('you').", vi: "Thêm một nét vào ㅜ để đọc là [yu].", bn: "ㅜ-তে একটি দাগ যোগ হয়ে [yu] ('ইউ') হয়।" },
  },
  ㅡ: {
    badge: { ko: '평순 모음 [eu]', en: 'Vowel ㅡ [eu]', vi: 'Nguyên âm ㅡ [ư]', bn: 'স্বরবর্ণ ㅡ [eu]' },
    desc: { ko: "입술을 양옆으로 일자(ㅡ)로 당긴 채 힘을 빼고 '으' 발음합니다.", en: "Stretch your lips flat sideways like a horizontal line and voice [eu].", vi: "Kéo ngang môi thẳng như chữ ㅡ rồi phát âm [ư].", bn: "ঠোঁট দুই পাশে সোজা টেনে [eu] উচ্চারণ করুন।" },
  },
  ㅣ: {
    badge: { ko: '전설 모음 [i]', en: 'Vowel ㅣ [i]', vi: 'Nguyên âm ㅣ [i]', bn: 'স্বরবর্ণ ㅣ [i]' },
    desc: { ko: "세로선 모양처럼 미소 짓듯 입꼬리를 당겨 맑게 '이' 발음합니다.", en: "Smile slightly sideways to pronounce a bright [i] ('ee').", vi: "Nhếch nhẹ khóe miệng như mỉm cười để đọc rõ âm [i].", bn: "হালকা হাসির ভঙ্গিতে ঠোঁট টেনে পরিষ্কার [i] ('ই') বলুন।" },
  },
};

export function getVowelTip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  sound: string,
  triggerWord: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(VOWEL_OVERVIEW.badge, safeLang),
      desc: pickL4(VOWEL_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-sky-700',
    };
  }
  const entry = VOWEL_TIPS[char] ?? VOWEL_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${char} → [${sound}] · ${triggerWord}`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-sky-700',
  };
}

// ============================================================================
// 3. DOUBLE CONSONANTS (5)
// ============================================================================
const ADVANCED_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '쌍자음 5자 (된소리)',
    en: '5 Double Consonants',
    vi: '5 phụ âm đôi (âm căng)',
    bn: '৫টি যুক্ত ব্যঞ্জনবর্ণ',
  },
  desc: {
    ko: '예사자음을 두 개 나란히 써서 목에 힘을 주고 튕기듯 강하게 소리 내는 쌍자음입니다.',
    en: 'Written by doubling plain consonants—tense the throat briefly and release sharply without breath.',
    vi: 'Ghép đôi phụ âm thường—nén nhẹ thanh quản rồi bật dứt khoát không kèm luồng hơi.',
    bn: 'সাধারণ ব্যঞ্জনবর্ণ দ্বিগুণ করে গলায় চাপ দিয়ে বাতাস ছাড়াই তীব্রভাবে উচ্চারিত হয়।',
  },
};

const ADVANCED_TIPS: Record<string, LocalizedRuleEntry> = {
  ㄲ: {
    badge: { ko: '쌍기역 [kk]', en: 'Ssang-giyeok [kk]', vi: 'Âm căng ㄲ [kk]', bn: 'সাং-গিয়ক [kk]' },
    desc: { ko: "'ㄱ'을 겹쳐 바람 없이 목구멍에 힘을 모아 단단하게 '끄' 하고 냅니다.", en: "Double ㄱ—build brief tension at the back of the tongue and pop crisply without air.", vi: "Nhân đôi ㄱ, căng nhẹ cuống lưỡi và bật dứt khoát không bật hơi.", bn: "দ্বিগুণ ㄱ—গলায় হালকা চাপ দিয়ে বাতাস ছাড়াই দৃঢ় [kk] বলুন।" },
  },
  ㄸ: {
    badge: { ko: '쌍디귿 [tt]', en: 'Ssang-digeut [tt]', vi: 'Âm căng ㄸ [tt]', bn: 'সাং-দিগুত [tt]' },
    desc: { ko: "'ㄷ'을 겹쳐 혀끝에 힘을 모아 공기 새지 않게 또렷이 '뜨' 발음합니다.", en: "Double ㄷ—press the tongue tip firmly behind upper teeth and release sharply.", vi: "Nhân đôi ㄷ, ép chặt đầu lưỡi sau răng trên rồi bật gọn không hơi.", bn: "দ্বিগুণ ㄷ—দাঁতের পিছনে জিহ্বা শক্ত করে ধরে [tt] উচ্চারণ করুন।" },
  },
  ㅃ: {
    badge: { ko: '쌍비읍 [pp]', en: 'Ssang-bieup [pp]', vi: 'Âm căng ㅃ [pp]', bn: 'সাং-বিউপ [pp]' },
    desc: { ko: "'ㅂ'을 겹쳐 두 입술을 꼭 다물었다가 탄력 있게 '쁘' 하고 튕깁니다.", en: "Double ㅂ—press both lips tight and bounce open cleanly with zero air puff.", vi: "Nhân đôi ㅂ, mím chặt hai môi rồi bật nảy gọn không phì hơi.", bn: "দ্বিগুণ ㅂ—দুই ঠোঁট শক্ত করে মিলিয়ে নিঃশ্বাস ছাড়া [pp] বলুন।" },
  },
  ㅆ: {
    badge: { ko: '쌍시옷 [ss]', en: 'Ssang-siot [ss]', vi: 'Âm căng ㅆ [ss]', bn: 'সাং-শিওত [ss]' },
    desc: { ko: "'ㅅ'을 겹쳐 치아 틈으로 팽팽하고 날카롭게 '쓰' 소리를 냅니다.", en: "Double ㅅ—push a crisp, tense hiss right behind the front teeth.", vi: "Nhân đôi ㅅ, đẩy luồng âm căng sắc gọn qua kẽ răng trước.", bn: "দ্বিগুণ ㅅ—দাঁতের ফাঁক দিয়ে টানটান ও তীক্ষ্ণ [ss] ধ্বনি বের করুন।" },
  },
  ㅉ: {
    badge: { ko: '쌍지읒 [jj]', en: 'Ssang-jieut [jj]', vi: 'Âm căng ㅉ [jj]', bn: 'সাং-জিউত [jj]' },
    desc: { ko: "'ㅈ'을 겹쳐 혀바닥을 입천장에 꾹 눌렀다가 힘차게 '쯔' 하고 냅니다.", en: "Double ㅈ—press the tongue body firmly against the palate and release tightly.", vi: "Nhân đôi ㅈ, nén mặt lưỡi lên ngạc cứng rồi bật dứt khoát.", bn: "দ্বিগুণ ㅈ—তালুতে জিহ্বা চেপে ধরে তীব্র [jj] উচ্চারণ করুন।" },
  },
};

export function getAdvancedTip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  sound: string,
  triggerWord: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(ADVANCED_OVERVIEW.badge, safeLang),
      desc: pickL4(ADVANCED_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-amber-700',
    };
  }
  const entry = ADVANCED_TIPS[char] ?? ADVANCED_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${char} (${sound}) · ${triggerWord}`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-amber-700',
  };
}

// ============================================================================
// 4. COMPOUND VOWELS (11)
// ============================================================================
const COMPOUND_VOWEL_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '복합 모음 11자',
    en: '11 Compound Vowels',
    vi: '11 nguyên âm ghép',
    bn: '১১টি যৌগিক স্বরবর্ণ',
  },
  desc: {
    ko: '두 기본 모음을 빠르게 이어 붙여 하나의 소리로 만드는 복합 모음 ㅐ~ㅢ입니다.',
    en: 'Combine two basic vowels smoothly into one syllable: ㅐ through ㅢ.',
    vi: 'Kết hợp nhanh hai nguyên âm cơ bản thành một âm tiết duy nhất từ ㅐ đến ㅢ.',
    bn: 'দুটি মৌলিক স্বরবর্ণ দ্রুত মিলিয়ে একটি সিলেবলে উচ্চারণ হয় (ㅐ–ㅢ)।',
  },
};

const COMPOUND_VOWEL_TIPS: Record<string, LocalizedRuleEntry> = {
  ㅐ: {
    badge: { ko: 'ㅏ + ㅣ → 애 [ae]', en: 'ㅏ + ㅣ → ㅐ [ae]', vi: 'ㅏ + ㅣ → ㅐ [ae]', bn: 'ㅏ + ㅣ → ㅐ [ae]' },
    desc: { ko: "'ㅏ'에 'ㅣ'가 합쳐진 소리로 입을 살짝 넓혀 '애'라고 읽습니다.", en: "Blends ㅏ + ㅣ; open a bit wider for [ae] (similar to 'eh/a' in 'care').", vi: "Ghép ㅏ + ㅣ, mở miệng rộng hơn một chút khi đọc [ae/e].", bn: "ㅏ এবং ㅣ-এর মিশ্রণে মুখ একটু চওড়া করে [ae] উচ্চারণ হয়।" },
  },
  ㅒ: {
    badge: { ko: 'ㅑ + ㅣ → 얘 [yae]', en: 'ㅑ + ㅣ → ㅒ [yae]', vi: 'ㅑ + ㅣ → ㅒ [yae]', bn: 'ㅑ + ㅣ → ㅒ [yae]' },
    desc: { ko: "'ㅑ'와 'ㅣ'가 만나 [y]가 더해진 '얘' 소리가 됩니다.", en: "Blends ㅑ + ㅣ, pronouncing a crisp [yae] ('yeh').", vi: "Ghép ㅑ + ㅣ thành âm lướt [yae].", bn: "ㅑ ও ㅣ মিলিয়ে [yae] ('ইয়ে') উচ্চারিত হয়।" },
  },
  ㅔ: {
    badge: { ko: 'ㅓ + ㅣ → 에 [e]', en: 'ㅓ + ㅣ → ㅔ [e]', vi: 'ㅓ + ㅣ → ㅔ [ê/e]', bn: 'ㅓ + ㅣ → ㅔ [e]' },
    desc: { ko: "'ㅓ'에 'ㅣ'가 합쳐져 깔끔하게 '에'라고 발음합니다.", en: "Blends ㅓ + ㅣ cleanly into [e] as in 'met'.", vi: "Ghép ㅓ + ㅣ đọc gọn gàng là [e/ê].", bn: "ㅓ ও ㅣ যুক্ত হয়ে পরিষ্কার [e] ('এ') শোনায়।" },
  },
  ㅖ: {
    badge: { ko: 'ㅕ + ㅣ → 예 [ye]', en: 'ㅕ + ㅣ → ㅖ [ye]', vi: 'ㅕ + ㅣ → ㅖ [yê]', bn: 'ㅕ + ㅣ → ㅖ [ye]' },
    desc: { ko: "'ㅕ'와 'ㅣ'가 합쳐진 '예'이며, 감탄과 대답('네/예')에도 자주 쓰입니다.", en: "Blends ㅕ + ㅣ into [ye], commonly used in '예 (yes)' and '계란'.", vi: "Ghép ㅕ + ㅣ thành [yê], thường gặp trong từ '예' và '계란'.", bn: "ㅕ ও ㅣ মিলে [ye] ('ইয়ে') হয়।" },
  },
  ㅘ: {
    badge: { ko: 'ㅗ + ㅏ → 와 [wa]', en: 'ㅗ + ㅏ → ㅘ [wa]', vi: 'ㅗ + ㅏ → ㅘ [wa]', bn: 'ㅗ + ㅏ → ㅘ [wa]' },
    desc: { ko: "'ㅗ'에서 빠르게 'ㅏ'로 벌리며 자연스럽게 '와' 소리를 냅니다.", en: "Glide quickly from rounded ㅗ into wide ㅏ to say [wa].", vi: "Chuyển nhanh từ tròn môi ㅗ sang mở rộng ㅏ thành [wa].", bn: "গোল ㅗ থেকে দ্রুত ㅏ খুলে [wa] ('ওয়া') বলুন।" },
  },
  ㅙ: {
    badge: { ko: 'ㅗ + ㅐ → 왜 [wae]', en: 'ㅗ + ㅐ → ㅙ [wae]', vi: 'ㅗ + ㅐ → ㅙ [wae]', bn: 'ㅗ + ㅐ → ㅙ [wae]' },
    desc: { ko: "'ㅗ'와 'ㅐ'가 이어져 '왜?'처럼 또렷한 [wae] 소리가 납니다.", en: "Glide from ㅗ into ㅐ to make [wae] as in '왜 (why)'.", vi: "Lướt nhanh từ ㅗ sang ㅐ thành âm [wae] như '왜 (tại sao)'.", bn: "ㅗ থেকে ㅐ-তে দ্রুত গেলে [wae] ('ওয়ে') ধ্বনি হয়।" },
  },
  ㅚ: {
    badge: { ko: 'ㅗ + ㅣ → 외 [oe]', en: 'ㅗ + ㅣ → ㅚ [oe]', vi: 'ㅗ + ㅣ → ㅚ [oe]', bn: 'ㅗ + ㅣ → ㅚ [oe]' },
    desc: { ko: "로마자 표기는 [oe]이며, 'ㅗ'와 'ㅣ'가 결합해 현대 한국어에서는 '웨'에 가깝게 발음합니다.", en: "Romanized [oe]; combines ㅗ + ㅣ and sounds smoothly like '웨' in modern Korean.", vi: "Phiên âm chuẩn là [oe]; kết hợp ㅗ + ㅣ, trong tiếng Hàn hiện đại phát âm gần như '웨'.", bn: "প্রমিত রোমান হরফে [oe]; ㅗ ও ㅣ মিলে আধুনিক কোরিয়ানে '웨'-এর মতো শোনায়।" },
  },
  ㅝ: {
    badge: { ko: 'ㅜ + ㅓ → 워 [wo]', en: 'ㅜ + ㅓ → ㅝ [wo]', vi: 'ㅜ + ㅓ → ㅝ [uơ/wo]', bn: 'ㅜ + ㅓ → ㅝ [wo]' },
    desc: { ko: "'ㅜ'에서 'ㅓ'로 부드럽게 이어 '워'라고 발음합니다.", en: "Glide smoothly from ㅜ into ㅓ to pronounce [wo].", vi: "Chuyển mượt từ ㅜ sang ㅓ để đọc thành [uơ/wo].", bn: "ㅜ থেকে দ্রুত ㅓ-তে গিয়ে [wo] উচ্চারিত হয়।" },
  },
  ㅞ: {
    badge: { ko: 'ㅜ + ㅔ → 웨 [we]', en: 'ㅜ + ㅔ → ㅞ [we]', vi: 'ㅜ + ㅔ → ㅞ [wê]', bn: 'ㅜ + ㅔ → ㅞ [we]' },
    desc: { ko: "'ㅜ'와 'ㅔ'가 빠르게 합쳐져 '웨' 소리가 됩니다.", en: "Blends ㅜ + ㅔ swiftly into [we] as in '웨딩 (wedding)'.", vi: "Kết hợp nhanh ㅜ + ㅔ thành âm [wê] như '웨딩'.", bn: "ㅜ ও ㅔ দ্রুত যুক্ত হয়ে [we] শোনায়।" },
  },
  ㅟ: {
    badge: { ko: 'ㅜ + ㅣ → 위 [wi]', en: 'ㅜ + ㅣ → ㅟ [wi]', vi: 'ㅜ + ㅣ → ㅟ [wi]', bn: 'ㅜ + ㅣ → ㅟ [wi]' },
    desc: { ko: "입술을 오므린 'ㅜ'에서 빠르게 'ㅣ'로 펴며 '위'를 발음합니다.", en: "Start with rounded ㅜ and glide straight into ㅣ for [wi] ('we').", vi: "Từ môi tròn ㅜ kéo nhanh sang ㅣ để đọc là [wi].", bn: "গোল ㅜ থেকে দ্রুত ㅣ-তে সরে [wi] ('উই') উচ্চারিত হয়।" },
  },
  ㅢ: {
    badge: { ko: 'ㅡ + ㅣ → 의 [ui]', en: 'ㅡ + ㅣ → ㅢ [ui]', vi: 'ㅡ + ㅣ → ㅢ [ui]', bn: 'ㅡ + ㅣ → ㅢ [ui]' },
    desc: { ko: "평평한 'ㅡ'에서 빠르게 'ㅣ'로 이어 '의'라고 읽으며, 조사로 쓰일 땐 [에]로도 읽습니다.", en: "Glide swiftly from flat ㅡ into ㅣ ([ui]); also read as [e] when used as possessive '의'.", vi: "Lướt nhanh từ ㅡ sang ㅣ ([ui]); khi là trợ từ sở hữu có thể đọc là [e].", bn: "সোজা ㅡ থেকে ㅣ-তে গিয়ে [ui] হয়; সম্বন্ধ পদে [e] হিসেবেও পড়া হয়।" },
  },
};

export function getCompoundVowelTip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  sound: string,
  triggerWord: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(COMPOUND_VOWEL_OVERVIEW.badge, safeLang),
      desc: pickL4(COMPOUND_VOWEL_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-emerald-700',
    };
  }
  const entry = COMPOUND_VOWEL_TIPS[char] ?? COMPOUND_VOWEL_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${char} → [${sound}] · ${triggerWord}`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-emerald-700',
  };
}

// ============================================================================
// 5. REPRESENTATIVE BATCHIM 7 (대표받침 7종)
// ============================================================================
const BATCHIM_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '대표받침 7종',
    en: '7 Final Consonant Sounds',
    vi: '7 âm cuối đại diện',
    bn: '৭টি মূল পাদচিম ধ্বনি',
  },
  desc: {
    ko: '한국어 받침 소리는 딱 7개 [ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ]로만 소리 납니다! 가나다라마바사 대신 "가느다란 물방울"로 기억하세요.',
    en: 'Every Korean final consonant reduces to just 7 sounds: [ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ]!',
    vi: 'Mọi phụ âm cuối tiếng Hàn đều quy về đúng 7 âm đại diện: [ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ]!',
    bn: 'কোরিয়ান সব শেষ ব্যঞ্জনবর্ণ (পাদচিম) মাত্র ৭টি ধ্বনিতে সীমাবদ্ধ: [ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ]।',
  },
};

const BATCHIM_TIPS: Record<string, LocalizedRuleEntry> = {
  ㄱ: {
    badge: { ko: '받침 ㄱ [-k]', en: 'Final ㄱ [-k]', vi: 'Patchim ㄱ [-k]', bn: 'পাদচিম ㄱ [-k]' },
    desc: { ko: "혀뿌리로 목을 살짝 막은 채 공기를 터뜨리지 않고 '윽' 하고 닫아 줍니다.", en: "Close the back of your tongue softly against the palate without releasing air ('-k').", vi: "Chặn nhẹ cuống lưỡi và giữ kín hơi, không bật ra ngoài.", bn: "জিহ্বার গোড়া দিয়ে বাতাস আটকে রেখে না ছেড়ে [k] শেষ করুন।" },
  },
  ㄴ: {
    badge: { ko: '받침 ㄴ [-n]', en: 'Final ㄴ [-n]', vi: 'Patchim ㄴ [-n]', bn: 'পাদচিম ㄴ [-n]' },
    desc: { ko: "혀끝을 윗잇몸에 붙여 코로 부드럽게 울려 주며 '은' 하고 끝냅니다.", en: "Touch your tongue tip behind the upper teeth and hum gently through the nose ('-n').", vi: "Đặt đầu lưỡi chạm lợi trên và ngân nhẹ âm mũi [-n].", bn: "দাঁতের উপরের মাড়িতে জিহ্বার আগা ছুঁয়ে নাক দিয়ে [-n] ধ্বনি শেষ করুন।" },
  },
  ㄷ: {
    badge: { ko: '받침 ㄷ [-t]', en: 'Final ㄷ [-t]', vi: 'Patchim ㄷ [-t]', bn: 'পাদচিম ㄷ [-t]' },
    desc: { ko: "혀끝으로 윗잇몸 뒤를 막은 채 바람을 내뱉지 않고 '읃' 하고 멈춥니다.", en: "Stop the airflow cleanly with your tongue tip behind the upper teeth without a release puff ('-t').", vi: "Chặn đầu lưỡi sau răng trên và dừng hơi dứt khoát không bật.", bn: "জিহ্বার ডগা দিয়ে বাতাস আটকে কোনো ঝাঁক ছাড়াই [-t] থামান।" },
  },
  ㄹ: {
    badge: { ko: '받침 ㄹ [-l]', en: 'Final ㄹ [-l]', vi: 'Patchim ㄹ [-l]', bn: 'পাদচিম ㄹ [-l]' },
    desc: { ko: "혀끝을 입천장에 가볍게 대어 부드러운 [l] 소리로 '을' 하고 마무리합니다.", en: "Curl and rest your tongue tip gently on the ridge for a smooth [-l] sound.", vi: "Uốn nhẹ đầu lưỡi chạm vòm miệng để kết thúc bằng âm [-l] mềm mại.", bn: "জিহ্বার আগা তালুতে হালকা ছুঁয়ে কোমল [-l] ধ্বনি দিন।" },
  },
  ㅁ: {
    badge: { ko: '받침 ㅁ [-m]', en: 'Final ㅁ [-m]', vi: 'Patchim ㅁ [-m]', bn: 'পাদচিম ㅁ [-m]' },
    desc: { ko: "두 입술을 다물어 코로 울리며 '음' 하고 닫아 줍니다.", en: "Close both lips gently and let the sound resonate through your nose ('-m').", vi: "Khép nhẹ hai môi và ngân âm mũi [-m] êm ái.", bn: "দুই ঠোঁট বন্ধ করে নাকের ভেতর দিয়ে [-m] গুঞ্জরিত করুন।" },
  },
  ㅂ: {
    badge: { ko: '받침 ㅂ [-p]', en: 'Final ㅂ [-p]', vi: 'Patchim ㅂ [-p]', bn: 'পাদচিম ㅂ [-p]' },
    desc: { ko: "두 입술을 꾹 다물어 소리를 딱 멈춘 채 터뜨리지 않고 '읍' 하고 끝냅니다.", en: "Press both lips shut to stop the sound cleanly without popping air out ('-p').", vi: "Mím chặt hai môi để ngắt hơi gọn, không bật tiếng ra ngoài.", bn: "দুই ঠোঁট চেপে ধরে বাতাস না ছেড়েই [-p] শেষ করুন।" },
  },
  ㅇ: {
    badge: { ko: '받침 ㅇ [-ng]', en: 'Final ㅇ [-ng]', vi: 'Patchim ㅇ [-ng]', bn: 'পাদচিম ㅇ [-ng]' },
    desc: { ko: "입안을 열어 둔 채 목 뒤쪽을 울리는 콧소리 [-ng]으로 '응' 하고 냅니다.", en: "Keep your mouth slightly open and let [-ng] resonate softly from the back.", vi: "Mở nhẹ khoang miệng và ngân âm mũi sâu [-ng] ở cuống họng.", bn: "মুখ খোলা রেখে পেছন দিক থেকে নাসিক্য [-ng] ধ্বনি দিন।" },
  },
};

export function getBatchimTip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  triggerWord: string,
  sampleSyllable: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(BATCHIM_OVERVIEW.badge, safeLang),
      desc: pickL4(BATCHIM_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-emerald-700',
    };
  }
  const entry = BATCHIM_TIPS[char] ?? BATCHIM_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${sampleSyllable} · ${triggerWord}`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-emerald-700',
  };
}

// ============================================================================
// 6. BATCHIM NEUTRALIZATION 8 (대표받침 변신 8종 · 끝소리 규칙)
// ============================================================================
const BATCHIM2_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '음절의 끝소리 규칙 (8종)',
    en: 'Final Consonant Neutralization (8)',
    vi: 'Quy tắc biến âm cuối (8 chữ)',
    bn: 'পাদচিম ধ্বনি রূপান্তর (৮টি)',
  },
  desc: {
    ko: '[ㅋ/ㄲ → ㄱ], [ㅌ/ㅊ/ㅅ/ㅈ/ㅆ → ㄷ], [ㅍ → ㅂ]! 어떤 받침도 끝에서는 7대표 소리로 바뀝니다.',
    en: '[ㅋ/ㄲ → ㄱ], [ㅌ/ㅊ/ㅅ/ㅈ/ㅆ → ㄷ], [ㅍ → ㅂ] — at syllable end, all turn into 7 core sounds!',
    vi: '[ㅋ/ㄲ → ㄱ], [ㅌ/ㅊ/ㅅ/ㅈ/ㅆ → ㄷ], [ㅍ → ㅂ] — ở cuối âm tiết đều đổi về 7 âm đại diện!',
    bn: '[ㅋ/ㄲ → ㄱ], [ㅌ/ㅊ/ㅅ/ㅈ/ㅆ → ㄷ], [ㅍ → ㅂ] — শব্দের শেষে সব পাদচিম ৭টি মূল ধ্বনিতে বদলায়!',
  },
};

const BATCHIM2_TIPS: Record<string, LocalizedRuleEntry> = {
  ㅋ: {
    badge: { ko: 'ㅋ → [ㄱ] 대표음화 [-k]', en: 'ㅋ → [ㄱ] Final [-k]', vi: 'ㅋ → [ㄱ] Âm cuối [-k]', bn: 'ㅋ → [ㄱ] পাদচিম [-k]' },
    desc: { ko: "받침 'ㅋ'은 거센소리를 못 내고 대표받침 [ㄱ](-k)으로 발음됩니다 (부엌 → [부억]).", en: "Final 'ㅋ' cannot release aspiration at the end and becomes [ㄱ] (-k) (부엌 → [부억]).", vi: "Ở vị trí patchim, 'ㅋ' không bật hơi được nên đổi thành [ㄱ] (-k) (부엌 → [부억]).", bn: "শেষে 'ㅋ' শ্বাস ছাড়তে না পেরে [ㄱ] (-k) হয়ে যায় (부엌 → [부억])।" },
  },
  ㄲ: {
    badge: { ko: 'ㄲ → [ㄱ] 대표음화 [-k]', en: 'ㄲ → [ㄱ] Final [-k]', vi: 'ㄲ → [ㄱ] Âm cuối [-k]', bn: 'ㄲ → [ㄱ] পাদচিম [-k]' },
    desc: { ko: "쌍자음 'ㄲ' 받침도 끝에서는 [ㄱ](-k) 하나로 소리 납니다 (밖 → [박]).", en: "Double consonant 'ㄲ' in final position reduces to single [ㄱ] (-k) (밖 → [박]).", vi: "Phụ âm đôi 'ㄲ' khi làm patchim đọc như một âm [ㄱ] (-k) (밖 → [박]).", bn: "যুক্ত ব্যঞ্জন 'ㄲ' পাদচিম হিসেবে একক [ㄱ] (-k) শোনায় (밖 → [박])।" },
  },
  ㅌ: {
    badge: { ko: 'ㅌ → [ㄷ] 대표음화 [-t]', en: 'ㅌ → [ㄷ] Final [-t]', vi: 'ㅌ → [ㄷ] Âm cuối [-t]', bn: 'ㅌ → [ㄷ] পাদচিম [-t]' },
    desc: { ko: "받침 'ㅌ'은 혀끝을 막는 대표 소리 [ㄷ](-t)으로 발음됩니다 (밭 → [받]).", en: "Final 'ㅌ' loses aspiration and sounds like [ㄷ] (-t) (밭 → [받]).", vi: "Patchim 'ㅌ' mất hơi bật và đọc thành âm tắc [ㄷ] (-t) (밭 → [받]).", bn: "পাদচিম 'ㅌ' বাতাস আটকে [ㄷ] (-t) উচ্চারিত হয় (밭 → [받])।" },
  },
  ㅅ: {
    badge: { ko: 'ㅅ → [ㄷ] 대표음화 [-t]', en: 'ㅅ → [ㄷ] Final [-t]', vi: 'ㅅ → [ㄷ] Âm cuối [-t]', bn: 'ㅅ → [ㄷ] পাদচিম [-t]' },
    desc: { ko: "받침 'ㅅ'은 새는 소리를 내지 않고 혀끝으로 막아 [ㄷ](-t) 소리가 납니다 (옷 → [옫]).", en: "Final 'ㅅ' stops the tongue at the gum ridge instead of hissing, sounding [ㄷ] (-t) (옷 → [옫]).", vi: "Patchim 'ㅅ' không xì hơi mà chặn đầu lưỡi thành âm [ㄷ] (-t) (옷 → [옫]).", bn: "পাদচিম 'ㅅ' শিস না দিয়ে জিহ্বা দিয়ে আটকে [ㄷ] (-t) শোনায় (옷 → [옫])।" },
  },
  ㅆ: {
    badge: { ko: 'ㅆ → [ㄷ] 대표음화 [-t]', en: 'ㅆ → [ㄷ] Final [-t]', vi: 'ㅆ → [ㄷ] Âm cuối [-t]', bn: 'ㅆ → [ㄷ] পাদচিম [-t]' },
    desc: { ko: "쌍시옷 'ㅆ' 받침도 끝에서는 [ㄷ](-t)으로 멈춰 발음됩니다 (있다 → [읻따]).", en: "Double 'ㅆ' in final position also stops cleanly as [ㄷ] (-t) (있다 → [읻따]).", vi: "Patchim 'ㅆ' cũng dừng âm thành [ㄷ] (-t) và làm căng âm sau (있다 → [읻따]).", bn: "পাদচিম 'ㅆ'-ও শেষে [ㄷ] (-t) হয়ে যায় (있다 → [읻따])।" },
  },
  ㅈ: {
    badge: { ko: 'ㅈ → [ㄷ] 대표음화 [-t]', en: 'ㅈ → [ㄷ] Final [-t]', vi: 'ㅈ → [ㄷ] Âm cuối [-t]', bn: 'ㅈ → [ㄷ] পাদচিম [-t]' },
    desc: { ko: "받침 'ㅈ' 역시 끝소리에서는 대표음 [ㄷ](-t)으로 소리 납니다 (빚다 → [빋따]).", en: "Final 'ㅈ' neutralizes to the core stop [ㄷ] (-t) at syllable end (빚다 → [빋따]).", vi: "Patchim 'ㅈ' ở cuối âm tiết cũng quy về âm [ㄷ] (-t) (빚다 → [빋따]).", bn: "পাদচিম 'ㅈ' শব্দের শেষে [ㄷ] (-t) হিসেবে উচ্চারিত হয় (빚다 → [빋따])।" },
  },
  ㅊ: {
    badge: { ko: 'ㅊ → [ㄷ] 대표음화 [-t]', en: 'ㅊ → [ㄷ] Final [-t]', vi: 'ㅊ → [ㄷ] Âm cuối [-t]', bn: 'ㅊ → [ㄷ] পাদচিম [-t]' },
    desc: { ko: "받침 'ㅊ'도 끝에서 바람을 터뜨리지 못해 [ㄷ](-t)으로 발음됩니다 (꽃 → [꼳]).", en: "Final 'ㅊ' stops without releasing air and sounds like [ㄷ] (-t) (꽃 → [꼳]).", vi: "Patchim 'ㅊ' không bật hơi được nên đọc thành [ㄷ] (-t) (꽃 → [꼳]).", bn: "পাদচিম 'ㅊ' বাতাস না ছেড়ে [ㄷ] (-t)-এ পরিণত হয় (꽃 → [꼳])।" },
  },
  ㅍ: {
    badge: { ko: 'ㅍ → [ㅂ] 대표음화 [-p]', en: 'ㅍ → [ㅂ] Final [-p]', vi: 'ㅍ → [ㅂ] Âm cuối [-p]', bn: 'ㅍ → [ㅂ] পাদচিম [-p]' },
    desc: { ko: "받침 'ㅍ'은 입술을 막은 채 거센 공기를 내지 않고 [ㅂ](-p)으로 발음합니다 (높다 → [놉따]).", en: "Final 'ㅍ' shuts the lips without releasing aspiration, sounding like [ㅂ] (-p) (높다 → [놉따]).", vi: "Patchim 'ㅍ' khép chặt môi và đọc như [ㅂ] (-p) (높다 → [놉따]).", bn: "পাদচিম 'ㅍ' ঠোঁট বন্ধ করে [ㅂ] (-p)-এর মতো উচ্চারিত হয় (높다 → [놉따])।" },
  },
};

export function getBatchim2Tip(
  lang: UiLang,
  isWalking: boolean,
  char: string,
  repSound: string,
  triggerWord: string,
  pronunciation: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(BATCHIM2_OVERVIEW.badge, safeLang),
      desc: pickL4(BATCHIM2_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-sky-700',
    };
  }
  const entry = BATCHIM2_TIPS[char] ?? BATCHIM2_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: `${char} → [${repSound}] · ${triggerWord} [${pronunciation}]`,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-sky-700',
  };
}

// ============================================================================
// 7. DOUBLE BATCHIM 14/15 (겹받침 앞소리 / 뒷소리·예외)
// ============================================================================
const DOUBLE_FRONT_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '겹받침 11종 (앞6 · 뒤3 · 예외2)',
    en: 'Double Finals (6 Front · 3 Back · 2 Exc.)',
    vi: 'Patchim đôi (6 Trước · 3 Sau · 2 Ngoại lệ)',
    bn: 'যুক্ত পাদচিম (৬ প্রথম · ৩ দ্বিতীয় · ২ ব্যতিক্রম)',
  },
  desc: {
    ko: '앞소리 6종[ㄳ·ㄵ·ㄼ·ㄽ·ㄾ·ㅄ], 뒷소리 3종[ㄺ·ㄻ·ㄿ], 필수 예외[밟다·읽고]까지 한 번에 정리합니다!',
    en: 'Master all 6 front finals [ㄳ·ㄵ·ㄼ·ㄽ·ㄾ·ㅄ], 3 back finals [ㄺ·ㄻ·ㄿ], and 2 core exceptions [밟다·읽고]!',
    vi: 'Nắm trọn 6 âm trước [ㄳ·ㄵ·ㄼ·ㄽ·ㄾ·ㅄ], 3 âm sau [ㄺ·ㄻ·ㄿ] và 2 ngoại lệ [밟다·읽고]!',
    bn: 'একসাথে ৬টি প্রথম [ㄳ·ㄵ·ㄼ·ㄽ·ㄾ·ㅄ], ৩টি দ্বিতীয় [ㄺ·ㄻ·ㄿ] এবং ২টি ব্যতিক্রম [밟다·읽고] শিখুন!',
  },
};

const DOUBLE_BACK_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: 'ㅎ · ㄶ · ㅀ 받침 특별편',
    en: 'Final ㅎ · ㄶ · ㅀ Special Rules',
    vi: 'Quy tắc đặc biệt ㅎ · ㄶ · ㅀ',
    bn: 'শেষ ㅎ · ㄶ · ㅀ বিশেষ নিয়ম',
  },
  desc: {
    ko: '[ㅎ, ㄶ, ㅀ] 받침은 뒤 음절에 따라 ㅎ 탈락(노아/마나/시러), ㄴ 동화(논는), 거센소리 축약(만코/실타)으로 변합니다!',
    en: 'Finals [ㅎ, ㄶ, ㅀ] drop before vowels (노아/마나/시러), assimilate to ㄴ (논는), or aspirate [ㄱ/ㄷ/ㅈ] (만코/실타)!',
    vi: 'Các âm cuối [ㅎ, ㄶ, ㅀ] biến mất trước nguyên âm (노아/마나/시러), biến thành ㄴ (논는) hoặc bật hơi (만코/실타)!',
    bn: 'শেষ [ㅎ, ㄶ, ㅀ] স্বরবর্ণের আগে লোপ পায় (노아/마나/시러), ㄴ হয় (논는) বা মহাপ্রাণ হয় (만코/실타)!',
  },
};

const DOUBLE_BATCHIM_TIPS: Record<string, LocalizedRuleEntry> = {
  ㄳ: {
    badge: { ko: '앞소리 ㄳ → [ㄱ]', en: 'Front Sound ㄳ → [ㄱ]', vi: 'Âm trước ㄳ → [ㄱ]', bn: 'প্রথম ধ্বনি ㄳ → [ㄱ]' },
    desc: { ko: "겹받침 'ㄳ'은 뒤의 'ㅅ'을 탈락시키고 앞소리 [ㄱ]으로 발음합니다 (몫 → [목]).", en: "In final 'ㄳ', 'ㅅ' drops and only front [ㄱ] is pronounced (몫 → [목]).", vi: "Trong patchim 'ㄳ', âm 'ㅅ' lược bỏ và chỉ đọc âm trước [ㄱ] (몫 → [목]).", bn: "'ㄳ'-এ পরের 'ㅅ' বাদ পড়ে শুধু সামনের [ㄱ] উচ্চারিত হয় (몫 → [목])।" },
  },
  ㄵ: {
    badge: { ko: '앞소리 ㄵ → [ㄴ]', en: 'Front Sound ㄵ → [ㄴ]', vi: 'Âm trước ㄵ → [ㄴ]', bn: 'প্রথম ধ্বনি ㄵ → [ㄴ]' },
    desc: { ko: "겹받침 'ㄵ'은 뒤 'ㅈ'을 빼고 앞소리 [ㄴ]으로 발음하며 뒤 자음은 된소리가 됩니다 (앉다 → [안따]).", en: "Front [ㄴ] is kept and triggers tensification on the following consonant (앉다 → [안따]).", vi: "Giữ lại âm trước [ㄴ] và làm căng phụ âm theo sau (앉다 → [안따]).", bn: "প্রথম ধ্বনি [ㄴ] থাকে এবং পরের বর্ণকে শক্ত করে (앉다 → [안따])।" },
  },
  ㄶ: {
    badge: { ko: '겹받침 ㄶ → [ㄴ]', en: 'Final ㄶ → [ㄴ]', vi: 'Âm cuối ㄶ → [ㄴ]', bn: 'পাদচিম ㄶ → [ㄴ]' },
    desc: { ko: "겹받침 'ㄶ'은 'ㅎ'이 소리를 잃고 앞소리 [ㄴ]으로 발음됩니다 (많네 → [만네]).", en: "Final 'ㄶ' drops 'ㅎ' and reads as front [ㄴ] (많네 → [만네]).", vi: "Patchim 'ㄶ' bỏ âm 'ㅎ' và chỉ đọc âm trước [ㄴ] (많네 → [만네]).", bn: "'ㄶ'-এ 'ㅎ' নীরব থাকে এবং সামনের [ㄴ] পড়া হয় (많네 → [만네])।" },
  },
  짧다: {
    badge: { ko: '원칙 ㄼ → [ㄹ]', en: 'Standard ㄼ → [ㄹ]', vi: 'Quy tắc ㄼ → [ㄹ]', bn: 'সাধারণ ㄼ → [ㄹ]' },
    desc: { ko: "'ㄼ'은 원칙적으로 앞소리 [ㄹ]을 발음합니다 (짧다 → [짤따]).", en: "By standard rule, 'ㄼ' pronounces its front consonant [ㄹ] (짧다 → [짤따]).", vi: "Theo quy tắc chuẩn, 'ㄼ' đọc âm trước là [ㄹ] (짧다 → [짤따]).", bn: "সাধারণ নিয়মে 'ㄼ'-এ সামনের [ㄹ] উচ্চারিত হয় (짧다 → [짤따])।" },
  },
  ㄽ: {
    badge: { ko: '앞소리 ㄽ → [ㄹ]', en: 'Front Sound ㄽ → [ㄹ]', vi: 'Âm trước ㄽ → [ㄹ]', bn: 'প্রথম ধ্বনি ㄽ → [ㄹ]' },
    desc: { ko: "겹받침 'ㄽ'은 뒤 'ㅅ'을 버리고 앞소리 [ㄹ]만 남깁니다 (외곬 → [외골]).", en: "In 'ㄽ', 'ㅅ' drops and only front [ㄹ] stays (외곬 → [외골]).", vi: "Với 'ㄽ', âm 'ㅅ' rụng đi và chỉ giữ lại âm trước [ㄹ] (외곬 → [외골]).", bn: "'ㄽ'-এ 'ㅅ' বাদ গিয়ে শুধু [ㄹ] থাকে (외곬 → [외골])।" },
  },
  ㄾ: {
    badge: { ko: '앞소리 ㄾ → [ㄹ]', en: 'Front Sound ㄾ → [ㄹ]', vi: 'Âm trước ㄾ → [ㄹ]', bn: 'প্রথম ধ্বনি ㄾ → [ㄹ]' },
    desc: { ko: "겹받침 'ㄾ'은 뒤 'ㅌ'이 탈락하고 앞소리 [ㄹ]로 발음됩니다 (핥다 → [할따]).", en: "In 'ㄾ', 'ㅌ' drops and front [ㄹ] is pronounced (핥다 → [할따]).", vi: "Với 'ㄾ', lược bỏ 'ㅌ' và phát âm âm trước [ㄹ] (핥다 → [할따]).", bn: "'ㄾ'-এ 'ㅌ' লোপ পেয়ে সামনের [ㄹ] পড়া হয় (핥다 → [할따])।" },
  },
  ㅀ: {
    badge: { ko: 'ㅀ + 모음 → [ㄹ] 연음', en: 'ㅀ + Vowel → [ㄹ] Liaison', vi: 'ㅀ + Nguyên âm → [ㄹ]', bn: 'ㅀ + স্বরবর্ণ → [ㄹ] যুক্ত' },
    desc: { ko: "모음이 오면 'ㅎ'이 탈락하고 'ㄹ'이 뒤로 연음됩니다 (싫어 → [시러]).", en: "Before a vowel, 'ㅎ' drops silently and 'ㄹ' carries over smoothly (싫어 → [시러]).", vi: "Trước nguyên âm, 'ㅎ' rụng đi và 'ㄹ' nối âm sang chữ sau (싫어 → [시러]).", bn: "স্বরবর্ণের আগে 'ㅎ' লোপ পায় এবং 'ㄹ' পরের ঘরে যুক্ত হয় (싫어 → [시러])।" },
  },
  ㅄ: {
    badge: { ko: '앞소리 ㅄ → [ㅂ]', en: 'Front Sound ㅄ → [ㅂ]', vi: 'Âm trước ㅄ → [ㅂ]', bn: 'প্রথম ধ্বনি ㅄ → [ㅂ]' },
    desc: { ko: "겹받침 'ㅄ'은 뒤 'ㅅ'을 탈락시키고 앞소리 [ㅂ]으로 발음합니다 (없다 → [업따]).", en: "In 'ㅄ', 'ㅅ' drops and front [ㅂ] is pronounced (없다 → [업따]).", vi: "Trong 'ㅄ', âm 'ㅅ' biến mất và đọc âm trước [ㅂ] (없다 → [업따]).", bn: "'ㅄ'-এ 'ㅅ' বাদ পড়ে শুধু সামনের [ㅂ] পড়া হয় (없다 → [업따])।" },
  },
  ㄺ: {
    badge: { ko: '뒷소리 ㄺ → [ㄱ]', en: 'Back Sound ㄺ → [ㄱ]', vi: 'Âm sau ㄺ → [ㄱ]', bn: 'দ্বিতীয় ধ্বনি ㄺ → [ㄱ]' },
    desc: { ko: "겹받침 'ㄺ'은 예외적으로 뒷소리 [ㄱ]을 대표음으로 읽습니다 (닭 → [닥]).", en: "Unlike front-sound finals, 'ㄺ' keeps its second consonant [ㄱ] (닭 → [닥]).", vi: "Patchim 'ㄺ' là trường hợp đọc âm đứng sau [ㄱ] (닭 → [닥]).", bn: "'ㄺ' পাদচিমে দ্বিতীয় ধ্বনি [ㄱ] উচ্চারিত হয় (닭 → [닥])।" },
  },
  ㄻ: {
    badge: { ko: '뒷소리 ㄻ → [ㅁ]', en: 'Back Sound ㄻ → [ㅁ]', vi: 'Âm sau ㄻ → [ㅁ]', bn: 'দ্বিতীয় ধ্বনি ㄻ → [ㅁ]' },
    desc: { ko: "겹받침 'ㄻ'은 앞의 'ㄹ' 대신 뒷소리 [ㅁ]으로 소리 납니다 (굶다 → [굼따]).", en: "In 'ㄻ', the second consonant [ㅁ] is pronounced instead of 'ㄹ' (굶다 → [굼따]).", vi: "Patchim 'ㄻ' bỏ 'ㄹ' phía trước để đọc âm sau [ㅁ] (굶다 → [굼따]).", bn: "'ㄻ'-এ সামনের 'ㄹ'-এর বদলে পরের [ㅁ] উচ্চারিত হয় (굶다 → [굼따])।" },
  },
  ㄿ: {
    badge: { ko: '뒷소리 ㄿ → [ㅂ]', en: 'Back Sound ㄿ → [ㅂ]', vi: 'Âm sau ㄿ → [ㅂ]', bn: 'দ্বিতীয় ধ্বনি ㄿ → [ㅂ]' },
    desc: { ko: "겹받침 'ㄿ'은 뒤 'ㅍ'을 대표음 [ㅂ]으로 바꾸어 발음합니다 (읊다 → [읍따]).", en: "In 'ㄿ', the second consonant 'ㅍ' neutralizes to [ㅂ] (읊다 → [읍따]).", vi: "Patchim 'ㄿ' chuyển âm sau 'ㅍ' về âm đại diện [ㅂ] (읊다 → [읍따]).", bn: "'ㄿ'-এ পরের 'ㅍ' বদলে [ㅂ] হিসেবে উচ্চারিত হয় (읊다 → [읍따])।" },
  },
  ㄼ: {
    badge: { ko: '예외 밟다 → [밥따]', en: 'Exception 밟다 → [밥따]', vi: 'Ngoại lệ 밟다 → [밥따]', bn: 'ব্যতিক্রম 밟다 → [밥따]' },
    desc: { ko: "'ㄼ'의 원칙은 [ㄹ]이지만 '밟다'는 예외로 뒷소리 [ㅂ]으로 발음합니다.", en: "'ㄼ' usually reads as [ㄹ], but '밟다 (step on)' is a famous exception pronounced [밥따]!", vi: "Thông thường 'ㄼ' đọc [ㄹ], nhưng '밟다' là ngoại lệ đọc âm sau [ㅂ] → [밥따]!", bn: "সাধারণত 'ㄼ' হয় [ㄹ], কিন্তু '밟다' ব্যতিক্রম হিসেবে [밥따] পড়া হয়!" },
  },
  읽고: {
    badge: { ko: '예외 ㄺ+ㄱ → [ㄹ]', en: 'Exception ㄺ+ㄱ → [ㄹ]', vi: 'Ngoại lệ ㄺ+ㄱ → [ㄹ]', bn: 'ব্যতিক্রম ㄺ+ㄱ → [ㄹ]' },
    desc: { ko: "어간 '읽-' 뒤에 'ㄱ'이 오면 'ㄱ'을 피해 앞소리 [ㄹ]로 발음합니다 (읽고 → [일꼬]).", en: "When 'ㄺ' meets a following 'ㄱ', it switches to front [ㄹ] (읽고 → [일꼬]).", vi: "Khi gốc 'ㄺ' gặp 'ㄱ' phía sau, đổi sang đọc âm trước [ㄹ] (읽고 → [일꼬]).", bn: "'ㄺ'-এর পরে 'ㄱ' এলে তা সামনের [ㄹ]-এ বদলে যায় (읽고 → [일꼬])।" },
  },
  많아: {
    badge: { ko: 'ㅎ 탈락 + 연음', en: 'ㅎ Drop + Liaison', vi: 'Bỏ ㅎ + Nối âm', bn: 'ㅎ লোপ + সংযুক্তি' },
    desc: { ko: "모음 앞에서 'ㅎ'이 조용히 사라지고 앞 'ㄴ'이 이어집니다 (많아 → [마나]).", en: "Before a vowel, 'ㅎ' drops silently and 'ㄴ' links to the next syllable (많아 → [마나]).", vi: "Trước nguyên âm, 'ㅎ' tự biến mất và 'ㄴ' nối thẳng sang sau (많아 → [마나]).", bn: "স্বরের আগে 'ㅎ' লোপ পায় এবং 'ㄴ' পরের অংশে যুক্ত হয় (많아 → [마나])।" },
  },
  많고: {
    badge: { ko: 'ㅎ + ㄱ → [ㅋ] 거센소리', en: 'ㅎ + ㄱ → [ㅋ] Aspiration', vi: 'ㅎ + ㄱ → [ㅋ] Bật hơi', bn: 'ㅎ + ㄱ → [ㅋ] মহাপ্রাণ' },
    desc: { ko: "받침 'ㅎ'과 뒤 자음 [ㄱ, ㄷ, ㅈ]이 합쳐지면 거센소리 [ㅋ, ㅌ, ㅊ]가 됩니다 (많고 → [만코]).", en: "Final 'ㅎ' fuses with [ㄱ, ㄷ, ㅈ] to create aspirated [ㅋ, ㅌ, ㅊ] (많고 → [만코]).", vi: "Patchim 'ㅎ' kết hợp với [ㄱ, ㄷ, ㅈ] tạo thành âm bật hơi [ㅋ, ㅌ, ㅊ] (많고 → [만코]).", bn: "পাদচিম 'ㅎ' ও পরের [ㄱ, ㄷ, ㅈ] মিলে [ㅋ, ㅌ, ㅊ] হয় (많고 → [만코])।" },
  },
  ㅎ: {
    badge: { ko: '단독 ㅎ + 모음 → ㅎ 탈락', en: 'Final ㅎ + Vowel → Drop', vi: 'Âm cuối ㅎ + Nguyên âm → Bỏ', bn: 'শেষ ㅎ + স্বরবর্ণ → লোপ' },
    desc: { ko: "단독 받침 'ㅎ' 뒤에 모음이 오면 'ㅎ' 소리가 깨끗이 탈락합니다 (놓아 → [노아]).", en: "When standalone final 'ㅎ' meets a vowel, 'ㅎ' drops silently (놓아 → [노아]).", vi: "Khi âm cuối 'ㅎ' gặp nguyên âm, 'ㅎ' rụng hoàn toàn không phát âm (놓아 → [노아]).", bn: "একক শেষ 'ㅎ'-এর পরে স্বরবর্ণ এলে 'ㅎ' লোপ পায় (놓아 → [노아])।" },
  },
  놓는: {
    badge: { ko: '단독 ㅎ + ㄴ → [ㄴ] 동화', en: 'Final ㅎ + ㄴ → [ㄴ]', vi: 'Âm cuối ㅎ + ㄴ → [ㄴ]', bn: 'শেষ ㅎ + ㄴ → [ㄴ]' },
    desc: { ko: "받침 'ㅎ' 뒤에 'ㄴ'이 오면 앞 'ㅎ'도 [ㄴ]으로 변해 발음됩니다 (놓는 → [논는]).", en: "When 'ㄴ' follows final 'ㅎ', 'ㅎ' turns into [ㄴ] as well (놓는 → [논는]).", vi: "Khi 'ㄴ' đi sau 'ㅎ', âm 'ㅎ' cũng biến đổi thành [ㄴ] (놓는 → [논는]).", bn: "শেষ 'ㅎ'-এর পরে 'ㄴ' এলে 'ㅎ'-ও [ㄴ] হয়ে যায় (놓는 → [논는])।" },
  },
  싫다: {
    badge: { ko: 'ㅀ + ㄷ → [실타] 축약', en: 'ㅀ + ㄷ → [실타] Aspiration', vi: 'ㅀ + ㄷ → [실타] Bật hơi', bn: 'ㅀ + ㄷ → [실타] মহাপ্রাণ' },
    desc: { ko: "겹받침 'ㅀ'의 'ㅎ'과 뒤 'ㄷ'이 합쳐져 거센소리 [ㅌ]이 됩니다 (싫다 → [실타]).", en: "In '싫다', 'ㄹ' stays while 'ㅎ' fuses with 'ㄷ' into [ㅌ] → [실타]!", vi: "Trong '싫다', 'ㄹ' ở lại còn 'ㅎ' kết hợp 'ㄷ' thành [ㅌ] → [실타]!", bn: "'싫다'-এ 'ㄹ' থাকে এবং 'ㅎ'+'ㄷ' মিলে [ㅌ] হয় → [실타]!" },
  },
};

export function getDoubleBatchimTip(
  lang: UiLang,
  part: 'front' | 'back',
  isWalking: boolean,
  char: string,
  triggerWord: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    const ov = part === 'front' ? DOUBLE_FRONT_OVERVIEW : DOUBLE_BACK_OVERVIEW;
    return {
      badge: pickL4(ov.badge, safeLang),
      desc: pickL4(ov.desc, safeLang),
      accentColorClass: 'text-orange-700',
    };
  }
  const entry = DOUBLE_BATCHIM_TIPS[char] ?? DOUBLE_FRONT_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: triggerWord,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-orange-700',
  };
}

// ============================================================================
// 8. PHONOLOGY 1 (연음 · 거센소리 · 된소리 12종)
// ============================================================================
const PHONOLOGY1_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '음운변동 1 (연음, 거센소리, 된소리)',
    en: 'Phonology 1 (Liaison, Aspiration, Tense)',
    vi: 'Biến âm 1 (Nối âm, Bật hơi, Âm căng)',
    bn: 'ধ্বনি পরিবর্তন ১ (সংযুক্তি, মহাপ্রাণ, তীব্র)',
  },
  desc: {
    ko: '[연음 (빈 ㅇ 이동)], [거센소리 (ㅎ 합체)], [된소리 (뒤 자음 강화)] 핵심 규칙!',
    en: '[Liaison (slide to ㅇ)], [Aspiration (fuse with ㅎ)], and [Tensification] core rules!',
    vi: '[Nối âm (sang ㅇ)], [Bật hơi (hợp ㅎ)], và [Âm căng] — 3 quy tắc cốt lõi!',
    bn: '[সংযুক্তি (ㅇ-এ স্থানান্তর)], [মহাপ্রাণ (ㅎ মিলন)], [তীব্র ধ্বনি] মূল নিয়ম!',
  },
};

const PHONOLOGY1_TIPS: Record<string, LocalizedRuleEntry> = {
  먹어: {
    badge: { ko: '연음 법칙', en: 'Liaison (Linking)', vi: 'Quy tắc nối âm', bn: 'সংযুক্তি নিয়ম' },
    desc: { ko: "받침 'ㄱ'이 뒤의 빈 자리 'ㅇ'으로 넘어가 자연스럽게 [머거]로 발음됩니다.", en: "Final 'ㄱ' slides cleanly into the empty 'ㅇ' slot of '어', sounding like [머거].", vi: "Patchim 'ㄱ' trượt sang vị trí trống 'ㅇ' phía sau, đọc liền thành [머거].", bn: "পাদচিম 'ㄱ' পরের খালি 'ㅇ'-এ চলে গিয়ে [머거] হিসেবে উচ্চারিত হয়।" },
  },
  앉아: {
    badge: { ko: '겹받침 연음', en: 'Double-Final Liaison', vi: 'Nối âm patchim đôi', bn: 'যুক্ত পাদচিম সংযুক্তি' },
    desc: { ko: "겹받침 'ㄵ' 중 앞 'ㄴ'은 남고 뒤 'ㅈ'만 모음 위로 넘어가 [안자]로 소리 납니다.", en: "In 'ㄵ', 'ㄴ' stays while 'ㅈ' moves into the next empty 'ㅇ', forming [안자].", vi: "Trong 'ㄵ', chữ 'ㄴ' ở lại còn 'ㅈ' nối sang sau thành [안자].", bn: "'ㄵ'-এর মধ্যে 'ㄴ' থেকে যায় এবং পরের 'ㅈ' যুক্ত হয়ে [안자] হয়।" },
  },
  축하: {
    badge: { ko: '거센소리 (ㄱ+ㅎ)', en: 'Aspiration (ㄱ+ㅎ→ㅋ)', vi: 'Bật hơi (ㄱ+ㅎ→ㅋ)', bn: 'মহাপ্রাণ (ㄱ+ㅎ→ㅋ)' },
    desc: { ko: "받침 'ㄱ'과 뒤 첫소리 'ㅎ'이 만나 거센소리 'ㅋ'으로 합쳐져 [추카]가 됩니다.", en: "Final 'ㄱ' fuses with 'ㅎ' to form aspirated 'ㅋ', pronounced [추카].", vi: "Patchim 'ㄱ' gặp 'ㅎ' hòa thành âm bật hơi 'ㅋ', đọc là [추카].", bn: "পাদচিম 'ㄱ' এবং পরের 'ㅎ' মিলে মহাপ্রাণ 'ㅋ' হয়ে [추카] হয়।" },
  },
  좋다: {
    badge: { ko: '거센소리 (ㅎ+ㄷ)', en: 'Aspiration (ㅎ+ㄷ→ㅌ)', vi: 'Bật hơi (ㅎ+ㄷ→ㅌ)', bn: 'মহাপ্রাণ (ㅎ+ㄷ→ㅌ)' },
    desc: { ko: "받침 'ㅎ'과 뒤 'ㄷ'이 충돌해 거센소리 'ㅌ'이 되어 [조타]로 발음됩니다.", en: "Final 'ㅎ' merges with 'ㄷ' to form aspirated 'ㅌ', pronounced [조타].", vi: "Patchim 'ㅎ' kết hợp với 'ㄷ' tạo thành 'ㅌ', đọc là [조타].", bn: "পাদচিম 'ㅎ' এবং 'ㄷ' মিলে 'ㅌ' হয়ে [조타] উচ্চারিত হয়।" },
  },
  입학: {
    badge: { ko: '거센소리 (ㅂ+ㅎ)', en: 'Aspiration (ㅂ+ㅎ→ㅍ)', vi: 'Bật hơi (ㅂ+ㅎ→ㅍ)', bn: 'মহাপ্রাণ (ㅂ+ㅎ→ㅍ)' },
    desc: { ko: "받침 'ㅂ'과 뒤 'ㅎ'이 만나 거센소리 'ㅍ'으로 축약되어 [이팍]이 됩니다.", en: "Final 'ㅂ' fuses with 'ㅎ' into aspirated 'ㅍ', sounding like [이팍].", vi: "Patchim 'ㅂ' gặp 'ㅎ' tạo thành âm bật hơi 'ㅍ', đọc là [이팍].", bn: "পাদচিম 'ㅂ' ও 'ㅎ' মিলে 'ㅍ' হয়ে [이팍] শোনায়।" },
  },
  잊히다: {
    badge: { ko: '거센소리 (ㅈ+ㅎ)', en: 'Aspiration (ㅈ+ㅎ→ㅊ)', vi: 'Bật hơi (ㅈ+ㅎ→ㅊ)', bn: 'মহাপ্রাণ (ㅈ+ㅎ→ㅊ)' },
    desc: { ko: "받침 'ㅈ'과 뒤 'ㅎ'이 합쳐져 거센소리 'ㅊ'으로 소리 나며 [이치다]가 됩니다.", en: "Final 'ㅈ' merges with 'ㅎ' into aspirated 'ㅊ', forming [이치다].", vi: "Patchim 'ㅈ' kết hợp 'ㅎ' thành 'ㅊ', phát âm là [이치다].", bn: "পাদচিম 'ㅈ' ও 'ㅎ' মিলে 'ㅊ' হয়ে [이치다] হয়।" },
  },
  학교: {
    badge: { ko: '된소리되기 (ㄱ 뒤)', en: 'Tensification (Post-Stop)', vi: 'Âm căng (Sau âm tắc)', bn: 'তীব্র ধ্বনি নিয়ম' },
    desc: { ko: "받침 'ㄱ' 뒤에서 예사소리 'ㄱ'이 된소리 'ㄲ'으로 강해져 [학꾜]로 읽습니다.", en: "After stop 'ㄱ', the following 'ㄱ' automatically tightens into tense 'ㄲ': [학꾜].", vi: "Sau patchim tắc 'ㄱ', âm 'ㄱ' phía sau căng lên thành 'ㄲ': [학꾜].", bn: "পাদচিম 'ㄱ'-এর পরের 'ㄱ' শক্ত হয়ে [학꾜] উচ্চারিত হয়।" },
  },
  국밥: {
    badge: { ko: '된소리되기 (ㄱ 뒤)', en: 'Tensification (Post-Stop)', vi: 'Âm căng (Sau âm tắc)', bn: 'তীব্র ধ্বনি নিয়ম' },
    desc: { ko: "받침 'ㄱ' 뒤의 'ㅂ'이 된소리 'ㅃ'으로 바뀌어 [국빱]으로 발음됩니다.", en: "Following stop 'ㄱ', plain 'ㅂ' becomes tense 'ㅃ', pronounced [국빱].", vi: "Sau patchim 'ㄱ', âm 'ㅂ' đổi thành âm căng 'ㅃ': [국빱].", bn: "পাদচিম 'ㄱ'-এর পরের 'ㅂ' তীব্র 'ㅃ' হয়ে [국빱] হয়।" },
  },
  잡자: {
    badge: { ko: '된소리되기 (ㅂ 뒤)', en: 'Tensification (ㅂ+ㅈ→ㅉ)', vi: 'Âm căng (ㅂ+ㅈ→ㅉ)', bn: 'তীব্র ধ্বনি (ㅂ+ㅈ→ㅉ)' },
    desc: { ko: "받침 'ㅂ' 뒤에서 'ㅈ'이 된소리 'ㅉ'이 되어 [잡짜]로 발음됩니다.", en: "After final 'ㅂ', 'ㅈ' automatically tenses into 'ㅉ': [잡짜].", vi: "Sau patchim 'ㅂ', âm 'ㅈ' căng lên thành 'ㅉ': [잡짜].", bn: "পাদচিম 'ㅂ'-এর পরের 'ㅈ' তীব্র 'ㅉ' হয়ে [잡짜] হয়।" },
  },
  신고: {
    badge: { ko: '용언 어간 ㄴ/ㅁ 뒤', en: 'Verb Stem ㄴ/ㅁ Tensification', vi: 'Sau gốc động từ ㄴ/ㅁ', bn: 'ক্রিয়ামূল ㄴ/ㅁ-এর পরে' },
    desc: { ko: "동사 어간 받침 [ㄴ, ㅁ] 뒤의 어미 [ㄱ, ㄷ, ㅅ, ㅈ]는 된소리가 되어 [신꼬]로 읽습니다.", en: "After verb stem finals [ㄴ, ㅁ], endings tighten into tense sounds ([신꼬]).", vi: "Sau gốc động/tính từ kết thúc bằng [ㄴ, ㅁ], âm sau hóa căng ([신꼬]).", bn: "ক্রিয়ামূলের [ㄴ, ㅁ] শেষে থাকলে পরের ব্যঞ্জন তীব্র হয় ([신꼬])।" },
  },
  갈등: {
    badge: { ko: '한자어 ㄹ 뒤 된소리', en: 'Sino-Korean ㄹ Tensification', vi: 'Âm căng sau Hán-Hàn ㄹ', bn: 'সিনো-কোরিয়ান ㄹ নিয়ম' },
    desc: { ko: "한자어 받침 [ㄹ] 뒤에 오는 [ㄷ, ㅅ, ㅈ]는 된소리로 발음되어 [갈뜽]이 됩니다.", en: "In Sino-Korean words, [ㄷ, ㅅ, ㅈ] after [ㄹ] tighten into tense sounds ([갈뜽]).", vi: "Trong từ Hán-Hàn, [ㄷ, ㅅ, ㅈ] đứng sau [ㄹ] biến thành âm căng ([갈뜽]).", bn: "সিনো-কোরিয়ান শব্দে [ㄹ]-এর পরের [ㄷ, ㅅ, ㅈ] তীব্র হয় ([갈뜽])।" },
  },
  '할 수': {
    badge: { ko: '관형사형 ㄹ 뒤 된소리', en: 'Modifier -(으)ㄹ Tensification', vi: 'Âm căng sau định ngữ ㄹ', bn: 'বিশেষণীয় ㄹ তীব্র ধ্বনি' },
    desc: { ko: "미래 관형사형 '-(으)ㄹ' 뒤의 자음은 된소리로 발음되어 [할쑤]가 됩니다.", en: "Consonants right after future modifier '-(으)ㄹ' tighten into tense sounds ([할쑤]).", vi: "Phụ âm ngay sau đuôi định ngữ tương lai '-(으)ㄹ' đọc căng thành [할쑤].", bn: "ভবিষ্যৎ বিশেষণীয় '-(으)ㄹ'-এর পরের ধ্বনি তীব্র হয়ে [할쑤] হয়।" },
  },
};

export function getPhonology1Tip(
  lang: UiLang,
  isWalking: boolean,
  key: string,
  resultDisplay: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(PHONOLOGY1_OVERVIEW.badge, safeLang),
      desc: pickL4(PHONOLOGY1_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-orange-700',
    };
  }
  const entry = PHONOLOGY1_TIPS[key] ?? PHONOLOGY1_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: resultDisplay,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-orange-700',
  };
}

// ============================================================================
// 9. PHONOLOGY 2 (비음화 · 유음화 · 구개음화 · ㅎ탈락 10종)
// ============================================================================
const PHONOLOGY2_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '음운변동 2 (비음화, 유음화, 구개음화, ㅎ탈락)',
    en: 'Phonology 2 (Nasal, Liquid, Palatal, ㅎ Drop)',
    vi: 'Biến âm 2 (Mũi hóa, Lỏng hóa, Ngạc hóa, Bỏ ㅎ)',
    bn: 'ধ্বনি পরিবর্তন ২ (নাসিক্য, তরল, তালব্য, ㅎ লোপ)',
  },
  desc: {
    ko: '[비음화 (ㅇ, ㄴ, ㅁ)], [유음화 (ㄹ)], [구개음화 (ㅣ 앞)], [ㅎ 탈락] 핵심 규칙!',
    en: '[Nasalization (ㅇ, ㄴ, ㅁ)], [Liquidization (ㄹ)], [Palatalization (before ㅣ)], and [ㅎ Drop]!',
    vi: '[Mũi hóa (ㅇ, ㄴ, ㅁ)], [Lỏng hóa (ㄹ)], [Ngạc hóa (trước ㅣ)], và [Lược bỏ ㅎ]!',
    bn: '[নাসিক্য (ㅇ, ㄴ, ㅁ)], [তরল (ㄹ)], [তালব্য (ㅣ আগে)], এবং [ㅎ লোপ]!',
  },
};

const PHONOLOGY2_TIPS: Record<string, LocalizedRuleEntry> = {
  국물: {
    badge: { ko: '비음화 (ㄱ → ㅇ)', en: 'Nasalization (ㄱ → ㅇ)', vi: 'Mũi hóa (ㄱ → ㅇ)', bn: 'নাসিক্যভবন (ㄱ → ㅇ)' },
    desc: { ko: "받침 'ㄱ'이 콧소리 'ㅁ'을 만나 같은 자리 콧소리 [ㅇ]으로 변합니다 (국물 → [궁물]).", en: "Final 'ㄱ' meets nasal 'ㅁ' and turns into nasal [ㅇ] for smooth speech: [궁물].", vi: "Patchim 'ㄱ' gặp âm mũi 'ㅁ' đổi thành âm mũi [ㅇ]: [궁물].", bn: "পাদচিম 'ㄱ' নাসিক্য 'ㅁ'-এর সাথে মিলে [ㅇ] হয়ে যায়: [궁물]।" },
  },
  닫는다: {
    badge: { ko: '비음화 (ㄷ → ㄴ)', en: 'Nasalization (ㄷ → ㄴ)', vi: 'Mũi hóa (ㄷ → ㄴ)', bn: 'নাসিক্যভবন (ㄷ → ㄴ)' },
    desc: { ko: "받침 'ㄷ'이 콧소리 'ㄴ'을 만나 콧소리 [ㄴ]으로 바뀝니다 (닫는다 → [단는다]).", en: "Final 'ㄷ' softens into nasal [ㄴ] before nasal 'ㄴ', becoming [단는다].", vi: "Patchim 'ㄷ' gặp âm mũi 'ㄴ' biến thành [ㄴ], đọc là [단는다].", bn: "পাদচিম 'ㄷ' পরে 'ㄴ' থাকায় নাসিক্য [ㄴ]-এ বদলে [단는다] হয়।" },
  },
  입니다: {
    badge: { ko: '비음화 (ㅂ → ㅁ)', en: 'Nasalization (ㅂ → ㅁ)', vi: 'Mũi hóa (ㅂ → ㅁ)', bn: 'নাসিক্যভবন (ㅂ → ㅁ)' },
    desc: { ko: "받침 'ㅂ'이 콧소리 'ㄴ' 앞에서 입술 콧소리 [ㅁ]으로 변해 [임니다]로 발음됩니다.", en: "Final 'ㅂ' meets nasal 'ㄴ' and shifts into lip-nasal [ㅁ]: [임니다].", vi: "Patchim 'ㅂ' trước 'ㄴ' chuyển thành âm mũi môi [ㅁ]: [임니다].", bn: "পাদচিম 'ㅂ' 'ㄴ'-এর আগে নাসিক্য [ㅁ] হয়ে [임니다] উচ্চারিত হয়।" },
  },
  강릉: {
    badge: { ko: 'ㄹ의 비음화 (ㄹ → ㄴ)', en: 'ㄹ Nasalization (ㄹ → ㄴ)', vi: 'Mũi hóa ㄹ (ㄹ → ㄴ)', bn: 'ㄹ-এর নাসিক্য (ㄹ → ㄴ)' },
    desc: { ko: "콧소리 [ㅇ, ㅁ] 뒤에서는 뒤의 'ㄹ'이 콧소리 [ㄴ]으로 바뀝니다 (강릉 → [강능]).", en: "After nasals [ㅇ, ㅁ], 'ㄹ' assimilates into nasal [ㄴ]: [강능].", vi: "Sau âm mũi [ㅇ, ㅁ], âm 'ㄹ' biến thành âm mũi [ㄴ]: [강능].", bn: "নাসিক্য [ㅇ, ㅁ]-এর পরে 'ㄹ' নাসিক্য [ㄴ] হয়ে [강능] হয়।" },
  },
  연락: {
    badge: { ko: '유음화 (ㄴ + ㄹ → ㄹㄹ)', en: 'Liquidization (ㄴ+ㄹ → ㄹㄹ)', vi: 'Lỏng hóa (ㄴ+ㄹ → ㄹㄹ)', bn: 'তরলীভবন (ㄴ+ㄹ → ㄹㄹ)' },
    desc: { ko: "'ㄴ'이 'ㄹ'과 만나 혀를 튕기기 편하게 둘 다 [ㄹ]로 변합니다 (연락 → [열락]).", en: "When 'ㄴ' meets 'ㄹ', 'ㄴ' assimilates into liquid [ㄹ] for smooth flow: [열락].", vi: "Khi 'ㄴ' gặp 'ㄹ', 'ㄴ' biến đổi theo 'ㄹ' thành hai âm [ㄹ]: [열락].", bn: "'ㄴ' এবং 'ㄹ' পাশাপাশি এলে 'ㄴ' বদলে [ㄹ] হয়ে [열락] উচ্চারিত হয়।" },
  },
  설날: {
    badge: { ko: '유음화 (ㄹ + ㄴ → ㄹㄹ)', en: 'Liquidization (ㄹ+ㄴ → ㄹㄹ)', vi: 'Lỏng hóa (ㄹ+ㄴ → ㄹㄹ)', bn: 'তরলীভবন (ㄹ+ㄴ → ㄹㄹ)' },
    desc: { ko: "'ㄹ' 뒤에 오는 'ㄴ'도 'ㄹ'의 힘에 이끌려 [ㄹ]로 발음됩니다 (설날 → [설랄]).", en: "When 'ㄴ' follows 'ㄹ', it also turns into [ㄹ]: [설랄].", vi: "Âm 'ㄴ' đứng ngay sau 'ㄹ' cũng bị kéo theo thành [ㄹ]: [설랄].", bn: "'ㄹ'-এর পরের 'ㄴ'-ও প্রভাবে পড়ে [ㄹ] হয়ে [설랄] শোনায়।" },
  },
  같이: {
    badge: { ko: '구개음화 (ㅌ + 이 → 치)', en: 'Palatalization (ㅌ+이 → 치)', vi: 'Ngạc hóa (ㅌ+이 → 치)', bn: 'তালব্যীভবন (ㅌ+이 → 치)' },
    desc: { ko: "끝소리 'ㅌ'이 모음 '이'를 만나면 입천장소리 [ㅊ]으로 변해 [가치]가 됩니다.", en: "Final 'ㅌ' palatalizes into [ㅊ] right before vowel '이', sounding like [가치].", vi: "Patchim 'ㅌ' gặp nguyên âm '이' đổi thành âm ngạc [ㅊ]: [가치].", bn: "পাদচিম 'ㅌ' স্বর 'ই'-এর আগে তালব্য [ㅊ] হয়ে [가치] হয়।" },
  },
  굳이: {
    badge: { ko: '구개음화 (ㄷ + 이 → 지)', en: 'Palatalization (ㄷ+이 → 지)', vi: 'Ngạc hóa (ㄷ+이 → 지)', bn: 'তালব্যীভবন (ㄷ+이 → 지)' },
    desc: { ko: "끝소리 'ㄷ'이 모음 '이'를 만나면 [ㅈ]으로 바뀌어 [구지]로 발음됩니다.", en: "Final 'ㄷ' palatalizes into [ㅈ] before vowel '이', pronounced [구지].", vi: "Patchim 'ㄷ' gặp nguyên âm '이' đổi thành [ㅈ], đọc là [구지].", bn: "পাদচিম 'ㄷ' 'ই'-এর আগে [ㅈ]-এ বদলে [구지] উচ্চারিত হয়।" },
  },
  좋아: {
    badge: { ko: 'ㅎ 탈락', en: 'ㅎ Drop (좋아 → [조아])', vi: 'Lược bỏ ㅎ (좋아 → [조아])', bn: 'ㅎ লোপ (좋아 → [조아])' },
    desc: { ko: "받침 'ㅎ' 뒤에 모음이 오면 'ㅎ' 소리가 깨끗이 사라져 [조아]가 됩니다.", en: "When a vowel follows final 'ㅎ', 'ㅎ' drops completely: [조아].", vi: "Khi nguyên âm đi sau patchim 'ㅎ', âm 'ㅎ' biến mất hoàn toàn: [조아].", bn: "পাদচিম 'ㅎ'-এর পরে স্বর এলে 'ㅎ' পুরোপুরি লোপ পেয়ে [조아] হয়।" },
  },
  넣어: {
    badge: { ko: 'ㅎ 탈락', en: 'ㅎ Drop (넣어 → [너어])', vi: 'Lược bỏ ㅎ (넣어 → [너어])', bn: 'ㅎ লোপ (넣어 → [너어])' },
    desc: { ko: "어간 끝 'ㅎ'이 모음 어미 '-어' 앞에서 탈락해 부드럽게 [너어]로 이어집니다.", en: "Stem-final 'ㅎ' drops silently before vowel '-어', linking smoothly as [너어].", vi: "Âm 'ㅎ' cuối gốc từ biến mất trước '-어', đọc liền là [너어].", bn: "ক্রিয়ামূলের 'ㅎ' স্বর '-어'-এর আগে লোপ পেয়ে [너어] শোনায়।" },
  },
};

export function getPhonology2Tip(
  lang: UiLang,
  isWalking: boolean,
  key: string,
  resultDisplay: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(PHONOLOGY2_OVERVIEW.badge, safeLang),
      desc: pickL4(PHONOLOGY2_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-teal-700',
    };
  }
  const entry = PHONOLOGY2_TIPS[key] ?? PHONOLOGY2_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: resultDisplay,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-teal-700',
  };
}

// ============================================================================
// 10. ADDITION (사잇소리 · ㄴ첨가 6종)
// ============================================================================
const ADDITION_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '사잇소리, ㄴ첨가 (6종)',
    en: 'Saisori & ㄴ-Insertion (6)',
    vi: 'Âm đệm ㅅ & Thêm ㄴ (6 từ)',
    bn: 'মধ্য-ধ্বনি ও ㄴ-যোগ (৬টি)',
  },
  desc: {
    ko: '[사잇소리 (ㅅ 끼임)], [자음 뒤 [이, 야, 여, 요, 유] 앞 → ㄴ첨가] 규칙을 확인하세요!',
    en: '[Saisori (ㅅ insertion)] and [New ㄴ before i, ya, yeo, yo, yu after consonants]!',
    vi: '[Thêm ㅅ đệm] và [Chèn ㄴ mới trước i, ya, yeo, yo, yu sau phụ âm]!',
    bn: '[মধ্য-ㅅ যুক্ত] এবং [ব্যঞ্জনের পর i, ya, yeo, yo, yu-এর আগে নতুন ㄴ যোগ]!',
  },
};

const ADDITION_TIPS: Record<string, LocalizedRuleEntry> = {
  콧물: {
    badge: { ko: '사잇소리 + 비음화', en: 'Saisori + Nasalization', vi: 'Âm đệm ㅅ + Mũi hóa', bn: 'মধ্য-ㅅ + নাসিক্য' },
    desc: { ko: "'코+물' 사이 'ㅅ'이 [ㄷ]으로 바뀐 뒤, 뒤 'ㅁ' 때문에 [ㄴ]으로 비음화되어 [콘물]이 됩니다.", en: "'ㅅ' between '코+물' stops as [ㄷ], then nasalizes before 'ㅁ' into [콘물].", vi: "'ㅅ' trong '코+물' chuyển thành [ㄷ] rồi mũi hóa trước 'ㅁ' thành [콘물].", bn: "'코+물'-এর 'ㅅ' প্রথমে [ㄷ] এবং 'ㅁ'-এর প্রভাবে [ㄴ] হয়ে [콘물] হয়।" },
  },
  촛불: {
    badge: { ko: '사잇소리 된소리되기', en: 'Saisori Tensification', vi: 'Âm đệm ㅅ làm căng âm', bn: 'মধ্য-ㅅ তীব্র ধ্বনি' },
    desc: { ko: "'초+불' 사이의 사이시옷이 뒤 예사소리 'ㅂ'을 된소리 'ㅃ'으로 만들어 [초뿔]로 읽습니다.", en: "Saisori 'ㅅ' between '초+불' tenses the following 'ㅂ' into 'ㅃ': [초뿔].", vi: "Chữ ㅅ đệm giữa '초+불' làm căng âm 'ㅂ' phía sau thành 'ㅃ': [초뿔].", bn: "'초+불'-এর মাঝের ㅅ পরের 'ㅂ'-কে তীব্র 'ㅃ' করে [초뿔] শোনায়।" },
  },
  깻잎: {
    badge: { ko: '사잇소리 + ㄴ첨가', en: 'Saisori + ㄴ-Insertion', vi: 'Âm đệm ㅅ + Thêm ㄴ', bn: 'মধ্য-ㅅ + ㄴ-যোগ' },
    desc: { ko: "'깨+잎' 사이에 ㄴ이 덧나고, 앞 'ㅅ→ㄷ'이 비음화되어 함께 [깬닙]으로 발음됩니다.", en: "ㄴ inserts before '잎' while 'ㅅ' nasalizes into [ㄴ], forming [깬닙].", vi: "Thêm ㄴ trước '잎' đồng thời 'ㅅ' mũi hóa thành [ㄴ], đọc là [깬닙].", bn: "'잎'-এর আগে ㄴ যোগ হয় এবং 'ㅅ' নাসিক্য [ㄴ] হয়ে [깬닙] উচ্চারিত হয়।" },
  },
  한여름: {
    badge: { ko: 'ㄴ첨가', en: 'ㄴ-Insertion', vi: 'Hiện tượng thêm ㄴ', bn: 'ㄴ-যোগ নিয়ম' },
    desc: { ko: "자음 받침 뒤 '여' 앞에서 'ㄴ' 소리가 새로 끼어들어 [한녀름]이 됩니다.", en: "When a consonant-ending prefix meets '여', [ㄴ] is inserted: [한녀름].", vi: "Sau patchim phụ âm gặp '여', âm [ㄴ] tự động chèn vào thành [한녀름].", bn: "ব্যঞ্জন পাদচিমের পর '여' এলে মাঝে [ㄴ] যুক্ত হয়ে [한녀름] হয়।" },
  },
  색연필: {
    badge: { ko: 'ㄴ첨가 + 비음화', en: 'ㄴ-Insertion + Nasalization', vi: 'Thêm ㄴ + Mũi hóa', bn: 'ㄴ-যোগ + নাসিক্য' },
    desc: { ko: "'연' 앞에 ㄴ이 첨가되어 '년'이 되고, 앞 'ㄱ'이 비음화되어 [생년필]이 됩니다.", en: "First ㄴ inserts ('색년필'), then 'ㄱ' nasalizes before 'ㄴ' into [생년필].", vi: "Thêm ㄴ thành '년', sau đó 'ㄱ' mũi hóa trước 'ㄴ' thành [생년필].", bn: "প্রথমে '년' (ㄴ-যোগ) এবং পরে 'ㄱ' নাসিক্য হয়ে [생년필] উচ্চারিত হয়।" },
  },
  서울역: {
    badge: { ko: 'ㄴ첨가 + 유음화', en: 'ㄴ-Insertion + Liquidization', vi: 'Thêm ㄴ + Lỏng hóa', bn: 'ㄴ-যোগ + তরল' },
    desc: { ko: "'역' 앞에 ㄴ이 더해져 [서울녁]이 된 뒤, 앞 'ㄹ'을 닮아 유음화되어 [서울력]이 됩니다.", en: "First ㄴ inserts ('서울녁'), then 'ㄹ' turns 'ㄴ' into liquid [ㄹ]: [서울력].", vi: "Thêm ㄴ thành [서울녁], rồi 'ㄹ' đồng hóa 'ㄴ' thành [ㄹ]: [서울력].", bn: "প্রথমে '녁' (ㄴ-যোগ) এবং পরে 'ㄹ'-এর প্রভাবে তরল [서울력] হয়ে যায়।" },
  },
};

export function getAdditionTip(
  lang: UiLang,
  isWalking: boolean,
  key: string,
  resultDisplay: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(ADDITION_OVERVIEW.badge, safeLang),
      desc: pickL4(ADDITION_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-rose-700',
    };
  }
  const entry = ADDITION_TIPS[key] ?? ADDITION_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: resultDisplay,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-rose-700',
  };
}

// ============================================================================
// 11. PARTICLE V2 (조사 1 · 은/는 · 이/가 · 을/를 · 와/과)
// ============================================================================
export function getParticleV2Tip(
  lang: UiLang,
  opts: {
    batchimChar: string;
    correctParticle: string;
    wrongParticle: string;
    targetWord: string;
    completedSentence: string;
    englishCue: string;
    beat: string;
  }
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  const hasBatchim = Boolean(opts.batchimChar);
  const pairLabel = `${opts.correctParticle}/${opts.wrongParticle}`;

  const badgeMap: L4 = hasBatchim
    ? {
        ko: `받침 ⭕ (${opts.batchimChar}) + ${opts.correctParticle}`,
        en: `Has Batchim (${opts.batchimChar}) + ${opts.correctParticle}`,
        vi: `Có Patchim (${opts.batchimChar}) + ${opts.correctParticle}`,
        bn: `পাদচিম আছে (${opts.batchimChar}) + ${opts.correctParticle}`,
      }
    : {
        ko: `받침 ❌ + ${opts.correctParticle}`,
        en: `No Batchim + ${opts.correctParticle}`,
        vi: `Không Patchim + ${opts.correctParticle}`,
        bn: `পাদচিম নেই + ${opts.correctParticle}`,
      };

  const descMap: L4 = hasBatchim
    ? {
        ko: `'${opts.targetWord}'에 받침(${opts.batchimChar})이 있으므로 '${opts.wrongParticle}' 대신 '${opts.correctParticle}'을(를) 씁니다. (${opts.englishCue})`,
        en: `'${opts.targetWord}' ends with final consonant '${opts.batchimChar}', so use '${opts.correctParticle}' (not '${opts.wrongParticle}'). (${opts.englishCue})`,
        vi: `Chữ '${opts.targetWord}' có phụ âm cuối '${opts.batchimChar}', nên dùng '${opts.correctParticle}' thay vì '${opts.wrongParticle}'. (${opts.englishCue})`,
        bn: `'${opts.targetWord}' শব্দে পাদচিম '${opts.batchimChar}' থাকায় '${opts.wrongParticle}'-এর বদলে '${opts.correctParticle}' বসে। (${opts.englishCue})`,
      }
    : {
        ko: `'${opts.targetWord}'에 받침이 없으므로 '${opts.wrongParticle}' 대신 '${opts.correctParticle}'을(를) 씁니다. (${opts.englishCue})`,
        en: `'${opts.targetWord}' ends in a vowel with no final consonant, so use '${opts.correctParticle}' (not '${opts.wrongParticle}'). (${opts.englishCue})`,
        vi: `Chữ '${opts.targetWord}' kết thúc bằng nguyên âm (không patchim), nên dùng '${opts.correctParticle}' thay vì '${opts.wrongParticle}'. (${opts.englishCue})`,
        bn: `'${opts.targetWord}' স্বরবর্ণে শেষ হওয়ায় কোনো পাদচিম নেই, তাই '${opts.correctParticle}' বসে। (${opts.englishCue})`,
      };

  const wrongHintMap: L4 = {
    ko: `힌트: '${opts.targetWord}'의 마지막 받침 여부를 확인하고 '${pairLabel}' 중 알맞은 조사를 골라 보세요!`,
    en: `Hint: Check if '${opts.targetWord}' has a final consonant before picking between '${pairLabel}'.`,
    vi: `Gợi ý: Kiểm tra chữ '${opts.targetWord}' có patchim không rồi chọn '${pairLabel}'.`,
    bn: `ইঙ্গিত: '${opts.targetWord}'-এ পাদচিম আছে কিনা দেখে '${pairLabel}' থেকে সঠিকটি বেছে নিন।`,
  };

  return {
    badge: pickL4(badgeMap, safeLang),
    target: opts.beat === 'wrongReaction' ? pairLabel : opts.completedSentence,
    desc: pickL4(opts.beat === 'wrongReaction' ? wrongHintMap : descMap, safeLang),
    accentColorClass: hasBatchim ? 'text-rose-700' : 'text-sky-700',
  };
}

// ============================================================================
// 12. PARTICLE EXT (조사 2 · 에/에서/한테/로/으로/부터~까지/도·만)
// ============================================================================
const PARTICLE_EXT_TIPS: Record<string, LocalizedRuleEntry> = {
  '에 (도착)': {
    badge: { ko: '도착 장소 · 에', en: 'Destination · 에', vi: 'Điểm đến · 에', bn: 'গন্তব্য · এ (에)' },
    desc: { ko: "가다·오다처럼 이동해 도착하는 곳 뒤에는 '에서'가 아닌 '에'를 씁니다 (집에 가요).", en: "Use '에' (not '에서') after a destination with verbs like 가다/오다 (집에 가요).", vi: "Dùng '에' (không dùng '에서') sau nơi đến với động từ di chuyển như 가다/오다.", bn: "যাওয়া/আসা ক্রিয়ার গন্তব্যের পরে '에서' নয়, '에' বসে (집에 가요)।" },
  },
  에서: {
    badge: { ko: '행동 장소 · 에서', en: 'Action Place · 에서', vi: 'Nơi hành động · 에서', bn: 'কাজের স্থান · 에서' },
    desc: { ko: "뛰다·먹다·공부하다처럼 어떤 동작이 일어나는 장소 뒤에는 '에서'를 씁니다.", en: "Use '에서' for the place where an action actually happens (공원에서 뛰어요).", vi: "Dùng '에서' để chỉ địa điểm nơi hành động diễn ra (공원에서 뛰어요).", bn: "যে স্থানে কোনো কাজ ঘটে, তার পরে '에서' বসে (공원에서 뛰어요)।" },
  },
  '에게·한테': {
    badge: { ko: '사람 대상 · 한테/에게', en: 'To a Person · 한테/에게', vi: 'Cho người · 한테/에게', bn: 'ব্যক্তিকে · 한테/에게' },
    desc: { ko: "장소가 아닌 사람·동물에게 주거나 말할 때는 '에' 대신 '한테(구어)·에게'를 씁니다.", en: "For people or animals (not places), use '한테' (spoken) or '에게' instead of '에'.", vi: "Với người hoặc động vật (không phải nơi chốn), dùng '한테/에게' thay cho '에'.", bn: "স্থানের বদলে মানুষ বা প্রাণীর ক্ষেত্রে '에'-এর বদলে '한테/에게' বসে।" },
  },
  '로 (모음)': {
    badge: { ko: '모음 끝 · 로 (수단·방향)', en: 'Vowel Ending · 로', vi: 'Kết thúc nguyên âm · 로', bn: 'স্বরান্ত · 로' },
    desc: { ko: "앞 말에 받침이 없으면(버스) '으'를 넣지 않고 바로 '로'를 붙입니다 (버스로).", en: "When there is no final consonant (버스), attach '로' directly without '으' (버스로).", vi: "Khi không có patchim (버스), gắn thẳng '로' mà không thêm '으' (버스로).", bn: "পাদচিম না থাকলে (버스) '으' ছাড়া সরাসরি '로' যুক্ত হয় (버스로)।" },
  },
  으로: {
    badge: { ko: '받침 끝 · 으로', en: 'Final Consonant · 으로', vi: 'Có Patchim · 으로', bn: 'পাদচিম যুক্ত · 으로' },
    desc: { ko: "ㄹ 외의 받침이 있으면(집) 발음을 잇기 위해 '으'를 더해 '으로'를 씁니다 (집으로).", en: "After final consonants other than ㄹ (집), add '으' and attach '으로' (집으로).", vi: "Sau patchim (trừ ㄹ), thêm '으' thành '으로' để dễ đọc (집으로).", bn: "ㄹ ছাড়া অন্য পাদচিম থাকলে (집) '으' যোগ হয়ে '으로' বসে (집으로)।" },
  },
  'ㄹ + 로': {
    badge: { ko: 'ㄹ 받침 예외 · ㄹ + 로', en: 'ㄹ Batchim Rule · 로', vi: 'Ngoại lệ patchim ㄹ · 로', bn: 'ㄹ পাদচিম নিয়ম · 로' },
    desc: { ko: "주의! 'ㄹ' 받침 뒤에는 '으'를 빼고 바로 '로'를 씁니다 (서울로 ⭕ / *서울으로 ❌).", en: "Exception! After final 'ㄹ' (서울), skip '으' and use '로' directly (서울로).", vi: "Chú ý! Sau patchim 'ㄹ' (서울), bỏ '으' và dùng thẳng '로' (서울로).", bn: "ব্যতিক্রম! শেষ বর্ণে 'ㄹ' থাকলে '으' বাদ দিয়ে সরাসরি '로' বসে (서울로)।" },
  },
  '부터~까지': {
    badge: { ko: '시작 부터 ~ 끝 까지', en: 'Start 부터 ~ End 까지', vi: 'Từ 부터 ~ Đến 까지', bn: 'শুরু 부터 ~ শেষ 까지' },
    desc: { ko: "'부터'는 시작점(From), '까지'는 끝점(Until/To)을 나타냅니다 (오늘부터 내일까지).", en: "'부터' marks the starting point (from) and '까지' marks the endpoint (until).", vi: "'부터' chỉ điểm bắt đầu (từ) và '까지' chỉ điểm kết thúc (đến).", bn: "'부터' শুরুর সময়/স্থান এবং '까지' শেষ সীমা বোঝায়।" },
  },
  '도 · 만': {
    badge: { ko: '포함 도 · 한정 만', en: 'Also 도 · Only 만', vi: 'Cũng 도 · Chỉ 만', bn: 'ও 도 · শুধুমাত্র 만' },
    desc: { ko: "'도'는 '또한(Also)'으로 더할 때, '만'은 '오직 그것뿐(Only)'으로 한정할 때 씁니다.", en: "'도' means 'also/too' (adding more), while '만' means 'only' (excluding others).", vi: "'도' nghĩa là 'cũng' (thêm vào), còn '만' nghĩa là 'chỉ' (giới hạn duy nhất).", bn: "'도' মানে 'ও/আরও' এবং '만' মানে 'শুধুমাত্র'।" },
  },
};

export function getParticleExtTip(
  lang: UiLang,
  opts: { key: string; completedSentence: string; englishMeaning: string }
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  const entry = PARTICLE_EXT_TIPS[opts.key];
  if (!entry) {
    return {
      badge: opts.key,
      target: opts.completedSentence,
      desc: opts.englishMeaning,
      accentColorClass: 'text-sky-700',
    };
  }
  return {
    badge: pickL4(entry.badge, safeLang),
    target: opts.completedSentence,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-sky-700',
  };
}

// ============================================================================
// 13. PARTICLE 3 (조사 3 · 의/이랑·랑/아·야/한테서/보다/처럼/마다)
// ============================================================================
const PARTICLE3_TIPS: Record<string, LocalizedRuleEntry> = {
  'ui-possessive': {
    badge: { ko: "소유 · 의 ('s)", en: "Possessive · 의 ('s)", vi: 'Sở hữu · 의 (của)', bn: 'সম্বন্ধ · 의 (এর)' },
    desc: { ko: "누구의 것인지 소속·소유를 나타낼 땐 '에'가 아닌 '의'를 씁니다 (J-man의 모자).", en: "Use '의' (not '에') to show ownership or possession like English 's.", vi: "Dùng '의' (không dùng '에') để diễn tả quyền sở hữu ('của ai đó').", bn: "মালিকানা বা অধিকার বোঝাতে '에' নয়, '의' ব্যবহৃত হয়।" },
  },
  'irang-batchim': {
    badge: { ko: '받침 ⭕ + 이랑', en: 'Has Batchim + 이랑', vi: 'Có Patchim + 이랑', bn: 'পাদচিম আছে + 이랑' },
    desc: { ko: "함께·나열을 뜻할 때, 앞 말에 받침이 있으면(수박) '이랑'을 붙입니다.", en: "Meaning 'and/with'—use '이랑' when the preceding noun ends in a consonant (수박이랑).", vi: "Nghĩa 'và/cùng với'—nếu danh từ trước có patchim (수박), dùng '이랑'.", bn: "'এবং/সাথে' অর্থে পাদচিম থাকলে (수박) '이랑' বসে।" },
  },
  'rang-vowel': {
    badge: { ko: '받침 ❌ + 랑', en: 'No Batchim + 랑', vi: 'Không Patchim + 랑', bn: 'পাদচিম নেই + 랑' },
    desc: { ko: "앞 말에 받침이 없으면(커피) '이'를 붙이지 않고 바로 '랑'을 씁니다 (커피랑).", en: "When there is no final consonant (커피), attach '랑' directly (커피랑).", vi: "Khi không có patchim (커피), gắn thẳng '랑' mà không thêm '이' (커피랑).", bn: "পাদচিম না থাকলে (커피) সরাসরি '랑' যুক্ত হয় (커피랑)।" },
  },
  'a-ya-vocative': {
    badge: { ko: '호칭 · 받침⭕ 아 / ❌ 야', en: 'Calling · Batchim 아 / Vowel 야', vi: 'Gọi tên · Có patchim 아 / Không 야', bn: 'সম্বোধন · পাদচিম 아 / স্বরান্ত 야' },
    desc: { ko: "친구 이름 부를 때 받침이 있으면 '아'(괴물아), 받침이 없으면 '야'(친구야)를 붙입니다.", en: "When calling someone casually, add '아' after a final consonant and '야' after a vowel.", vi: "Khi gọi tên thân mật: có patchim thêm '아', không patchim thêm '야'.", bn: "কাউকে ডাকার সময় পাদচিম থাকলে '아' এবং না থাকলে '야' যুক্ত হয়।" },
  },
  'hanteseo-from': {
    badge: { ko: '출처 · 한테서 (From)', en: 'From Person · 한테서', vi: 'Từ người · 한테서', bn: 'ব্যক্তি থেকে · 한테서' },
    desc: { ko: "사람에게서 물건이나 말을 '받을 때(From)'는 '한테'가 아닌 '한테서'를 씁니다.", en: "Use '한테서' when receiving from a person (From), whereas '한테' means To.", vi: "Khi nhận từ ai đó (From), dùng '한테서' thay vì '한테' (cho tới).", bn: "কারও কাছ থেকে কিছু পাওয়ার ক্ষেত্রে '한테' নয়, '한테서' ব্যবহৃত হয়।" },
  },
  'boda-than': {
    badge: { ko: '비교 · 보다 (Than)', en: 'Comparison · 보다 (Than)', vi: 'So sánh · 보다 (Hơn)', bn: 'তুলনা · 보다 (চেয়ে)' },
    desc: { ko: "A와 B를 비교할 때 비교 대상 뒤에 '보다'를 붙입니다 (거북이보다 빨라요).", en: "Attach '보다' to the noun you compare against to mean 'more ... than' (than a turtle).", vi: "Gắn '보다' sau đối tượng so sánh để diễn tả 'hơn' (nhanh hơn rùa).", bn: "দুটি জিনিসের তুলনায় 'চেয়ে' বোঝাতে তুলনীয় শব্দের পরে '보다' বসে।" },
  },
  'cheoreom-like': {
    badge: { ko: '비유 · 처럼 (Like)', en: 'Simile · 처럼 (Like)', vi: 'Ví von · 처럼 (Giống như)', bn: 'উপমা · 처럼 (মতো)' },
    desc: { ko: "어떤 대상과 꼭 닮았음을 비유할 때는 '처럼'을 씁니다 (번개처럼 빨라요).", en: "Use '처럼' to compare resemblance ('just like lightning').", vi: "Dùng '처럼' khi ví von giống như điều gì đó (nhanh như tia chớp).", bn: "কোনো কিছুর সাথে সাদৃশ্য বা 'মতো' বোঝাতে '처럼' ব্যবহৃত হয়।" },
  },
  'mada-every': {
    badge: { ko: '반복 · 마다 (Every)', en: 'Every · 마다', vi: 'Mỗi · 마다', bn: 'প্রতি · 마다' },
    desc: { ko: "빠짐없이 매번 반복되는 일에는 '만'이 아닌 '마다'를 씁니다 (아침마다 운동해요).", en: "Use '마다' after time/nouns for 'every/each' without exception (아침마다).", vi: "Dùng '마다' để diễn tả lặp lại 'mỗi/từng' không bỏ sót (아침마다).", bn: "কোনো ব্যতিক্রম ছাড়া 'প্রতিটি/প্রতিদিন' বোঝাতে '마다' বসে (아침마다)।" },
  },
};

export function getParticle3Tip(
  lang: UiLang,
  opts: { id: string; completedSentence: string; englishMeaning: string }
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  const entry = PARTICLE3_TIPS[opts.id];
  if (!entry) {
    return {
      badge: opts.id,
      target: opts.completedSentence,
      desc: opts.englishMeaning,
      accentColorClass: 'text-rose-700',
    };
  }
  return {
    badge: pickL4(entry.badge, safeLang),
    target: opts.completedSentence,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-rose-700',
  };
}

// ============================================================================
// 14. DAILY LIFE VERBS & SURVIVAL PHRASES (16)
// ============================================================================
const DAILY_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '필수 동사 · 생존 회화 (16종)',
    en: 'Essential Verbs & Survival Phrases',
    vi: 'Động từ thiết yếu & Câu sinh tồn',
    bn: 'অপরিহার্য ক্রিয়া ও দৈনন্দিন বাক্য',
  },
  desc: {
    ko: "기본 동사 8개와 여행·일상 생존 회화 8개! 끝에 '-요'만 붙여도 자연스러운 존댓말이 됩니다.",
    en: "8 must-know verbs and 8 survival phrases! Simply end with '-요' to speak politely.",
    vi: "8 động từ cốt lõi và 8 câu giao tiếp sinh tồn! Chỉ cần thêm '-요' là thành câu lịch sự.",
    bn: "৮টি মূল ক্রিয়া ও ৮টি দৈনন্দিন বাক্য! শেষে '-요' যোগ করলেই ভদ্র ভাষায় বলা যায়।",
  },
};

const DAILY_ITEM_TIPS: Record<string, LocalizedRuleEntry> = {
  가다: {
    badge: { ko: '필수 동사 · To go', en: 'Essential Verb · To go', vi: 'Động từ · Đi', bn: 'মূল ক্রিয়া · যাওয়া' },
    desc: { ko: "어간 '가'에 '아'가 겹치므로 하나가 탈락해 '가요'로 말합니다 (집에 가요).", en: "'가 + 아요' merges repeated vowels into '가요' (집에 가요 — going home).", vi: "Gốc '가' gặp '아요' gộp thành '가요' (집에 가요 — đi về nhà).", bn: "'가 + 아요' দুটি আ মিশে গিয়ে '가요' হয়।" },
  },
  오다: {
    badge: { ko: '필수 동사 · To come', en: 'Essential Verb · To come', vi: 'Động từ · Đến', bn: 'মূল ক্রিয়া · আসা' },
    desc: { ko: "'오 + 아요'가 빠르게 합쳐져 '와요'가 됩니다 (이리 와요).", en: "'오 + 아요' contracts smoothly into '와요' (이리 와요 — come here).", vi: "'오 + 아요' kết hợp nhanh thành '와요' (이리 와요 — lại đây).", bn: "'오 + 아요' যুক্ত হয়ে '와요' হয়।" },
  },
  먹다: {
    badge: { ko: '필수 동사 · To eat', en: 'Essential Verb · To eat', vi: 'Động từ · Ăn', bn: 'মূল ক্রিয়া · খাওয়া' },
    desc: { ko: "받침 'ㄱ'이 있고 밝은 모음이 아니므로 '먹어요'로 활용합니다.", en: "With final 'ㄱ' and dark vowel ㅓ, attach '-어요' to form '먹어요'.", vi: "Có patchim 'ㄱ' và nguyên âm tối nên chia thành '먹어요'.", bn: "পাদচিম থাকায় সরাসরি '-어요' যুক্ত হয়ে '먹어요' হয়।" },
  },
  마시다: {
    badge: { ko: '필수 동사 · To drink', en: 'Essential Verb · To drink', vi: 'Động từ · Uống', bn: 'মূল ক্রিয়া · পান করা' },
    desc: { ko: "모음 'ㅣ'로 끝나므로 '시 + 어요'가 합쳐져 '마셔요'가 됩니다.", en: "'시 + 어요' contracts smoothly into '마셔요' (drinking water/coffee).", vi: "'시 + 어요' rút gọn mượt thành '마셔요'.", bn: "'시 + 어요' মিলে গিয়ে '마셔요' রূপে উচ্চারিত হয়।" },
  },
  자다: {
    badge: { ko: '필수 동사 · To sleep', en: 'Essential Verb · To sleep', vi: 'Động từ · Ngủ', bn: 'মূল ক্রিয়া · ঘুমানো' },
    desc: { ko: "'자 + 아요'에서 같은 모음 ㅏ가 합쳐져 '자요'가 됩니다.", en: "'자 + 아요' contracts repeated 'ㅏ' into '자요' (sleeping).", vi: "'자 + 아요' gộp nguyên âm 'ㅏ' thành '자요'.", bn: "'자 + 아요' মিলে '자요' হয়।" },
  },
  보다: {
    badge: { ko: '필수 동사 · To watch', en: 'Essential Verb · To watch', vi: 'Động từ · Xem', bn: 'মূল ক্রিয়া · দেখা' },
    desc: { ko: "'보 + 아요'가 합쳐져 복합 모음 '봐'가 되어 '봐요'로 말합니다.", en: "'보 + 아요' blends into '봐요' (watching / looking).", vi: "'보 + 아요' hòa âm thành '봐요' (xem / nhìn).", bn: "'보 + 아요' একত্র হয়ে '봐요' গঠিত হয়।" },
  },
  주다: {
    badge: { ko: '필수 동사 · To give', en: 'Essential Verb · To give', vi: 'Động từ · Cho', bn: 'মূল ক্রিয়া · দেওয়া' },
    desc: { ko: "무언가 줄 땐 '줘요', 정중히 달라고 부탁할 땐 '주세요'를 씁니다.", en: "Use '줘요' when giving, and '주세요' (Please give me) when ordering or asking.", vi: "Khi cho đi dùng '줘요', khi lịch sự xin/gọi món dùng '주세요'.", bn: "দেওয়ার সময় '줘요' এবং ভদ্রভাবে চাইতে '주세요' ব্যবহৃত হয়।" },
  },
  좋아하다: {
    badge: { ko: '필수 동사 · To like', en: 'Essential Verb · To like', vi: 'Động từ · Thích', bn: 'মূল ক্রিয়া · পছন্দ করা' },
    desc: { ko: "'-하다' 동사는 항상 '-해요'로 변해 '좋아해요'가 됩니다.", en: "All '-하다' verbs change into '-해요': '좋아해요' (I like it).", vi: "Động từ đuôi '-하다' luôn biến đổi thành '-해요': '좋아해요'.", bn: "সব '-하다' ক্রিয়া বদলে '-해요' হয়ে '좋아해요' হয়।" },
  },
  안녕: {
    badge: { ko: '생존 회화 · Hello', en: 'Survival · Hello', vi: 'Giao tiếp · Xin chào', bn: 'দৈনন্দিন · হ্যালো' },
    desc: { ko: "만날 때도 헤어질 때도 쓰는 만능 인사! 높임말은 '안녕하세요!'입니다.", en: "Polite greeting for hello anytime: '안녕하세요!' (casual: '안녕').", vi: "Lời chào dùng mọi lúc: trang trọng là '안녕하세요!', thân mật là '안녕'.", bn: "যেকোনো সময় ভদ্র অভিবাদন: '안녕하세요!' (বন্ধুদের জন্য '안녕')।" },
  },
  감사: {
    badge: { ko: '생존 회화 · Thank you', en: 'Survival · Thank you', vi: 'Giao tiếp · Cảm ơn', bn: 'দৈনন্দিন · ধন্যবাদ' },
    desc: { ko: "가장 정중한 감사 인사 '감사합니다!' [감삼니다]처럼 부드럽게 발음해요.", en: "Standard polite thanks: '감사합니다!' (smoothly read as [감삼니다]).", vi: "Lời cảm ơn lịch sự nhất: '감사합니다!' (đọc là [감삼니다]).", bn: "সবচেয়ে ভদ্র ধন্যবাদ: '감사합니다!' ([감삼니다] উচ্চারণ)।" },
  },
  죄송: {
    badge: { ko: '생존 회화 · Sorry', en: 'Survival · Sorry', vi: 'Giao tiếp · Xin lỗi', bn: 'দৈনন্দিন · দুঃখিত' },
    desc: { ko: "실수했거나 미안할 때 정중히 사과하는 표현은 '죄송해요 / 죄송합니다!'입니다.", en: "Use '죄송해요!' or '죄송합니다!' to apologize politely.", vi: "Khi lỡ lỗi hoặc cần xin lỗi lịch sự, hãy nói '죄송해요 / 죄송합니다!'.", bn: "ভুল হলে ভদ্রভাবে ক্ষমা চাইতে '죄송해요 / 죄송합니다!' বলুন।" },
  },
  괜찮아: {
    badge: { ko: "생존 회화 · It's okay", en: "Survival · It's okay", vi: 'Giao tiếp · Không sao', bn: 'দৈনন্দিন · ঠিক আছে' },
    desc: { ko: "사과를 받거나 괜찮다고 안심시킬 때 '괜찮아요!' [괜차나요]라고 말해요.", en: "Say '괜찮아요!' [괜차나요] to accept an apology or say 'No problem'.", vi: "Nói '괜찮아요!' [괜차나요] để đáp lại lời xin lỗi hoặc bảo 'không sao đâu'.", bn: "সমস্যা নেই বোঝাতে বা ক্ষমা স্বীকার করতে '괜찮아요!' বলুন।" },
  },
  얼마: {
    badge: { ko: '생존 회화 · How much?', en: 'Survival · How much?', vi: 'Giao tiếp · Bao nhiêu?', bn: 'দৈনন্দিন · দাম কত?' },
    desc: { ko: "가게에서 물건 가격을 물어볼 때 쓰는 필수 질문 '얼마예요?'입니다.", en: "Essential shopping phrase when asking the price: '얼마예요?' (How much is it?).", vi: "Câu hỏi mua sắm không thể thiếu: '얼마예요?' (Cái này giá bao nhiêu?).", bn: "দোকানে দাম জিজ্ঞাসা করার জন্য বলুন '얼마예요?'।" },
  },
  맛있어: {
    badge: { ko: '생존 회화 · Delicious', en: 'Survival · Delicious', vi: 'Giao tiếp · Ngon quá', bn: 'দৈনন্দিন · সুস্বাদু' },
    desc: { ko: "음식이 맛있을 때 외치는 표현 '맛있어요!' [마시써요]로 연음해 발음합니다.", en: "Compliment food with '맛있어요!'—link the ㅅ sound as [마시써요].", vi: "Khen món ăn ngon bằng '맛있어요!' (nối âm đọc là [마시써요]).", bn: "খাবার সুস্বাদু হলে বলুন '맛있어요!' ([마시써요] উচ্চারণ)।" },
  },
  배고파: {
    badge: { ko: '생존 회화 · Hungry', en: 'Survival · Hungry', vi: 'Giao tiếp · Đói bụng', bn: 'দৈনন্দিন · ক্ষুধার্ত' },
    desc: { ko: "'배고프다'의 'ㅡ'가 탈락해 '배고파요!'가 됩니다 (배가 고파요).", en: "From '배고프다' (ㅡ drops before ㅏ), say '배고파요!' when you're hungry.", vi: "Từ gốc '배고프다' lược bỏ 'ㅡ' thành '배고파요!' (Tôi đói rồi).", bn: "'배고프다'-এর 'ㅡ' লোপ পেয়ে ক্ষুধা লাগলে '배고파요!' বলা হয়।" },
  },
  사랑해: {
    badge: { ko: '생존 회화 · I love you', en: 'Survival · I love you', vi: 'Giao tiếp · Yêu bạn', bn: 'দৈনন্দিন · ভালোবাসি' },
    desc: { ko: "가족·연인·팬에게 마음을 전하는 말! 존댓말은 '사랑해요!'입니다.", en: "Express affection politely with '사랑해요!' (casual: '사랑해!').", vi: "Bày tỏ tình cảm với gia đình, người thương: '사랑해요!' (thân mật: '사랑해!').", bn: "ভালোবাসা প্রকাশ করতে ভদ্র ভাষায় '사랑해요!' বলা হয়।" },
  },
};

export function getDailyLifeTip(
  lang: UiLang,
  isWalking: boolean,
  key: string,
  resultDisplay: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(DAILY_OVERVIEW.badge, safeLang),
      desc: pickL4(DAILY_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-indigo-700',
    };
  }
  const entry = DAILY_ITEM_TIPS[key] ?? DAILY_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: resultDisplay,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-indigo-700',
  };
}

// ============================================================================
// 15. K-PATTERNS & NUMBERS / DAYS (12)
// ============================================================================
const KPATTERN_OVERVIEW: LocalizedRuleEntry = {
  badge: {
    ko: '만능 K-패턴, 숫자, 요일 (12종)',
    en: 'Core K-Patterns, Numbers, Days (12)',
    vi: 'Mẫu câu K-Pattern, Số, Thứ (12)',
    bn: 'মূল প্যাটার্ন, সংখ্যা, বার (১২টি)',
  },
  desc: {
    ko: '[시제/희망/금지/부정/존댓말 6종], [고유어/한자어 숫자], [요일/시간 표현]을 한눈에!',
    en: '[6 Must-know Grammar Patterns], [Native/Sino Numbers], and [Days & Time] at a glance!',
    vi: '[6 mẫu ngữ pháp cốt lõi], [Số thuần Hàn/Hán Hàn], [Thứ & Thời gian] trong nháy mắt!',
    bn: '[৬টি জরুরি ব্যাকরণ], [দেশি/সিনো সংখ্যা], এবং [বার ও সময়ের শব্দ] এক নজরে!',
  },
};

const KPATTERN_TIPS: Record<string, LocalizedRuleEntry> = {
  '과거 았/었': {
    badge: { ko: '과거 시제 · -았/었-', en: 'Past Tense · -았/었-', vi: 'Quá khứ · -았/었-', bn: 'অতীত কাল · -았/었-' },
    desc: { ko: "어간 모음이 ㅏ·ㅗ면 '-았어요', 그 외에는 '-었어요'를 붙여 이미 끝난 일을 말합니다.", en: "Add '-았어요' after ㅏ/ㅗ stems and '-었어요' after other vowels to express the past.", vi: "Gốc có nguyên âm ㅏ/ㅗ dùng '-았어요', các nguyên âm khác dùng '-었어요'.", bn: "ধাতুতে ㅏ/ㅗ থাকলে '-았어요', অন্য স্বর থাকলে '-었어요' যোগ হয়।" },
  },
  '미래 ㄹ래요': {
    badge: { ko: '미래 의지 · -(으)ㄹ래요', en: 'Future / Intention · -(으)ㄹ래요', vi: 'Ý định tương lai · -(으)ㄹ래요', bn: 'ভবিষ্যৎ ইচ্ছা · -(으)ㄹ래요' },
    desc: { ko: "내 의향이나 제안을 부드럽게 말할 때 받침 없으면 '-ㄹ래요', 있으면 '-을래요'를 씁니다.", en: "Use '-(으)ㄹ래요' to share what you want to do or casually invite someone.", vi: "Dùng '-(으)ㄹ래요' để nói dự định thân mật hoặc hỏi ý muốn đối phương.", bn: "ভবিষ্যৎ ইচ্ছা বা ভদ্র প্রস্তাব জানাতে '-(으)ㄹ래요' ব্যবহৃত হয়।" },
  },
  '-고 싶다': {
    badge: { ko: '소망 · -고 싶어요', en: 'Wish · -고 싶어요', vi: 'Mong muốn · -고 싶어요', bn: 'ইচ্ছা · -고 싶어요' },
    desc: { ko: "받침 유무에 상관없이 동사 어간에 '-고 싶어요'를 붙여 바라는 마음을 표현합니다.", en: "Attach '-고 싶어요' directly to any verb stem regardless of batchim to say 'want to'.", vi: "Gắn trực tiếp '-고 싶어요' sau gốc động từ (bất kể patchim) để diễn tả 'muốn'.", bn: "পাদচিম নির্বিশেষে ক্রিয়ার সাথে '-고 싶어요' যোগ করলে 'চাই' বোঝায়।" },
  },
  '-지 마': {
    badge: { ko: '금지 · -지 마세요', en: "Prohibition · -지 마(세요)", vi: 'Cấm đoán · -지 마(세요)', bn: 'নিষেধ · -지 마(세요)' },
    desc: { ko: "하지 말라고 말릴 때 동사 어간에 '-지 마(반말) / -지 마세요(존댓말)'를 붙입니다.", en: "Attach '-지 마요 / -지 마세요' to tell someone gently 'Please don't ...'.", vi: "Gắn '-지 마요 / -지 마세요' vào gốc động từ để khuyên/cấm 'đừng làm'.", bn: "কাউকে কিছু করতে বারণ করতে ক্রিয়ার পর '-지 마(세요)' বসে।" },
  },
  '안 (부정)': {
    badge: { ko: '부정 · 안 + 동사', en: "Negation · 안 + Verb", vi: 'Phủ định · 안 + Động từ', bn: 'না-বোধক · 안 + ক্রিয়া' },
    desc: { ko: "동사·형용사 바로 앞에 '안'을 놓으면 간편하게 '하지 않는다'는 부정문이 됩니다.", en: "Place '안' right before any verb or adjective to negate it effortlessly.", vi: "Đặt '안' ngay trước động từ hoặc tính từ để tạo câu phủ định đơn giản.", bn: "ক্রিয়া বা বিশেষণের ঠিক আগে '안' বসালে সহজ না-বোধক বাক্য হয়।" },
  },
  '-(으)세요': {
    badge: { ko: '존댓말 권유 · -(으)세요', en: 'Polite Request · -(으)세요', vi: 'Kính ngữ · -(으)세요', bn: 'ভদ্র অনুরোধ · -(으)세요' },
    desc: { ko: "받침 없으면 '-세요'(오세요), 받침 있으면 '-으세요'(앉으세요)로 정중히 권합니다.", en: "Use '-세요' after vowels (오세요) and '-으세요' after consonants (앉으세요) for polite requests.", vi: "Không patchim dùng '-세요', có patchim dùng '-으세요' để mời/nhờ lịch sự.", bn: "স্বরান্তে '-세요' এবং ব্যঞ্জনান্তে '-으세요' বসিয়ে ভদ্রভাবে অনুরোধ করা হয়।" },
  },
  '하나·둘·셋': {
    badge: { ko: '고유어 숫자 (1~3)', en: 'Native Numbers (1–3)', vi: 'Số thuần Hàn (1–3)', bn: 'দেশি সংখ্যা (১–৩)' },
    desc: { ko: "나이, 개수, 시간(시)을 셀 때는 고유어 숫자 [하나, 둘, 셋]을 씁니다.", en: "Use Native Korean numbers [하나, 둘, 셋] for counting items, age, and o'clock hours.", vi: "Dùng số thuần Hàn [하나, 둘, 셋] để đếm đồ vật, tuổi tác và giờ đồng hồ.", bn: "বস্তু গণনা, বয়স ও ঘণ্টার সময় বলতে কোরিয়ান সংখ্যা [하나, 둘, 셋] বসে।" },
  },
  '넷·다섯·여섯': {
    badge: { ko: '고유어 숫자 (4~6)', en: 'Native Numbers (4–6)', vi: 'Số thuần Hàn (4–6)', bn: 'দেশি সংখ্যা (৪–৬)' },
    desc: { ko: "[넷, 다섯, 여섯]으로 이어지며, 단위 명사 앞에서는 [하나→한], [둘→두], [셋→세], [넷→네]로 바뀝니다.", en: "Continues [넷, 다섯, 여섯]; before counters, 1–4 shorten to [한, 두, 세, 네].", vi: "Tiếp theo là [넷, 다섯, 여섯]; trước danh từ đơn vị 1–4 rút gọn thành [한, 두, 세, 네].", bn: "[넷, 다섯, 여섯] সংখ্যাগুলো এককের আগে ১–৪ সংক্ষিপ্ত হয়ে [한, 두, 세, 네] হয়।" },
  },
  '일·이·삼': {
    badge: { ko: '한자어 숫자 (1~6)', en: 'Sino Numbers (1–6)', vi: 'Số Hán Hàn (1–6)', bn: 'সিনো সংখ্যা (১–৬)' },
    desc: { ko: "돈, 날짜, 전화번호, 분(Minute)에는 한자어 숫자 [일, 이, 삼, 사, 오, 육]을 씁니다.", en: "Use Sino-Korean numbers [일, 이, 삼, 사, 오, 육] for money, dates, phone numbers, and minutes.", vi: "Dùng số Hán Hàn [일, 이, 삼, 사, 오, 육] cho tiền bạc, ngày tháng, số điện thoại và phút.", bn: "টাকা, তারিখ, ফোন নম্বর ও মিনিট বলতে সিনো সংখ্যা [일, 이, 삼, 사, 오, 육] বসে।" },
  },
  '월·화·수': {
    badge: { ko: '요일 · 월화수', en: 'Weekdays · Mon–Wed', vi: 'Thứ trong tuần · Thứ 2–4', bn: 'বার · সোম–বুধ' },
    desc: { ko: "[월, 화, 수] 뒤에 '요일'을 붙여 [월요일], [화요일], [수요일]을 만듭니다.", en: "Attach '요일' to [월, 화, 수] to form Monday, Tuesday, and Wednesday.", vi: "Ghép '요일' sau [월, 화, 수] để tạo thành Thứ Hai, Thứ Ba, Thứ Tư.", bn: "[월, 화, 수]-এর সাথে '요일' যোগ করে সোম, মঙ্গল ও বুধবার গঠিত হয়।" },
  },
  '목·금·토·일': {
    badge: { ko: '요일 · 목금토일', en: 'Weekdays · Thu–Sun', vi: 'Thứ trong tuần · Thứ 5–CN', bn: 'বার · বৃহ–রবি' },
    desc: { ko: "[목, 금, 토, 일]에 '요일'을 붙여 한 주를 완성하며, 금요일 밤은 '불금'이라 부릅니다.", en: "Finish the week with [목, 금, 토, 일요일]; Friday night fun is nicknamed '불금'.", vi: "Hoàn thành tuần với [목, 금, 토, 일요일]; tối thứ Sáu sôi động gọi là '불금'.", bn: "[목, 금, 토, 일]-এর সাথে '요일' বসে; শুক্রবার রাতের আনন্দকে '불금' বলে।" },
  },
  '어제·오늘·내일': {
    badge: { ko: '시간 표현 · 어제/오늘/내일', en: 'Time · Yesterday/Today/Tomorrow', vi: 'Thời gian · Hôm qua/nay/mai', bn: 'সময় · গতকাল/আজ/আগামীকাল' },
    desc: { ko: "[어제 (과거 -았/었-)], [오늘 (현재 -아/어-)], [내일 (미래 -ㄹ)]과 짝을 맞춰 말합니다.", en: "Pair [어제 (past)], [오늘 (present)], and [내일 (future)] with matching verb tenses.", vi: "Kết hợp [어제 (quá khứ)], [오늘 (hiện tại)], và [내일 (tương lai)] cho đúng thì.", bn: "[어제 (অতীত)], [오늘 (বর্তমান)] এবং [내일 (ভবিষ্যৎ)] কালের সাথে ব্যবহৃত হয়।" },
  },
};

export function getKPatternTip(
  lang: UiLang,
  isWalking: boolean,
  key: string,
  resultDisplay: string
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (isWalking) {
    return {
      badge: pickL4(KPATTERN_OVERVIEW.badge, safeLang),
      desc: pickL4(KPATTERN_OVERVIEW.desc, safeLang),
      accentColorClass: 'text-purple-700',
    };
  }
  const entry = KPATTERN_TIPS[key] ?? KPATTERN_OVERVIEW;
  return {
    badge: pickL4(entry.badge, safeLang),
    target: resultDisplay,
    desc: pickL4(entry.desc, safeLang),
    accentColorClass: 'text-purple-700',
  };
}

// ============================================================================
// 16. EXPRESSIONS 1–5 (50 SLOTS + 5 SERIES OVERVIEWS)
// ============================================================================
interface ExprSlotTemplate {
  badge: L4;
  explain: (baseForm: string, key: string, formula: string, exampleSentence: string, lang: UiLang) => string;
}

const EXPR_SLOT_TEMPLATES: Record<string, ExprSlotTemplate> = {
  // Series 19 (Expressions 1: Tense / Mood / Link)
  present: {
    badge: { ko: '현재·습관 (-아/어요)', en: 'Present / Habit (-아/어요)', vi: 'Hiện tại / Thói quen (-아/어요)', bn: 'বর্তমান / অভ্যাস (-아/어요)' },
    explain: (_b, k, f, ex, l) =>
      l === 'en' ? `${f}. Used for what happens now or regularly (${ex}).` :
      l === 'vi' ? `${f}. Dùng cho hành động hiện tại hoặc thói quen (${ex}).` :
      l === 'bn' ? `${f}। বর্তমান বা নিয়মিত কাজ বোঝাতে বসে (${ex})।` :
      `${f}로 현재 상태나 매일의 습관을 말합니다 (${ex}).`,
  },
  past: {
    badge: { ko: '과거·완료 (-았/었어요)', en: 'Past Tense (-았/었어요)', vi: 'Quá khứ (-았/었어요)', bn: 'অতীত কাল (-았/었어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Marks a completed action or state in the past (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả sự việc đã hoàn thành trong quá khứ (${ex}).` :
      l === 'bn' ? `${f}। অতীতে ঘটে যাওয়া কাজ বা অবস্থা বোঝায় (${ex})।` :
      `${f}로 이미 지나간 과거의 일이나 완료를 표현합니다 (${ex}).`,
  },
  future: {
    badge: { ko: '미래·계획 (-(으)ㄹ 거예요)', en: 'Future / Plan (-(으)ㄹ 거예요)', vi: 'Tương lai (-(으)ㄹ 거예요)', bn: 'ভবিষ্যৎ / পরিকল্পনা (-(으)ㄹ 거예요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses upcoming plans or intentions (${ex}).` :
      l === 'vi' ? `${f}. Diễn đạt kế hoạch hoặc dự định sắp tới (${ex}).` :
      l === 'bn' ? `${f}। ভবিষ্যতের পরিকল্পনা বা ইচ্ছা প্রকাশ করে (${ex})।` :
      `${f}로 앞으로의 계획이나 예정된 일을 말합니다 (${ex}).`,
  },
  suggest: {
    badge: { ko: '청유·제안 (-자 / -(으)ㄹ까요?)', en: "Let's / Shall we?", vi: 'Rủ rê / Đề nghị', bn: 'প্রস্তাব (চলো / করবো কি?)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Suggests doing something together (${ex}).` :
      l === 'vi' ? `${f}. Rủ bạn bè hoặc đề xuất cùng làm (${ex}).` :
      l === 'bn' ? `${f}। একসাথে কিছু করার প্রস্তাব দিতে ব্যবহৃত হয় (${ex})।` :
      `${f}로 함께 하자고 가볍게 제안할 때 씁니다 (${ex}).`,
  },
  polite: {
    badge: { ko: '존댓말 높임 (-(으)세요)', en: 'Polite Honorific (-(으)세요)', vi: 'Kính ngữ (-(으)세요)', bn: 'সম্মানসূচক (-(으)세요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Shows respect or makes a polite request (${ex}).` :
      l === 'vi' ? `${f}. Thể hiện sự tôn trọng hoặc mời chào lịch sự (${ex}).` :
      l === 'bn' ? `${f}। সম্মান প্রদর্শন বা ভদ্র অনুরোধের জন্য ব্যবহৃত হয় (${ex})।` :
      `${f}로 상대방을 높여 정중히 말하거나 권합니다 (${ex}).`,
  },
  wish: {
    badge: { ko: '희망·소망 (-고 싶어요)', en: 'Desire / Wish (-고 싶어요)', vi: 'Mong muốn (-고 싶어요)', bn: 'ইচ্ছা (-고 싶어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses what you want or hope for (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả điều bạn muốn làm hoặc ao ước (${ex}).` :
      l === 'bn' ? `${f}। মনের ইচ্ছা বা আকাঙ্ক্ষা প্রকাশ করে (${ex})।` :
      `${f}로 마음속 소망이나 바람을 나타냅니다 (${ex}).`,
  },
  progressive: {
    badge: { ko: '진행 중 (-고 있어요)', en: 'In Progress (-고 있어요)', vi: 'Đang diễn ra (-고 있어요)', bn: 'চলমান (-고 있어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Describes an action happening right now (${ex}).` :
      l === 'vi' ? `${f}. Mô tả hành động đang diễn ra ngay lúc nói (${ex}).` :
      l === 'bn' ? `${f}। এই মুহূর্তে চলমান কাজ বা অবস্থা বোঝায় (${ex})।` :
      `${f}로 지금 바로 진행 중인 동작이나 상태를 말합니다 (${ex}).`,
  },
  if: {
    badge: { ko: '조건·가정 (-(으)면)', en: 'Condition / If (-(으)면)', vi: 'Điều kiện · Nếu (-(으)면)', bn: 'শর্ত · যদি (-(으)면)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Sets a condition meaning 'if / when' (${ex}).` :
      l === 'vi' ? `${f}. Đặt điều kiện giả định 'nếu...' (${ex}).` :
      l === 'bn' ? `${f}। 'যদি ... হয়' শর্ত বোঝাতে ব্যবহৃত হয় (${ex})।` :
      `${f}로 어떤 조건이나 가정을 나타냅니다 (${ex}).`,
  },
  sequence: {
    badge: { ko: '순서 연결 (-아/어서)', en: 'Sequence · Then (-아/어서)', vi: 'Trình tự (-아/어서)', bn: 'ক্রম · করে (-아/어서)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Connects two closely linked actions in order (${ex}).` :
      l === 'vi' ? `${f}. Nối hai hành động liên tiếp theo trình tự (${ex}).` :
      l === 'bn' ? `${f}। ধারাবাহিক দুটি কাজ একসাথে যুক্ত করে (${ex})।` :
      `${f}로 앞 동작에 이어지는 다음 행동을 자연스럽게 잇습니다 (${ex}).`,
  },
  because: {
    badge: { ko: '이유·원인 (-니까 / -아서)', en: 'Reason · Because (-니까)', vi: 'Lý do · Vì (-니까)', bn: 'কারণ · তাই (-니까)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Gives the reason or cause behind a result (${ex}).` :
      l === 'vi' ? `${f}. Nêu lý do hoặc nguyên nhân dẫn đến kết quả (${ex}).` :
      l === 'bn' ? `${f}। কোনো ফলাফলের পেছনের কারণ প্রকাশ করে (${ex})।` :
      `${f}로 뒤 내용의 이유나 근거를 분명히 밝힙니다 (${ex}).`,
  },

  // Series 20 (Expressions 2: Negative / Ability / Social)
  neg_an: {
    badge: { ko: '의지 부정 (안 ~)', en: 'Choice Negation (안)', vi: 'Phủ định ý chí (안)', bn: 'ইচ্ছাকৃত না-বোধক (안)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Used when you choose not to or state a negative fact (${ex}).` :
      l === 'vi' ? `${f}. Dùng khi chủ động không làm hoặc phủ định sự thật (${ex}).` :
      l === 'bn' ? `${f}। নিজের ইচ্ছায় না করা বা সাধারণ নেতিবাচক তথ্য বোঝায় (${ex})।` :
      `${f}로 하지 않겠다는 의지나 사실 부정을 나타냅니다 (${ex}).`,
  },
  neg_mot: {
    badge: { ko: '능력·상황 부정 (못 ~)', en: 'Inability Negation (못)', vi: 'Phủ định khả năng (못)', bn: 'অক্ষমতা না-বোধক (못)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Used when you can't do something due to situation or lack of ability (${ex}).` :
      l === 'vi' ? `${f}. Dùng khi muốn nhưng không thể làm được vì hoàn cảnh (${ex}).` :
      l === 'bn' ? `${f}। পরিস্থিতির কারণে কোনো কাজ করতে না পারা বোঝায় (${ex})।` :
      `${f}로 하고 싶어도 능력이나 상황 때문에 할 수 없음을 말합니다 (${ex}).`,
  },
  dont: {
    badge: { ko: '금지 요청 (-지 마세요)', en: "Don't (-지 마세요)", vi: 'Yêu cầu đừng (-지 마세요)', bn: 'নিষেধ (-지 마세요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Politely tells the listener not to do something (${ex}).` :
      l === 'vi' ? `${f}. Nhắc hoặc đề nghị người nghe đừng làm điều đó (${ex}).` :
      l === 'bn' ? `${f}। অন্যকে কোনো কাজ না করার জন্য ভদ্রভাবে অনুরোধ করে (${ex})।` :
      `${f}로 상대방에게 하지 말아 달라고 부드럽게 말립니다 (${ex}).`,
  },
  can: {
    badge: { ko: '가능 (-(으)ㄹ 수 있어요)', en: 'Can / Able (-(으)ㄹ 수 있어요)', vi: 'Có thể (-(으)ㄹ 수 있어요)', bn: 'পারি (-(으)ㄹ 수 있어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. States having the ability or possibility to do something (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả có đủ khả năng hoặc điều kiện thực hiện (${ex}).` :
      l === 'bn' ? `${f}। কোনো কাজ করার সামর্থ্য বা সুযোগ আছে বোঝায় (${ex})।` :
      `${f}로 할 수 있는 능력이나 가능성을 표현합니다 (${ex}).`,
  },
  cant: {
    badge: { ko: '불가능 (-(으)ㄹ 수 없어요)', en: 'Cannot (-(으)ㄹ 수 없어요)', vi: 'Không thể (-(으)ㄹ 수 없어요)', bn: 'পারি না (-(으)ㄹ 수 없어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Formal way to express impossibility or inability (${ex}).` :
      l === 'vi' ? `${f}. Cách nói lịch sự rằng không thể thực hiện được (${ex}).` :
      l === 'bn' ? `${f}। কোনো কাজ করা সম্ভব নয় তা ভদ্রভাবে প্রকাশ করে (${ex})।` :
      `${f}로 도저히 할 수 없음을 정중하게 나타냅니다 (${ex}).`,
  },
  try: {
    badge: { ko: '시도·경험 (-아/어 보세요)', en: 'Try Doing (-아/어 보세요)', vi: 'Thử làm (-아/어 보세요)', bn: 'চেষ্টা করা (-아/어 보세요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Encourages trying something once as an experience (${ex}).` :
      l === 'vi' ? `${f}. Khuyên ai đó thử làm một lần cho biết (${ex}).` :
      l === 'bn' ? `${f}। অভিজ্ঞতার জন্য একবার চেষ্টা করে দেখতে উৎসাহিত করে (${ex})।` :
      `${f}로 경험 삼아 한 번 해 보라고 권유합니다 (${ex}).`,
  },
  must: {
    badge: { ko: '의무·필요 (-아/어야 해요)', en: 'Must / Have to (-아/어야 해요)', vi: 'Phải làm (-아/어야 해요)', bn: 'অবশ্যই করতে হবে (-아/어야 해요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses obligation or necessity ('have to / must') (${ex}).` :
      l === 'vi' ? `${f}. Diễn đạt nghĩa vụ hoặc sự cần thiết phải làm (${ex}).` :
      l === 'bn' ? `${f}। বাধ্যবাধকতা বা আবশ্যকতা ('করতে হবে') বোঝায় (${ex})।` :
      `${f}로 꼭 해야 하는 의무나 필요성을 나타냅니다 (${ex}).`,
  },
  may: {
    badge: { ko: '허락·괜찮음 (-아/어도 돼요)', en: 'May / Allowed (-아/어도 돼요)', vi: 'Được phép (-아/어도 돼요)', bn: 'অনুমতি (-아/어도 돼요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Grants permission or says it's okay to do (${ex}).` :
      l === 'vi' ? `${f}. Cho phép hoặc nói rằng làm vậy cũng được (${ex}).` :
      l === 'bn' ? `${f}। অনুমতি দেওয়া বা 'করলেও সমস্যা নেই' বোঝায় (${ex})।` :
      `${f}로 그렇게 해도 괜찮다고 허락하거나 묻습니다 (${ex}).`,
  },
  shall: {
    badge: { ko: '의견 묻기 (-(으)ㄹ까요?)', en: 'Shall we? (-(으)ㄹ까요?)', vi: 'Cùng nhé? (-(으)ㄹ까요?)', bn: 'করব কি? (-(으)ㄹ까요?)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Politely asks the listener's opinion or invites them (${ex}).` :
      l === 'vi' ? `${f}. Hỏi ý kiến đối phương hoặc rủ cùng làm thật nhẹ nhàng (${ex}).` :
      l === 'bn' ? `${f}। ভদ্রভাবে অন্যের মতামত বা অংশগ্রহণ জানতে চায় (${ex})।` :
      `${f}로 상대방의 생각이나 함께할지 의사를 묻습니다 (${ex}).`,
  },
  context: {
    badge: { ko: '배경·상황 (-는데 / -(으)ㄴ데)', en: 'Background / Contrast (-는데)', vi: 'Bối cảnh / Liên kết (-는데)', bn: 'প্রেক্ষাপট (-는데)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Sets the background situation before explaining what follows (${ex}).` :
      l === 'vi' ? `${f}. Đưa ra hoàn cảnh nền trước khi nói ý tiếp theo (${ex}).` :
      l === 'bn' ? `${f}। পরবর্তী কথা বলার আগে পরিস্থিতি বা পটভূমি তুলে ধরে (${ex})।` :
      `${f}로 뒤 이야기를 꺼내기 위한 앞 상황·배경을 설명합니다 (${ex}).`,
  },

  // Series 21 (Expressions 3: Request / Time / Feeling)
  please: {
    badge: { ko: '부탁 (-아/어 주세요)', en: 'Polite Request (-아/어 주세요)', vi: 'Nhờ vả lịch sự (-아/어 주세요)', bn: 'ভদ্র অনুরোধ (-아/어 주세요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Ask politely for someone to do something for you (${ex}).` :
      l === 'vi' ? `${f}. Nhờ vả lịch sự ai đó làm giúp mình (${ex}).` :
      l === 'bn' ? `${f}। নিজের জন্য কাউকে ভদ্রভাবে কিছু করে দিতে বলা হয় (${ex})।` :
      `${f}로 상대에게 정중히 부탁할 때 가장 많이 쓰는 표현입니다 (${ex}).`,
  },
  promise: {
    badge: { ko: '약속 (-(으)ㄹ게요)', en: "Promise / I'll (-(으)ㄹ게요)", vi: 'Hứa hẹn (-(으)ㄹ게요)', bn: 'প্রতিশ্রুতি (-(으)ㄹ게요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Promises the listener what you will do right away (${ex}).` :
      l === 'vi' ? `${f}. Hứa với người nghe rằng mình sẽ làm (${ex}).` :
      l === 'bn' ? `${f}। শ্রোতার সাথে নিজের কাজের প্রতিশ্রুতি দেয় (${ex})।` :
      `${f}로 듣는 사람에게 내가 하겠다고 약속할 때 씁니다 (${ex}).`,
  },
  plan: {
    badge: { ko: '계획·의도 (-(으)려고 해요)', en: 'Intend / Plan (-(으)려고 해요)', vi: 'Dự định (-(으)려고 해요)', bn: 'পরিকল্পনা (-(으)려고 해요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses a clear intention or plan in mind (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả ý định hoặc kế hoạch đã định sẵn (${ex}).` :
      l === 'bn' ? `${f}। মনের দৃঢ় পরিকল্পনা বা উদ্দেশ্য প্রকাশ করে (${ex})।` :
      `${f}로 마음먹은 계획이나 의도를 나타냅니다 (${ex}).`,
  },
  before: {
    badge: { ko: '이전 (-기 전에)', en: 'Before (-기 전에)', vi: 'Trước khi (-기 전에)', bn: 'আগে (-기 전에)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Attaches directly to verb stems to mean 'before doing' (${ex}).` :
      l === 'vi' ? `${f}. Gắn thẳng vào gốc động từ nghĩa là 'trước khi...' (${ex}).` :
      l === 'bn' ? `${f}। ক্রিয়ার মূল রূপের পর বসে 'করার আগে' বোঝায় (${ex})।` :
      `${f}로 어떤 일을 하기 앞선 순서를 나타냅니다 (${ex}).`,
  },
  after: {
    badge: { ko: '이후 (-(으)ㄴ 후에)', en: 'After (-(으)ㄴ 후에)', vi: 'Sau khi (-(으)ㄴ 후에)', bn: 'পরে (-(으)ㄴ 후에)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses the next event 'after finishing' (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả việc xảy ra tiếp theo 'sau khi...' (${ex}).` :
      l === 'bn' ? `${f}। কোনো কাজ শেষ হওয়ার 'পরে' কী ঘটে তা বোঝায় (${ex})।` :
      `${f}로 앞 동작이 끝난 다음의 순서를 말합니다 (${ex}).`,
  },
  ever: {
    badge: { ko: '경험 (-(으)ㄴ 적 있어요)', en: 'Experience (-(으)ㄴ 적 있어요)', vi: 'Kinh nghiệm (-(으)ㄴ 적 있어요)', bn: 'অভিজ্ঞতা (-(으)ㄴ 적 있어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Shares whether you have ever experienced something (${ex}).` :
      l === 'vi' ? `${f}. Kể xem bản thân đã từng có trải nghiệm đó chưa (${ex}).` :
      l === 'bn' ? `${f}। জীবনে কখনো এমন অভিজ্ঞতা হয়েছে কিনা তা জানায় (${ex})।` :
      `${f}로 과거에 해 본 경험이 있음을 표현합니다 (${ex}).`,
  },
  while: {
    badge: { ko: '동시 동작 (-(으)면서)', en: 'While Doing (-(으)면서)', vi: 'Đồng thời (-(으)면서)', bn: 'একই সাথে (-(으)면서)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Describes doing two actions at the exact same time (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả hai hành động xảy ra cùng một lúc (${ex}).` :
      l === 'bn' ? `${f}। একই সময়ে দুটি কাজ একসাথে করা বোঝায় (${ex})।` :
      `${f}로 두 가지 동작을 동시에 함께 할 때 씁니다 (${ex}).`,
  },
  oops: {
    badge: { ko: '아차·완결 (-아/어 버렸어요)', en: 'Oops / Complete (-아/어 버렸어요)', vi: 'Lỡ mất (-아/어 버렸어요)', bn: 'আফসোস / সম্পূর্ণ (-아/어 버렸어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Emphasizes regret ('ended up doing') or total completion (${ex}).` :
      l === 'vi' ? `${f}. Nhấn mạnh sự tiếc nuối ('lỡ làm mất') hoặc hoàn tất hẳn (${ex}).` :
      l === 'bn' ? `${f}। আফসোস ('করে ফেলেছি') বা কাজের চূড়ান্ত সমাপ্তি বোঝায় (${ex})।` :
      `${f}로 의도치 않게 끝나 버린 아쉬움이나 완전한 완료를 강조합니다 (${ex}).`,
  },
  wow: {
    badge: { ko: '감탄 (-네요 / -군요)', en: 'Exclamation (-네요 / -군요)', vi: 'Cảm thán (-네요 / -군요)', bn: 'বিস্ময় (-네요 / -군요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses spontaneous surprise or admiration at what you see (${ex}).` :
      l === 'vi' ? `${f}. Bày tỏ sự ngạc nhiên hay cảm thán tức thì (${ex}).` :
      l === 'bn' ? `${f}। তাৎক্ষণিক বিস্ময় বা প্রশংসা প্রকাশ করে (${ex})।` :
      `${f}로 지금 보고 느낀 놀라움이나 감탄을 표현합니다 (${ex}).`,
  },
  decide: {
    badge: { ko: '결정 (-기로 했어요)', en: 'Decided (-기로 했어요)', vi: 'Quyết định (-기로 했어요)', bn: 'সিদ্ধান্ত (-기로 했어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. States a firm personal decision or promise made (${ex}).` :
      l === 'vi' ? `${f}. Nói về một quyết định hoặc giao ước đã chốt (${ex}).` :
      l === 'bn' ? `${f}। কোনো কাজ করার দৃঢ় সিদ্ধান্ত নেওয়া বোঝায় (${ex})।` :
      `${f}로 어떤 일을 하기로 마음먹고 결정했음을 알립니다 (${ex}).`,
  },

  // Series 22 (Expressions 4: Connectives / Endings / Transforms)
  but: {
    badge: { ko: '대조 연결 (-지만)', en: 'Contrast (-지만 / But)', vi: 'Tương phản (-지만 / Nhưng)', bn: 'বৈপরীত্য (-지만 / কিন্তু)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Contrasts the preceding clause with 'but' (${ex}).` :
      l === 'vi' ? `${f}. Nối hai vế tương phản nghĩa là 'nhưng' (${ex}).` :
      l === 'bn' ? `${f}। আগের কথার সাথে 'কিন্তু' অর্থের বিপরীত ভাব যোগ করে (${ex})।` :
      `${f}로 앞 내용과 반대되는 뒷 내용을 '하지만'으로 잇습니다 (${ex}).`,
  },
  or: {
    badge: { ko: '선택 연결 (-거나)', en: 'Choice (-거나 / Or)', vi: 'Lựa chọn (-거나 / Hoặc)', bn: 'বিকল্প (-거나 / অথবা)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Lists options meaning 'either A or B' (${ex}).` :
      l === 'vi' ? `${f}. Đưa ra lựa chọn 'hoặc A hoặc B' (${ex}).` :
      l === 'bn' ? `${f}। দুটি বিকল্পের মধ্যে যেকোনো একটি ('অথবা') বোঝায় (${ex})।` :
      `${f}로 둘 이상 중 하나를 선택해 나열합니다 (${ex}).`,
  },
  then: {
    badge: { ko: '동작 전환 (-다가)', en: 'Shift / While (-다가)', vi: 'Chuyển hướng (-다가)', bn: 'পরিবর্তন (-다가)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Shows stopping one action partway and switching to another (${ex}).` :
      l === 'vi' ? `${f}. Đang làm việc này thì ngưng chuyển sang việc khác (${ex}).` :
      l === 'bn' ? `${f}। একটি কাজ করতে করতে অন্য কাজে বা অবস্থায় চলে যাওয়া বোঝায় (${ex})।` :
      `${f}로 하던 일을 멈추고 다른 동작·상태로 전환됨을 말합니다 (${ex}).`,
  },
  formal: {
    badge: { ko: '격식체 (-ㅂ/습니다)', en: 'Formal Style (-ㅂ/습니다)', vi: 'Thể trang trọng (-ㅂ/습니다)', bn: 'আনুষ্ঠানিক রূপ (-ㅂ/습니다)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Used in presentations, news, or formal situations (${ex}).` :
      l === 'vi' ? `${f}. Dùng trong thuyết trình, tin tức hoặc ngữ cảnh trang trọng (${ex}).` :
      l === 'bn' ? `${f}। সংবাদ, সভা বা আনুষ্ঠানিক পরিবেশে ব্যবহৃত হয় (${ex})।` :
      `${f}로 발표나 뉴스처럼 격식을 차리는 자리에 씁니다 (${ex}).`,
  },
  reason_fin: {
    badge: { ko: '이유 종결 (-거든요)', en: "Reason Ending (-거든요 / Because)", vi: 'Lý do (-거든요)', bn: 'কারণ সমাপ্তি (-거든요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Friendly way to explain a reason the listener didn't know (${ex}).` :
      l === 'vi' ? `${f}. Giải thích lý do mà người nghe chưa biết ('tại vì...') (${ex}).` :
      l === 'bn' ? `${f}। শ্রোতা জানে না এমন কারণ সহজে বোঝাতে ব্যবহৃত হয় (${ex})।` :
      `${f}로 상대가 모르는 이유를 친근하게 알려 주며 끝맺습니다 (${ex}).`,
  },
  confirm_fin: {
    badge: { ko: '동의 확인 (-지요 / -죠?)', en: "Confirmation (-죠? / Right?)", vi: 'Xác nhận (-죠? / Phải không?)', bn: 'নিশ্চয়তা (-죠? / তাই না?)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Confirms mutual knowledge, like 'isn't it / right?' (${ex}).` :
      l === 'vi' ? `${f}. Xác nhận điều cả hai cùng biết ('đúng không nào?') (${ex}).` :
      l === 'bn' ? `${f}। শ্রোতার সাথে একমত হতে বা নিশ্চিত করতে ('তাই না?') বসে (${ex})।` :
      `${f}로 서로 아는 사실에 대해 동의를 구하거나 확인합니다 (${ex}).`,
  },
  guess_fin: {
    badge: { ko: '부드러운 추측 (-겠어요)', en: 'Gentle Guess (-겠어요)', vi: 'Phỏng đoán nhẹ (-겠어요)', bn: 'হালকা অনুমান (-겠어요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Infers or softens a guess about what someone feels or faces (${ex}).` :
      l === 'vi' ? `${f}. Suy đoán nhẹ nhàng hoặc đồng cảm ('chắc hẳn là...') (${ex}).` :
      l === 'bn' ? `${f}। কারও অবস্থা বা অনুভূতি সম্পর্কে বিনয়ী অনুমান প্রকাশ করে (${ex})।` :
      `${f}로 상대의 상황·기분을 헤아려 부드럽게 추측합니다 (${ex}).`,
  },
  noun_tr: {
    badge: { ko: '명사 변신 (-기 / -(으)ㅁ)', en: 'Noun Form (-기 / -ㅁ)', vi: 'Danh từ hóa (-기 / -ㅁ)', bn: 'বিশেষ্য রূপান্তর (-기 / -ㅁ)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Turns a verb or adjective into a noun phrase (${ex}).` :
      l === 'vi' ? `${f}. Biến động từ/tính từ thành cụm danh từ (${ex}).` :
      l === 'bn' ? `${f}। ক্রিয়া বা বিশেষণকে বিশেষ্যে (Noun) রূপান্তর করে (${ex})।` :
      `${f}로 동사·형용사를 명사처럼 만들어 문장에 씁니다 (${ex}).`,
  },
  adj_tr: {
    badge: { ko: '관형형 꾸미기 (-는 / -(으)ㄴ)', en: 'Noun Modifier (-는 / -(으)ㄴ)', vi: 'Định ngữ (-는 / -(으)ㄴ)', bn: 'বিশেষ্য বিশেষক (-는 / -(으)ㄴ)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Modifies the following noun directly (${ex}).` :
      l === 'vi' ? `${f}. Bổ nghĩa trực tiếp cho danh từ đứng ngay sau (${ex}).` :
      l === 'bn' ? `${f}। ঠিক পরের বিশেষ্যকে বর্ণনা বা বিশেষিত করে (${ex})।` :
      `${f}로 바로 뒤의 명사를 꾸며 주는 형태로 바꿉니다 (${ex}).`,
  },
  adv_tr: {
    badge: { ko: '부사 변신 (-게)', en: 'Adverb Form (-게)', vi: 'Trạng từ hóa (-게)', bn: 'ক্রিয়া-বিশেষণ (-게)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Turns an adjective into an adverb modifying an action (${ex}).` :
      l === 'vi' ? `${f}. Biến tính từ thành trạng từ bổ nghĩa cho hành động (${ex}).` :
      l === 'bn' ? `${f}। বিশেষণকে ক্রিয়া-বিশেষণে (Adverb) রূপান্তর করে (${ex})।` :
      `${f}로 뒤의 동사를 꾸며 주는 부사('~하게')로 변신합니다 (${ex}).`,
  },

  // Series 23 (Expressions 5: Guess / Logic / Change)
  seems: {
    badge: { ko: '추측 (-(으)ㄴ/는 것 같아요)', en: 'Guess · Seems like', vi: 'Phỏng đoán · Hình như', bn: 'অনুমান · মনে হয়' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses a soft guess meaning 'it seems / I think' (${ex}).` :
      l === 'vi' ? `${f}. Phỏng đoán nhẹ nhàng 'có vẻ như / hình như' (${ex}).` :
      l === 'bn' ? `${f}। 'মনে হয় / সম্ভবত' এমন কোমল অনুমান বোঝাতে বসে (${ex})।` :
      `${f}로 단정하지 않고 부드럽게 추측할 때 씁니다 (${ex}).`,
  },
  evidence: {
    badge: { ko: '근거 추측 (-(으)ㄴ/나 봐요)', en: 'Inference from Clues (-나 봐요)', vi: 'Suy luận từ dấu hiệu (-나 봐요)', bn: 'লক্ষণ দেখে অনুমান (-나 봐요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Infers a situation from visible clues ('looks like ...') (${ex}).` :
      l === 'vi' ? `${f}. Nhìn dấu hiệu thực tế để suy đoán ('chắc là...') (${ex}).` :
      l === 'bn' ? `${f}। কোনো লক্ষণ বা প্রমাণ দেখে অনুমান করতে ব্যবহৃত হয় (${ex})।` :
      `${f}로 눈앞의 단서를 보고 그럴 것이라고 미루어 짐작합니다 (${ex}).`,
  },
  might: {
    badge: { ko: '가능성 추측 (-(으)ㄹ지도 몰라요)', en: 'Possibility · Might (-ㄹ지도 몰라요)', vi: 'Có lẽ · Không chừng (-ㄹ지도 몰라요)', bn: 'সম্ভাবনা · হতেও পারে (-ㄹ지도 몰라요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Shows uncertainty ('might / maybe') (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả khả năng không chắc chắn ('biết đâu sẽ...') (${ex}).` :
      l === 'bn' ? `${f}। 'হয়তো বা হতেও পারে' এমন অনিশ্চিত সম্ভাবনা বোঝায় (${ex})।` :
      `${f}로 혹시 그렇게 될 가능성을 열어 두고 말합니다 (${ex}).`,
  },
  when_time: {
    badge: { ko: '때·순간 (-(으)ㄹ 때)', en: 'Time / When (-(으)ㄹ 때)', vi: 'Khi / Lúc (-(으)ㄹ 때)', bn: 'যখন / সময় (-(으)ㄹ 때)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Marks the specific time or moment 'when ...' (${ex}).` :
      l === 'vi' ? `${f}. Chỉ thời điểm hoặc khoảnh khắc 'khi...' (${ex}).` :
      l === 'bn' ? `${f}। কোনো নির্দিষ্ট মুহূর্ত বা সময় ('যখন...') বোঝাতে বসে (${ex})।` :
      `${f}로 어떤 일이 일어나는 때나 순간을 가리킵니다 (${ex}).`,
  },
  due_to: {
    badge: { ko: '원인·이유 (-기 때문에)', en: 'Because / Due to (-기 때문에)', vi: 'Vì / Do (-기 때문에)', bn: 'কারণে (-기 때문에)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Clearly states the cause or reason 'because of' (${ex}).` :
      l === 'vi' ? `${f}. Nêu rõ nguyên nhân hay lý do 'vì...' (${ex}).` :
      l === 'bn' ? `${f}। কোনো ঘটনার স্পষ্ট কারণ ('...কারণে') প্রকাশ করে (${ex})।` :
      `${f}로 분명한 원인과 까닭을 밝혀 이어 줍니다 (${ex}).`,
  },
  also_too: {
    badge: { ko: '덧붙임 (-(으)ㄹ 뿐만 아니라)', en: 'Not Only / Also (-뿐만 아니라)', vi: 'Không những ... mà còn', bn: 'শুধু নয় ... বরং (-뿐만 아니라)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Adds extra emphasis: 'not only ... but also' (${ex}).` :
      l === 'vi' ? `${f}. Nhấn mạnh bổ sung 'không chỉ ... mà còn' (${ex}).` :
      l === 'bn' ? `${f}। অতিরিক্ত তথ্য যোগ করে 'শুধু এটাই নয়, আরও...' বোঝায় (${ex})।` :
      `${f}로 앞 사실에 더해 또 다른 내용까지 덧붙여 강조합니다 (${ex}).`,
  },
  just_only: {
    badge: { ko: '한정 (-기만 해요 / 뿐)', en: 'Just / Only (-기만 해요)', vi: 'Chỉ toàn (-기만 해요)', bn: 'শুধুই (-기만 해요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Emphasizes doing nothing else but that action (${ex}).` :
      l === 'vi' ? `${f}. Nhấn mạnh chỉ làm duy nhất việc đó thôi (${ex}).` :
      l === 'bn' ? `${f}। অন্য কিছু না করে কেবল একটি কাজই করা বোঝায় (${ex})।` :
      `${f}로 다른 것 없이 오직 한 가지만 계속함을 강조합니다 (${ex}).`,
  },
  become: {
    badge: { ko: '상태 변화 (-아/어지다 / -게 되다)', en: 'Become (-아/어지다 / -게 되다)', vi: 'Trở nên (-아/어지다)', bn: 'হয়ে ওঠা (-아/어지다)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Shows a gradual change in state or circumstance (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả sự biến đổi dần sang trạng thái mới (${ex}).` :
      l === 'bn' ? `${f}। অবস্থা বা পরিস্থিতির ক্রমশ পরিবর্তন ('হয়ে যাওয়া') বোঝায় (${ex})।` :
      `${f}로 이전과 달리 상태나 상황이 바뀌어 가는 변화를 말합니다 (${ex}).`,
  },
  the_more: {
    badge: { ko: '비례 강조 (-(으)ㄹ수록)', en: 'The More (-(으)ㄹ수록)', vi: 'Càng ... càng (-(으)ㄹ수록)', bn: 'যতই ... ততই (-(으)ㄹ수록)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Expresses proportionality: 'the more ..., the more ...' (${ex}).` :
      l === 'vi' ? `${f}. Diễn tả tỉ lệ thuận 'càng ... càng...' (${ex}).` :
      l === 'bn' ? `${f}। 'যত বেশি ... তত বেশি...' এমন অনুপাত বোঝাতে ব্যবহৃত হয় (${ex})।` :
      `${f}로 앞 동작이 더해질수록 뒤 결과도 커짐을 나타냅니다 (${ex}).`,
  },
  tend_to: {
    badge: { ko: '경향·편 (-는 편이에요)', en: 'Tend to / Rather (-는 편이에요)', vi: 'Thuộc dạng / Có xu hướng (-는 편이에요)', bn: 'তুলনামূলকভাবে (-는 편이에요)' },
    explain: (_b, _k, f, ex, l) =>
      l === 'en' ? `${f}. Softly expresses a general tendency ('tends to / rather') (${ex}).` :
      l === 'vi' ? `${f}. Đánh giá nhẹ nhàng 'thuộc diện / có xu hướng...' (${ex}).` :
      l === 'bn' ? `${f}। সাধারণ প্রবণতা বা 'তুলনামূলকভাবে এমন' তা নম্রভাবে বলে (${ex})।` :
      `${f}로 대체로 그런 성향에 속한다고 부드럽게 말합니다 (${ex}).`,
  },
};

const EXPR_SERIES_OVERVIEWS: Record<1 | 2 | 3 | 4 | 5, LocalizedRuleEntry> = {
  1: {
    badge: { ko: '시제·의향 10종 표현', en: '10 Tense & Mood Expressions', vi: '10 mẫu câu Thì & Ý định', bn: 'কাল ও ভাবের ১০টি প্রকাশ' },
    desc: {
      ko: "[현재], [과거], [미래], [청유], [존댓말], [소망], [진행], [조건], [순서], [이유] 어미를 '다' 뗀 자리에 붙여 보세요!",
      en: "Drop '다' and attach [Present], [Past], [Future], [Wish], [Progressive], [If], [Reason] endings!",
      vi: "Bỏ '다' và ghép các đuôi [Hiện tại], [Quá khứ], [Tương lai], [Mong muốn], [Đang làm], [Nếu], [Vì]!",
      bn: "'다' বাদ দিয়ে [বর্তমান], [অতীত], [ভবিষ্যৎ], [ইচ্ছা], [চলমান], [শর্ত], [কারণ] বিভক্তি যুক্ত করুন!",
    },
  },
  2: {
    badge: { ko: '부정·가능·사회 10종 표현', en: '10 Negation & Ability Expressions', vi: '10 mẫu câu Phủ định & Khả năng', bn: 'না-বোধক ও সামর্থ্যের ১০টি প্রকাশ' },
    desc: {
      ko: '[안/못 부정], [금지 (-지 마세요)], [가능/불가능], [의무], [허락] 표현을 익혀 보세요!',
      en: "Master [안/못 Negation], [Don't (-지 마세요)], [Can/Cannot], [Must], and [May]!",
      vi: 'Nắm vững [Phủ định 안/못], [Cấm (-지 마세요)], [Có/Không thể], [Phải], và [Được phép]!',
      bn: '[안/못 না-বোধক], [নিষেধ], [পারা/না পারা], [বাধ্যবাধকতা], এবং [অনুমতি] শিখুন!',
    },
  },
  3: {
    badge: { ko: '요청·시간·감정 10종 표현', en: '10 Request, Time & Emotion Expressions', vi: '10 mẫu câu Nhờ vả, Thời gian & Cảm xúc', bn: 'অনুরোধ, সময় ও আবেগের ১০টি প্রকাশ' },
    desc: {
      ko: '[부탁 (-주세요)], [약속 (-ㄹ게요)], [전후 (-기 전에/-ㄴ 후에)], [경험], [동시], [아쉬움], [감탄], [결정] 표현!',
      en: 'Practice [Requests], [Promises], [Before/After], [Experience], [Simultaneous], and [Exclamations]!',
      vi: 'Luyện [Nhờ vả], [Hứa hẹn], [Trước/Sau], [Kinh nghiệm], [Đồng thời], [Cảm thán], [Quyết định]!',
      bn: '[অনুরোধ], [প্রতিশ্রুতি], [আগে/পরে], [অভিজ্ঞতা], [একসাথে কাজ], এবং [বিস্ময়] অনুশীলন করুন!',
    },
  },
  4: {
    badge: { ko: '연결·종결·품사변환 10종', en: '10 Connectives & Word Transforms', vi: '10 mẫu câu Liên kết & Chuyển loại từ', bn: 'সংযোগ ও পদ পরিবর্তনের ১০টি প্রকাশ' },
    desc: {
      ko: '[대조 (-지만)], [선택 (-거나)], [전환 (-다가)], [격식체], [추측], [확인], [명사/관형사/부사 변환]까지 정복해 보세요!',
      en: 'Combine clauses with [But/Or/While], [Formal/Reason endings], and [Noun/Modifier/Adverb transforms]!',
      vi: 'Ghép câu với [Nhưng/Hoặc/Đang thì], [Đuôi trang trọng/Lý do], và [Chuyển danh/định/trạng từ]!',
      bn: '[কিন্তু/অথবা সংযোগ], [আনুষ্ঠানিক সমাপ্তি], এবং [বিশেষ্য/বিশেষণ/ক্রিয়া-বিশেষণ রূপান্তর] শিখুন!',
    },
  },
  5: {
    badge: { ko: '추측·논리·변화·비교 10종', en: '10 Inference, Logic & Change Patterns', vi: '10 mẫu câu Phỏng đoán, Logic & Biến đổi', bn: 'অনুমান, যুক্তি ও পরিবর্তনের ১০টি প্রকাশ' },
    desc: {
      ko: '[추측 (-것 같다/-나 봐요)], [때/원인 (-ㄹ 때/-기 때문에)], [변화 (-아지다)], [비례 (-ㄹ수록)] 표현입니다.',
      en: "Express [Guesses], [Clues], [Timing/Causes], [Gradual change (-아/어지다)], and ['The more...']!",
      vi: "Diễn đạt [Suy đoán], [Căn cứ], [Thời điểm/Nguyên nhân], [Biến đổi dần], và ['Càng... càng...']!",
      bn: '[অনুমান], [প্রমাণ], [সময়/কারণ], [ক্রমশ পরিবর্তন], এবং [আনুপাতিক তুলনা] প্রকাশ করুন!',
    },
  },
};

export function getExpressionTip(
  lang: UiLang,
  opts: {
    seriesPart: 1 | 2 | 3 | 4 | 5;
    isWalking: boolean;
    baseForm: string;
    slotId: string;
    key: string;
    ruleBadge: string;
    formula: string;
    exampleSentence: string;
    accentColorClass: string;
  }
): UnifiedTipContent {
  const safeLang = toSafeTipLang(lang);
  if (opts.isWalking) {
    const ov = EXPR_SERIES_OVERVIEWS[opts.seriesPart];
    return {
      badge: pickL4(ov.badge, safeLang),
      target: opts.baseForm,
      desc: pickL4(ov.desc, safeLang),
      accentColorClass: opts.accentColorClass,
    };
  }
  const tpl = EXPR_SLOT_TEMPLATES[opts.slotId];
  if (!tpl) {
    return {
      badge: opts.ruleBadge,
      target: `${opts.baseForm} → ${opts.key}`,
      desc: `${opts.formula} (${opts.exampleSentence})`,
      accentColorClass: opts.accentColorClass,
    };
  }
  return {
    badge: pickL4(tpl.badge, safeLang),
    target: `${opts.baseForm} → ${opts.key}`,
    desc: tpl.explain(opts.baseForm, opts.key, opts.formula, opts.exampleSentence, safeLang),
    accentColorClass: opts.accentColorClass,
  };
}

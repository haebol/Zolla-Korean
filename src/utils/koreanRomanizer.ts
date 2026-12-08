// Revised Romanization of Korean + Viral Hook / Comic Bubble helpers for all J-man series

const INITIAL_CONSONANTS = [
  'g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp',
  's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h',
];

const MEDIAL_VOWELS = [
  'a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye',
  'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we',
  'wi', 'yu', 'eu', 'ui', 'i',
];

const FINAL_CONSONANTS = [
  '', 'k', 'k', 'k', 'n', 'n', 'n', 't',
  'l', 'k', 'm', 'p', 'l', 'l', 'p', 'l',
  'm', 'p', 'p', 't', 't', 'ng', 't', 't',
  'k', 't', 'p', 't',
];

const WORD_ROMAN_OVERRIDES: Record<string, string> = {
  // Double batchim & Batchim 2 canonical / exception readings
  여덟: 'yeo-deol',
  밟다: 'bap-tta',
  읽고: 'il-kko',
  많아: 'ma-na',
  많고: 'man-ko',
  많다: 'man-ta',
  많네: 'man-ne',
  앉다: 'an-tta',
  않다: 'an-ta',
  짧다: 'jjal-tta',
  외곬: 'oe-gol',
  핥다: 'hal-tta',
  싫어: 'si-reo',
  싫다: 'sil-ta',
  없다: 'eop-tta',
  닭: 'dak',
  굶다: 'gum-tta',
  읊다: 'eup-tta',
  부엌: 'bu-eok',
  밖: 'bak',
  밭: 'bat',
  옷: 'ot',
  있다: 'it-tta',
  빚다: 'bit-tta',
  빋따: 'bit-tta',
  낮: 'nat',
  꽃: 'kkot',
  높다: 'nop-tta',
  놉따: 'nop-tta',
  히읗: 'hi-eut',
  숲: 'sup',
  몫: 'mok',
  // Phonology 1 & 2 & Addition
  먹어: 'meo-geo',
  앉아: 'an-ja',
  축하: 'chu-ka',
  좋다: 'jo-ta',
  입학: 'i-pak',
  잊히다: 'i-chi-da',
  학교: 'hak-kkyo',
  국밥: 'guk-ppap',
  잡자: 'jap-jja',
  신고: 'sin-kko',
  갈등: 'gal-tteung',
  '할 수': 'hal-ssu',
  국물: 'gung-mul',
  닫는다: 'dan-neun-da',
  입니다: 'im-ni-da',
  강릉: 'gang-neung',
  연락: 'yeol-lak',
  설날: 'seol-lal',
  같이: 'ga-chi',
  굳이: 'gu-ji',
  좋아: 'jo-a',
  넣어: 'neo-eo',
  콧물: 'kon-mul',
  촛불: 'cho-ppul',
  깻잎: 'kkaen-nip',
  한여름: 'han-nyeo-reum',
  색연필: 'saeng-nyeon-pil',
  서울역: 'seo-ul-lyeok',
  // Regular, Irregular, Daily Life, K-Pattern, Particles
  잡아요: 'ja-ba-yo',
  먹어요: 'meo-geo-yo',
  먹었어요: 'meo-geo-sseo-yo',
  들어요: 'deu-reo-yo',
  지어요: 'ji-eo-yo',
  불러요: 'bul-leo-yo',
  갈래요: 'gal-lae-yo',
  빨라요: 'ppal-la-yo',
  좋아해요: 'jo-a-hae-yo',
  감사합니다: 'gam-sa-ham-ni-da',
  괜찮아요: 'gwaen-cha-na-yo',
  맛있어요: 'ma-si-sseo-yo',
  싶어요: 'si-peo-yo',
  앉으세요: 'an-jeu-se-yo',
  받았어요: 'ba-da-sseo-yo',
  집에: 'ji-be',
  집으로: 'ji-beu-ro',
  공원에서: 'gong-wo-ne-seo',
  괴물이: 'goe-mu-ri',
  괴물을: 'goe-mu-reul',
  괴물아: 'goe-mu-ra',
  수박이랑: 'su-ba-gi-rang',
  거북이보다: 'geo-bu-gi-bo-da',
  'J-man은': 'J-man-eun',
  'J-man의': 'J-man-ui',
  일요일: 'i-ryo-il',
  안녕하세요: 'an-nyeong-ha-se-yo',
  울지: 'ul-ji',
  가지: 'ga-ji',
  주세요: 'ju-se-yo',
  마셔요: 'ma-syeo-yo',
  하나: 'ha-na',
  여섯: 'yeo-seot',
  있어: 'i-sseo',
  없어: 'eop-sseo',
  좋: 'jo',
  넣: 'neo',
  있: 'it',
  앉: 'an',
  많: 'man',
  밟: 'bap',
  읽: 'ik',
  없: 'eop',
};

const INITIAL_JAMO_ROMAN: Record<string, string> = {
  ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r',
  ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: 'silent',
  ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h',
};

const FINAL_JAMO_ROMAN: Record<string, string> = {
  ㄱ: 'k', ㄲ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l',
  ㅁ: 'm', ㅂ: 'p', ㅅ: 't', ㅆ: 't', ㅇ: 'ng',
  ㅈ: 't', ㅊ: 't', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 't',
  ㄳ: 'k', ㄵ: 'n', ㄶ: 'n', ㄺ: 'k', ㄻ: 'm', ㄼ: 'l',
  ㄽ: 'l', ㄾ: 'l', ㄿ: 'p', ㅀ: 'l', ㅄ: 'p',
};

const VOWEL_JAMO_ROMAN: Record<string, string> = {
  ㅏ: 'a', ㅑ: 'ya', ㅓ: 'eo', ㅕ: 'yeo', ㅗ: 'o', ㅛ: 'yo',
  ㅜ: 'u', ㅠ: 'yu', ㅡ: 'eu', ㅣ: 'i',
  ㅐ: 'ae', ㅒ: 'yae', ㅔ: 'e', ㅖ: 'ye', ㅘ: 'wa', ㅙ: 'wae',
  ㅚ: 'oe', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅢ: 'ui',
};

export interface RomanizeOptions {
  position?: 'initial' | 'final';
}

function romanizeToken(token: string, position: 'initial' | 'final' = 'initial'): string {
  const cleanTok = token.replace(/[.,!?~·"“”'‘’()]/g, '').trim();
  if (!cleanTok) return '';
  if (WORD_ROMAN_OVERRIDES[cleanTok]) return WORD_ROMAN_OVERRIDES[cleanTok];

  const jamoMap = position === 'final' ? FINAL_JAMO_ROMAN : INITIAL_JAMO_ROMAN;
  const parts: string[] = [];
  let idx = 0;
  let prevFin = -1;
  while (idx < cleanTok.length) {
    if (cleanTok.slice(idx, idx + 5).toLowerCase() === 'j-man') {
      parts.push('J-man');
      prevFin = -1;
      idx += 5;
      continue;
    }
    const ch = cleanTok[idx];
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const offset = code - 0xac00;
      const ini = Math.floor(offset / (21 * 28));
      const med = Math.floor((offset % (21 * 28)) / 28);
      const fin = offset % 28;
      // Revised Romanization: ㄹ + ㄹ liquidization is always 'll' (l-l), not 'l-r'
      const iniRom = prevFin === 8 && ini === 5 ? 'l' : INITIAL_CONSONANTS[ini];
      parts.push(`${iniRom}${MEDIAL_VOWELS[med]}${FINAL_CONSONANTS[fin]}`);
      prevFin = fin;
    } else if (VOWEL_JAMO_ROMAN[ch]) {
      parts.push(VOWEL_JAMO_ROMAN[ch]);
      prevFin = -1;
    } else if (jamoMap[ch]) {
      parts.push(jamoMap[ch]);
      prevFin = -1;
    } else if (FINAL_JAMO_ROMAN[ch]) {
      parts.push(FINAL_JAMO_ROMAN[ch]);
      prevFin = -1;
    }
    idx += 1;
  }

  return parts.join('-').replace(/^-|-$/g, '');
}

/**
 * Converts Hangul syllables or Jamo into clean Revised Romanization for global learners.
 */
export function romanizeKorean(input: string, options?: RomanizeOptions): string {
  const cleaned = input.replace(/[[\]]/g, '').trim();
  if (!cleaned) return '';
  if (WORD_ROMAN_OVERRIDES[cleaned]) return WORD_ROMAN_OVERRIDES[cleaned];

  const defaultPos = options?.position ?? 'initial';
  const tokens = cleaned.split(/\s+/);
  return tokens
    .map((tok, i) => {
      const prev = i > 0 ? tokens[i - 1] : '';
      const pos = prev.includes('받침') ? 'final' : defaultPos;
      return romanizeToken(tok, pos);
    })
    .filter(Boolean)
    .join(' ');
}

const RULE_BADGE_EN: Record<string, string> = {
  // Series 8
  연음: 'Liaison',
  축약: 'Aspiration',
  '거센소리(ㄱ+ㅎ)': 'Aspiration (ㄱ+ㅎ→ㅋ)',
  '거센소리(ㅎ+ㄷ)': 'Aspiration (ㅎ+ㄷ→ㅌ)',
  '거센소리(ㅂ+ㅎ)': 'Aspiration (ㅂ+ㅎ→ㅍ)',
  '거센소리(ㅈ+ㅎ)': 'Aspiration (ㅈ+ㅎ→ㅊ)',
  'ㅡ탈락': "'ㅡ' Vowel Drop",
  'ㅏ탈락': "'ㅏ' Vowel Drop",
  모음축약: 'Vowel Contraction',
  된소리: 'Tensification',
  '된소리(장애음)': 'Obstruent Tensification',
  '된소리(어간 ㄴ/ㅁ)': 'Stem ㄴ/ㅁ Tensification',
  '된소리(한자어 ㄹ)': 'Sino-Korean ㄹ Tensification',
  '된소리(관형사형 ㄹ)': 'Determiner ㄹ Tensification',
  // Series 9
  비음화: 'Nasalization',
  '비음화(ㄱ→ㅇ)': 'Nasalization (ㄱ→ㅇ)',
  '비음화(ㄷ→ㄴ)': 'Nasalization (ㄷ→ㄴ)',
  '비음화(ㅂ→ㅁ)': 'Nasalization (ㅂ→ㅁ)',
  'ㄹ의 비음화': 'ㄹ-Nasalization (ㄹ→ㄴ)',
  유음화: 'Liquidization',
  '유음화(ㄴ+ㄹ)': 'Liquidization (ㄴ+ㄹ→ㄹㄹ)',
  '유음화(ㄹ+ㄴ)': 'Liquidization (ㄹ+ㄴ→ㄹㄹ)',
  구개음화: 'Palatalization',
  '구개음화(ㅌ)': 'Palatalization (ㅌ→ㅊ)',
  '구개음화(ㄷ)': 'Palatalization (ㄷ→ㅈ)',
  ㅎ탈락: "'ㅎ' Drop",
  'ㅎ탈락+연음': "'ㅎ' Drop + Liaison",
  // Series 10
  ㅂ불규칙: 'ㅂ-Irregular',
  ㄷ불규칙: 'ㄷ-Irregular',
  ㅅ불규칙: 'ㅅ-Irregular',
  르불규칙: '르-Irregular',
  ㅡ불규칙: 'ㅡ-Drop Irregular',
  ㅎ불규칙: 'ㅎ-Irregular',
  ㄹ탈락: 'ㄹ-Drop',
  여불규칙: '여-Irregular',
  // Series 11 (Addition)
  사잇소리: 'Saitsori (Tensing)',
  '사잇소리 비음화': 'Saitsori Nasalization',
  '사잇소리 된소리': 'Saitsori Tensification',
  '사잇소리+ㄴ첨가': 'Saitsori + ㄴ-Insertion',
  ㄴ첨가: 'ㄴ-Insertion',
  'ㄴ첨가+비음화': 'ㄴ-Insertion + Nasalization',
  'ㄴ첨가+유음화': 'ㄴ-Insertion + Liquidization',
  거라불규칙: '거라-Irregular',
  러불규칙: '러-Irregular',
  우불규칙: '우-Irregular',
  두음법칙: 'Initial Sound Law',
  // Series 17 (Regular Conjugation)
  '모음조화(ㅏ/ㅗ)': 'Vowel Harmony (ㅏ/ㅗ→아요)',
  '모음조화(ㅓ/ㅜ 등)': 'Vowel Harmony (Other→어요)',
  '동모음(ㅏ) 탈락': 'Same Vowel ㅏ-Drop',
  '동모음(ㅓ) 탈락': 'Same Vowel ㅓ-Drop',
  'ㅡ탈락(ㅏ)': "'ㅡ' Drop (+아요)",
  'ㅡ탈락(ㅓ)': "'ㅡ' Drop (+어요)",
  '모음축약(ㅗ+ㅏ)': 'Vowel Merge (ㅗ+ㅏ→ㅘ)',
  '모음축약(ㅜ+ㅓ)': 'Vowel Merge (ㅜ+ㅓ→ㅝ)',
  '여(하다) 활용': '하다 → 해요 Rule',
  // Series 18 (Korean Expressions across 9 predicates)
  '현재·습관': 'Present / Everyday',
  '현재·축약': 'Present (Contraction)',
  '현재·받침O': 'Present (Final Cons. + -어요)',
  '현재·탈락': 'Present (Vowel Drop)',
  '현재·ㅎ묵음': 'Present (Silent ㅎ)',
  '현재·ㅡ탈락': 'Present (ㅡ Drop)',
  '여불규칙·현재': 'Present (여 Irregular)',
  '과거·완료': 'Past Tense (-았/었어요)',
  '과거·ㅡ탈락': 'Past Tense (ㅡ Drop)',
  '미래·계획': 'Future Plan (-(으)ㄹ 거예요)',
  '미래·예측': 'Future Prediction',
  '미래·받침-을': 'Future (Final Cons. + -을)',
  '미래·다짐': 'Future Promise',
  '미래·추측': 'Future Guess',
  '청유·함께': "Casual Let's (-자)",
  '청유·약속': "Casual Let's / See you",
  '청유·파이팅': "Casual Let's Do It!",
  '형용사·감탄': 'Adjective Exclamation (-네요!)',
  '형용사·부드러운 질문': 'Soft Question (-(으)ㄴ가요?)',
  '존댓말·배웅': 'Polite Honorific (-세요)',
  '존댓말·초대': 'Polite Welcome (-세요)',
  '존댓말·권유': 'Polite Offer (-세요)',
  '존댓말·추천': 'Polite Recommendation',
  '존댓말·인사': 'Polite Greeting (-세요)',
  '존댓말·안부': 'Polite Question (-으세요?)',
  '존댓말·칭찬': 'Polite Compliment (-세요)',
  '높임·특수어휘': 'Special Honorific Word',
  '소망·희망': 'Want To (-고 싶어요)',
  '소망·그리움': 'Want / Miss You (-고 싶어요)',
  '형용사·소망': 'Want to Become (-아/어지고 싶어요)',
  '현재·진행': 'Happening Now (-고 있어요)',
  '형용사·변화진행': 'Getting... (-아/어지고 있어요)',
  '나열·연결': 'And Also (-고)',
  '나열·[조코]': 'And Also ([조코])',
  '조건·가정': 'If (-(으)면)',
  '조건·받침-으': 'If (Final Cons. + -으면)',
  '순서·목적': 'Do & Then (-아/어서)',
  '순서·이유': 'Sequence / Reason (-아/어서)',
  '이유·순서': 'Reason / Sequence (-아/어서)',
  '이유·결과': 'Reason / Result (-아/어서)',
  '이유·감정': 'Reason / Feeling (-아/어서)',
  '이유·ㅡ탈락': 'Reason (ㅡ Drop + -어서)',
  '이유·발견': 'Because / Discovery (-(으)니까)',
  '이유·추천': 'Since / Recommend (-(으)니까)',
  '이유·감탄': 'Because / Admire (-니까)',
  // Series 19 (Daily Expressions 2 across 9 predicates)
  '의지 부정(안)': "Choice Negation (안 ~)",
  '의지 부정·연음': "Negation + Liaison (안 ~)",
  '의지 부정·ㅡ탈락': "Negation + 'ㅡ' Drop (안 ~)",
  'ㄷ불규칙(안 걸어요)': 'ㄷ-Irregular Negation (안 걸어요)',
  '짧은 부정(안)': 'Short Negation (안 ~)',
  '능력 부정(못)': "Ability Negation (못 ~)",
  '불가능(못)': "Can't (못 ~)",
  '불가능(못 걸어요)': "Can't Walk (ㄷ→ㄹ)",
  '긴 부정(형용사 못❌)': 'Adjective Negation (-지 않아요)',
  '금지(-지 마세요)': "Prohibition (-지 마세요)",
  '금지·[익찌]': "Prohibition ([익찌])",
  '자음 앞 ㄷ유지!': 'Keep ㄷ Before Consonant',
  '따뜻한 당부(-지 마세요)': "Warm Wish (-지 마세요)",
  '가능(-(으)ㄹ 수)': 'Ability (-(으)ㄹ 수 있어요)',
  '가능·받침-을': 'Ability (Cons. + -을 수)',
  'ㄹ받침 함정(-ㄹ 수)': 'ㄹ-Stem Trap (만들 수)',
  'ㄷ→ㄹ(-을 수 있어요)': 'ㄷ→ㄹ Ability (걸을 수)',
  'ㄹ받침 가능': 'ㄹ-Stem Ability (놀 수)',
  '가능성 추측(-ㄹ 수)': 'Possibility (-(으)ㄹ 수)',
  '불가능(수 없어요)': "Cannot (-(으)ㄹ 수 없어요)",
  '불가능(을 수 없)': "Cannot (-을 수 없어요)",
  '불가능(걸을 수 없)': 'Cannot Walk (ㄷ→ㄹ)',
  '강한 부인(-ㄹ 리 없어요)': "Can't Possibly (-ㄹ 리 없어요)",
  '시도(-아 보세요)': 'Try Doing (-아 보세요)',
  '시도(-어 보세요)': 'Try Doing (-어 보세요)',
  '시도(-워 보세요)': 'Try Learning (ㅜ+ㅓ→ㅝ)',
  '시도(걸어 보세요)': 'Try Walking (ㄷ→ㄹ)',
  '추측(-아 보여요)': 'Looks Like (-아 보여요)',
  '의무(-아야 해요)': 'Must / Have To (-아야 해요)',
  '의무(-어야 해요)': 'Must / Have To (-어야 해요)',
  '의무(-워야 해요)': 'Must Learn (ㅜ+ㅓ→ㅝ)',
  '의무(걸어야 해요)': 'Must Walk (ㄷ→ㄹ)',
  '당부·의무(아파야)': 'Must Stay Well',
  '허락(-아도 돼요)': 'Permission (-아도 돼요)',
  '허락(-어도 돼요)': 'Permission (-어도 돼요)',
  '허락(-워도 돼요)': 'Permission (ㅜ+ㅓ→ㅝ)',
  '허락(걸어도 돼요)': 'Okay to Walk (ㄷ→ㄹ)',
  '양보(-아도 돼요)': 'Concession (-아도 돼요)',
  '제안(-(으)ㄹ까요)': 'Suggestion (-(으)ㄹ까요?)',
  '제안(-을까요?)': 'Suggestion (-을까요?)',
  '제안(걸을까요?)': 'Shall We Walk? (ㄷ→ㄹ)',
  'ㄹ탈락(-까요?)': 'ㄹ-Stem Suggestion (-ㄹ까요?)',
  '걱정 질문(-ㄹ까요?)': 'Worried Question (-ㄹ까요?)',
  '의지(-(으)ㄹ래요)': 'Intention (-(으)ㄹ래요)',
  '의지(-을래요)': 'Intention (-을래요)',
  '의지(-래요)': 'ㄹ-Stem Intention (-래요)',
  '의지(걸을래요)': 'Intention to Walk (ㄷ→ㄹ)',
  '소망(-고 싶어요)': 'Wish (-고 싶어요)',
  '배경(-는데)': 'Background Context (-는데)',
  '배경·[잉는데]': 'Context ([잉는데])',
  'ㄴ앞 ㄹ탈락!(드는데)': 'ㄹ-Drop Before ㄴ (만드는데)',
  'ㄴ앞 ㄹ탈락!(노는데)': 'ㄹ-Drop Before ㄴ (노는데)',
  '자음 앞 ㄷ유지![건는데]': 'Keep ㄷ ([건는데])',
  '형용사(-ㄴ데요!)': 'Adjective Context (-ㄴ데요)',
  // Series 20 / 22 (Unit 20 Guess, Time/Logic, Change/Compare across 9 predicates)
  '추측(-는 것 같아요)': 'Guess (-는 것 같아요)',
  '추측·ㅅ유지(-는 것 같아요)': 'Guess · Keep ㅅ (-는 것 같아요)',
  '추측·비음화(-는 것 같아요)': 'Guess · Nasal (-는 것 같아요)',
  '형용사 추측(-ㄴ 것 같아요)': 'Adjective Guess (-ㄴ 것 같아요)',
  'ㅂ→우(-은 것 같아요)': 'ㅂ→우 Guess (-운 것 같아요)',
  'ㄹ탈락 추측(-ㄴ 것 같아요)': 'ㄹ-Drop Guess (-ㄴ 것 같아요)',
  '근거 추측(-나 봐요)': 'Evidence Guess (-나 봐요)',
  '근거·ㅅ유지(-나 봐요)': 'Evidence · Keep ㅅ (-나 봐요)',
  '근거·비음화(-나 봐요)': 'Evidence · Nasal (-나 봐요)',
  '형용사 근거(-ㄴ가 봐요)': 'Adjective Evidence (-ㄴ가 봐요)',
  'ㅂ→우(-은가 봐요)': 'ㅂ→우 Evidence (-운가 봐요)',
  'ㄹ탈락 근거(-ㄴ가 봐요)': 'ㄹ-Drop Evidence (-ㄴ가 봐요)',
  '가능성(-ㄹ지 몰라요)': 'Possibility (-ㄹ지 몰라요)',
  '가능성(-을지 몰라요)': 'Possibility (-을지 몰라요)',
  'ㅅ탈락(-을지 몰라요)': 'ㅅ-Drop Possibility (-을지 몰라요)',
  'ㅂ→우(-을지 몰라요)': 'ㅂ→우 Possibility (-울지 몰라요)',
  'ㄷ유지(-을지 몰라요)': 'Keep ㄷ Possibility (-을지 몰라요)',
  '시간(-ㄹ 때)': 'When / Moment (-ㄹ 때)',
  '시간(-을 때)': 'When / Moment (-을 때)',
  'ㅅ탈락(-을 때)': 'ㅅ-Drop Time (-을 때)',
  'ㅂ→우(-을 때)': 'ㅂ→우 Time (-울 때)',
  'ㄷ유지(-을 때)': 'Keep ㄷ Time (-을 때)',
  '명확 이유(-기 때문에)': 'Clear Reason (-기 때문에)',
  '이유·ㅅ유지(-기 때문에)': 'Reason · Keep ㅅ (-기 때문에)',
  'ㅂ유지(-기 때문에)': 'Keep ㅂ Reason (-기 때문에)',
  '이유(-기 때문에)': 'Reason (-기 때문에)',
  '추가(-기도 해요)': 'Also / Too (-기도 해요)',
  '단독(-기만 해요)': 'Only (-기만 해요)',
  '변화(-게 돼요)': 'Come To (-게 돼요)',
  '변화(-어져요)': 'Become (-어져요)',
  '르불규칙(-아져요)': '르-Irreg Become (-아져요)',
  'ㅂ→워(-어져요)': 'ㅂ→워 Become (-워져요)',
  '비례(-ㄹ수록)': 'The More (-ㄹ수록)',
  '비례(-을수록)': 'The More (-을수록)',
  'ㅅ탈락(-을수록)': 'ㅅ-Drop Scale (-을수록)',
  'ㅂ→우(-을수록)': 'ㅂ→우 Scale (-울수록)',
  'ㄷ유지(-을수록)': 'Keep ㄷ Scale (-을수록)',
  '경향(-는 편이에요)': 'Tend To (-는 편이에요)',
  '경향·ㅅ유지(-는 편이에요)': 'Tend · Keep ㅅ (-는 편이에요)',
  '경향·비음화(-는 편이에요)': 'Tend · Nasal (-는 편이에요)',
  '형용사 경향(-ㄴ 편이에요)': 'Adjective Tend (-ㄴ 편이에요)',
  'ㅂ→우(-은 편이에요)': 'ㅂ→우 Tend (-운 편이에요)',
  'ㄹ탈락 경향(-ㄴ 편이에요)': 'ㄹ-Drop Tend (-ㄴ 편이에요)',
  // Series 12 & 13: Korean Particles
  '주제 조사 은/는': 'Topic Particle (은/는)',
  '주격 조사 이/가': 'Subject Particle (이/가)',
  '목적격 조사 을/를': 'Object Particle (을/를)',
  '접속 조사 와/과': 'And / With (와/과)',
  '장소·도착 에': 'Static Place / To (에)',
  '동작 장소 에서': 'Action Place (에서)',
  '방향·수단 (으)로': 'Direction / By ((으)로)',
  '보조사 도 (추가)': 'Also / Too (도)',
  '사람 대상 에게·한테': 'To Someone (에게/한테)',
  'ㄹ받침 함정 → 로!': 'ㄹ-Trap → 로!',
  '시간·거리 부터~까지': 'From ~ Until (부터~까지)',
  '추가 도 · 단독 만': 'Also(도) · Only(만)',
  '📍 To Place · 에': 'To Place (에)',
  '📍 To Place': 'To Place (에)',
  '🏃 Action Place · 에서': 'Action Place (에서)',
  '🏃 Action Place': 'Action Place (에서)',
  '👤 To Person · 한테': 'To Someone (한테)',
  '👤 To Person': 'To Someone (한테)',
  '🔤 Vowel + 로': 'Vowel + 로',
  '🔤 Vowel Ending': 'Vowel Ending',
  '🧱 Batchim + 으로': 'Batchim + 으로',
  '🧱 Batchim Rule': 'Batchim Rule',
  '⚠️ ㄹ Batchim + 로': 'ㄹ-Batchim + 로!',
  '⚠️ ㄹ Batchim Trap': 'ㄹ-Batchim Trap',
  '⏱️ Start 부터 ~ End 까지': 'From(부터) ~ Until(까지)',
  '⏱️ Start vs End': 'From ~ Until',
  '➕ Also 도 · 🎯 Only 만': 'Also(도) · Only(만)',
  '🎯 Only VIP': 'Only(만) VIP',
  // Series 14 & 15: Daily Life & K-Pattern
  '필수 동사': 'Essential Korean Verb',
  '필수 동사 (go)': 'Essential Verb (Go)',
  '필수 동사 (come)': 'Essential Verb (Come)',
  '필수 동사 (eat)': 'Essential Verb (Eat)',
  '필수 동사 (drink)': 'Essential Verb (Drink)',
  '필수 동사 (sleep)': 'Essential Verb (Sleep)',
  '필수 동사 (watch)': 'Essential Verb (Watch)',
  '필수 동사 (give)': 'Essential Verb (Give)',
  '필수 동사 (like)': 'Essential Verb (Like)',
  '생존 회화': 'Survival Korean Phrase',
  '생존 회화 (hello)': 'Survival Phrase (Hello)',
  '생존 회화 (thanks)': 'Survival Phrase (Thanks)',
  '생존 회화 (sorry)': 'Survival Phrase (Sorry)',
  '생존 회화 (okay)': 'Survival Phrase (Okay)',
  '생존 회화 (how much)': 'Survival Phrase (How much?)',
  '생존 회화 (delicious)': 'Survival Phrase (Delicious)',
  '생존 회화 (hungry)': 'Survival Phrase (Hungry)',
  '생존 회화 (love)': 'Survival Phrase (Love)',
  '만능 K-패턴': 'Essential K-Pattern',
  '만능 K-패턴 (과거)': 'K-Pattern · Past (았/었)',
  '만능 K-패턴 (미래)': 'K-Pattern · Future (ㄹ래요)',
  '만능 K-패턴 (희망)': 'K-Pattern · Want to (-고 싶다)',
  '만능 K-패턴 (금지)': 'K-Pattern · Don’t (-지 마)',
  '만능 K-패턴 (부정)': 'K-Pattern · Negation (안)',
  '만능 K-패턴 (존댓말)': 'K-Pattern · Polite (-(으)세요)',
  '숫자·요일': 'Korean Numbers & Days',
  '숫자·요일 (고유어)': 'Native Numbers (1~6)',
  '숫자·요일 (한자어)': 'Sino Numbers (1~6)',
  '숫자·요일 (주초)': 'Mon · Tue · Wed',
  '숫자·요일 (주말)': 'Thu · Fri · Sat · Sun',
  '숫자·요일 (시간)': 'Yesterday · Today · Tomorrow',
  // Batchim labels
  '[ㄱ] 대표음': 'Final [k] Sound',
  '[ㄴ] 대표음': 'Final [n] Sound',
  '[ㄷ] 대표음': 'Final [t] Sound',
  '[ㄹ] 대표음': 'Final [l] Sound',
  '[ㅁ] 대표음': 'Final [m] Sound',
  '[ㅂ] 대표음': 'Final [p] Sound',
  '[ㅇ] 대표음': 'Final [ng] Sound',
};

export function translateBadgeToEnglish(badge: string): string {
  if (RULE_BADGE_EN[badge]) return RULE_BADGE_EN[badge];
  if (badge.includes('대표음')) {
    const rom = romanizeKorean(badge, { position: 'final' });
    return rom ? `Final [${rom}] Sound` : 'Final Consonant';
  }
  if (badge.startsWith('받침 ')) {
    const tail = badge.replace('받침 ', '').trim();
    if (tail.includes('→')) {
      const [from, to] = tail.split('→').map((s) => s.trim());
      return `${from} → [${romanizeKorean(to, { position: 'final' }) || to}]`;
    }
    const rom = romanizeKorean(tail, { position: 'final' });
    return rom ? `Final [${rom}]` : 'Final Consonant';
  }
  if (badge.includes('→')) {
    const [from, to] = badge.split('→').map((s) => s.trim());
    return `${from} → [${romanizeKorean(to, { position: 'final' }) || to}]`;
  }
  const rom = romanizeKorean(badge);
  return rom ? rom : badge;
}

export interface ViralHookCopy {
  tag: string;
  question: string;
  enQuestion: string;
}

export function buildViralHookCopy(
  seriesNum: number,
  key: string,
  badge: string
): ViralHookCopy {
  if (seriesNum >= 1 && seriesNum <= 4) {
    return {
      tag: '🤯 99% MISS THIS!',
      question: `‘${key}’ 소리, 맞혀볼래요?`,
      enQuestion: `99% miss "${key}" — Can you read it? 🤯`,
    };
  }
  if (seriesNum >= 5 && seriesNum <= 6) {
    return {
      tag: '⚡ 받침 3초 퀴즈',
      question: `받침 ‘${key}’, 무슨 소리 날까?`,
      enQuestion: `Final "${key}" — Wait for the sound! 👂`,
    };
  }
  if (seriesNum === 7) {
    if (key === '읽고' || key === '많아' || key === '많고' || badge.includes('예외')) {
      return {
        tag: '🤯 겹받침 99% 함정',
        question: `‘${key}’ 그냥 읽으면 틀려요!`,
        enQuestion: `Don't read "${key}" literally! Real sound? 🤯`,
      };
    }
    return {
      tag: '🧩 겹받침 생존 퀴즈',
      question: `겹받침 ‘${key}’, 누가 살아남을까?`,
      enQuestion: `Double Batchim "${key}": Who survives? 👀`,
    };
  }
  if (seriesNum === 8 || seriesNum === 9) {
    return {
      tag: '❌ 그대로 읽으면 틀림',
      question: `‘${key}’ 그대로 읽으면 땡! 진짜 발음은?`,
      enQuestion: `Never read "${key}" literally! Real sound? 👀`,
    };
  }
  if (seriesNum === 10) {
    return {
      tag: '🧬 불규칙 변신 퀴즈',
      question: `‘${key}’ + 어요 = 어떻게 변할까?`,
      enQuestion: `"${key}" + -eoyo = How does it mutate?! 🤔`,
    };
  }
  if (seriesNum === 11) {
    return {
      tag: '🧲 사잇소리·ㄴ첨가 퀴즈',
      question: `‘${key}’ 중간에 소리가 숨어있다?!`,
      enQuestion: `Hidden sound inside "${key}"?! Listen! 👂`,
    };
  }
  if (seriesNum === 17) {
    return {
      tag: '📐 용언 규칙 활용 퀴즈',
      question: `‘${key}’ + 아요/어요 = 어떻게 말할까?`,
      enQuestion: `How to conjugate "${key}" politely?! 🤔`,
    };
  }
  if (seriesNum === 18) {
    return {
      tag: '🎬 한국어 핵심 표현',
      question: `표현 ‘${key}’, 언제 쓰는 말일까?`,
      enQuestion: `When do Koreans say "${key}"?! 🤔`,
    };
  }
  if (seriesNum === 19) {
    return {
      tag: '🚦 부정·가능 표현',
      question: `표현 ‘${key}’, 언제 어떻게 말할까?`,
      enQuestion: `How & when do Koreans say "${key}"?! 🤔`,
    };
  }
  if (seriesNum === 20) {
    return {
      tag: '🎭 요청·감정 표현',
      question: `표현 ‘${key}’, 어떤 느낌과 상황에 쓸까?`,
      enQuestion: `When & how do Koreans say "${key}"?! 🤔`,
    };
  }
  if (seriesNum === 21) {
    return {
      tag: '🔗 연결표현',
      question: `새 어미 ‘${key}’, 어떤 문장으로 이어질까?`,
      enQuestion: `How does "${key}" connect or end a sentence?! ✨`,
    };
  }
  if (seriesNum === 22) {
    return {
      tag: '🤖 추측·변화·비교',
      question: `표현 ‘${key}’, 어떤 느낌과 변화일까?`,
      enQuestion: `When & how do Koreans say "${key}"?! ⚡`,
    };
  }
  if (seriesNum === 12) {
    if (key === '로/으로') {
      return {
        tag: '⚡ 조사 99% 함정',
        question: '‘지하철’ + 으로? 로? 진짜 정답은?!',
        enQuestion: 'Subway + 으로 or 로?! Guess fast! 🤯',
      };
    }
    if (key === '에' || key === '에서') {
      return {
        tag: '⚡ 에 vs 에서 퀴즈',
        question: `공원 + ‘${key}’ → 행동할 땐 뭘 붙일까?`,
        enQuestion: `Static vs Action: When to use "${key}"? 👀`,
      };
    }
    if (key === '도') {
      return {
        tag: '⚡ 만능 조사 1초 컷',
        question: '받침 있든 없든 ‘나___! 너___!’ = ?',
        enQuestion: 'Say "Me too / You too" in 1 sec! 🔥',
      };
    }
    return {
      tag: '⚡ 조사 3초 골라!',
      question: `‘${key}’ 받침 있으면 누가 붙을까?`,
      enQuestion: `Batchim vs Vowel: Pick the right "${key}"! 👀`,
    };
  }
  if (seriesNum === 13) {
    return {
      tag: '🧭 1초 조사 치트키',
      question: `‘${key}’ 언제 쓸까? 1초 상황 암기!`,
      enQuestion: `When do Koreans use "${key}"? Watch! 👀`,
    };
  }
  if (seriesNum === 14) {
    return {
      tag: '🗣️ 생존 한국어 1초 컷',
      question: `필수 표현 ‘${key}’, 어떻게 말할까?`,
      enQuestion: `How do Koreans say "${key}"? 🇰🇷`,
    };
  }
  if (seriesNum === 15) {
    return {
      tag: '🚀 K-패턴 치트키',
      question: `‘${key}’ 패턴, 진짜 뜻이 뭘까?`,
      enQuestion: `Master "${key}" in 1 second! ⚡`,
    };
  }
  return {
    tag: '🤯 한국인 발음 비밀',
    question: `‘${key}’, 그냥 읽으면 틀린다?!`,
    enQuestion: `Can you read "${key}" like a native? 👀`,
  };
}

export interface IntroHookDefaults {
  title: string;
  titleKo: string;
  subtitle: string;
}

/**
 * Generates initial high-retention 1.5s intro hook headline (English with clean Shorts line breaks),
 * parallel small Korean text, and punchy subtitle tailored to each series for global YouTube Shorts.
 */
export function buildIntroHookDefaults(
  seriesNum: number,
  seriesTitle: string,
  itemKey = ''
): IntroHookDefaults {
  switch (seriesNum) {
    case 1:
      return {
        title: '99% Read\nㄱ–ㅎ WRONG! 🤯',
        titleKo: '외국인 99%가 틀리는 한글 자음!',
        subtitle: '1-sec trick! 👇',
      };
    case 2:
      return {
        title: '아·어·오·우,\nStill Confused? 👀',
        titleKo: '아·어·오·우 아직도 헷갈리나요?',
        subtitle: '1-sec trick! 👇',
      };
    case 3:
      return {
        title: 'ㄱ vs ㄲ:\nHear the Pop! 💥',
        titleKo: 'ㄱ vs ㄲ 소리 차이 1초 컷!',
        subtitle: 'Listen closely! 🔊',
      };
    case 4:
      return {
        title: 'ㅐ vs ㅔ:\nWhat’s Different? 😱',
        titleKo: '한국인도 헷갈리는 ㅐ vs ㅔ!',
        subtitle: 'Watch till end! 👇',
      };
    case 5:
      return {
        title: '1 Bottom Letter\nChanges ALL! 💥',
        titleKo: '받침 하나로 뜻·소리 대폭발!',
        subtitle: '1-sec impact! 👀',
      };
    case 6:
      return {
        title: 'Why All Sound\nLike [ㄷ]? 🤔',
        titleKo: '왜 다 [ㄷ] 소리가 날까?',
        subtitle: '1-sec rule! ⚔️',
      };
    case 7:
      return {
        title: '2 Bottom Letters:\nWho Survives? 🤯',
        titleKo: '겹받침 둘 중 누가 살아남을까?',
        subtitle: 'Don’t blink! 👀',
      };
    case 8:
      return {
        title: '가 + 아 = 가?!\nWhere’d 아 Go? 😱',
        titleKo: '가 + 아 → 가?! 모음 탈락!',
        subtitle: '1-sec shortcut! ⚡',
      };
    case 9:
      return {
        title: 'Don’t Read\nLiterally! ❌',
        titleKo: '써있는 대로 읽으면 100% 땡!',
        subtitle: 'Real native sound! 🇰🇷',
      };
    case 10:
      return {
        title: 'Why ㄷ·ㅂ·ㅅ\nMutate?! 🧬',
        titleKo: 'ㄷ·ㅂ·ㅅ 불규칙 변신 이유!',
        subtitle: '1-sec hack! 👇',
      };
    case 11:
      return {
        title: 'Hidden ㄴ Sound?!\nRead Carefully! 🧲',
        titleKo: '글자 사이에 숨은 ㄴ·된소리 찾기!',
        subtitle: '1-sec sound trick! 👂',
      };
    case 12:
    case 13:
      return {
        title: '은/는 vs 이/가\nin 1 Second! ⚡',
        titleKo: '헷갈리는 조사 1초 구분 치트키!',
        subtitle: 'Stop guessing! 🛑',
      };
    case 14:
    case 15:
      return {
        title: 'Real Korean\nin 1 Second! 🇰🇷',
        titleKo: '한국인 필수 표현 1초 컷!',
        subtitle: 'Say it now! 🗣️',
      };
    case 16:
      return {
        title: '의·랑·보다·처럼\nin 1 Second! 🔥',
        titleKo: '조사 3 심화 필수 1초 구분!',
        subtitle: 'Pick & speak! 👇',
      };
    case 17:
      return {
        title: '아요 vs 어요:\n1-Sec Verb Rule! 📐',
        titleKo: '모음조화·축약·탈락 규칙 활용 1초 컷!',
        subtitle: 'Conjugate fast! ⚡',
      };
    case 18:
      return {
        title: '1 Verb 가다\n10 Real Expressions! 🎬',
        titleKo: '가다 하나로 끝내는 한국어 10대 핵심 표현!',
        subtitle: 'Time · Mood · Logic! 🚀',
      };
    case 19:
      return {
        title: '안 vs 못 & ㄷ·ㄹ Traps!\n10 Daily Expressions 🚦',
        titleKo: '안·못·금지·가능·의무 생활 표현 10종 1초 컷!',
        subtitle: 'Negative · Ability · Social! 💥',
      };
    case 20:
      return {
        title: '주세요·경험·감정까지!\n10 Real K-Expressions 🎭',
        titleKo: '부탁·약속·경험·감탄·결심 회화 표현 10종 1초 컷!',
        subtitle: 'Request · Time · Feeling! 🚀',
      };
    case 21:
      return {
        title: '-지만·-거든요·-기·-는/ㄴ·-게!\n10 Korean Sentence Connectors ✨',
        titleKo: '연결표현 10종 동사·형용사 1초 컷!',
        subtitle: 'Connect · End · Transform! 🔗',
      };
    case 22:
      return {
        title: '-것 같아요·-때·-게 돼요·-수록!\n10 Guess & Change Expressions 🤖',
        titleKo: '추측·시간이유·변화비교 10종 동사·형용사 1초 컷!',
        subtitle: 'Guess · Logic · Shift! ⚡',
      };
    case 99:
      return {
        title: 'Tap the Beat!\nSpeak Fast! 🥁',
        titleKo: '리듬에 맞춰 바로 말하는 한글!',
        subtitle: 'Clap & repeat! 👏',
      };
    default:
      return {
        title: itemKey
          ? `99% Miss\n“${itemKey}” Sound! 🤯`
          : '1-Sec Korean\nStickman Trick! ⚡',
        titleKo: itemKey
          ? `‘${itemKey}’ 그냥 읽으면 틀린다?!`
          : `${seriesTitle}, 1초 만에 끝!`,
        subtitle: 'Watch till end! 👇',
      };
  }
}

const COMIC_IMPACT_BY_CHAR: Record<string, string> = {
  // Series 1: Consonants
  ㄱ: '뿌우~ 으악!',
  ㄴ: '나무 쓰러져!',
  ㄷ: '어푸푸 풍덩!',
  ㄹ: '로켓 발사!',
  ㅁ: '윙~ 따끔!',
  ㅂ: '찌리리릿!',
  ㅅ: '어흥! 살려줘!',
  ㅇ: '꽥꽥! 아야!',
  ㅈ: '휘리리릭!',
  ㅊ: '둠칫 둠칫!',
  ㅋ: '으아아악!',
  ㅌ: '이단 옆차기!',
  ㅍ: '풍선 펑!',
  ㅎ: '호랑이 댄스!',
  // Series 2: Vowels
  ㅏ: '으아앙~!',
  ㅑ: '홈런 깡!',
  ㅓ: '어푸푸!',
  ㅕ: '뿌우우웅~!',
  ㅗ: '먹물 세례!',
  ㅛ: '아야야야!',
  ㅜ: '우주선 빔?!',
  ㅠ: '유령이다!',
  ㅡ: '으스스스~!',
  ㅣ: '앙! 아야!',
  // Series 3: Double consonants
  ㄲ: '까악! 까악!',
  ㄸ: '으악 밟았어!',
  ㅃ: '짝! 쪽?!',
  ㅆ: '치워주세여!',
  ㅉ: '짝꿍 최고!',
  // Series 4: Compound vowels
  ㅐ: '연못 풍덩!',
  ㅒ: '귀 아파!',
  ㅔ: '꽃게 살려!',
  ㅖ: '계란 폭격!',
  ㅘ: '사과 선물 💖',
  ㅙ: '왜 때려?!',
  ㅚ: '회오리 퓨~!',
  ㅝ: '슈퍼 펀치!!',
  ㅞ: '결혼해줘!',
  ㅟ: '하늘 위로 쭉!',
  ㅢ: '커피 타임 ☕',
};

function getRuleImpactLine(ruleBadge: string): string {
  if (!ruleBadge) return '으아악! 퍽!';
  if (ruleBadge.includes('ㅎ탈락')) return '뽕! 증발!';
  if (ruleBadge.includes('탈락')) return '사라졌어!';
  if (ruleBadge.includes('연음')) return '내 자리야!';
  if (ruleBadge.includes('축약') && ruleBadge.includes('모음')) return '합체 완료!';
  if (ruleBadge.includes('축약') || ruleBadge.includes('거센소리')) return '거센소리 펑!';
  if (ruleBadge.includes('모음조화')) return '모음 짝꿍 착!';
  if (ruleBadge.includes('동모음')) return '중복 모음 쏙!';
  if (ruleBadge.includes('여(하다)')) return '하 → 해 변신!';
  if (ruleBadge.includes('된소리')) return '쌍자음 변신!';
  if (ruleBadge.includes('비음화')) return '콧소리 킁킁!';
  if (ruleBadge.includes('유음화')) return '혀가 흐물~';
  if (ruleBadge.includes('구개음화')) return '찰칵! 변신!';
  if (ruleBadge.includes('ㅂ불규칙')) return 'ㅂ → 우 변신!';
  if (ruleBadge.includes('ㄷ불규칙')) return 'ㄷ → ㄹ 변신!';
  if (ruleBadge.includes('ㅅ불규칙')) return 'ㅅ 사라졌다!';
  if (ruleBadge.includes('르불규칙')) return 'ㄹ 두 배!';
  if (ruleBadge.includes('ㅎ불규칙')) return 'ㅎ 탈출!';
  if (ruleBadge.includes('여불규칙')) return '하 → 해 변신!';
  if (ruleBadge.includes('사잇') || ruleBadge.includes('첨가')) return '쏙 끼어들기!';
  if (ruleBadge.includes('거라') || ruleBadge.includes('러불규칙') || ruleBadge.includes('우불규칙')) return '어미 변신!';
  if (ruleBadge.includes('두음')) return '첫소리 탈출!';
  if (ruleBadge.includes('은/는')) return '받침 짝꿍 착!';
  if (ruleBadge.includes('이/가')) return '주어 스포트라이트!';
  if (ruleBadge.includes('을/를')) return '냠냠 목적어!';
  if (ruleBadge.includes('와/과')) return '자리 바꿈 짝!';
  if (ruleBadge.includes('동작 장소')) return '열심히 뛰자!';
  if (ruleBadge.includes('장소·도착')) return '집으로 쏙!';
  if (ruleBadge.includes('사람 대상')) return '선물 뿅!';
  if (ruleBadge.includes('ㄹ받침 함정')) return '으❌ 탈락! 로⭕';
  if (ruleBadge.includes('모음 뒤 로') || ruleBadge.includes('받침 뒤 으로') || ruleBadge.includes('(으)로')) return 'ㄹ 미끄럼틀 슝!';
  if (ruleBadge.includes('부터~까지')) return '출발부터 골인!';
  if (ruleBadge.includes('도 · 만') || ruleBadge.includes('보조사 도')) return '나도! 우리만!';
  if (ruleBadge.includes('필수 동사')) return '온몸으로 열연 중!';
  if (ruleBadge.includes('생존 회화')) return '진짜 한국어 1초 컷!';
  if (ruleBadge.includes('K-패턴')) return '치트키 발동!';
  if (ruleBadge.includes('숫자·요일')) return '1초 만에 세기!';
  if (ruleBadge.includes('의지 부정') || ruleBadge.includes('짧은 부정')) return '노노! 안 해!';
  if (ruleBadge.includes('능력 부정') || ruleBadge.includes('불가능') || ruleBadge.includes('긴 부정')) return '어쩔 수 없어!';
  if (ruleBadge.includes('금지') || ruleBadge.includes('당부')) return '스톱! 하지 마!';
  if (ruleBadge.includes('가능')) return '오예! 할 수 있어!';
  if (ruleBadge.includes('시도') || ruleBadge.includes('추측')) return '한번 해 볼까?';
  if (ruleBadge.includes('의무')) return '필수! 꼭 해야 해!';
  if (ruleBadge.includes('허락') || ruleBadge.includes('양보')) return '오케이! 괜찮아!';
  if (ruleBadge.includes('제안') || ruleBadge.includes('질문')) return '우리 같이 할래?';
  if (ruleBadge.includes('의지') || ruleBadge.includes('소망')) return '내 마음대로!';
  if (ruleBadge.includes('배경') || ruleBadge.includes('형용사(-ㄴ데요')) return '상황 설명 중!';
  return '변신 성공!';
}

/**
 * Generates short, punchy, mute-friendly cartoon speech bubble lines (never long narrator prose).
 */
export function buildComicBubbleLine(
  item: unknown,
  phase: 'walking' | 'approaching' | 'action' | 'aftermath' | 'reveal',
  actionT: number
): string {
  if (phase === 'walking' || phase === 'reveal') return '';
  const rec = (item && typeof item === 'object' ? (item as Record<string, unknown>) : {}) as Record<
    string,
    unknown
  >;

  const charKey = typeof rec.char === 'string' ? rec.char : typeof rec.key === 'string' ? rec.key : '';
  const soundLabel = typeof rec.soundLabel === 'string' ? rec.soundLabel : '';
  const ruleBadge = typeof rec.ruleBadge === 'string' ? rec.ruleBadge : '';
  const triggerWord = typeof rec.triggerWord === 'string' ? rec.triggerWord : '';
  const pronunciation = typeof rec.pronunciation === 'string' ? rec.pronunciation : '';
  const completedWord = typeof rec.completedWord === 'string' ? rec.completedWord : '';
  const repSound = typeof rec.repSound === 'string' ? rec.repSound : '';

  if (phase === 'approaching') {
    if (completedWord) return '어? 뭐가 와!';
    if (ruleBadge) return '잠깐만?!';
    if (triggerWord) return '어? 저게 뭐지?';
    return '어?! 잠깐!';
  }

  if (phase === 'action') {
    if (actionT < 0.34) {
      if (ruleBadge.includes('탈락')) return '어?! 흔들려!';
      if (ruleBadge.includes('연음')) return '어? 밀려나!';
      if (ruleBadge.includes('비음화')) return '킁킁? 냄새!';
      if (ruleBadge.includes('불규칙')) return '받침이 꿈틀!';
      if (ruleBadge) return '어어?! 변해!';
      return '어어?! 조심!';
    }
    if (actionT < 0.72) {
      if (repSound && charKey) {
        const batchim2Bubbles: Record<string, string> = {
          ㅋ: '반죽이 머리 위 철푸덕!',
          ㄲ: '문·트럭에 ㄲ이 찡겼어!',
          ㅌ: '무 뽑고 ㅌ 고랑이 [ㄷ]!',
          ㅊ: '꽃 꺾으니 ㅅ➔[ㄷ]!',
          ㅅ: '앞치마 질끈! 결승!',
          ㅈ: '만두 10개 빠르게 빚다!',
          ㅆ: '비장의 [ㄷ] 육수 있다!',
          ㅍ: '만두 탑 높다! [ㅂ] 우승!',
        };
        if (batchim2Bubbles[charKey]) return batchim2Bubbles[charKey];
      }
      if (soundLabel.startsWith('받침')) {
        const batchimBubbles: Record<string, string> = {
          ㄱ: '수박 헬멧 펑!',
          ㄴ: '눈사람 됐어!',
          ㄷ: '국물 첨벙!',
          ㄹ: '으악! 싹둑!',
          ㅁ: '곰한테 잡혔다!',
          ㅂ: '으악! 파묻힌다!',
          ㅇ: '스트라이크!',
        };
        if (batchimBubbles[charKey]) return batchimBubbles[charKey];
      }
      if (charKey && COMIC_IMPACT_BY_CHAR[charKey]) {
        return COMIC_IMPACT_BY_CHAR[charKey];
      }
      if (ruleBadge) {
        return getRuleImpactLine(ruleBadge);
      }
      return '으아악! 퍽!';
    }
    if (completedWord) return `오! ${completedWord}!`;
    if (pronunciation) return `아하! [${pronunciation}]`;
    if (repSound) return `대표음 [${repSound}]!`;
    if (triggerWord) return `${triggerWord}`;
    return '변신 완료!';
  }

  // aftermath: keep short & non-spoiling for quiz tension
  return completedWord ? '어질어질~!' : '어떻게 읽지?';
}

/**
 * Attempts to extract clean spoken pronunciation word for romanization preview.
 */
export function extractPronunciationTarget(
  key: string,
  revealGlyph: string,
  item: unknown
): string {
  const rec = (item && typeof item === 'object' ? (item as Record<string, unknown>) : {}) as Record<
    string,
    unknown
  >;
  if (typeof rec.pronunciation === 'string' && rec.pronunciation.trim()) {
    return rec.pronunciation.trim();
  }
  if (typeof rec.conjugation === 'string' && rec.conjugation.trim()) {
    return rec.conjugation.trim();
  }
  if (typeof rec.triggerWord === 'string' && rec.triggerWord.trim()) {
    return rec.triggerWord.trim();
  }
  const cleanedGlyph = revealGlyph.replace(/[[\]]/g, '').trim();
  return cleanedGlyph || key;
}

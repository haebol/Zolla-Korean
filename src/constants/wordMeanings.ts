import type { UiLang } from '../context/I18nContext';

export type LocalizedWordMeaningMap = Record<UiLang, string>;

/**
 * Localized flashcard word meanings keyed by seriesNum -> itemKey -> UiLang.
 * Covers:
 * - 자음모음: Series 1 (기본자음), 2 (기본모음), 3 (쌍자음), 4 (복합모음)
 * - 받침:     Series 5 (대표받침 7종), 6 (끝소리 변신), 7 (앞/뒷소리 겹받침)
 * - 음운변동: Series 8 (연음·거센·된소리), 9 (비음·유음·구개음), 11 (사잇소리·ㄴ첨가)
 * - 용언활용: Series 17 (규칙활용), 10 (불규칙활용)
 */
export const WORD_MEANINGS_BY_SERIES: Record<number, Record<string, LocalizedWordMeaningMap>> = {
  // 1. 기본자음 (Basic Consonants)
  1: {
    'ㄱ': {
      ko: '철길을 달리는 기차',
      en: 'Train',
      vi: 'Tàu hỏa',
      bn: 'ট্রেন',
    },
    'ㄴ': {
      ko: '잎과 줄기가 있는 나무',
      en: 'Tree',
      vi: 'Cây',
      bn: 'গাছ',
    },
    'ㄷ': {
      ko: '물 위를 건너는 다리',
      en: 'Bridge',
      vi: 'Cây cầu',
      bn: 'সেতু',
    },
    'ㄹ': {
      ko: '우주로 날아가는 로켓',
      en: 'Rocket',
      vi: 'Tên lửa',
      bn: 'রকেট',
    },
    'ㅁ': {
      ko: '윙윙 날아다니는 모기',
      en: 'Mosquito',
      vi: 'Con muỗi',
      bn: 'মশা',
    },
    'ㅂ': {
      ko: '하늘에서 번쩍이는 빛',
      en: 'Lightning',
      vi: 'Tia chớp',
      bn: 'বজ্রপাত',
    },
    'ㅅ': {
      ko: '어흥 우는 동물의 왕',
      en: 'Lion',
      vi: 'Sư tử',
      bn: 'সিংহ',
    },
    'ㅇ': {
      ko: '꽥꽥 물에 뜨는 새',
      en: 'Duck',
      vi: 'Con vịt',
      bn: 'হাঁস',
    },
    'ㅈ': {
      ko: '도로를 달리는 차',
      en: 'Car',
      vi: 'Ô tô',
      bn: 'গাড়ি',
    },
    'ㅊ': {
      ko: '신나게 몸을 흔드는 춤',
      en: 'Dance',
      vi: 'Điệu nhảy',
      bn: 'নাচ',
    },
    'ㅋ': {
      ko: '긴 코를 가진 큰 동물',
      en: 'Elephant',
      vi: 'Con voi',
      bn: 'হাতি',
    },
    'ㅌ': {
      ko: '긴 귀로 깡총 뛰는 동물',
      en: 'Rabbit',
      vi: 'Con thỏ',
      bn: 'খরগোশ',
    },
    'ㅍ': {
      ko: '공기를 넣은 둥근 풍선',
      en: 'Balloon',
      vi: 'Bóng bay',
      bn: 'বেলুন',
    },
    'ㅎ': {
      ko: '줄무늬가 있는 사나운 호랑이',
      en: 'Tiger',
      vi: 'Con hổ',
      bn: 'বাঘ',
    },
  },

  // 2. 기본모음 (Basic Vowels)
  2: {
    'ㅏ': {
      ko: '갓 태어난 어린 아기',
      en: 'Baby',
      vi: 'Em bé',
      bn: 'শিশু',
    },
    'ㅑ': {
      ko: '야구할 때 던지는 공',
      en: 'Baseball',
      vi: 'Bóng chày',
      bn: 'বেসবল',
    },
    'ㅓ': {
      ko: '물고기를 기르는 유리 통',
      en: 'Fishbowl',
      vi: 'Bể cá',
      bn: 'মাছের পাত্র',
    },
    'ㅕ': {
      ko: '꼬리가 복슬복슬한 여우',
      en: 'Fox',
      vi: 'Con cáo',
      bn: 'শিয়াল',
    },
    'ㅗ': {
      ko: '다리가 많은 바다 동물',
      en: 'Squid',
      vi: 'Con mực',
      bn: 'স্কুইড',
    },
    'ㅛ': {
      ko: '줄로 오르내리는 장난감',
      en: 'Yo-yo',
      vi: 'Con quay Yo-yo',
      bn: 'ইয়ো-ইয়ো',
    },
    'ㅜ': {
      ko: '우주를 날아다니는 배',
      en: 'Spaceship',
      vi: 'Tàu vũ trụ',
      bn: 'মহাকাশযান',
    },
    'ㅠ': {
      ko: '으스스 나타나는 유령',
      en: 'Ghost',
      vi: 'Con ma',
      bn: 'ভূত',
    },
    'ㅡ': {
      ko: '오싹하고 무서운 느낌',
      en: 'Spooky',
      vi: 'Rùng rợn',
      bn: 'ভৌতিক',
    },
    'ㅣ': {
      ko: '이빨이 커다란 괴물',
      en: 'Teeth Monster',
      vi: 'Quái vật răng',
      bn: 'দাঁতাল দানব',
    },
  },

  // 3. 쌍자음 (Double Consonants)
  3: {
    'ㄲ': {
      ko: '까악까악 우는 검은 새',
      en: 'Crow',
      vi: 'Con quạ',
      bn: 'কাক',
    },
    'ㄸ': {
      ko: '배 속에서 나오는 똥',
      en: 'Poop',
      vi: 'Phân (cục ị)',
      bn: 'মল (পটি)',
    },
    'ㅃ': {
      ko: '입술을 맞추는 사랑 표현',
      en: 'Kiss',
      vi: 'Nụ hôn',
      bn: 'চুম্বন',
    },
    'ㅆ': {
      ko: '쓰레기를 치우는 차',
      en: 'Garbage Truck',
      vi: 'Xe chở rác',
      bn: 'ময়লার গাড়ি',
    },
    'ㅉ': {
      ko: '나란히 앉는 단짝 친구',
      en: 'Best Buddy',
      vi: 'Bạn thân cùng bàn',
      bn: 'সবচেয়ে ভালো বন্ধু',
    },
  },

  // 4. 복합모음 (Compound Vowels)
  4: {
    'ㅐ': {
      ko: '개굴개굴 뛰는 개구리',
      en: 'Frog',
      vi: 'Con ếch',
      bn: 'ব্যাঙ',
    },
    'ㅒ': {
      ko: '서로 나누는 이야기',
      en: 'Story / Talk',
      vi: 'Câu chuyện / Nói chuyện',
      bn: 'গল্প / কথা',
    },
    'ㅔ': {
      ko: '집게발로 옆으로 걷는 게',
      en: 'Crab',
      vi: 'Con cua',
      bn: 'কাঁকড়া',
    },
    'ㅖ': {
      ko: '닭이 낳은 둥근 알',
      en: 'Egg',
      vi: 'Quả trứng',
      bn: 'ডিম',
    },
    'ㅘ': {
      ko: '아삭아삭 달콤한 과일',
      en: 'Apple',
      vi: 'Quả táo',
      bn: 'আপেল',
    },
    'ㅙ': {
      ko: '이유를 묻는 말',
      en: 'Why?',
      vi: 'Tại sao?',
      bn: 'কেন?',
    },
    'ㅚ': {
      ko: '빙글빙글 도는 회오리바람',
      en: 'Tornado',
      vi: 'Lốc xoáy',
      bn: 'ঘূর্ণিঝড়',
    },
    'ㅝ': {
      ko: '나무를 잘 타는 원숭이',
      en: 'Monkey',
      vi: 'Con khỉ',
      bn: 'বানর',
    },
    'ㅞ': {
      ko: '신랑 신부의 결혼식',
      en: 'Wedding',
      vi: 'Đám cưới',
      bn: 'বিয়ে',
    },
    'ㅟ': {
      ko: '아래보다 높은 쪽',
      en: 'Up',
      vi: 'Phía trên',
      bn: 'উপরে',
    },
    'ㅢ': {
      ko: '편하게 걸터앉는 의자',
      en: 'Chair',
      vi: 'Cái ghế',
      bn: 'চেয়ার',
    },
  },

  // 5. 대표받침 7종 (7 Representative Batchim Sounds)
  5: {
    'ㄱ': {
      ko: '겉은 초록 속은 빨간 과일',
      en: 'Watermelon',
      vi: 'Dưa hấu',
      bn: 'তরমুজ',
    },
    'ㄴ': {
      ko: '하늘에서 내리는 하얀 눈',
      en: 'Snow',
      vi: 'Tuyết',
      bn: 'তুষার',
    },
    'ㄷ': {
      ko: '밥과 국을 떠먹는 도구',
      en: 'Spoon',
      vi: 'Cái thìa (muỗng)',
      bn: 'চামচ',
    },
    'ㄹ': {
      ko: '물건을 자르는 날카로운 칼',
      en: 'Sword',
      vi: 'Thanh kiếm',
      bn: 'তরবারি',
    },
    'ㅁ': {
      ko: '크고 튼튼한 숲속 곰',
      en: 'Bear',
      vi: 'Con gấu',
      bn: 'ভাল্লুক',
    },
    'ㅂ': {
      ko: '땅이나 흙을 파는 도구',
      en: 'Shovel',
      vi: 'Cái xẻng',
      bn: 'বেলচা',
    },
    'ㅇ': {
      ko: '통통 튀는 둥근 공',
      en: 'Ball',
      vi: 'Quả bóng',
      bn: 'বল',
    },
  },

  // 6. 끝소리 변신 (Final Sound Shift)
  6: {
    'ㅋ': {
      ko: '요리를 만드는 부엌',
      en: 'Kitchen',
      vi: 'Nhà bếp',
      bn: 'রান্নাঘর',
    },
    'ㄲ': {
      ko: '집이나 건물 바깥쪽',
      en: 'Outside',
      vi: 'Bên ngoài',
      bn: 'বাইরে',
    },
    'ㅌ': {
      ko: '채소나 곡식을 심는 땅',
      en: 'Farm Field',
      vi: 'Cánh đồng / Ruộng',
      bn: 'ক্ষেত / খামার',
    },
    'ㅊ': {
      ko: '예쁘고 향기로운 꽃',
      en: 'Flower',
      vi: 'Bông hoa',
      bn: 'ফুল',
    },
    'ㅅ': {
      ko: '몸에 입는 요리사 옷',
      en: 'Chef Coat (Clothes)',
      vi: 'Áo đầu bếp (Quần áo)',
      bn: 'শেফের পোশাক (কাপড়)',
    },
    'ㅈ': {
      ko: '손으로 만두를 빚다',
      en: 'To Shape (Dumplings)',
      vi: 'Nặn (bánh bao)',
      bn: 'গড়া (ডাম্পলিং বানানো)',
    },
    'ㅆ': {
      ko: '비법 육수가 존재하다',
      en: 'To Exist / Have',
      vi: 'Có / Tồn tại',
      bn: 'আছে / থাকা',
    },
    'ㅍ': {
      ko: '만두 탑이 아주 높다',
      en: 'To Be High',
      vi: 'Cao',
      bn: 'উঁচু হওয়া',
    },
  },

  // 7. 앞소리·뒷소리 겹받침 (Double Batchim)
  7: {
    'ㄳ': {
      ko: '나누어 가지는 자기 몫',
      en: 'Share / Portion',
      vi: 'Phần chia',
      bn: 'ভাগ / অংশ',
    },
    'ㄵ': {
      ko: '의자나 자리에 앉다',
      en: 'To Sit',
      vi: 'Ngồi',
      bn: 'বসা',
    },
    'ㄶ': {
      ko: '수나 양이 정말 많네!',
      en: 'So Many!',
      vi: 'Nhiều quá!',
      bn: 'অনেক বেশি!',
    },
    '짧다': {
      ko: '길이가 길지 않고 짧다',
      en: 'To Be Short',
      vi: 'Ngắn',
      bn: 'ছোট / খাটো',
    },
    'ㄽ': {
      ko: '한 길만 파는 외곬',
      en: 'One-Way Only',
      vi: 'Một hướng duy nhất',
      bn: 'একমাত্র পথ',
    },
    'ㄾ': {
      ko: '혀로 대어 핥다',
      en: 'To Lick',
      vi: 'Liếm',
      bn: 'চাটা',
    },
    'ㅀ': {
      ko: '마음에 들지 않아 싫어!',
      en: 'No! / Hate It!',
      vi: 'Không thích! / Ghét!',
      bn: 'না! / অপছন্দ!',
    },
    'ㅄ': {
      ko: '가진 것이나 출구가 없다',
      en: 'No Exit / None',
      vi: 'Không có / Hết lối',
      bn: 'নেই / কোনো পথ নেই',
    },
    'ㄺ': {
      ko: '꼬끼오 우는 가금류 닭',
      en: 'Chicken',
      vi: 'Con gà',
      bn: 'মুরগি',
    },
    'ㄻ': {
      ko: '밥을 먹지 못하고 굶다',
      en: 'To Starve',
      vi: 'Nhịn đói',
      bn: 'না খেয়ে থাকা',
    },
    'ㄿ': {
      ko: '시나 글을 소리 내어 읊다',
      en: 'To Recite',
      vi: 'Ngâm thơ / Đọc diễn cảm',
      bn: 'আবৃত্তি করা',
    },
    'ㄼ': {
      ko: '발로 땅이나 바닥을 밟다',
      en: 'To Step On',
      vi: 'Giẫm lên',
      bn: 'পা দেওয়া / মাড়ানো',
    },
    '읽고': {
      ko: '책을 읽고 나서...',
      en: 'Read and...',
      vi: 'Đọc rồi...',
      bn: 'পড়ে এবং...',
    },
    '많아': {
      ko: '수나 양이 아주 많아',
      en: 'Is A Lot',
      vi: 'Rất nhiều',
      bn: 'অনেক আছে',
    },
    '많고': {
      ko: '양이 많고 또...',
      en: 'Many and...',
      vi: 'Nhiều và...',
      bn: 'অনেক এবং...',
    },
    'ㅎ': {
      ko: '손에서 놓아 주다 (ㅎ 탈락)',
      en: 'Let Go (ㅎ Drop)',
      vi: 'Buông ra (Bỏ ㅎ)',
      bn: 'ছেড়ে দেওয়া (ㅎ লোপ)',
    },
    '놓는': {
      ko: '물건을 내려놓는 (ㅎ→ㄴ)',
      en: 'Put Down (ㅎ→ㄴ)',
      vi: 'Đặt xuống (ㅎ→ㄴ)',
      bn: 'নামিয়ে রাখা (ㅎ→ㄴ)',
    },
    '싫다': {
      ko: '마음에 들지 않아 싫다',
      en: 'Dislike (ㅀ+ㄷ→ㅌ)',
      vi: 'Không thích (ㅀ+ㄷ→ㅌ)',
      bn: 'অপছন্দ করা (ㅀ+ㄷ→ㅌ)',
    },
  },

  // 8. 음운변동 1: 연음·거센·된소리 (Liaison, Aspiration, Tensification)
  8: {
    먹어: {
      ko: '음식을 먹다 (연음)',
      en: 'Eat (Liaison)',
      vi: 'Ăn (Nối âm)',
      bn: 'খাওয়া (যুক্ত ধ্বনি)',
    },
    앉아: {
      ko: '자리에 앉다 (연음)',
      en: 'Sit down (Liaison)',
      vi: 'Ngồi xuống (Nối âm)',
      bn: 'বসা (যুক্ত ধ্বনি)',
    },
    축하: {
      ko: '기쁜 일을 축하함 (ㄱ+ㅎ 거센소리)',
      en: 'Congratulations (ㄱ+ㅎ Aspiration)',
      vi: 'Chúc mừng (Bật hơi ㄱ+ㅎ)',
      bn: 'অভিনন্দন (ㄱ+ㅎ মহাপ্রাণ)',
    },
    좋다: {
      ko: '마음에 들고 좋다 (ㅎ+ㄷ 거센소리)',
      en: 'Good (ㅎ+ㄷ Aspiration)',
      vi: 'Tốt (Bật hơi ㅎ+ㄷ)',
      bn: 'ভালো (ㅎ+ㄷ মহাপ্রাণ)',
    },
    입학: {
      ko: '학교에 들어감 (ㅂ+ㅎ 거센소리)',
      en: 'School Entrance (ㅂ+ㅎ Aspiration)',
      vi: 'Nhập học (Bật hơi ㅂ+ㅎ)',
      bn: 'ভর্তি হওয়া (ㅂ+ㅎ মহাপ্রাণ)',
    },
    잊히다: {
      ko: '기억에서 잊히다 (ㅈ+ㅎ 거센소리)',
      en: 'Be Forgotten (ㅈ+ㅎ Aspiration)',
      vi: 'Bị lãng quên (Bật hơi ㅈ+ㅎ)',
      bn: 'ভুলে যাওয়া (ㅈ+ㅎ মহাপ্রাণ)',
    },
    학교: {
      ko: '공부하는 학교 (장애음 된소리)',
      en: 'School (Obstruent Tensification)',
      vi: 'Trường học (Căng âm sau âm tắc)',
      bn: 'বিদ্যালয় (স্পর্শ ধ্বনি শক্ত হওয়া)',
    },
    국밥: {
      ko: '뜨끈한 국과 밥 (장애음 된소리)',
      en: 'Soup & Rice (Obstruent Tensification)',
      vi: 'Canh cơm (Căng âm sau âm tắc)',
      bn: 'স্যুপ ও ভাত (স্পর্শ ধ্বনি শক্ত হওয়া)',
    },
    잡자: {
      ko: '함께 잡자! (장애음 된소리)',
      en: "Let's Catch (Obstruent Tensification)",
      vi: 'Cùng bắt nào (Căng âm sau âm tắc)',
      bn: 'চলো ধরি (স্পর্শ ধ্বনি শক্ত হওয়া)',
    },
    신고: {
      ko: '신발을 신고 (어간 ㄴ/ㅁ 된소리)',
      en: 'Wear Shoes (Stem ㄴ/ㅁ Tensification)',
      vi: 'Mang giày (Căng âm thân từ ㄴ/ㅁ)',
      bn: 'জুতা পরা (ধাতু ㄴ/ㅁ শক্ত হওয়া)',
    },
    갈등: {
      ko: '서로 부딪히는 갈등 (한자어 ㄹ 된소리)',
      en: 'Conflict (Sino-Korean ㄹ Tensification)',
      vi: 'Xung đột (Căng âm Hán-Hàn ㄹ)',
      bn: 'দ্বন্দ্ব (চীনা-কোরীয় ㄹ শক্ত হওয়া)',
    },
    '할 수': {
      ko: '해낼 능력이 있음 (관형사형 ㄹ 된소리)',
      en: 'Can Do (Determiner ㄹ Tensification)',
      vi: 'Có thể làm (Căng âm định ngữ ㄹ)',
      bn: 'করতে পারা (বিশেষণ ㄹ শক্ত হওয়া)',
    },
  },

  // 9. 음운변동 2: 비음·유음·구개음 (Nasalization, Liquidization, Palatalization, ㅎ Drop)
  9: {
    국물: {
      ko: '국에 우러난 물 (ㄱ→ㅇ 비음화)',
      en: 'Soup Broth (ㄱ→ㅇ Nasalization)',
      vi: 'Nước dùng canh (Mũi hóa ㄱ→ㅇ)',
      bn: 'স্যুপের ঝোল (ㄱ→ㅇ নাসিক্য ধ্বনি)',
    },
    닫는다: {
      ko: '문이나 뚜껑을 닫다 (ㄷ→ㄴ 비음화)',
      en: 'Close (ㄷ→ㄴ Nasalization)',
      vi: 'Đóng lại (Mũi hóa ㄷ→ㄴ)',
      bn: 'বন্ধ করা (ㄷ→ㄴ নাসিক্য ধ্বনি)',
    },
    입니다: {
      ko: '공손한 말끝 ~입니다 (ㅂ→ㅁ 비음화)',
      en: 'Is / Am Polite (ㅂ→ㅁ Nasalization)',
      vi: 'Là - thể lịch sự (Mũi hóa ㅂ→ㅁ)',
      bn: 'হয় / আছি - ভদ্র রূপ (ㅂ→ㅁ নাসিক্য)',
    },
    강릉: {
      ko: '강원도 도시 강릉 (ㄹ→ㄴ 비음화)',
      en: 'Gangneung (ㄹ→ㄴ Nasalization)',
      vi: 'Thành phố Gangneung (Mũi hóa ㄹ→ㄴ)',
      bn: 'গ্যাংনুং শহর (ㄹ→ㄴ নাসিক্য ধ্বনি)',
    },
    연락: {
      ko: '소식을 전하는 연락 (ㄴ+ㄹ 유음화)',
      en: 'Contact (ㄴ+ㄹ Liquidization)',
      vi: 'Liên lạc (Âm lỏng hóa ㄴ+ㄹ)',
      bn: 'যোগাযোগ (ㄴ+ㄹ তরল ধ্বনি)',
    },
    설날: {
      ko: '새해 첫날 명절 설날 (ㄹ+ㄴ 유음화)',
      en: 'Lunar New Year (ㄹ+ㄴ Liquidization)',
      vi: 'Tết Nguyên Đán (Âm lỏng hóa ㄹ+ㄴ)',
      bn: 'চন্দ্র নববর্ষ (ㄹ+ㄴ তরল ধ্বনি)',
    },
    같이: {
      ko: '여럿이 함께 같이 (ㅌ 구개음화)',
      en: 'Together (ㅌ Palatalization)',
      vi: 'Cùng nhau (Ngạc hóa ㅌ)',
      bn: 'একসাথে (ㅌ তালব্য ধ্বনি)',
    },
    굳이: {
      ko: '일부러 애써 굳이 (ㄷ 구개음화)',
      en: 'Deliberately (ㄷ Palatalization)',
      vi: 'Cố tình / Nhất quyết (Ngạc hóa ㄷ)',
      bn: 'ইচ্ছাকৃতভাবে (ㄷ তালব্য ধ্বনি)',
    },
    좋아: {
      ko: '마음에 들어 좋아 (ㅎ 탈락)',
      en: 'Good / Like (ㅎ Drop)',
      vi: 'Thích / Tốt (Rụng âm ㅎ)',
      bn: 'ভালো / পছন্দ (ㅎ লোপ)',
    },
    넣어: {
      ko: '안으로 집어넣어 (ㅎ 탈락)',
      en: 'Put In (ㅎ Drop)',
      vi: 'Bỏ vào trong (Rụng âm ㅎ)',
      bn: 'ভিতরে রাখা (ㅎ লোপ)',
    },
  },

  // 10. 용언활용 2: 불규칙활용 (Irregular Conjugation)
  10: {
    춥다: {
      ko: '날씨가 몹시 춥다',
      en: 'It is cold',
      vi: 'Trời lạnh',
      bn: 'খুব ঠান্ডা',
    },
    듣다: {
      ko: '귀로 소리를 듣다',
      en: 'To listen',
      vi: 'Nghe',
      bn: 'শোনা',
    },
    짓다: {
      ko: '집이나 건물을 짓다',
      en: 'To build',
      vi: 'Xây dựng',
      bn: 'নির্মাণ করা',
    },
    부르다: {
      ko: '이름을 부르거나 노래하다',
      en: 'To call / sing',
      vi: 'Gọi / Hát',
      bn: 'ডাকা / গান গাওয়া',
    },
    파랗다: {
      ko: '하늘처럼 빛깔이 파랗다',
      en: 'It is blue',
      vi: 'Màu xanh dương',
      bn: 'নীল রঙের',
    },
    푸르다: {
      ko: '싱그럽고 푸른 빛깔',
      en: 'Lush & Blue',
      vi: 'Xanh tươi',
      bn: 'সবুজ ও সতেজ নীল',
    },
    푸다: {
      ko: '국자로 국을 떠서 푸다',
      en: 'To scoop out',
      vi: 'Múc ra',
      bn: 'চামচ দিয়ে তোলা',
    },
  },

  // 11. 음운변동 3: 사잇소리·ㄴ첨가 (Saisiot & ㄴ Addition)
  11: {
    콧물: {
      ko: '코에서 흐르는 콧물',
      en: 'Runny nose',
      vi: 'Nước mũi',
      bn: 'সর্দি (নাকের পানি)',
    },
    촛불: {
      ko: '초에 켜진 불빛',
      en: 'Candlelight',
      vi: 'Ánh nến',
      bn: 'মোমবাতির আলো',
    },
    깻잎: {
      ko: '향긋한 들깨의 잎',
      en: 'Perilla leaf',
      vi: 'Lá vừng (lá mè)',
      bn: 'পেরিলা পাতা',
    },
    한여름: {
      ko: '가장 더운 한여름',
      en: 'Midsummer',
      vi: 'Giữa mùa hè',
      bn: 'গ্রীষ্মের মধ্যভাগ',
    },
    색연필: {
      ko: '여러 색깔의 연필',
      en: 'Colored pencil',
      vi: 'Bút chì màu',
      bn: 'রঙিন পেন্সিল',
    },
    서울역: {
      ko: '기차가 서는 서울역',
      en: 'Seoul Station',
      vi: 'Ga Seoul',
      bn: 'সিউল স্টেশন',
    },
  },

  // 17. 용언활용 1: 규칙활용 (Regular Conjugation)
  17: {
    잡다: {
      ko: '손으로 꼭 잡다',
      en: 'To catch / hold',
      vi: 'Bắt / Nắm lấy',
      bn: 'ধরা / আটকে রাখা',
    },
    먹다: {
      ko: '음식을 입으로 먹다',
      en: 'To eat',
      vi: 'Ăn',
      bn: 'খাওয়া',
    },
    가다: {
      ko: '어디론가 걸어 가다',
      en: 'To go',
      vi: 'Đi',
      bn: 'যাওয়া',
    },
    서다: {
      ko: '두 발로 똑바로 서다',
      en: 'To stand',
      vi: 'Đứng',
      bn: 'দাঁড়ানো',
    },
    아프다: {
      ko: '몸이 쑤시고 아프다',
      en: 'To hurt / be sick',
      vi: 'Đau / Bị ốm',
      bn: 'ব্যথা হওয়া / অসুস্থ হওয়া',
    },
    쓰다: {
      ko: '글을 쓰거나 물건을 쓰다',
      en: 'To write / use',
      vi: 'Viết / Sử dụng',
      bn: 'লেখা / ব্যবহার করা',
    },
    오다: {
      ko: '이쪽으로 다가오다',
      en: 'To come',
      vi: 'Đến',
      bn: 'আসা',
    },
    주다: {
      ko: '물건을 건네어 주다',
      en: 'To give',
      vi: 'Cho / Tặng',
      bn: 'দেওয়া',
    },
    만들다: {
      ko: '정성껏 만들어 보세요',
      en: 'Please make',
      vi: 'Hãy làm (tạo ra)',
      bn: 'দয়া করে তৈরি করুন',
    },
    하다: {
      ko: '어떤 일을 움직여 하다',
      en: 'To do',
      vi: 'Làm',
      bn: 'করা',
    },
  },
};

export function getLocalizedWordMeaning(
  lang: UiLang,
  seriesNum: number,
  key: string,
  fallback: string
): string {
  const entry = WORD_MEANINGS_BY_SERIES[seriesNum]?.[key];
  if (!entry) return fallback;
  return entry[lang] ?? entry.en ?? fallback;
}

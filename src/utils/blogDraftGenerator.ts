import { SeriesMeta } from '../constants/seriesCatalog';
import { getBlogUnitProfile } from '../constants/blogUnitProfiles';
import { StudioCatalogItem } from '../context/ShortsStudioContext';

export interface BlogDraftInput {
  series: SeriesMeta;
  youtubeUrl: string;
  appUrl: string;
  catalogItems?: StudioCatalogItem[];
}

export interface GeneratedMarkdownBlogDraft {
  title: string;
  body: string;
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\/+/, '').split('/')[0];
      return id && /^[a-zA-Z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com')) {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) return vParam;
      const parts = url.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live');
      if (markerIdx >= 0 && parts[markerIdx + 1]) {
        return parts[markerIdx + 1];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function normalizeYouTubeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function syncYoutubeUrlInBody(body: string, rawYoutubeUrl: string): string {
  const cleanUrl = normalizeYouTubeUrl(rawYoutubeUrl);
  const replacement = cleanUrl
    ? `영상 링크: ${cleanUrl}`
    : `영상 링크: [유튜브 영상 URL을 입력하세요]`;
  if (/^영상 링크:.*$/m.test(body)) {
    return body.replace(/^영상 링크:.*$/m, replacement);
  }
  return body;
}

/**
 * Generates clean single-textarea markdown blog draft matching:
 * - ### 소제목 (19px 진하게) + 1줄 간격
 * - **소소제목** / #### 소소제목 (16px 진하게) + 1줄 간격
 * - 일반 본문 (16px 보통, **강조**만 굵게) + 문단 간 2줄 간격
 * - [사진 삽입 위치] [] 표기
 */
export function buildMarkdownBlogDraft(input: BlogDraftInput): GeneratedMarkdownBlogDraft {
  const { series, youtubeUrl, appUrl, catalogItems } = input;
  const profile = getBlogUnitProfile(series.id);
  const cleanYoutube = normalizeYouTubeUrl(youtubeUrl);
  const videoId = extractYouTubeVideoId(cleanYoutube);

  const catalogSamples =
    catalogItems && catalogItems.length > 0
      ? catalogItems
          .slice(0, 5)
          .map((item) => (item.romanized ? `${item.label} [${item.romanized}]` : item.label))
          .join(' · ')
      : profile.sampleKeywords.join(' · ');

  const title = `[J-man한글 ${profile.unitNumberLabel}] ${profile.bannerTitleDefault.replace(
    /\n/g,
    ' '
  )} (+유튜브 영상 & 컬러 학습지)`;

  const sections: string[] = [
    `안녕하세요! 한국어 발음과 문법을 그림과 애니메이션으로 쉽게 풀어내는 J-man한글입니다.`,
    `오늘은 ${profile.unitNumberLabel}을(를) 배우는 학습자와 선생님을 위해 제작한 **유튜브 학습 영상**과 **A4 컬러 학습지**를 함께 소개해 드릴게요.`,
    `[1×1 대표 이미지]`,
    `### 📌 1. 이번 유튜브 영상에서 배우는 핵심 (${profile.unitNumberLabel})`,
    `${profile.coreGoal}\n대표 구성 예시: **${catalogSamples}**`,
    `영상 링크: ${
      cleanYoutube
        ? `${cleanYoutube}${videoId ? ` (영상 ID: ${videoId})` : ''}`
        : '[유튜브 영상 URL을 입력하세요]'
    }`,
    `[사진 삽입: 유튜브 영상 핵심 장면 캡처 또는 영상 삽입 위치]`,
    `### 😓 2. 학습자가 가장 많이 헷갈리는 포인트`,
    `${profile.commonMistake}\n${profile.jmanTip}`,
    `#### 1) ${profile.learningPoints[0]?.title ?? '핵심 원리 한눈에 잡기'}`,
    `${profile.learningPoints[0]?.body ?? ''}`,
    `#### 2) ${profile.learningPoints[1]?.title ?? '실전 예문으로 바로 말하기'}`,
    `${profile.learningPoints[1]?.body ?? ''}`,
    `[사진 삽입: J-man 애니메이션 규칙 정리 화면]`,
    `### 🎁 3. 영상과 함께 푸는 "${profile.worksheetName}" 소개`,
    `영상을 재미있게 보았다면 이제 직접 손으로 쓰고 소리 내며 정리할 차례예요.\n함께 제공되는 학습지는 **${profile.worksheetStructure}**으로 구성되어 있어 출력해서 바로 수업이나 복습에 쓰기 좋습니다.`,
    `#### 학습지 알짜 구성 3가지`,
    profile.worksheetHighlights.map((hl, i) => `${i + 1}. ${hl}`).join('\n'),
    `[사진 삽입: A4 컬러 학습지 미션 및 포켓카드 미리보기]`,
    `### ✏️ 4. 3단계 복습 루틴 & 무료 웹앱 안내`,
    `1) 먼저 위 **유튜브 영상**을 소리 켜고 2~3번 가볍게 따라 읽어 보세요.\n2) 무료 인터랙티브 웹앱(**${appUrl}**)에서 캐릭터와 단어를 눌러 보며 발음을 확인하세요.\n3) 마지막으로 **${profile.worksheetName}**를 인쇄해 미션과 포켓 카드로 마무리하면 기억에 오래 남습니다.`,
    `[사진 삽입: J-man한글 웹앱 실행 화면]`,
    `오늘 정리한 자료가 한국어 수업과 공부에 도움이 되셨다면 공감과 댓글 부탁드립니다! 다음 단원 영상과 학습지도 곧 들고 오겠습니다.`,
    profile.tags.map((t) => `#${t}`).join(' '),
  ];

  return {
    title,
    body: sections.join('\n\n'),
  };
}

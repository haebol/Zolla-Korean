export interface BlogSegment {
  text: string;
  bold: boolean;
}

export interface BlogBlock {
  kind: 'subheading' | 'subsubheading' | 'body';
  lines: BlogSegment[][];
}

const SUB_HEAD_HASH_RE = /^\s*#{1,3}\s+(.+?)\s*$/;
const SUB_SUB_HASH_RE = /^\s*#{4,6}\s+(.+?)\s*$/;
const SUB_EMOJI_RE = /^\s*(?:🌙|📌|😓|💡|🎁|✏️|▶)\s+.+$/;
const STANDALONE_BOLD_RE = /^\s*\*\*([^*]+?)\*\*\s*$/;

function parseInline(raw: string, forceBold = false): BlogSegment[] {
  const clean = raw.replace(/#{1,6}\s?/g, '');
  if (forceBold) return [{ text: clean.replace(/\*\*/g, ''), bold: true }];

  const segs: BlogSegment[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean)) !== null) {
    if (m.index > last) {
      segs.push({ text: clean.slice(last, m.index).replace(/\*\*/g, ''), bold: false });
    }
    segs.push({ text: m[1].replace(/\*\*/g, ''), bold: true });
    last = m.index + m[0].length;
  }
  if (last < clean.length) {
    segs.push({ text: clean.slice(last).replace(/\*\*/g, ''), bold: false });
  }
  return segs.length ? segs : [{ text: '', bold: false }];
}

export function parseBlogBlocks(rawText: string): BlogBlock[] {
  const blocks: BlogBlock[] = [];
  let bodyLines: BlogSegment[][] = [];
  const flush = () => {
    if (bodyLines.length) {
      blocks.push({ kind: 'body', lines: bodyLines });
      bodyLines = [];
    }
  };

  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();
    if (!t) {
      flush();
      continue;
    }

    const subSubMatch = SUB_SUB_HASH_RE.exec(line);
    if (subSubMatch) {
      flush();
      blocks.push({ kind: 'subsubheading', lines: [parseInline(subSubMatch[1], true)] });
      continue;
    }

    const hm = SUB_HEAD_HASH_RE.exec(line);
    if (hm) {
      flush();
      blocks.push({ kind: 'subheading', lines: [parseInline(hm[1], true)] });
      continue;
    }

    if (SUB_EMOJI_RE.test(line)) {
      flush();
      blocks.push({ kind: 'subheading', lines: [parseInline(t, true)] });
      continue;
    }

    // Standalone **소소제목** line (surrounded by empty/new paragraph or no other lines in current body block)
    const boldLineMatch = STANDALONE_BOLD_RE.exec(t);
    const prevEmpty = i === 0 || lines[i - 1].trim() === '';
    const nextEmpty = i === lines.length - 1 || lines[i + 1].trim() === '';
    if (boldLineMatch && prevEmpty && nextEmpty) {
      flush();
      blocks.push({
        kind: 'subsubheading',
        lines: [[{ text: boldLineMatch[1].trim(), bold: true }]],
      });
      continue;
    }

    bodyLines.push(parseInline(line, false));
  }
  flush();
  return blocks;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Naver SmartEditor ONE compatible HTML + Plain Text clipboard copy:
 * - 소제목 (### / 이모지): 19px 진하게 + 뒤 1줄 간격
 * - 소소제목 (#### / 단독 **제목**): 16px 진하게 + 뒤 1줄 간격
 * - 본문: 16px 보통 (**강조**만 16px 진하게) + 문단 간 2줄 간격
 */
export async function copyFormattedBlogToClipboard(rawText: string): Promise<void> {
  const blocks = parseBlogBlocks(rawText);
  const blank = '<p><br /></p>';
  const htmlParts: string[] = [];
  const plainParts: string[] = [];

  blocks.forEach((b, i) => {
    const last = i === blocks.length - 1;
    if (b.kind === 'subheading') {
      const txt = b.lines.map((l) => esc(l.map((s) => s.text).join(''))).join('<br />');
      htmlParts.push(
        `<p><strong style="font-weight:bold;"><span style="font-size:19px;">${txt}</span></strong></p>`
      );
      plainParts.push(b.lines.map((l) => l.map((s) => s.text).join('')).join('\n'));
      if (!last) {
        htmlParts.push(blank);
        plainParts.push('');
      }
    } else if (b.kind === 'subsubheading') {
      const txt = b.lines.map((l) => esc(l.map((s) => s.text).join(''))).join('<br />');
      htmlParts.push(
        `<p><strong style="font-weight:bold;"><span style="font-size:16px;">${txt}</span></strong></p>`
      );
      plainParts.push(b.lines.map((l) => l.map((s) => s.text).join('')).join('\n'));
      if (!last) {
        htmlParts.push(blank);
        plainParts.push('');
      }
    } else {
      const bodyHtml = b.lines
        .map((l) =>
          l
            .map((s) =>
              s.bold
                ? `<strong style="font-weight:bold;"><span style="font-size:16px;">${esc(
                    s.text
                  )}</span></strong>`
                : `<span style="font-size:16px;">${esc(s.text)}</span>`
            )
            .join('')
        )
        .join('<br />');
      htmlParts.push(`<p>${bodyHtml}</p>`);
      plainParts.push(b.lines.map((l) => l.map((s) => s.text).join('')).join('\n'));
      if (!last) {
        htmlParts.push(blank, blank);
        plainParts.push('', '');
      }
    }
  });

  const fragment = htmlParts.join('');
  const html = `<html><body><!--StartFragment-->${fragment}<!--EndFragment--></body></html>`;
  const plain = plainParts.join('\n');

  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([plain], { type: 'text/plain' }),
        }),
      ]);
      return;
    } catch {
      /* fallback below */
    }
  }

  try {
    const temp = document.createElement('div');
    temp.innerHTML = fragment;
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    temp.style.top = '0';
    document.body.appendChild(temp);
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(temp);
    sel?.removeAllRanges();
    sel?.addRange(range);
    const ok = document.execCommand('copy');
    sel?.removeAllRanges();
    document.body.removeChild(temp);
    if (ok) return;
  } catch {
    /* fallback below */
  }

  await navigator.clipboard.writeText(plain);
}

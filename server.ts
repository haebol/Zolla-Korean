import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUTH_DATA_DIR = path.resolve(__dirname, '.data');
const AUTH_STORE_PATH = path.resolve(AUTH_DATA_DIR, 'admin-auth.json');
const SESSION_SECRET_PATH = path.resolve(AUTH_DATA_DIR, 'session-secret.key');
const ADMIN_SESSION_COOKIE_NAME = 'jman_admin_session';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const LOGIN_WINDOW_MS = 1000 * 60 * 5; // 5 minutes
const MAX_LOGIN_FAILURES = 8;

interface StoredAdminCredential {
  version: 1;
  salt: string;
  hash: string;
  updatedAt: string;
}

interface AdminTokenPayload {
  role: 'admin';
  jti: string;
  iat: number;
  exp: number;
  epoch: string;
}

const revokedTokenJtis = new Set<string>();
const loginFailuresByIp = new Map<string, { count: number; resetAt: number }>();
let claimInProgress = false;
let cachedSessionSecret: string | Buffer | null = null;

function resolveSafeSessionSecretPath(): string {
  const resolved = path.resolve(SESSION_SECRET_PATH);
  if (!resolved.startsWith(AUTH_DATA_DIR + path.sep)) {
    throw new Error('Invalid session secret path');
  }
  return resolved;
}

function getSessionSecret(): string | Buffer {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) return envSecret;

  const envCode = getEnvAdminPasscode();
  if (envCode) {
    return crypto.createHash('sha256').update(`haebol-node-session-v1:${envCode}`).digest();
  }

  if (cachedSessionSecret) return cachedSessionSecret;

  try {
    const secretPath = resolveSafeSessionSecretPath();
    if (fs.existsSync(secretPath)) {
      const existing = fs.readFileSync(secretPath, 'utf8').trim();
      if (existing.length >= 32) {
        cachedSessionSecret = existing;
        return existing;
      }
    }
    fs.mkdirSync(AUTH_DATA_DIR, { recursive: true, mode: 0o700 });
    const generated = crypto.randomBytes(32).toString('hex');
    const tmpPath = path.resolve(AUTH_DATA_DIR, `session-secret.${crypto.randomUUID()}.tmp`);
    if (!tmpPath.startsWith(AUTH_DATA_DIR + path.sep)) {
      throw new Error('Invalid session temp path');
    }
    fs.writeFileSync(tmpPath, generated, { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmpPath, secretPath);
    cachedSessionSecret = generated;
    return generated;
  } catch {
    const fallback = crypto.randomBytes(32);
    cachedSessionSecret = fallback;
    return fallback;
  }
}

function getEnvAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() ?? '';
}

function resolveSafeAuthStorePath(): string {
  const resolved = path.resolve(AUTH_STORE_PATH);
  if (!resolved.startsWith(AUTH_DATA_DIR + path.sep)) {
    throw new Error('Invalid auth storage path');
  }
  return resolved;
}

function readStoredAdminCredential(): StoredAdminCredential | null {
  try {
    const filePath = resolveSafeAuthStorePath();
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminCredential>;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.salt === 'string' &&
      parsed.salt.length >= 16 &&
      typeof parsed.hash === 'string' &&
      parsed.hash.length === 128 &&
      typeof parsed.updatedAt === 'string'
    ) {
      return parsed as StoredAdminCredential;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredAdminCredential(passcode: string): StoredAdminCredential {
  const filePath = resolveSafeAuthStorePath();
  fs.mkdirSync(AUTH_DATA_DIR, { recursive: true, mode: 0o700 });
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  const record: StoredAdminCredential = {
    version: 1,
    salt,
    hash,
    updatedAt: new Date().toISOString(),
  };
  const tmpPath = path.resolve(AUTH_DATA_DIR, `admin-auth.${crypto.randomUUID()}.tmp`);
  if (!tmpPath.startsWith(AUTH_DATA_DIR + path.sep)) {
    throw new Error('Invalid temp path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(record, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
  return record;
}

function getCurrentAuthEpoch(): string {
  const envCode = getEnvAdminPasscode();
  if (envCode) {
    return crypto.createHash('sha256').update(`env:${envCode}`).digest('hex').slice(0, 16);
  }
  const stored = readStoredAdminCredential();
  if (stored) {
    return crypto.createHash('sha256').update(`db:${stored.updatedAt}:${stored.hash}`).digest('hex').slice(0, 16);
  }
  return 'unconfigured';
}

function verifySubmittedPasscode(submitted: string): boolean {
  const envCode = getEnvAdminPasscode();
  if (envCode) {
    const a = crypto.createHash('sha256').update(submitted, 'utf8').digest();
    const b = crypto.createHash('sha256').update(envCode, 'utf8').digest();
    return crypto.timingSafeEqual(a, b);
  }
  const stored = readStoredAdminCredential();
  if (!stored) return false;
  const derived = crypto.scryptSync(submitted, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function issueAdminToken(epoch: string): string {
  const now = Date.now();
  const payload: AdminTokenPayload = {
    role: 'admin',
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + TOKEN_TTL_MS,
    epoch,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

function isSecureCookieRequest(req: express.Request): boolean {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  return Boolean(req.secure || forwardedProto === 'https');
}

function setAdminSessionCookie(req: express.Request, res: express.Response, token: string): void {
  const maxAge = Math.floor(TOKEN_TTL_MS / 1000);
  const parts = [
    `${ADMIN_SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    `Max-Age=${maxAge}`,
    'HttpOnly',
    isSecureCookieRequest(req) ? 'Secure; SameSite=None; Partitioned' : 'SameSite=Lax',
  ];
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearAdminSessionCookie(req: express.Request, res: express.Response): void {
  const parts = [
    `${ADMIN_SESSION_COOKIE_NAME}=`,
    'Path=/',
    'Max-Age=0',
    'HttpOnly',
    isSecureCookieRequest(req) ? 'Secure; SameSite=None; Partitioned' : 'SameSite=Lax',
  ];
  res.setHeader('Set-Cookie', parts.join('; '));
}

function verifyAdminRawToken(token: string | undefined): AdminTokenPayload | null {
  if (!token) return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Partial<AdminTokenPayload>;
    if (
      parsed.role !== 'admin' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number' ||
      typeof parsed.epoch !== 'string'
    ) {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    if (revokedTokenJtis.has(parsed.jti)) return null;
    if (parsed.epoch !== getCurrentAuthEpoch()) return null;
    return parsed as AdminTokenPayload;
  } catch {
    return null;
  }
}

function extractAdminTokenFromRequest(req: express.Request): {
  token: string | undefined;
  viaCookie: boolean;
} {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return { token: authHeader.slice(7).trim(), viaCookie: false };
  }
  const cookies = parseCookies(req.headers.cookie);
  return { token: cookies[ADMIN_SESSION_COOKIE_NAME], viaCookie: true };
}

function verifyAdminToken(req: express.Request): AdminTokenPayload | null {
  const { token } = extractAdminTokenFromRequest(req);
  return verifyAdminRawToken(token);
}

function isSameOriginMutation(req: express.Request): boolean {
  const expectedHost =
    String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
  if (!expectedHost) return false;
  const originHeader = req.headers.origin || req.headers.referer;
  if (!originHeader || typeof originHeader !== 'string') return false;
  try {
    return new URL(originHeader).host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginFailuresByIp.delete(ip);
    return false;
  }
  return entry.count >= MAX_LOGIN_FAILURES;
}

function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = loginFailuresByIp.get(ip);
  if (!entry || now > entry.resetAt) {
    loginFailuresByIp.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginFailures(ip: string): void {
  loginFailuresByIp.delete(ip);
}

const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck']);

const VOICE_STYLES: Record<string, string> = {
  Kore: 'Warm, clear, gentle Korean elementary school teacher pronouncing Hangul distinctly for children and learners.',
  Zephyr: 'Bright, cheerful, lively Korean kids show host pronouncing Hangul with upbeat clarity.',
  Puck: 'Playful, energetic young Korean boy character pronouncing Hangul enthusiastically and clearly.',
};

// Server-side in-memory cache so repeated/looped requests for the same text+voice consume 0 extra Gemini quota
const ttsCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 250;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/admin/auth/status', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const envManaged = Boolean(getEnvAdminPasscode());
    const configured = envManaged || Boolean(readStoredAdminCredential());
    const session = configured ? verifyAdminToken(req) : null;
    return res.json({
      configured,
      envManaged,
      authenticated: Boolean(session),
    });
  });

  app.post('/api/admin/auth/claim', (req, res) => {
    if (claimInProgress) {
      return res.status(409).json({ error: '초기 설정 처리 중입니다. 잠시 후 다시 시도해 주세요.' });
    }
    claimInProgress = true;
    try {
      if (getEnvAdminPasscode() || readStoredAdminCredential()) {
        return res.status(409).json({
          error: '이미 관리자 비밀번호가 설정되어 있습니다. 비밀번호를 입력해 주세요.',
          code: 'ALREADY_CONFIGURED',
        });
      }
      const rawPasscode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (rawPasscode.length < 4 || rawPasscode.length > 64) {
        return res.status(400).json({ error: '비밀번호는 4자 이상 64자 이하로 설정해 주세요.' });
      }
      writeStoredAdminCredential(rawPasscode);
      const token = issueAdminToken(getCurrentAuthEpoch());
      setAdminSessionCookie(req, res, token);
      return res.json({ token, envManaged: false });
    } catch {
      return res.status(500).json({ error: '관리자 비밀번호 저장 중 오류가 발생했습니다.' });
    } finally {
      claimInProgress = false;
    }
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const envManaged = Boolean(getEnvAdminPasscode());
    const configured = envManaged || Boolean(readStoredAdminCredential());
    if (!configured) {
      return res.status(409).json({
        error: '아직 관리자 비밀번호가 설정되지 않았습니다. 먼저 초기 비밀번호를 설정해 주세요.',
        code: 'NOT_CONFIGURED',
      });
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        error: '비밀번호 입력 시도가 너무 많습니다. 5분 후 다시 시도해 주세요.',
      });
    }

    const rawPasscode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!rawPasscode || rawPasscode.length > 64) {
      recordLoginFailure(clientIp);
      return res.status(401).json({ error: '비밀번호가 올바르지 않습니다.' });
    }

    if (!verifySubmittedPasscode(rawPasscode)) {
      recordLoginFailure(clientIp);
      return res.status(401).json({ error: '비밀번호가 올바르지 않습니다.' });
    }

    clearLoginFailures(clientIp);
    const token = issueAdminToken(getCurrentAuthEpoch());
    setAdminSessionCookie(req, res, token);
    return res.json({ token, envManaged });
  });

  app.post('/api/admin/auth/change-password', (req, res) => {
    const { token, viaCookie } = extractAdminTokenFromRequest(req);
    if (viaCookie && !isSameOriginMutation(req)) {
      return res.status(403).json({ error: '허용되지 않은 요청 출처입니다.', code: 'FORBIDDEN' });
    }
    const session = verifyAdminRawToken(token);
    if (!session) {
      return res.status(401).json({
        error: '관리자 인증이 만료되었습니다. 다시 잠금 해제해 주세요.',
        code: 'UNAUTHORIZED',
      });
    }

    if (getEnvAdminPasscode()) {
      return res.status(409).json({
        error: '서버 비밀 설정(ADMIN_PASSCODE)이 적용 중입니다. AI Studio Settings → Secrets에서 ADMIN_PASSCODE 값을 변경해 주세요.',
        code: 'ENV_MANAGED',
      });
    }

    const currentPasscode =
      typeof req.body?.currentPasscode === 'string' ? req.body.currentPasscode.trim() : '';
    const newPasscode =
      typeof req.body?.newPasscode === 'string' ? req.body.newPasscode.trim() : '';

    if (!currentPasscode || !verifySubmittedPasscode(currentPasscode)) {
      return res.status(401).json({ error: '현재 비밀번호가 일치하지 않습니다.' });
    }
    if (newPasscode.length < 4 || newPasscode.length > 64) {
      return res.status(400).json({ error: '새 비밀번호는 4자 이상 64자 이하로 입력해 주세요.' });
    }

    try {
      revokedTokenJtis.add(session.jti);
      writeStoredAdminCredential(newPasscode);
      const nextToken = issueAdminToken(getCurrentAuthEpoch());
      setAdminSessionCookie(req, res, nextToken);
      return res.json({ token: nextToken, envManaged: false });
    } catch {
      return res.status(500).json({ error: '새 비밀번호 저장 중 오류가 발생했습니다.' });
    }
  });

  app.post('/api/admin/auth/logout', (req, res) => {
    const { token, viaCookie } = extractAdminTokenFromRequest(req);
    if (viaCookie && !isSameOriginMutation(req)) {
      return res.status(403).json({ error: '허용되지 않은 요청 출처입니다.', code: 'FORBIDDEN' });
    }
    const session = verifyAdminRawToken(token);
    if (session) {
      revokedTokenJtis.add(session.jti);
    }
    clearAdminSessionCookie(req, res);
    return res.json({ ok: true });
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const rawVoice = typeof req.body?.voiceName === 'string' ? req.body.voiceName.trim() : 'Kore';

      if (!rawText || rawText.length > 120) {
        return res.status(400).json({ error: '유효하지 않은 음성 텍스트입니다. (1~120자)' });
      }

      if (!ALLOWED_VOICES.has(rawVoice)) {
        return res.status(400).json({ error: '지원하지 않는 AI 성우입니다. (Kore, Zephyr, Puck만 가능)' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: '서버에 GEMINI_API_KEY가 설정되어 있지 않습니다.' });
      }

      const cacheKey = `${rawVoice}::${rawText}`;
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        return res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: rawText,
                speechMetadata: {
                  style: VOICE_STYLES[rawVoice] || VOICE_STYLES.Kore,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: rawVoice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        return res.status(502).json({ error: 'AI 음성 데이터를 생성하지 못했습니다.' });
      }

      if (ttsCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, base64Audio);

      return res.json({ audioBase64: base64Audio, mimeType: 'audio/wav', cached: false });
    } catch (err: unknown) {
      const anyErr = err as { status?: number; message?: string };
      const status = typeof anyErr?.status === 'number' && anyErr.status >= 400 ? anyErr.status : 500;
      const msg = anyErr?.message || 'AI 음성 생성 중 오류가 발생했습니다.';
      const isQuota = status === 429 || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');

      return res.status(isQuota ? 429 : status).json({
        error: isQuota
          ? 'Gemini 무료 등급 일일 요청 한도(429)에 도달했습니다. (기존 캐시된 음성은 계속 재생되며, 새 음성은 기기 음성으로 대체됩니다)'
          : msg,
        code: isQuota ? 'RESOURCE_EXHAUSTED' : 'TTS_ERROR',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

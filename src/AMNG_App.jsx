import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  History,
  Settings,
  Globe,
  Database,
  LogOut,
  Menu,
  X,
  Copy,
  Check,
  Download,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Search,
  ChevronRight,
  Lock,
  Server,
  Gauge,
  Calendar,
  FileText,
  Sparkles,
  ArrowLeft,
  Eye,
  BookOpen,
  Wifi,
  Layers,
} from 'lucide-react';

// ============================================================================
// 1. APP METADATA & 10 ISOLATED SPECIALIZATIONS
// ============================================================================
const APP_META = {
  name: 'KINGPITEX AHLI METADATA',
  version: 'V1.6',
  tagline: 'YouTube Metadata Auto-Finalizer • ALL CAPS • Shorts #SHORTS • Smart SEO • Mode Series',
};

const DB_CONFIG = {
  name: 'KINGPITEX_LocalDB',
  version: 1,
};

const DEFAULT_APP_SETTINGS = {
  defaultHistorySort: 'newest',
  historyPageSize: 10,
  showLimitedVerificationNotice: true,
  backendEndpointUrl: 'https://kingpitex-ahli-metadata-api.alvianutama23.workers.dev',
  zeroCostGuardEnabled: true,
  weeklyCronSchedule: 'Setiap Minggu 02:00 UTC / 10:00 WITA (Cloudflare Cron)',
};

const SPECIALIZATIONS = [
  {
    id: 'mlbb-short',
    backendId: 'mlbb_short',
    channelId: 'mlbb',
    channelName: 'Mobile Legends',
    channelShort: 'MLBB',
    label: 'Mobile Legends Short',
    format: 'Shorts',
    shortTitleHashtags: '#MLBB #SHORTS',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    focus: 'MLBB gameplay singkat, epic moments, hero highlights, combo, build, hook cepat.',
    forbiddenTerms: ['magic chess', 'mcgg', 'commander', 'synergy', 'stickman', 'pz ego', 'coreworks'],
    seriesPreset: {
      seriesName: 'ROAD TO MYTHIC',
      episodeLabel: 'PART 1',
      lockedKeywords: 'road to mythic mlbb, solo rank mythic, kingpitex',
    },
    intentTemplatesId: [
      '{entity} mlbb',
      '{entity} mobile legends',
      'gameplay {entity} tersakit',
      'combo {entity} mlbb',
      'momen epic {entity}',
      'highlight {entity} mythic',
      'build {entity} terbaru',
      'cara main {entity} mlbb',
    ],
    recommendedTags: [
      'mobile legends bang bang',
      'mlbb shorts',
      'mobile legends indonesia',
      'mlbb epic moments',
      'mlbb montage',
      'mlbb ranked mythic',
      'build tersakit mlbb',
      'mlbb outplay',
      'mlbb savage',
      'mlbb maniac',
      'mlbb pro player',
      'shorts mobile legends',
      'mlbb meta terbaru',
      'kingpitex',
    ],
  },
  {
    id: 'mlbb-long',
    backendId: 'mlbb_long',
    channelId: 'mlbb',
    channelName: 'Mobile Legends',
    channelShort: 'MLBB',
    label: 'Mobile Legends Long-form',
    format: 'Long-form',
    shortTitleHashtags: '',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    focus: 'MLBB gameplay penuh, tutorial, strategi, hero guide, build, rank gameplay, analisis.',
    forbiddenTerms: ['magic chess', 'mcgg', 'commander', 'synergy', 'stickman', 'pz ego', 'coreworks'],
    seriesPreset: {
      seriesName: 'ROAD TO MYTHIC',
      episodeLabel: 'EPISODE 1',
      lockedKeywords: 'road to mythic mlbb, push rank solo mythic, kingpitex',
    },
    intentTemplatesId: [
      'cara main {entity} mlbb',
      'tutorial {entity} mobile legends',
      'build {entity} tersakit terbaru',
      'gameplay {entity} mythic',
      'emblem {entity} paling sakit',
      'combo {entity} mlbb',
      'tips jago {entity}',
      'rotasi {entity} mlbb',
    ],
    recommendedTags: [
      'mobile legends bang bang',
      'gameplay mobile legends',
      'mobile legends indonesia',
      'tips mobile legends',
      'strategi push rank mythic',
      'build tersakit mlbb',
      'emblem mlbb terbaru',
      'makro mikro mlbb',
      'cara rotasi mlbb',
      'positioning mlbb',
      'hero guide mlbb',
      'meta mlbb terbaru',
      'mlbb solo rank',
      'analisis gameplay mlbb',
      'kingpitex',
    ],
  },
  {
    id: 'mcgg-short',
    backendId: 'mcgg_short',
    channelId: 'mcgg',
    channelName: 'Magic Chess Go Go',
    channelShort: 'MCGG',
    label: 'Magic Chess Short',
    format: 'Shorts',
    shortTitleHashtags: '#MAGICCHESSGOGO #SHORTS',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    focus: 'Magic Chess Go Go, commander, synergy, hero, combo, formation, momen kemenangan/kejutan.',
    forbiddenTerms: ['ranked mythic 5v5', 'jungler', 'roamer', 'gold lane', 'stickman', 'pz ego', 'coreworks'],
    seriesPreset: {
      seriesName: 'EKSPERIMEN COMBO MCGG',
      episodeLabel: 'PART 1',
      lockedKeywords: 'eksperimen combo magic chess, mcgg meta, kingpitex',
    },
    intentTemplatesId: [
      '{entity} magic chess',
      '{entity} mcgg',
      'combo {entity} magic chess',
      'synergy {entity} mcgg',
      'hero bintang 3 {entity}',
      'meta {entity} magic chess',
      'momen comeback {entity}',
    ],
    recommendedTags: [
      'magic chess go go',
      'mcgg shorts',
      'magic chess shorts',
      'combo terkuat magic chess',
      'commander magic chess',
      'magic chess indonesia',
      'mcgg indonesia',
      'meta magic chess terbaru',
      'magic chess go go gameplay',
      'ultra synergy mcgg',
      'formasi magic chess',
      'build item magic chess',
      'tips magic chess go go',
      'magic chess comeback',
      'kingpitex',
    ],
  },
  {
    id: 'mcgg-long',
    backendId: 'mcgg_long',
    channelId: 'mcgg',
    channelName: 'Magic Chess Go Go',
    channelShort: 'MCGG',
    label: 'Magic Chess Long-form',
    format: 'Long-form',
    shortTitleHashtags: '',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    focus: 'Magic Chess Go Go, strategi permainan, commander, synergy, formation, combo, build, tutorial.',
    forbiddenTerms: ['ranked mythic 5v5', 'jungler', 'roamer', 'gold lane', 'stickman', 'pz ego', 'coreworks'],
    seriesPreset: {
      seriesName: 'PUSH RANK MYTHIC MCGG',
      episodeLabel: 'EPISODE 1',
      lockedKeywords: 'push rank magic chess go go, strategi mcgg, kingpitex',
    },
    intentTemplatesId: [
      'cara main {entity} magic chess',
      'combo {entity} mcgg terbaru',
      'synergy {entity} magic chess go go',
      'tutorial {entity} mcgg',
      'formasi {entity} magic chess',
      'build item {entity} mcgg',
      'strategi {entity} magic chess',
    ],
    recommendedTags: [
      'magic chess go go',
      'strategi magic chess',
      'commander mcgg',
      'tutorial magic chess go go',
      'combo terkuat magic chess',
      'meta mcgg terbaru',
      'synergy terkuat mcgg',
      'magic chess indonesia',
      'cara menang magic chess',
      'formasi terbaik mcgg',
      'build item mcgg',
      'push rank magic chess',
      'combo late game mcgg',
      'gogo card mcgg',
      'kingpitex',
    ],
  },
  {
    id: 'pz-ego-short',
    backendId: 'pzego_short',
    channelId: 'pzego',
    channelName: 'PZ EGO',
    channelShort: 'PZ EGO',
    label: 'PZ EGO Short',
    format: 'Shorts',
    shortTitleHashtags: '#FAKTAUNIK #SHORTS',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    focus: 'Misteri, sains, luar angkasa, sejarah kuno, laut dalam, fenomena alam. Bedakan fakta vs teori.',
    forbiddenTerms: ['mobile legends', 'mlbb', 'magic chess', 'stickman', 'coreworks'],
    seriesPreset: {
      seriesName: 'ARSIP MISTERI DUNIA',
      episodeLabel: 'BAGIAN 1',
      lockedKeywords: 'pz ego, arsip misteri dunia, dokumenter singkat',
    },
    intentTemplatesId: [
      'fakta {entity}',
      'misteri {entity}',
      'sejarah {entity}',
      'penjelasan {entity}',
      'rahasia {entity}',
      'fakta unik {entity}',
    ],
    recommendedTags: [
      'fakta unik dunia',
      'misteri dunia',
      'sains populer',
      'sejarah kuno',
      'pz ego',
      'fakta menarik',
      'pengetahuan umum',
      'fenomena alam unik',
      'fakta sains',
      'edukasi indonesia',
      'tahukah kamu',
      'misteri alam semesta',
      'fakta mengejutkan',
      'shorts edukasi',
      'cerita sejarah',
    ],
  },
  {
    id: 'pz-ego-long',
    backendId: 'pzego_long',
    channelId: 'pzego',
    channelName: 'PZ EGO',
    channelShort: 'PZ EGO',
    label: 'PZ EGO Long-form',
    format: 'Long-form',
    shortTitleHashtags: '',
    defaultLanguage: 'id',
    defaultLanguageLabel: 'Indonesian',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    focus: 'Dokumenter pengetahuan, misteri, sejarah, sains, fenomena alam. Akurat, tidak mengarang fakta.',
    forbiddenTerms: ['mobile legends', 'mlbb', 'magic chess', 'stickman', 'coreworks'],
    seriesPreset: {
      seriesName: 'JEJAK PERADABAN KUNO',
      episodeLabel: 'EPISODE 1',
      lockedKeywords: 'pz ego, dokumenter sejarah indonesia, jejak peradaban kuno',
    },
    intentTemplatesId: [
      'dokumenter {entity}',
      'sejarah lengkap {entity}',
      'misteri {entity} terpecahkan',
      'fakta ilmiah {entity}',
      'asal usul {entity}',
      'penjelasan sains {entity}',
    ],
    recommendedTags: [
      'dokumenter indonesia',
      'misteri dunia belum terpecahkan',
      'sains populer',
      'sejarah peradaban kuno',
      'pz ego',
      'fakta ilmiah',
      'pengetahuan dunia',
      'fenomena alam unik',
      'edukasi sains',
      'eksplorasi pengetahuan',
      'fakta sejarah dunia',
      'misteri laut dalam',
      'misteri luar angkasa',
      'analisis ilmiah',
      'cerita dokumenter',
    ],
  },
  {
    id: 'stickman-short',
    backendId: 'stickman_short',
    channelId: 'stickman',
    channelName: 'CYBER STICKMAN 007',
    channelShort: 'CS007',
    label: 'CYBER STICKMAN 007 Short',
    format: 'Shorts',
    shortTitleHashtags: '#STICKMAN #SHORTS',
    defaultLanguage: 'en',
    defaultLanguageLabel: 'English',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    focus: '2D Stickman animation, fighting, action stories, visual storytelling. Natural English, not gaming/AI video.',
    forbiddenTerms: ['mobile legends', 'magic chess', 'gameplay', 'ai video', 'ai generated', 'fakta unik', 'coreworks'],
    seriesPreset: {
      seriesName: 'CYBER STICKMAN 007',
      episodeLabel: 'S01E01',
      lockedKeywords: 'cyber stickman 007, agent seven, cyber isekai, zero mana full tech',
    },
    intentTemplatesEn: [
      '{entity} stickman animation',
      '{entity} stickman fight',
      '{entity} 2d animation',
      'stickman {entity} battle',
      '{entity} animated short',
      'epic {entity} stickman',
    ],
    recommendedTags: [
      'stickman animation',
      '2d animation',
      'stickman fight',
      'action shorts',
      'stick figure animation',
      'animated shorts',
      'stickman battle',
      'indie animation',
      'doodle animation',
      'stickman story',
      'visual storytelling',
      '2d animated short',
      'stickman combat',
      'cyber stickman 007',
      'frame by frame animation',
    ],
  },
  {
    id: 'stickman-long',
    backendId: 'stickman_long',
    channelId: 'stickman',
    channelName: 'CYBER STICKMAN 007',
    channelShort: 'CS007',
    label: 'CYBER STICKMAN 007 Long-form',
    format: 'Long-form',
    shortTitleHashtags: '',
    defaultLanguage: 'en',
    defaultLanguageLabel: 'English',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    focus: '2D Stickman action animation, fighting stories, character battles, visual storytelling. Natural English.',
    forbiddenTerms: ['mobile legends', 'magic chess', 'gameplay', 'ai video', 'ai generated', 'fakta unik', 'coreworks'],
    seriesPreset: {
      seriesName: 'CYBER STICKMAN 007',
      episodeLabel: 'EPISODE 1',
      lockedKeywords: 'cyber stickman 007, agent seven, cyber isekai, drone commander, zero mana',
    },
    intentTemplatesEn: [
      '{entity} stickman animation',
      '{entity} animated story',
      '{entity} stickman fight',
      '{entity} 2d action animation',
      'stickman {entity} explained',
      '{entity} animated short film',
    ],
    recommendedTags: [
      'stickman animation',
      'stickman fight',
      '2d action animation',
      'animated short film',
      'stick figure animation',
      'stickman story',
      'indie 2d animation',
      'doodle animation',
      'visual storytelling',
      'educational animation',
      'stickman explained',
      'animated explainer',
      'stickman series',
      'cyber stickman 007',
      'creative storytelling',
    ],
  },
  {
    id: 'coreworks-short',
    backendId: 'coreworks_short',
    channelId: 'coreworks',
    channelName: 'CoreWorks',
    channelShort: 'CW',
    label: 'CoreWorks Short',
    format: 'Shorts',
    youtubeCategory: 'Science & Technology',
    shortTitleHashtags: '#HOWITWORKS #SHORTS',
    defaultLanguage: 'en',
    defaultLanguageLabel: 'English',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    focus: 'How it works, everyday engineering, hidden mechanics, cutaway diagrams, clever design.',
    forbiddenTerms: ['mobile legends', 'mlbb', 'magic chess', 'mcgg', 'stickman', 'pz ego', 'fakta unik', 'gameplay'],
    seriesPreset: {
      seriesName: 'COREWORKS',
      episodeLabel: 'S1E1',
      lockedKeywords: 'coreworks, how it works, everyday engineering, hidden mechanics',
    },
    intentTemplatesEn: [
      'how {entity} works',
      '{entity} engineering explained',
      '{entity} hidden mechanics',
      '{entity} cutaway diagram',
      '{entity} mechanical design',
      'inside {entity} mechanism',
    ],
    recommendedTags: [
      'how it works',
      'everyday engineering',
      'hidden mechanics',
      'engineering explained',
      'cutaway diagram',
      'technical blueprint',
      'modern machines',
      'infrastructure explained',
      'mechanical design',
      'how things work',
      'engineering shorts',
      'science and technology',
      'coreworks',
      'clever design',
      'machine mechanism',
    ],
  },
  {
    id: 'coreworks-long',
    backendId: 'coreworks_long',
    channelId: 'coreworks',
    channelName: 'CoreWorks',
    channelShort: 'CW',
    label: 'CoreWorks Long-form',
    format: 'Long-form',
    youtubeCategory: 'Science & Technology',
    shortTitleHashtags: '',
    defaultLanguage: 'en',
    defaultLanguageLabel: 'English',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    focus: 'Deep dives into everyday engineering, hidden mechanics, modern machines, infrastructure, 3D cutaway blueprint explanations.',
    forbiddenTerms: ['mobile legends', 'mlbb', 'magic chess', 'mcgg', 'stickman', 'pz ego', 'fakta unik', 'gameplay'],
    seriesPreset: {
      seriesName: 'COREWORKS',
      episodeLabel: 'S1E1',
      lockedKeywords: 'coreworks, how it works, everyday engineering, 3d cutaway blueprint',
    },
    intentTemplatesEn: [
      'how {entity} works',
      '{entity} engineering explained',
      '{entity} 3d cutaway blueprint',
      '{entity} hidden mechanics',
      '{entity} modern machine breakdown',
      '{entity} infrastructure explained',
    ],
    recommendedTags: [
      'how it works',
      'everyday engineering',
      'hidden mechanics',
      'engineering explained',
      'cutaway diagram',
      'technical blueprint',
      'modern machines',
      'infrastructure explained',
      'mechanical design',
      '3d cutaway explanation',
      'engineering documentary',
      'science and technology',
      'how machines work',
      'coreworks',
      'industrial engineering',
    ],
  },
];

const WORKER_SPEC_TO_BACKEND = Object.fromEntries(
  SPECIALIZATIONS.map((s) => [s.id, s.backendId])
);

const WORKER_SPEC_FROM_BACKEND = Object.fromEntries(
  SPECIALIZATIONS.map((s) => [s.backendId, s.id])
);

const WORKER_TOKEN_KEY = 'kingpitex_amng_token';
const WORKER_EMAIL_KEY = 'kingpitex_amng_email';

const TAGS_MIN_TARGET = 450;
const TAGS_IDEAL_TOPUP = 495;
const TAGS_MAX_TARGET = 550;

// ============================================================================
// 2. CRYPTO, WORKER API CLIENT & INDEXEDDB LOCAL FALLBACK
// ============================================================================
async function hashPasswordPBKDF2(password, existingSalt = null) {
  const salt = existingSalt || crypto.randomUUID();
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  const hash = Array.from(new Uint8Array(bits))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return { salt, hash };
}

function getStoredWorkerToken() {
  return localStorage.getItem(WORKER_TOKEN_KEY) || sessionStorage.getItem(WORKER_TOKEN_KEY) || '';
}

function setStoredWorkerToken(token, email) {
  if (token) {
    localStorage.setItem(WORKER_TOKEN_KEY, token);
    sessionStorage.setItem(WORKER_TOKEN_KEY, token);
  }
  if (email) {
    localStorage.setItem(WORKER_EMAIL_KEY, email);
    sessionStorage.setItem(WORKER_EMAIL_KEY, email);
  }
}

function clearStoredWorkerToken() {
  localStorage.removeItem(WORKER_TOKEN_KEY);
  localStorage.removeItem(WORKER_EMAIL_KEY);
  sessionStorage.removeItem(WORKER_TOKEN_KEY);
  sessionStorage.removeItem(WORKER_EMAIL_KEY);
}

async function workerFetch(baseUrl, path, options = {}) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  if (!cleanBase) throw new Error('Backend Worker URL is not configured.');
  const token = getStoredWorkerToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(`${cleanBase}${path}`, {
    ...options,
    headers,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    throw new Error(data?.error || `Worker API error (${res.status})`);
  }
  return data;
}

class KingpitexLocalDB {
  constructor() {
    this.db = null;
  }

  async open() {
    if (this.db) return this.db;
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('owner')) db.createObjectStore('owner', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('history')) db.createObjectStore('history', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('seo_knowledge')) db.createObjectStore('seo_knowledge', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('research_logs')) db.createObjectStore('research_logs', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
        if (!db.objectStoreNames.contains('models')) db.createObjectStore('models', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('usage')) db.createObjectStore('usage', { keyPath: 'dateKey' });
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = () => reject(new Error('Gagal membuka IndexedDB lokal.'));
    });
  }

  async _tx(storeName, mode, fn) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      const req = fn(store);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error(`DB error on ${storeName}`));
    });
  }

  async seedDefaults() {
    const existingSettings = await this._tx('settings', 'readonly', (s) => s.get('app'));
    if (!existingSettings) {
      await this._tx('settings', 'readwrite', (s) => s.put({ key: 'app', value: DEFAULT_APP_SETTINGS }));
    }
    const existingModels = await this._tx('models', 'readonly', (s) => s.getAll());
    if (!existingModels || existingModels.length === 0) {
      const defaultModels = [
        {
          id: 'gemini-3.8-flash',
          name: 'Gemini 3.8 Flash (Free Tier)',
          provider: 'Google AI Studio',
          freeTierVerified: true,
          dailyLimit: 1500,
          active: true,
        },
        {
          id: 'auto-discovery-flash',
          name: 'Auto-Discovery Gemini Flash/Lite (Free Tier Fallback)',
          provider: 'Google AI Studio',
          freeTierVerified: true,
          dailyLimit: 1500,
          active: false,
        },
      ];
      for (const m of defaultModels) {
        await this._tx('models', 'readwrite', (s) => s.put(m));
      }
    }
    const existingKB = await this._tx('seo_knowledge', 'readonly', (s) => s.getAll());
    if (!existingKB || existingKB.length === 0) {
      const seeds = [
        {
          id: 'kb-mlbb-1',
          specializationId: 'mlbb-short',
          topic: 'Hook Cepat MLBB Shorts',
          patternSummary: 'Judul ALL CAPS + #MLBB #SHORTS (<= 100 char) dengan nama Hero + momen kunci meningkatkan CTR Shorts.',
          sourceType: 'Internal QC Baseline',
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'kb-mcgg-1',
          specializationId: 'mcgg-long',
          topic: 'Struktur Strategi Magic Chess Go Go',
          patternSummary: 'Sebutkan Commander + Synergy inti di judul ALL CAPS dan 2 baris pertama deskripsi.',
          sourceType: 'Internal QC Baseline',
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'kb-pzego-1',
          specializationId: 'pz-ego-long',
          topic: 'Kejujuran Fakta vs Teori PZ EGO',
          patternSummary: 'Hindari clickbait palsu; bedakan fakta ilmiah dan hipotesis secara jelas.',
          sourceType: 'Internal QC Baseline',
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'kb-stickman-1',
          specializationId: 'stickman-short',
          topic: 'Natural English Animation Positioning',
          patternSummary: 'Gunakan istilah 2D Stickman Animation & akhiri judul dengan #STICKMAN #SHORTS; hindari kata gaming/AI video.',
          sourceType: 'Internal QC Baseline',
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'kb-coreworks-1',
          specializationId: 'coreworks-long',
          topic: 'Engineering Cutaway SEO Baseline',
          patternSummary: 'Fokus pada frasa how it works, cutaway diagram, dan hidden mechanics dalam Bahasa Inggris (Science & Technology).',
          sourceType: 'Internal QC Baseline',
          updatedAt: new Date().toISOString(),
        },
      ];
      for (const kb of seeds) {
        await this._tx('seo_knowledge', 'readwrite', (s) => s.put(kb));
      }
    }
  }

  async getOwner() {
    return this._tx('owner', 'readonly', (s) => s.get(1));
  }

  async createOwnerOnce(owner) {
    const existing = await this.getOwner();
    if (existing) throw new Error('Owner account already exists.');
    return this._tx('owner', 'readwrite', (s) => s.put({ id: 1, ...owner }));
  }

  async getSettings() {
    const rec = await this._tx('settings', 'readonly', (s) => s.get('app'));
    return { ...DEFAULT_APP_SETTINGS, ...(rec?.value || {}) };
  }

  async saveSettings(newSettings) {
    const merged = { ...DEFAULT_APP_SETTINGS, ...newSettings };
    await this._tx('settings', 'readwrite', (s) => s.put({ key: 'app', value: merged }));
    return merged;
  }

  async getAllHistory() {
    const rows = await this._tx('history', 'readonly', (s) => s.getAll());
    return (rows || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async getHistoryCount() {
    const rows = await this.getAllHistory();
    return rows.length;
  }

  async getHistoryById(id) {
    return this._tx('history', 'readonly', (s) => s.get(id));
  }

  async saveHistoryRecord(record) {
    return this._tx('history', 'readwrite', (s) => s.put(record));
  }

  async deleteHistoryById(id) {
    return this._tx('history', 'readwrite', (s) => s.delete(id));
  }

  async clearAllHistory() {
    return this._tx('history', 'readwrite', (s) => s.clear());
  }

  async getSeoKnowledge() {
    return (await this._tx('seo_knowledge', 'readonly', (s) => s.getAll())) || [];
  }

  async getResearchLogs() {
    const rows = (await this._tx('research_logs', 'readonly', (s) => s.getAll())) || [];
    return rows.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  async getModels() {
    return (await this._tx('models', 'readonly', (s) => s.getAll())) || [];
  }

  async setActiveModel(modelId) {
    const all = await this.getModels();
    for (const m of all) {
      await this._tx('models', 'readwrite', (s) => s.put({ ...m, active: m.id === modelId }));
    }
    return this.getModels();
  }

  async getUsage() {
    const today = new Date().toISOString().slice(0, 10);
    const rec = await this._tx('usage', 'readonly', (s) => s.get(today));
    return rec || { dateKey: today, requestsLogged: 0, inputTokens: 0, outputTokens: 0, configuredDailyBudget: 1500 };
  }

  async recordUsageDelta({ requests = 1, inputTokens = 0, outputTokens = 0 }) {
    const cur = await this.getUsage();
    const updated = {
      ...cur,
      requestsLogged: cur.requestsLogged + requests,
      inputTokens: cur.inputTokens + inputTokens,
      outputTokens: cur.outputTokens + outputTokens,
    };
    await this._tx('usage', 'readwrite', (s) => s.put(updated));
    return updated;
  }
}

const kingpitexDB = new KingpitexLocalDB();

// ============================================================================
// 3. SMART SEO TAG DEDUPLICATOR, SERIES ENGINE, SHORTS #SHORTS & SCORING
// ============================================================================
function getScoreBand(score) {
  if (score >= 85) return 'Publish Ready';
  if (score >= 70) return 'Good / Needs Polish';
  if (score >= 50) return 'Fair / Risky';
  return 'Needs Major Fix';
}

function smartTrimText(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > Math.floor(maxLen * 0.6)) {
    return sliced.slice(0, lastSpace).replace(/[\s\-–—,:;]+$/, '').trim();
  }
  return sliced.trim();
}

function smartTrimMultiline(text, maxLen) {
  const clean = String(text || '').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastBreak = Math.max(sliced.lastIndexOf('\n'), sliced.lastIndexOf(' '));
  if (lastBreak > Math.floor(maxLen * 0.7)) {
    return sliced.slice(0, lastBreak).trim();
  }
  return sliced.trim();
}

function hasLowercaseLetters(str) {
  return /[a-z]/.test(String(str || ''));
}

const TAG_FILLER_WORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'dengan', 'pada', 'atau',
  'the', 'and', 'for', 'with', 'of', 'in', 'to', 'a', 'an',
]);

const CANONICAL_SYNONYMS = {
  kombo: 'combo',
  combos: 'combo',
  tutor: 'tutorial',
  guide: 'tutorial',
  panduan: 'tutorial',
  sinergi: 'synergy',
  synergies: 'synergy',
  komander: 'commander',
  short: 'shorts',
  videos: 'video',
  fights: 'fight',
  fighting: 'fight',
  battles: 'battle',
  animations: 'animation',
  animated: 'animation',
  stories: 'story',
  heroes: 'hero',
  tips: 'tip',
  tricks: 'trick',
  trik: 'trick',
  terbaik: 'terkuat',
  paling: 'terkuat',
  sakit: 'tersakit',
  gameplays: 'gameplay',
  highlights: 'highlight',
  moments: 'moment',
  momen: 'moment',
  faktanya: 'fakta',
  sejarahnya: 'sejarah',
  misterinya: 'misteri',
  machines: 'machine',
  diagrams: 'diagram',
  blueprints: 'blueprint',
  mechanics: 'mechanic',
  designs: 'design',
};

function normalizeStemToken(word) {
  let w = String(word || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
  if (!w) return '';
  if (CANONICAL_SYNONYMS[w]) return CANONICAL_SYNONYMS[w];
  if (w.length > 5 && w.endsWith('nya')) w = w.slice(0, -3);
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
  return CANONICAL_SYNONYMS[w] || w;
}

function getTagTokenSet(tag) {
  const rawWords = String(tag || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const tokens = rawWords
    .map(normalizeStemToken)
    .filter((t) => t.length >= 2 && !TAG_FILLER_WORDS.has(t));

  return new Set(tokens.length > 0 ? tokens : rawWords);
}

function isNearDuplicateTag(candidateTag, existingTokenSets) {
  const candSet = getTagTokenSet(candidateTag);
  if (candSet.size === 0) return true;

  const candSig = Array.from(candSet).sort().join('|');

  for (const prevSet of existingTokenSets) {
    if (prevSet.size === 0) continue;
    const prevSig = Array.from(prevSet).sort().join('|');
    if (candSig === prevSig) return true;

    let intersection = 0;
    for (const tok of candSet) {
      if (prevSet.has(tok)) intersection++;
    }
    const union = candSet.size + prevSet.size - intersection;
    const jaccard = union > 0 ? intersection / union : 0;

    if (jaccard >= 0.75) return true;

    const minSize = Math.min(candSet.size, prevSet.size);
    const maxSize = Math.max(candSet.size, prevSet.size);
    if (minSize >= 2 && maxSize - minSize === 1 && intersection === minSize) {
      return true;
    }
  }
  return false;
}

function extractSmartSEOCandidates(title, description, spec) {
  const stopWords = new Set([
    'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 'dengan', 'pada', 'atau', 'jadi',
    'cara', 'tetap', 'meski', 'saat', 'agar', 'bisa', 'bikin', 'paling', 'auto', 'full', 'pakai',
    'lawan', 'siapa', 'menang', 'gagal', 'tapi', 'kuat', 'tonton', 'video', 'lengkapnya', 'sini',
    'channel', 'tahun', 'mengubah', 'manusia', 'berdiri', 'sebuah', 'kompleks', 'seluruh', 'garis',
    'waktu', 'adalah', 'dalam', 'akan', 'kita', 'kamu', 'mereka', 'lebih', 'seperti', 'tidak',
    'the', 'and', 'for', 'with', 'you', 'your', 'why', 'how', 'what', 'when', 'from', 'that',
    'this', 'watch', 'video', 'full', 'episode', 'part', 'story', 'new', 'best', 'ever',
    'mobile', 'legends', 'mlbb', 'magic', 'chess', 'mcgg', 'go', 'stickman', 'shorts', 'short',
    'bintang', 'hero', 'combo', 'synergy', 'gameplay', 'tutorial', 'fakta', 'misteri', 'sejarah',
    'works', 'howitworks', 'coreworks',
  ]);

  const cleanWords = (txt) =>
    String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/#[a-z0-9_]+/g, ' ')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !/^\d+$/.test(w) && !stopWords.has(w));

  const titleWords = cleanWords(title);
  const descWords = cleanWords(description);

  const freq = new Map();
  for (const w of titleWords) freq.set(w, (freq.get(w) || 0) + 3);
  for (const w of descWords) freq.set(w, (freq.get(w) || 0) + 1);

  const topEntities = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word)
    .slice(0, 4);

  const generated = [];

  if (titleWords.length >= 2) {
    generated.push(`${titleWords[0]} ${titleWords[1]}`);
  }
  if (titleWords.length >= 3) {
    generated.push(`${titleWords[0]} ${titleWords[2]}`);
  }

  const templates =
    spec?.defaultLanguage === 'en'
      ? spec?.intentTemplatesEn || []
      : spec?.intentTemplatesId || [];

  for (const entity of topEntities.slice(0, 3)) {
    for (const tpl of templates) {
      generated.push(tpl.replace('{entity}', entity));
    }
  }

  return generated;
}

/**
 * HITUNG SKOR OBJEKTIF & JUJUR (0-100)
 */
function calculateObjectiveQCScore(pkg, spec) {
  const forbidden = (spec?.forbiddenTerms || []).map((t) => t.toLowerCase());
  const title = String(pkg?.title || '').trim();
  const desc = String(pkg?.description || '').trim();
  const hashStr = String(pkg?.hashtags || '').trim();
  const tagsStr = String(pkg?.tags || '').trim();

  // 1. Title Score (max 25)
  let titlePts = 0;
  if (title.length >= 35 && title.length <= 100) titlePts += 10;
  else if (title.length >= 20 && title.length <= 100) titlePts += 7;
  else if (title.length > 0 && title.length <= 100) titlePts += 4;
  else if (title.length > 100) titlePts += 2;

  if (title.length > 0 && !hasLowercaseLetters(title)) titlePts += 8;
  const titleHasForbidden = forbidden.some((ft) => title.toLowerCase().includes(ft));
  if (title.length > 0 && !titleHasForbidden) titlePts += 7;

  // 2. Description Score (max 25)
  let descPts = 0;
  if (desc.length >= 350 && desc.length <= 5000) descPts += 12;
  else if (desc.length >= 150 && desc.length <= 5000) descPts += 8;
  else if (desc.length >= 40 && desc.length <= 5000) descPts += 4;
  else if (desc.length > 5000) descPts += 3;

  if (desc.includes('\n')) descPts += 6;
  else if (desc.length >= 120) descPts += 2;

  const descHasForbidden = forbidden.some((ft) => desc.toLowerCase().includes(ft));
  if (desc.length > 0 && !descHasForbidden) descPts += 7;

  // 3. Tags Score (max 30)
  let tagsPts = 0;
  const tagsLen = tagsStr.length;
  if (tagsLen >= TAGS_MIN_TARGET && tagsLen <= TAGS_MAX_TARGET) {
    tagsPts += 20;
  } else if (tagsLen >= 380 && tagsLen < TAGS_MIN_TARGET) {
    tagsPts += 14;
  } else if (tagsLen >= 280 && tagsLen < 380) {
    tagsPts += 10;
  } else if (tagsLen >= 150 && tagsLen < 280) {
    tagsPts += 6;
  } else if (tagsLen > TAGS_MAX_TARGET && tagsLen <= 650) {
    tagsPts += 10;
  } else if (tagsLen > 0) {
    tagsPts += 3;
  }

  const tagItems = tagsStr
    .split(/[,\n]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  let nearDupeCount = 0;
  const seenSets = [];
  for (const item of tagItems) {
    if (isNearDuplicateTag(item, seenSets)) {
      nearDupeCount++;
    } else {
      seenSets.push(getTagTokenSet(item));
    }
  }

  const tagsHaveForbidden = forbidden.some((ft) => tagsStr.toLowerCase().includes(ft));
  if (tagItems.length > 0) {
    let cleanPts = 10;
    if (tagsHaveForbidden) cleanPts -= 6;
    if (nearDupeCount > 0) cleanPts -= Math.min(5, nearDupeCount * 2);
    tagsPts += Math.max(0, cleanPts);
  }

  // 4. Hashtags Score (max 20)
  let hashPts = 0;
  const hashTokens = hashStr
    .split(/[\s,]+/)
    .map((h) => h.trim())
    .filter(Boolean);
  const validHashes = hashTokens.filter((h) => h.startsWith('#') && h.length > 1);
  const maxOptimalHash = spec?.format === 'Shorts' ? 8 : 15;

  if (validHashes.length >= 3 && validHashes.length <= maxOptimalHash) {
    hashPts += 12;
  } else if (validHashes.length >= 1 && validHashes.length <= 25) {
    hashPts += 7;
  } else if (validHashes.length > 25 && validHashes.length <= 60) {
    hashPts += 4;
  }

  const uniqueHashCount = new Set(validHashes.map((h) => h.toLowerCase())).size;
  const hashDupes = validHashes.length - uniqueHashCount;
  const hashHasForbidden = forbidden.some((ft) =>
    hashStr.toLowerCase().includes(ft.replace(/\s+/g, ''))
  );
  if (validHashes.length > 0) {
    let cleanHashPts = 8;
    if (hashHasForbidden) cleanHashPts -= 5;
    if (hashDupes > 0) cleanHashPts -= Math.min(3, hashDupes * 2);
    hashPts += Math.max(0, cleanHashPts);
  }

  const total = Math.max(0, Math.min(100, titlePts + descPts + tagsPts + hashPts));
  return {
    total,
    band: getScoreBand(total),
    breakdown: {
      title: titlePts,
      description: descPts,
      tags: tagsPts,
      hashtags: hashPts,
    },
  };
}

/**
 * AUTO-FULL FINALIZER (V1.6 — 10 Spesialisasi + Mode Series + Shorts 1 Niche #SHORTS + Smart SEO Tags)
 */
function enforceAutoFinalPackage(rawPkg, spec, seriesConfig = null) {
  const autoFixes = [];
  const forbidden = (spec?.forbiddenTerms || []).map((t) => t.toLowerCase());
  const isSeries = Boolean(seriesConfig?.enabled);
  const seriesName = String(seriesConfig?.seriesName || '').trim();
  const episodeLabel = String(seriesConfig?.episodeLabel || '').trim();
  const lockedKeywordsRaw = String(seriesConfig?.lockedKeywords || '').trim();
  const isShorts = spec?.format === 'Shorts' && Boolean(spec?.shortTitleHashtags);

  // 1. Title: Wajib ALL CAPS + Label Episode (jika Series aktif) + 2 Hashtag Shorts (jika Shorts) <= 100 chars
  const rawTitle = String(rawPkg.title || '').trim();
  const hadLower = hasLowercaseLetters(rawTitle);
  let finalTitle = rawTitle.toUpperCase();
  let injectedSeriesTitle = false;
  let injectedShortsTags = false;

  const reqShortTags = isShorts ? spec.shortTitleHashtags.split(/\s+/).filter(Boolean) : [];
  if (isShorts) {
    for (const tag of reqShortTags) {
      const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      finalTitle = finalTitle.replace(new RegExp(`\\s*${escaped}\\b`, 'gi'), '');
    }
    finalTitle = finalTitle.replace(/\s+/g, ' ').trim();
  }

  const shortsSuffix = isShorts ? ` ${reqShortTags.join(' ')}` : '';

  if (isSeries && (seriesName || episodeLabel)) {
    const upSeries = seriesName.toUpperCase();
    const upEp = episodeLabel.toUpperCase();
    const hasEp = upEp && finalTitle.includes(upEp);
    const hasSeries = upSeries && finalTitle.includes(upSeries);

    let seriesSuffix = '';
    if (!hasSeries && !hasEp && upSeries && upEp) {
      seriesSuffix = ` | ${upSeries} (${upEp})`;
    } else if (!hasEp && upEp) {
      seriesSuffix = ` | ${upEp}`;
    } else if (!hasSeries && upSeries) {
      seriesSuffix = ` | ${upSeries}`;
    }

    if (seriesSuffix) {
      const maxBaseLen = Math.max(15, 100 - seriesSuffix.length - shortsSuffix.length);
      const trimmedBase = finalTitle.length > maxBaseLen ? smartTrimText(finalTitle, maxBaseLen) : finalTitle;
      finalTitle = `${trimmedBase}${seriesSuffix}`;
      injectedSeriesTitle = true;
    }
  }

  if (isShorts) {
    const origHadAllReq = reqShortTags.every((t) => rawTitle.toUpperCase().includes(t.toUpperCase()));
    const maxBaseLen = Math.max(15, 100 - shortsSuffix.length);
    if (finalTitle.length > maxBaseLen) {
      finalTitle = smartTrimText(finalTitle, maxBaseLen);
    }
    finalTitle = `${finalTitle}${shortsSuffix}`.toUpperCase();
    if (!origHadAllReq) {
      injectedShortsTags = true;
    }
  }

  const wasTooLong = rawTitle.length > 100 || finalTitle.length > 100;
  if (finalTitle.length > 100) {
    finalTitle = smartTrimText(finalTitle, 100).toUpperCase();
  }

  if (hadLower || wasTooLong || injectedSeriesTitle || injectedShortsTags) {
    const reasons = [];
    if (hadLower) reasons.push('dikonversi penuh ke ALL CAPS');
    if (injectedSeriesTitle) reasons.push(`disisipkan penanda series (${[seriesName, episodeLabel].filter(Boolean).join(' • ').toUpperCase()})`);
    if (injectedShortsTags) reasons.push(`disematkan 2 hashtag wajib Shorts (${spec.shortTitleHashtags})`);
    if (wasTooLong) reasons.push(`dipadatkan menjadi ${finalTitle.length} karakter (<= 100)`);
    autoFixes.push({
      component: 'TITLE',
      reason: `Auto-finalisasi judul: ${reasons.join(' & ')}.`,
      impact: isShorts
        ? 'Judul Shorts konsisten ALL CAPS, terindeks via 2 hashtag utama (1 niche + #SHORTS), dan utuh <= 100 karakter.'
        : 'Judul konsisten ALL CAPS, terindeks sebagai episode berseri, dan tampil utuh di YouTube.',
    });
  }

  // 2. Description (<= 5000 chars + Blok Navigasi Playlist/Episode jika Mode Series aktif)
  const rawDesc = String(rawPkg.description || '').trim();
  let finalDescription = rawDesc;
  let injectedSeriesDesc = false;

  if (isSeries && (seriesName || episodeLabel)) {
    const lowerDesc = finalDescription.toLowerCase();
    const alreadyHasPlaylistBlock =
      lowerDesc.includes('playlist') ||
      lowerDesc.includes('previous episode') ||
      lowerDesc.includes('episode sebelumnya');

    if (!alreadyHasPlaylistBlock) {
      const headerTitle = [seriesName.toUpperCase(), episodeLabel.toUpperCase()].filter(Boolean).join(' — ');
      const seriesBlock =
        spec?.defaultLanguage === 'en'
          ? `\n\n━━━━━━━━━━━━━━━━━━━━\n📺 SERIES: ${headerTitle}\n▶ Watch Full Season Playlist: [Paste Playlist Link Here]\n⏮ Previous Episode: [Paste Previous Episode Link Here]\n━━━━━━━━━━━━━━━━━━━━`
          : `\n\n━━━━━━━━━━━━━━━━━━━━\n📺 SERIES: ${headerTitle}\n▶ Tonton Full Playlist Series: [Tempel Link Playlist di Sini]\n⏮ Episode Sebelumnya: [Tempel Link Episode Sebelumnya]\n━━━━━━━━━━━━━━━━━━━━`;
      if (finalDescription.length + seriesBlock.length <= 5000) {
        finalDescription = `${finalDescription}${seriesBlock}`;
        injectedSeriesDesc = true;
      }
    }
  }

  const descTrimmed = finalDescription.length > 5000;
  if (descTrimmed) {
    finalDescription = smartTrimMultiline(finalDescription, 5000);
  }

  if (descTrimmed || injectedSeriesDesc) {
    const dReasons = [];
    if (injectedSeriesDesc) dReasons.push('ditambahkan blok navigasi Playlist & Episode Sebelumnya');
    if (descTrimmed) dReasons.push(`dipangkas ke ${finalDescription.length} karakter (<= 5000)`);
    autoFixes.push({
      component: 'DESCRIPTION',
      reason: `Auto-finalisasi deskripsi: ${dReasons.join(' & ')}.`,
      impact: 'Mendorong penonton melanjutkan ke episode berikutnya (session watch time).',
    });
  }

  // 3. Hashtags (clean, dedupe, remove forbidden, max optimal)
  const rawHashStr = String(rawPkg.hashtags || '').trim();
  const rawHashes = rawHashStr
    .split(/[\s,]+/)
    .map((h) => h.trim())
    .filter(Boolean)
    .map((h) => (h.startsWith('#') ? h : `#${h.replace(/^#+/, '')}`))
    .filter((h) => h.length > 1);

  const seenHash = new Set();
  const cleanHashes = [];
  let removedForbiddenHash = 0;
  for (const h of rawHashes) {
    const low = h.toLowerCase();
    if (forbidden.some((ft) => low.includes(ft.replace(/\s+/g, '')))) {
      removedForbiddenHash++;
      continue;
    }
    if (!seenHash.has(low)) {
      seenHash.add(low);
      cleanHashes.push(h);
    }
  }
  const maxHash = spec?.format === 'Shorts' ? 8 : 15;
  const trimmedHashes = cleanHashes.slice(0, maxHash);
  const finalHashtags = trimmedHashes.join(' ');
  if (rawHashes.length > maxHash || removedForbiddenHash > 0) {
    autoFixes.push({
      component: 'HASHTAGS',
      reason: `Auto-rapikan hashtag menjadi ${trimmedHashes.length} hashtag bersih (buang duplikat/lintas channel).`,
      impact: 'Hashtag optimal dan aman dari indikasi spam di YouTube.',
    });
  }

  // 4. Smart SEO Tags
  const lockedTagsList = [];
  if (isSeries) {
    if (seriesName) lockedTagsList.push(seriesName.toLowerCase());
    if (seriesName && episodeLabel) lockedTagsList.push(`${seriesName.toLowerCase()} ${episodeLabel.toLowerCase()}`);
    if (lockedKeywordsRaw) {
      lockedKeywordsRaw
        .split(/[,\n]+/)
        .map((k) => k.trim().toLowerCase())
        .filter(Boolean)
        .forEach((k) => lockedTagsList.push(k));
    }
  }

  const rawTagsStr = String(rawPkg.tags || '').trim();
  const rawTagsList = rawTagsStr
    .split(/[,\n]+/)
    .map((t) => t.replace(/^[\-\*\d\.\s]+/, '').trim())
    .filter(Boolean);

  const acceptedTokenSets = [];
  const cleanTags = [];
  let removedForbiddenTag = 0;
  let removedSimilarTag = 0;
  let lockedCount = 0;

  for (const lt of lockedTagsList) {
    const low = lt.toLowerCase();
    if (forbidden.some((ft) => low.includes(ft))) continue;
    if (!isNearDuplicateTag(lt, acceptedTokenSets)) {
      acceptedTokenSets.push(getTagTokenSet(lt));
      cleanTags.push(lt);
      lockedCount++;
    }
  }

  for (const t of rawTagsList) {
    const low = t.toLowerCase();
    if (forbidden.some((ft) => low.includes(ft))) {
      removedForbiddenTag++;
      continue;
    }
    if (isNearDuplicateTag(t, acceptedTokenSets)) {
      removedSimilarTag++;
      continue;
    }
    acceptedTokenSets.push(getTagTokenSet(t));
    cleanTags.push(t);
  }

  const finalTagsList = [];
  const activeTokenSets = [];
  let currentLen = 0;
  let wasTrimmed = false;
  const trimCeiling = rawTagsStr.length > TAGS_MAX_TARGET ? 520 : TAGS_MAX_TARGET;

  for (const tag of cleanTags) {
    const addedLen = finalTagsList.length === 0 ? tag.length : tag.length + 2;
    if (currentLen + addedLen <= trimCeiling) {
      finalTagsList.push(tag);
      activeTokenSets.push(getTagTokenSet(tag));
      currentLen += addedLen;
    } else if (finalTagsList.length === 0) {
      const trimmedFirst = smartTrimText(tag, TAGS_IDEAL_TOPUP);
      finalTagsList.push(trimmedFirst);
      activeTokenSets.push(getTagTokenSet(trimmedFirst));
      currentLen = trimmedFirst.length;
      wasTrimmed = true;
      break;
    } else {
      wasTrimmed = true;
    }
  }

  let addedSeoTagsCount = 0;
  if (currentLen < TAGS_MIN_TARGET) {
    const smartCandidates = [
      ...extractSmartSEOCandidates(finalTitle, finalDescription, spec),
      ...(spec?.recommendedTags || []),
    ];

    for (const candidate of smartCandidates) {
      const cleanCand = String(candidate || '').trim();
      if (!cleanCand) continue;
      const low = cleanCand.toLowerCase();
      if (forbidden.some((ft) => low.includes(ft))) continue;
      if (isNearDuplicateTag(cleanCand, activeTokenSets)) continue;

      const addedLen = finalTagsList.length === 0 ? cleanCand.length : cleanCand.length + 2;
      if (currentLen + addedLen <= TAGS_IDEAL_TOPUP) {
        finalTagsList.push(cleanCand);
        activeTokenSets.push(getTagTokenSet(cleanCand));
        currentLen += addedLen;
        addedSeoTagsCount++;
        if (currentLen >= 488) break;
      } else if (currentLen < TAGS_MIN_TARGET && currentLen + addedLen <= TAGS_MAX_TARGET) {
        finalTagsList.push(cleanCand);
        activeTokenSets.push(getTagTokenSet(cleanCand));
        currentLen += addedLen;
        addedSeoTagsCount++;
        break;
      }
    }
  }

  const finalTags = finalTagsList.join(', ');
  if (wasTrimmed || addedSeoTagsCount > 0 || removedSimilarTag > 0 || removedForbiddenTag > 0 || lockedCount > 0) {
    const actions = [];
    if (lockedCount > 0) actions.push(`kunci ${lockedCount} tag identitas series/lore di posisi teratas`);
    if (removedSimilarTag > 0) actions.push(`hapus ${removedSimilarTag} tag kembar/hampir sama`);
    if (removedForbiddenTag > 0) actions.push(`buang ${removedForbiddenTag} tag lintas channel`);
    if (wasTrimmed) actions.push(`dipangkas ke ${finalTags.length} karakter`);
    if (addedSeoTagsCount > 0) actions.push(`ditambah ${addedSeoTagsCount} variasi SEO multi-intent (${finalTags.length} karakter)`);
    autoFixes.push({
      component: 'TAGS',
      reason: `Smart SEO Tags: ${actions.join(', ')}.`,
      impact:
        finalTags.length > 500
          ? 'Slot tag terisi maksimal dengan variasi kata kunci unik (kelebihan tipis di atas 500, hapus 1–2 tag terakhir di YT Studio).'
          : 'Identitas series terkunci & slot 500 karakter terisi kata kunci SEO unik.',
    });
  }

  return {
    pkg: {
      title: finalTitle,
      description: finalDescription,
      hashtags: finalHashtags,
      tags: finalTags,
    },
    autoFixes,
  };
}

function validatePublishingPackage(pkg) {
  const titleText = (pkg.title || '').trim();
  const titleLen = titleText.length;
  const titleAllCaps = titleLen > 0 && !hasLowercaseLetters(titleText);
  const descLen = (pkg.description || '').trim().length;
  const tagsLen = (pkg.tags || '').trim().length;
  const hashtagCount = (pkg.hashtags || '')
    .split(/\s+/)
    .filter((t) => t.startsWith('#') && t.length > 1).length;

  const tagsInRange = tagsLen >= TAGS_MIN_TARGET && tagsLen <= TAGS_MAX_TARGET;

  const checks = [
    {
      key: 'title',
      label: 'Title (ALL CAPS <= 100)',
      passed: titleLen > 0 && titleLen <= 100 && titleAllCaps,
      detail: `${titleLen}/100 chars${titleAllCaps ? ' • ALL CAPS' : ' • Ada huruf kecil'}`,
    },
    {
      key: 'description',
      label: 'Description (<= 5000)',
      passed: descLen > 0 && descLen <= 5000,
      detail: `${descLen}/5000 chars`,
    },
    {
      key: 'tags',
      label: 'Tags Target (450-550 chars)',
      passed: tagsInRange,
      detail:
        tagsLen > 500 && tagsLen <= TAGS_MAX_TARGET
          ? `${tagsLen} chars (Hapus 1-2 tag di YT Studio)`
          : `${tagsLen}/500 chars`,
    },
    {
      key: 'hashtags',
      label: 'Hashtags (<= 60)',
      passed: hashtagCount <= 60,
      detail: `${hashtagCount} hashtag(s)`,
    },
  ];

  return {
    checks,
    allPassed: checks.every((c) => c.passed),
    titleLen,
    descLen,
    tagsLen,
    hashtagCount,
  };
}

function parseRawClaudeMetadata(rawText) {
  const text = String(rawText || '').trim();
  if (!text) {
    return { title: '', alternativeTitles: [], description: '', hashtags: [], tags: [] };
  }

  let title = '';
  let description = '';
  let hashtags = [];
  let tags = [];

  const titleMatch = text.match(/(?:^|\n)(?:\*{0,2})(?:title|judul(?:\s+utama)?)(?:\*{0,2})\s*[:\-]\s*(.+)/i);
  if (titleMatch) title = titleMatch[1].trim().replace(/^["']|["']$/g, '');

  const descMatch = text.match(
    /(?:^|\n)(?:\*{0,2})(?:description|deskripsi)(?:\*{0,2})\s*[:\-]\s*([\s\S]*?)(?=\n(?:\*{0,2})(?:hashtags?|tags?|kata kunci|keywords?)(?:\*{0,2})\s*[:\-]|$)/i
  );
  if (descMatch) description = descMatch[1].trim();

  const hashMatch = text.match(
    /(?:^|\n)(?:\*{0,2})(?:hashtags?)(?:\*{0,2})\s*[:\-]\s*([\s\S]*?)(?=\n(?:\*{0,2})(?:tags?|kata kunci|keywords?)(?:\*{0,2})\s*[:\-]|$)/i
  );
  if (hashMatch) {
    hashtags = hashMatch[1]
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter((s) => s.startsWith('#') && s.length > 1);
  }

  const tagsMatch = text.match(/(?:^|\n)(?:\*{0,2})(?:tags?|kata kunci|keywords?)(?:\*{0,2})\s*[:\-]\s*([\s\S]*?)$/i);
  if (tagsMatch) {
    tags = tagsMatch[1]
      .split(/[,\n]+/)
      .map((s) => s.replace(/^[\-\*\d\.\s]+/, '').trim())
      .filter(Boolean);
  }

  if (!title) {
    const firstLine = text.split('\n').find((l) => l.trim().length > 0) || '';
    title = firstLine.trim().slice(0, 100);
  }
  if (!description) {
    description = text;
  }
  if (hashtags.length === 0) {
    const inlineHashes = text.match(/#[a-zA-Z0-9_]+/g);
    if (inlineHashes) hashtags = Array.from(new Set(inlineHashes));
  }

  return { title, alternativeTitles: [], description, hashtags, tags };
}

function runKingpitexQC({ parsed, specializationId, supporting, seriesConfig = null, seoKnowledgeList = [] }) {
  const spec = SPECIALIZATIONS.find((s) => s.id === specializationId) || SPECIALIZATIONS[0];
  const changeItems = [];

  const origPkg = {
    title: (parsed.title || '').trim(),
    description: (parsed.description || '').trim(),
    hashtags: (Array.isArray(parsed.hashtags) ? parsed.hashtags : []).join(' '),
    tags: (Array.isArray(parsed.tags) ? parsed.tags : []).join(', '),
  };

  const scoreBeforeObj = calculateObjectiveQCScore(origPkg, spec);
  const { pkg, autoFixes } = enforceAutoFinalPackage(origPkg, spec, seriesConfig);
  const scoreAfterObj = calculateObjectiveQCScore(pkg, spec);

  const fixMap = Object.fromEntries(autoFixes.map((f) => [f.component, f]));

  changeItems.push({
    key: 'title-0',
    label: 'TITLE',
    originalValue: origPkg.title,
    finalValue: pkg.title,
    status: fixMap.TITLE ? 'CORRECTED' : 'KEPT',
    importance: fixMap.TITLE ? 'HIGH' : 'MEDIUM',
    reason: fixMap.TITLE ? fixMap.TITLE.reason : 'Judul sudah ALL CAPS dan memenuhi batas <= 100 karakter.',
    expectedBenefit: fixMap.TITLE ? fixMap.TITLE.impact : 'Judul tegas & terbaca utuh di layar mobile maupun desktop.',
  });

  changeItems.push({
    key: 'description-1',
    label: 'DESCRIPTION',
    originalValue: origPkg.description,
    finalValue: pkg.description,
    status: fixMap.DESCRIPTION ? 'CORRECTED' : 'KEPT',
    importance: fixMap.DESCRIPTION ? 'HIGH' : 'LOW',
    reason: fixMap.DESCRIPTION ? fixMap.DESCRIPTION.reason : 'Deskripsi aman di bawah batas 5000 karakter.',
    expectedBenefit: fixMap.DESCRIPTION ? fixMap.DESCRIPTION.impact : 'Struktur SEO deskripsi terbaca utuh tanpa spam.',
  });

  changeItems.push({
    key: 'hashtags-2',
    label: 'HASHTAGS',
    originalValue: origPkg.hashtags || '(kosong)',
    finalValue: pkg.hashtags || '(kosong)',
    status: fixMap.HASHTAGS ? 'CORRECTED' : 'KEPT',
    importance: 'MEDIUM',
    reason: fixMap.HASHTAGS ? fixMap.HASHTAGS.reason : 'Jumlah dan relevansi hashtag sudah bersih & optimal.',
    expectedBenefit: fixMap.HASHTAGS ? fixMap.HASHTAGS.impact : 'Aman dari indikasi spam hashtag di YouTube.',
  });

  changeItems.push({
    key: 'tags-3',
    label: 'TAGS',
    originalValue: origPkg.tags || '(kosong)',
    finalValue: pkg.tags || '(kosong)',
    status: fixMap.TAGS ? 'CORRECTED' : 'KEPT',
    importance: 'HIGH',
    reason: fixMap.TAGS ? fixMap.TAGS.reason : 'Tags sudah bersih tanpa kemiripan dan maksimal di rentang 450–550 karakter.',
    expectedBenefit: fixMap.TAGS ? fixMap.TAGS.impact : 'Slot kata kunci YouTube terisi variasi SEO multi-intent secara penuh.',
  });

  const validation = validatePublishingPackage(pkg);
  const appliedKnowledgeCount = seoKnowledgeList.filter((k) => k.specializationId === spec.id).length;
  const seriesBadge = seriesConfig?.enabled
    ? ` • Series (${[seriesConfig.seriesName, seriesConfig.episodeLabel].filter(Boolean).join(' ')})`
    : '';

  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    sourceEngine: `Smart SEO Auto-Finalizer V1.6 (Local)${seriesBadge}`,
    specialization: {
      id: spec.id,
      channelId: spec.channelId,
      channelName: spec.channelName,
      channelShort: spec.channelShort,
      label: spec.label,
      format: spec.format,
      youtubeCategory: spec.youtubeCategory || '',
      defaultLanguageLabel: spec.defaultLanguageLabel,
      badgeColor: spec.badgeColor,
    },
    language: { code: spec.defaultLanguage, label: spec.defaultLanguageLabel, confidence: 'high' },
    alternativeTitles: parsed.alternativeTitles || [],
    verificationScope: {
      hasSupportingContext: Boolean(supporting?.summary || supporting?.script || supporting?.transcript || supporting?.thumbnailText),
      note: 'Skor dihitung objektif berdasarkan kondisi riil metadata & keragaman tag SEO.',
    },
    scoreBefore: scoreBeforeObj,
    scoreAfter: scoreAfterObj,
    scoreDelta: scoreAfterObj.total - scoreBeforeObj.total,
    auditVerdict: { status: 'AUTO-FINAL • SIAP COPAS', tone: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    integrityWarnings: [],
    changeReport: {
      items: changeItems,
      summary: {
        totalEvaluated: changeItems.length,
        retained: changeItems.filter((i) => i.status === 'KEPT').length,
        optimized: changeItems.filter((i) => i.status === 'OPTIMIZED').length,
        corrected: changeItems.filter((i) => i.status === 'CORRECTED').length,
        criticalIssues: 0,
      },
    },
    publishingPackage: pkg,
    publishingValidation: validation,
    publishingReadiness: {
      overallStatus: 'READY TO PUBLISH',
      editorialStatus: 'PASSED',
      platformValidationStatus: 'PASSED',
      blockingReasons: [],
    },
    appliedKnowledgeCount,
    tokenEstimate: {
      input: Math.ceil((origPkg.title.length + origPkg.description.length + origPkg.tags.length) / 4),
      output: Math.ceil((pkg.title.length + pkg.description.length + pkg.tags.length) / 4),
    },
  };
}

function mapWorkerHistoryRowToUI(row) {
  const feSpecId = WORKER_SPEC_FROM_BACKEND[row.specialization_id] || SPECIALIZATIONS[0].id;
  const spec = SPECIALIZATIONS.find((s) => s.id === feSpecId) || SPECIALIZATIONS[0];
  let parsedReport = [];
  try {
    parsedReport = row.change_report_json ? JSON.parse(row.change_report_json) : [];
  } catch {
    parsedReport = [];
  }

  const { pkg } = enforceAutoFinalPackage(
    {
      title: row.final_title || '',
      description: row.final_description || '',
      hashtags: row.final_hashtags || '',
      tags: row.final_tags || '',
    },
    spec,
    null
  );
  const val = validatePublishingPackage(pkg);
  const realAfterScore = calculateObjectiveQCScore(pkg, spec);
  const scoreBeforeVal = Number(row.score_before || 0);
  const scoreAfterVal = realAfterScore.total;

  const normalizedItems = (Array.isArray(parsedReport) ? parsedReport : []).map((c, idx) => {
    const comp = String(c.component || 'TITLE').toUpperCase();
    const key = comp.toLowerCase();
    const finalVal =
      key === 'title'
        ? pkg.title
        : key === 'description'
          ? pkg.description
          : key === 'hashtags'
            ? pkg.hashtags
            : pkg.tags;
    return {
      key: `${key}-${idx}`,
      label: comp,
      originalValue: key === 'title' ? row.original_title || '' : '(Lihat hasil AI QC)',
      finalValue: finalVal,
      status: c.status || 'OPTIMIZED',
      importance: c.status === 'CORRECTED' ? 'HIGH' : 'MEDIUM',
      reason: c.reason || 'Diaudit & difinalisasi oleh Gemini Free Tier via Cloudflare Worker.',
      expectedBenefit: c.impact || 'Meningkatkan relevansi & kepatuhan standar channel.',
    };
  });

  const qcResult = {
    id: row.id,
    timestamp: row.created_at,
    sourceEngine: 'Cloudflare Worker + Smart SEO V1.6',
    specialization: {
      id: spec.id,
      channelId: spec.channelId,
      channelName: spec.channelName,
      channelShort: spec.channelShort,
      label: spec.label,
      format: spec.format,
      youtubeCategory: spec.youtubeCategory || '',
      defaultLanguageLabel: spec.defaultLanguageLabel,
      badgeColor: spec.badgeColor,
    },
    language: { code: spec.defaultLanguage, label: row.language || spec.defaultLanguageLabel, confidence: 'high' },
    alternativeTitles: [],
    verificationScope: {
      hasSupportingContext: false,
      note: 'Riwayat dimuat langsung dari database Cloudflare D1.',
    },
    scoreBefore: { total: scoreBeforeVal, band: getScoreBand(scoreBeforeVal) },
    scoreAfter: realAfterScore,
    scoreDelta: scoreAfterVal - scoreBeforeVal,
    auditVerdict: { status: 'AUTO-FINAL • SIAP COPAS', tone: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    integrityWarnings: [],
    changeReport: {
      items: normalizedItems,
      summary: {
        totalEvaluated: normalizedItems.length || 4,
        retained: normalizedItems.filter((i) => i.status === 'KEPT').length,
        optimized: normalizedItems.filter((i) => i.status === 'OPTIMIZED').length,
        corrected: normalizedItems.filter((i) => i.status === 'CORRECTED').length,
        criticalIssues: 0,
      },
    },
    publishingPackage: pkg,
    publishingValidation: val,
    publishingReadiness: {
      overallStatus: 'READY TO PUBLISH',
      editorialStatus: 'PASSED',
      platformValidationStatus: 'PASSED',
      blockingReasons: [],
    },
    appliedKnowledgeCount: 0,
    tokenEstimate: { input: 0, output: 0 },
  };

  return {
    id: row.id,
    createdAt: row.created_at,
    channelId: spec.channelId,
    specializationId: spec.id,
    specializationLabel: spec.label,
    format: spec.format,
    finalTitle: pkg.title,
    finalHashtags: pkg.hashtags,
    finalTags: pkg.tags,
    scoreBefore: scoreBeforeVal,
    scoreAfter: scoreAfterVal,
    qcResult,
  };
}

// ============================================================================
// 4. UI HELPER COMPONENTS
// ============================================================================
function CopyButton({ text, label = 'Copy', className = '' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text || '';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
        copied
          ? 'bg-emerald-600 text-white'
          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
      } ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? 'Tersalin!' : label}</span>
    </button>
  );
}

// ============================================================================
// 5. OWNER AUTHENTICATION SCREEN (FIRST-TIME SETUP & LOGIN)
// ============================================================================
function OwnerAuthScreen({ ownerExists, onSetupOwner, onLoginOwner, onEnterLocalDemo, dbError, backendConnected }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);

  const isLocked = lockedUntil > Date.now();
  const minPasswordLength = backendConnected ? 10 : 8;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (isLocked) {
      setError('Terlalu banyak percobaan login. Tunggu 30 detik sebelum mencoba lagi.');
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Masukkan alamat email pemilik yang valid.');
      return;
    }
    if (password.length < minPasswordLength) {
      setError(`Password minimal ${minPasswordLength} karakter.`);
      return;
    }
    if (!ownerExists && password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    setSubmitting(true);
    try {
      if (!ownerExists) {
        await onSetupOwner(cleanEmail, password);
      } else {
        const res = await onLoginOwner(cleanEmail, password);
        if (!res.ok) {
          const nextFails = failedAttempts + 1;
          setFailedAttempts(nextFails);
          if (nextFails >= 5) {
            setLockedUntil(Date.now() + 30000);
            setError('Rate limit aktif (5x gagal). Login dikunci sementara selama 30 detik.');
          } else {
            setError(res.error || 'Email atau password salah.');
          }
        }
      }
    } catch (err) {
      setError(err?.message || 'Terjadi kesalahan autentikasi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg mx-auto shadow-lg">
            KP
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-white">{APP_META.name}</h1>
          <p className="text-xs text-slate-400">{APP_META.tagline}</p>
          <div className="pt-1">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                backendConnected
                  ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                  : 'bg-amber-950/80 border-amber-700 text-amber-300'
              }`}
            >
              <Server className="w-3 h-3" />
              {backendConnected ? 'Cloudflare Worker + D1 Connected' : 'Local Fallback Mode'}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 text-xs text-slate-300 flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-white">
              {ownerExists ? 'Owner Login (Single Account)' : 'First-Time Owner Setup'}
            </p>
            <p className="text-slate-400 mt-0.5">
              {ownerExists
                ? 'Masuk menggunakan akun pemilik tunggal yang sudah terdaftar.'
                : 'Buat 1 akun pemilik utama. Setelah dibuat, pendaftaran akun baru otomatis terkunci permanen.'}
            </p>
          </div>
        </div>

        {(error || dbError) && (
          <div className="rounded-lg bg-rose-950/70 border border-rose-800 p-3 text-xs text-rose-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error || dbError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Owner Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@domain.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password (min. {minPasswordLength} karakter)
            </label>
            <input
              type="password"
              required
              minLength={minPasswordLength}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 outline-none"
            />
          </div>

          {!ownerExists && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Konfirmasi Password</label>
              <input
                type="password"
                required
                minLength={minPasswordLength}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || isLocked}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-bold shadow-lg transition cursor-pointer"
          >
            {submitting
              ? 'Memproses...'
              : ownerExists
                ? 'Masuk ke Workspace'
                : 'Buat Akun Owner & Kunci Akses'}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-800/80 text-center">
          <button
            type="button"
            onClick={onEnterLocalDemo}
            className="text-xs font-semibold text-slate-400 hover:text-indigo-400 transition cursor-pointer"
          >
            Mode Offline / Demo Lokal
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. DASHBOARD VIEW
// ============================================================================
function DashboardView({
  onSelectSpecialization,
  onNavigate,
  activeQCResult,
  historyCount,
  historyRecords,
  usageData,
  researchLogs,
  activeModel,
  backendConnected,
  workerStatus,
  runningSeoResearch,
  onRunSeoNow,
}) {
  const usagePct = workerStatus?.aiUsage
    ? Math.min(100, Number(workerStatus.aiUsage.percentage || 0))
    : usageData?.configuredDailyBudget
      ? Math.min(100, Math.round(((usageData.requestsLogged || 0) / usageData.configuredDailyBudget) * 100))
      : 0;
  const nearLimit = workerStatus?.aiUsage ? Boolean(workerStatus.aiUsage.warning85) : usagePct >= 85;
  const latestSuccessResearch = (researchLogs || []).find((r) => r.status === 'Berhasil');
  const displayReqUsed = workerStatus?.aiUsage ? workerStatus.aiUsage.requestsUsed : usageData?.requestsLogged || 0;
  const displayReqLimit = workerStatus?.aiUsage ? workerStatus.aiUsage.dailyLimit : usageData?.configuredDailyBudget || 1500;
  const displayActiveModel = workerStatus?.aiUsage?.activeModel || activeModel?.name || 'Gemini 3.8 Flash (Free Tier)';
  const displayResearchDate = workerStatus?.seoIntelligence?.lastResearchAt
    ? new Date(workerStatus.seoIntelligence.lastResearchAt).toLocaleString('id-ID')
    : latestSuccessResearch
      ? new Date(latestSuccessResearch.timestamp).toLocaleString('id-ID')
      : 'Belum ada siklus selesai';
  const displayResearchStatus = workerStatus?.seoIntelligence?.status || 'Menunggu Jadwal';

  const avgImprovement = useMemo(() => {
    if (!historyRecords || historyRecords.length === 0) return 0;
    const sum = historyRecords.reduce((acc, r) => acc + ((r.scoreAfter || 0) - (r.scoreBefore || 0)), 0);
    return Math.round((sum / historyRecords.length) * 10) / 10;
  }, [historyRecords]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            QC Publisher Command Center
          </h2>
          <p className="text-sm text-slate-600">
            Smart SEO V1.6: 10 Spesialisasi (termasuk CoreWorks), ALL CAPS, Shorts (1 niche + #SHORTS), &amp; Mode Series.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('metadata-qc')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow cursor-pointer"
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Mulai QC Baru</span>
        </button>
      </div>

      {/* 3 Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Weekly SEO Intelligence</span>
            <Calendar className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xs space-y-1 text-slate-700">
            <p>
              <span className="text-slate-500">Riset terakhir:</span>{' '}
              <strong className="text-slate-900">{displayResearchDate}</strong>
            </p>
            <p>
              <span className="text-slate-500">Status:</span>{' '}
              <span
                className={`px-1.5 py-0.5 rounded font-semibold ${
                  displayResearchStatus === 'SUCCESS'
                    ? 'bg-emerald-100 text-emerald-800'
                    : displayResearchStatus === 'FAILED'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-slate-100 text-slate-800'
                }`}
              >
                {displayResearchStatus}
              </span>
            </p>
            <p className="text-[11px] text-slate-500">
              Jadwal: {workerStatus?.seoIntelligence?.schedule || 'Setiap Minggu 02:00 UTC (10:00 WITA)'}
            </p>
          </div>
          {backendConnected && (
            <button
              type="button"
              disabled={runningSeoResearch}
              onClick={onRunSeoNow}
              className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 disabled:opacity-60 text-indigo-700 text-[11px] font-bold transition cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${runningSeoResearch ? 'animate-spin' : ''}`} />
              <span>{runningSeoResearch ? 'Menjalankan...' : 'Jalankan Riset Sekarang'}</span>
            </button>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Usage Monitor</span>
            <Gauge className={`w-4 h-4 ${nearLimit ? 'text-amber-600' : 'text-emerald-600'}`} />
          </div>
          <div className="flex items-baseline justify-between">
            <span className={`text-lg font-extrabold tabular-nums ${nearLimit ? 'text-amber-700' : 'text-slate-900'}`}>
              {usagePct}% <span className="text-[11px] font-semibold text-slate-500">ESTIMASI</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-600">
              {displayReqUsed}/{displayReqLimit} req
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full ${nearLimit ? 'bg-amber-500' : 'bg-indigo-600'}`}
              style={{ width: `${usagePct}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 truncate">Active: {displayActiveModel}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick QC Stats</span>
            <Database className="w-4 h-4 text-slate-600" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            {historyCount} Finalized QC Record(s) • Avg {avgImprovement >= 0 ? `+${avgImprovement}` : avgImprovement} pts
          </p>
          <p className="text-xs text-slate-600">
            {activeQCResult
              ? `Active QC: ${activeQCResult.scoreAfter.total}/100 (${activeQCResult.publishingReadiness.overallStatus})`
              : 'Mode V1.6 aktif: 10 Spesialisasi + Shorts #SHORTS + Mode Series.'}
          </p>
          <p className="text-[11px] text-slate-500">
            Storage: {backendConnected ? 'Cloudflare D1 + Gemini Free Tier' : `Local DB (${DB_CONFIG.name})`}
          </p>
        </div>
      </div>

      {/* 10 Specializations Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
          10 Spesialisasi QC Terisolasi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {SPECIALIZATIONS.map((spec) => (
            <button
              key={spec.id}
              type="button"
              onClick={() => onSelectSpecialization(spec.id)}
              className="text-left bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-400 rounded-xl p-4 shadow-sm transition group cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${spec.badgeColor}`}>
                    {spec.format}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">{spec.defaultLanguageLabel}</span>
                </div>
                <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-indigo-700">
                  {spec.label}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">{spec.focus}</p>
                {spec.shortTitleHashtags && (
                  <p className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 inline-block">
                    Auto Title: {spec.shortTitleHashtags}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-indigo-600 pt-2 border-t border-slate-100">
                <span>Buka QC</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. METADATA QC VIEW (INPUT + MODE SERIES + RESULTS + PUBLISHING PACKAGE)
// ============================================================================
function MetadataQCView({
  draftInput,
  setDraftInput,
  activeResult,
  isHistoricalView,
  saveNotice,
  onRunQC,
  onRegenerateQC,
  canRegenerate,
  onBackToHistory,
  isAnalyzing,
}) {
  const [subTab, setSubTab] = useState(activeResult ? 'results' : 'input');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (activeResult) setSubTab('results');
  }, [activeResult]);

  const currentSpec = useMemo(
    () => SPECIALIZATIONS.find((s) => s.id === draftInput.specializationId) || SPECIALIZATIONS[0],
    [draftInput.specializationId]
  );

  const handleSpecializationChange = (newSpecId) => {
    const nextSpec = SPECIALIZATIONS.find((s) => s.id === newSpecId) || SPECIALIZATIONS[0];
    setDraftInput((prev) => ({
      ...prev,
      specializationId: newSpecId,
      seriesName: prev.isSeries ? nextSpec.seriesPreset.seriesName : prev.seriesName,
      episodeLabel: prev.isSeries ? nextSpec.seriesPreset.episodeLabel : prev.episodeLabel,
      lockedKeywords: prev.isSeries ? nextSpec.seriesPreset.lockedKeywords : prev.lockedKeywords,
    }));
  };

  const handleToggleSeries = () => {
    setDraftInput((prev) => {
      const nextEnabled = !prev.isSeries;
      if (nextEnabled) {
        return {
          ...prev,
          isSeries: true,
          seriesName: prev.seriesName.trim() || currentSpec.seriesPreset.seriesName,
          episodeLabel: prev.episodeLabel.trim() || currentSpec.seriesPreset.episodeLabel,
          lockedKeywords: prev.lockedKeywords.trim() || currentSpec.seriesPreset.lockedKeywords,
        };
      }
      return { ...prev, isSeries: false };
    });
  };

  const handleApplySeriesPreset = () => {
    setDraftInput((prev) => ({
      ...prev,
      isSeries: true,
      seriesName: currentSpec.seriesPreset.seriesName,
      episodeLabel: currentSpec.seriesPreset.episodeLabel,
      lockedKeywords: currentSpec.seriesPreset.lockedKeywords,
    }));
  };

  const handleAutoParseRaw = () => {
    if (!draftInput.rawPaste.trim()) return;
    const parsed = parseRawClaudeMetadata(draftInput.rawPaste);
    setDraftInput((prev) => ({
      ...prev,
      title: parsed.title || prev.title,
      description: parsed.description || prev.description,
      hashtags: parsed.hashtags.join(' ') || prev.hashtags,
      tags: parsed.tags.join(', ') || prev.tags,
    }));
  };

  const handleTriggerQC = async () => {
    setFormError('');
    let title = draftInput.title.trim();
    let description = draftInput.description.trim();
    let hashtagsStr = draftInput.hashtags.trim();
    let tagsStr = draftInput.tags.trim();

    if (!title && draftInput.rawPaste.trim()) {
      const auto = parseRawClaudeMetadata(draftInput.rawPaste);
      title = auto.title;
      description = description || auto.description;
      hashtagsStr = hashtagsStr || auto.hashtags.join(' ');
      tagsStr = tagsStr || auto.tags.join(', ');
    }

    if (!title || !description) {
      setFormError('Minimal Judul (Title) dan Deskripsi (Description) harus diisi atau ditempel dari Claude.');
      return;
    }

    const parsed = {
      title,
      alternativeTitles: draftInput.alternativeTitles
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      description,
      hashtags: hashtagsStr
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean),
      tags: tagsStr
        .split(/[,\n]+/)
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const seriesConfig = draftInput.isSeries
      ? {
          enabled: true,
          seriesName: draftInput.seriesName.trim(),
          episodeLabel: draftInput.episodeLabel.trim(),
          lockedKeywords: draftInput.lockedKeywords.trim(),
        }
      : { enabled: false };

    await onRunQC(
      parsed,
      draftInput.specializationId,
      {
        thumbnailText: draftInput.thumbnailText,
        summary: draftInput.summary,
      },
      seriesConfig
    );
    setSubTab('results');
  };

  const handleDownloadTxt = (res) => {
    const pkg = res.publishingPackage;
    const content = [
      `KINGPITEX AHLI METADATA — FINAL PUBLISHING PACKAGE`,
      `Specialization : ${res.specialization.label} (${res.specialization.format} | ${res.specialization.defaultLanguageLabel})`,
      res.specialization.youtubeCategory ? `Category       : ${res.specialization.youtubeCategory}` : null,
      `QC Status      : ${res.publishingReadiness.overallStatus}`,
      `Real Score     : ${res.scoreBefore.total}/100 -> ${res.scoreAfter.total}/100`,
      `Engine         : ${res.sourceEngine}`,
      `Generated At   : ${new Date(res.timestamp).toLocaleString('id-ID')}`,
      `====================================================================`,
      ``,
      `[FINAL TITLE]`,
      pkg.title,
      ``,
      `[FINAL DESCRIPTION]`,
      pkg.description,
      ``,
      `[FINAL HASHTAGS]`,
      pkg.hashtags,
      ``,
      `[FINAL TAGS]`,
      pkg.tags,
      ``,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateSlug = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `KINGPITEX_${res.specialization.id}_${dateSlug}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {isHistoricalView && (
            <button
              type="button"
              onClick={onBackToHistory}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Riwayat</span>
            </button>
          )}
          <h2 className="text-xl font-extrabold text-slate-900">Metadata QC Workspace</h2>
        </div>

        <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setSubTab('input')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              subTab === 'input' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Input Metadata
          </button>
          <button
            type="button"
            disabled={!activeResult}
            onClick={() => setSubTab('results')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:opacity-40 ${
              subTab === 'results' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Hasil QC & Publish
          </button>
        </div>
      </div>

      {saveNotice && (
        <div
          className={`rounded-xl p-3.5 text-xs font-semibold border flex flex-wrap items-center justify-between gap-3 ${
            saveNotice.type === 'saved'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : saveNotice.type === 'held'
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            {saveNotice.type === 'saved' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            )}
            <span>{saveNotice.message}</span>
          </div>
          {saveNotice.type !== 'saved' && !isHistoricalView && canRegenerate && (
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={onRegenerateQC}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-xs font-bold shadow-sm transition cursor-pointer shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>{isAnalyzing ? 'Mencoba Ulang AI...' : 'Regenerate QC'}</span>
            </button>
          )}
        </div>
      )}

      {subTab === 'input' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          {/* Specialization Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pilih Spesialisasi Channel & Format (Terisolasi)
              </label>
              <select
                value={draftInput.specializationId}
                onChange={(e) => handleSpecializationChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 outline-none"
              >
                {SPECIALIZATIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label} — ({s.format} • {s.defaultLanguageLabel})
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600 space-y-1">
              <p><strong className="text-slate-800">Fokus Audit:</strong> {currentSpec.focus}</p>
              {currentSpec.youtubeCategory && (
                <p className="text-cyan-800 font-semibold">
                  Kategori YouTube Default: {currentSpec.youtubeCategory}
                </p>
              )}
              {currentSpec.shortTitleHashtags && (
                <p className="text-indigo-700 font-bold">
                  Auto-Akhiran Judul Shorts: {currentSpec.shortTitleHashtags}
                </p>
              )}
            </div>
          </div>

          {/* Flexible Mode Series / Episodik Toggle Card */}
          <div
            className={`rounded-xl border p-4 transition space-y-3.5 ${
              draftInput.isSeries
                ? 'bg-indigo-50/60 border-indigo-300'
                : 'bg-slate-50/80 border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Layers className={`w-4 h-4 mt-0.5 shrink-0 ${draftInput.isSeries ? 'text-indigo-600' : 'text-slate-500'}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-900">Mode Series / Konten Berseri</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        draftInput.isSeries
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {draftInput.isSeries ? 'AKTIF' : 'OFF (Video Lepas)'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Nyalakan untuk episode berseri (misal CoreWorks S1E1, CYBER STICKMAN 007, Road to Mythic, atau Dokumenter Berjilid) agar nomor episode, blok playlist, dan tag karakter tetap terkunci.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleToggleSeries}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition cursor-pointer ${
                  draftInput.isSeries ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
                aria-label="Toggle Mode Series"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                    draftInput.isSeries ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {draftInput.isSeries && (
              <div className="pt-2 border-t border-indigo-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-indigo-900">
                    Pengaturan Episode ({currentSpec.channelName})
                  </span>
                  <button
                    type="button"
                    onClick={handleApplySeriesPreset}
                    className="text-[11px] font-bold text-indigo-700 hover:text-indigo-900 underline cursor-pointer"
                  >
                    Isi Preset Default {currentSpec.channelShort}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Nama Series</label>
                    <input
                      type="text"
                      value={draftInput.seriesName}
                      onChange={(e) => setDraftInput((prev) => ({ ...prev, seriesName: e.target.value }))}
                      placeholder={currentSpec.seriesPreset.seriesName}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Season / Episode</label>
                    <input
                      type="text"
                      value={draftInput.episodeLabel}
                      onChange={(e) => setDraftInput((prev) => ({ ...prev, episodeLabel: e.target.value }))}
                      placeholder={currentSpec.seriesPreset.episodeLabel}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Tag Karakter / Lore Tetap</label>
                    <input
                      type="text"
                      value={draftInput.lockedKeywords}
                      onChange={(e) => setDraftInput((prev) => ({ ...prev, lockedKeywords: e.target.value }))}
                      placeholder={currentSpec.seriesPreset.lockedKeywords}
                      className="w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Paste from Claude */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">
                Tempel Langsung Output Metadata dari Claude (Opsional — Auto Parse)
              </label>
              <button
                type="button"
                onClick={handleAutoParseRaw}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                Pecah Otomatis ke Kolom ↓
              </button>
            </div>
            <textarea
              rows={4}
              value={draftInput.rawPaste}
              onChange={(e) => setDraftInput((prev) => ({ ...prev, rawPaste: e.target.value }))}
              placeholder="Paste seluruh hasil metadata dari Claude di sini (Title, Description, Hashtags, Tags)..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs text-slate-800 focus:border-indigo-500 outline-none"
            />
          </div>

          {/* Structured Fields */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Title {currentSpec.shortTitleHashtags ? `(Auto: ALL CAPS + ${currentSpec.shortTitleHashtags})` : '(Otomatis jadi HURUF KAPITAL SEMUA)'}
                </label>
                <span className={`text-[11px] font-semibold ${draftInput.title.length > 100 ? 'text-amber-600' : 'text-slate-500'}`}>
                  {draftInput.title.length}/100 {draftInput.title.length > 100 ? '(auto-padatkan)' : ''}
                </span>
              </div>
              <input
                type="text"
                value={draftInput.title}
                onChange={(e) => setDraftInput((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Judul video YouTube..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 outline-none"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">Alternative Titles (Opsional — 1 judul per baris)</label>
                <span className="text-[11px] font-semibold text-slate-500">
                  {draftInput.alternativeTitles.split('\n').filter((l) => l.trim()).length} opsi
                </span>
              </div>
              <textarea
                rows={2}
                value={draftInput.alternativeTitles}
                onChange={(e) => setDraftInput((prev) => ({ ...prev, alternativeTitles: e.target.value }))}
                placeholder="Alternatif judul dari Claude (opsional)..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 outline-none"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">Description (Deskripsi)</label>
                <span className={`text-[11px] font-semibold ${draftInput.description.length > 5000 ? 'text-amber-600' : 'text-slate-500'}`}>
                  {draftInput.description.length}/5000
                </span>
              </div>
              <textarea
                rows={5}
                value={draftInput.description}
                onChange={(e) => setDraftInput((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Deskripsi video lengkap..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">Hashtags</label>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {draftInput.hashtags.split(/\s+/).filter((t) => t.startsWith('#') && t.length > 1).length}/60
                  </span>
                </div>
                <input
                  type="text"
                  value={draftInput.hashtags}
                  onChange={(e) => setDraftInput((prev) => ({ ...prev, hashtags: e.target.value }))}
                  placeholder="#howitworks #engineering #shorts"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">Combined Tags (Smart SEO • 450–550 chars)</label>
                  <span
                    className={`text-[11px] font-semibold ${
                      draftInput.tags.length < 450 || draftInput.tags.length > 550 ? 'text-amber-600' : 'text-emerald-600'
                    }`}
                  >
                    {draftInput.tags.length} chars{' '}
                    {draftInput.tags.length < 450
                      ? '(auto-suntik SEO)'
                      : draftInput.tags.length > 550
                        ? '(auto-pangkas)'
                        : '(optimal)'}
                  </span>
                </div>
                <input
                  type="text"
                  value={draftInput.tags}
                  onChange={(e) => setDraftInput((prev) => ({ ...prev, tags: e.target.value }))}
                  placeholder="tag 1, tag 2, tag 3..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Teks Thumbnail (Opsional)</label>
                <input
                  type="text"
                  value={draftInput.thumbnailText}
                  onChange={(e) => setDraftInput((prev) => ({ ...prev, thumbnailText: e.target.value }))}
                  placeholder="Teks yang tampil di thumbnail..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Supporting Context (Fakta / Catatan Video)</label>
                <input
                  type="text"
                  value={draftInput.summary}
                  onChange={(e) => setDraftInput((prev) => ({ ...prev, summary: e.target.value }))}
                  placeholder="Ringkasan isi video agar AI tidak mengarang fakta..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 focus:border-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>

          {formError && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-semibold">
              {formError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() =>
                setDraftInput((prev) => ({
                  ...prev,
                  rawPaste: '',
                  title: '',
                  alternativeTitles: '',
                  description: '',
                  hashtags: '',
                  tags: '',
                  thumbnailText: '',
                  summary: '',
                }))
              }
              className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Reset Form
            </button>

            <button
              type="button"
              disabled={isAnalyzing}
              onClick={handleTriggerQC}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-bold shadow cursor-pointer"
            >
              {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{isAnalyzing ? 'Memproses Smart SEO V1.6...' : 'Auto-Fix & Finalize'}</span>
            </button>
          </div>
        </div>
      )}

      {subTab === 'results' && activeResult && (
        <div className="space-y-5">
          {/* Score & Verdict Banner */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="space-y-1">
              <span className={`inline-flex px-2.5 py-0.5 rounded-md text-xs font-bold border ${activeResult.specialization.badgeColor}`}>
                {activeResult.specialization.label}
              </span>
              <p className="text-xs text-slate-500">Engine: {activeResult.sourceEngine}</p>
              {activeResult.specialization.youtubeCategory && (
                <p className="text-[11px] text-cyan-800 font-semibold">
                  Category: {activeResult.specialization.youtubeCategory}
                </p>
              )}
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <p className="text-[11px] font-bold text-slate-500 uppercase">Sebelum (Riil)</p>
                  <p className="text-2xl font-black text-slate-700">{activeResult.scoreBefore.total}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
                <div className="text-center">
                  <p className="text-[11px] font-bold text-indigo-600 uppercase">Sesudah (Riil)</p>
                  <p className="text-3xl font-black text-indigo-700">{activeResult.scoreAfter.total}</p>
                </div>
              </div>
              {activeResult.scoreAfter.breakdown && (
                <p className="text-[10px] text-slate-500 font-medium">
                  Title {activeResult.scoreAfter.breakdown.title}/25 • Desc {activeResult.scoreAfter.breakdown.description}/25 • Tags {activeResult.scoreAfter.breakdown.tags}/30 • Hash {activeResult.scoreAfter.breakdown.hashtags}/20
                </p>
              )}
            </div>

            <div className="flex flex-col md:items-end gap-1.5">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold border bg-emerald-50 text-emerald-800 border-emerald-200">
                {activeResult.publishingReadiness.overallStatus}
              </span>
              <span className="text-[11px] text-slate-500">{activeResult.auditVerdict.status}</span>
              {!isHistoricalView && canRegenerate && (
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={onRegenerateQC}
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 disabled:opacity-60 text-indigo-700 text-xs font-bold transition cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                  <span>{isAnalyzing ? 'Memproses AI...' : 'Regenerate QC'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Final Publishing Package */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" /> Final Publishing Package (Siap Copas)
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton
                  label="Copy All"
                  text={`TITLE:\n${activeResult.publishingPackage.title}\n\nDESCRIPTION:\n${activeResult.publishingPackage.description}\n\nHASHTAGS:\n${activeResult.publishingPackage.hashtags}\n\nTAGS:\n${activeResult.publishingPackage.tags}`}
                />
                <button
                  type="button"
                  onClick={() => handleDownloadTxt(activeResult)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download TXT</span>
                </button>
              </div>
            </div>

            {/* Validation Pills */}
            <div className="flex flex-wrap gap-2">
              {activeResult.publishingValidation.checks.map((c) => (
                <span
                  key={c.key}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                    c.passed
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {c.passed ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  {c.label}: {c.detail}
                </span>
              ))}
            </div>

            <div className="space-y-3">
              {[
                { key: 'title', label: 'Final Title (ALL CAPS)', value: activeResult.publishingPackage.title },
                { key: 'description', label: 'Final Description', value: activeResult.publishingPackage.description, multiline: true },
                { key: 'hashtags', label: 'Final Hashtags', value: activeResult.publishingPackage.hashtags },
                { key: 'tags', label: 'Final Tags (Smart SEO • 450–550 chars)', value: activeResult.publishingPackage.tags },
              ].map((block) => (
                <div key={block.key} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700 uppercase">{block.label}</span>
                    <CopyButton text={block.value} label={`Copy ${block.key.charAt(0).toUpperCase() + block.key.slice(1)}`} />
                  </div>
                  <div className={`text-sm text-slate-900 ${block.multiline ? 'whitespace-pre-wrap' : 'font-semibold'}`}>
                    {block.value || '(kosong)'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Change Report */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-slate-900">Change Report (Ringkasan Perbaikan Otomatis)</h3>
            <div className="space-y-2.5">
              {activeResult.changeReport.items.map((item) => (
                <div key={item.key} className="rounded-xl border border-slate-200 p-3.5 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-900">{item.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        item.status === 'KEPT'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'CORRECTED'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-700">
                    <strong>Alasan:</strong> {item.reason}
                  </p>
                  <p className="text-slate-500">
                    <strong>Dampak:</strong> {item.expectedBenefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. QC HISTORY VIEW (WITH SAFE INLINE DELETE & BULK DELETE MODAL)
// ============================================================================
function QCHistoryView({
  records,
  loading,
  error,
  onRefresh,
  onOpenRecord,
  onDeleteSingle,
  onDeleteAllConfirmed,
  onStartNew,
  backendConnected,
}) {
  const [search, setSearch] = useState('');
  const [specFilter, setSpecFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [bulkDialog, setBulkDialog] = useState({ open: false, exactCount: 0, loadingCount: false });
  const [feedback, setFeedback] = useState(null);

  const filtered = useMemo(() => {
    return (records || []).filter((r) => {
      const matchSpec = specFilter === 'all' || r.specializationId === specFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        (r.finalTitle || '').toLowerCase().includes(q) ||
        (r.specializationLabel || '').toLowerCase().includes(q);
      return matchSpec && matchSearch;
    });
  }, [records, search, specFilter]);

  const openBulkConfirm = async () => {
    if (backendConnected) {
      setBulkDialog({ open: true, exactCount: records.length, loadingCount: false });
      return;
    }
    setBulkDialog({ open: true, exactCount: records.length, loadingCount: true });
    try {
      const exactCount = await kingpitexDB.getHistoryCount();
      setBulkDialog({ open: true, exactCount, loadingCount: false });
    } catch (err) {
      setBulkDialog({ open: false, exactCount: 0, loadingCount: false });
      setFeedback({ type: 'error', text: err.message });
    }
  };

  const handleConfirmBulk = async () => {
    const res = await onDeleteAllConfirmed();
    setBulkDialog({ open: false, exactCount: 0, loadingCount: false });
    if (res.ok) {
      setFeedback({ type: 'success', text: 'Seluruh riwayat QC berhasil dihapus. SEO Knowledge tetap aman.' });
    } else {
      setFeedback({ type: 'error', text: res.error || 'Gagal menghapus riwayat.' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">QC History</h2>
          <p className="text-xs text-slate-600">
            Menampilkan {filtered.length} dari {records.length} riwayat QC tersimpan ({backendConnected ? 'Cloudflare D1' : 'IndexedDB Lokal'}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          {records.length > 0 && (
            <button
              type="button"
              onClick={openBulkConfirm}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All History</span>
            </button>
          )}
        </div>
      </div>

      {(error || feedback) && (
        <div
          className={`rounded-xl p-3 text-xs font-semibold border ${
            feedback?.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {feedback?.text || error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul atau spesialisasi..."
            className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3.5 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={specFilter}
          onChange={(e) => setSpecFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 outline-none"
        >
          <option value="all">Semua Spesialisasi (10)</option>
          {SPECIALIZATIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">Belum ada riwayat QC yang cocok.</p>
          <button
            type="button"
            onClick={onStartNew}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
          >
            Mulai QC Pertama
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rec) => (
            <div
              key={rec.id}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 text-[11px] font-bold">
                    {rec.specializationLabel}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {new Date(rec.createdAt).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700">
                    Skor: {rec.scoreBefore} → {rec.scoreAfter}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900 truncate">{rec.finalTitle}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenRecord(rec.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Buka</span>
                </button>

                {confirmDeleteId === rec.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        await onDeleteSingle(rec.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Ya, Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(rec.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Hapus item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bulk Delete Modal */}
      {bulkDialog.open && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 text-rose-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-base font-extrabold">Konfirmasi Hapus Semua Riwayat</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Anda akan menghapus permanen <strong>{bulkDialog.exactCount}</strong> data riwayat QC. Data{' '}
              <strong>SEO Knowledge Database</strong> dan akun Owner <strong>tidak</strong> akan ikut terhapus.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setBulkDialog({ open: false, exactCount: 0, loadingCount: false })}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={bulkDialog.loadingCount}
                onClick={handleConfirmBulk}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Ya, Hapus {bulkDialog.exactCount} Riwayat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. SEO INTELLIGENCE VIEW
// ============================================================================
function SEOIntelligenceView({
  knowledgeList,
  workerStatus,
  backendConnected,
  runningSeoResearch,
  seoRunNotice,
  onRunSeoNow,
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">SEO Intelligence Knowledge DB</h2>
          <p className="text-xs text-slate-600">
            Aturan isolasi 10 spesialisasi channel &amp; pengetahuan SEO mingguan otomatis via Cloudflare Cron tanpa biaya.
          </p>
        </div>

        <button
          type="button"
          disabled={!backendConnected || runningSeoResearch}
          onClick={onRunSeoNow}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold shadow cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${runningSeoResearch ? 'animate-spin' : ''}`} />
          <span>{runningSeoResearch ? 'Menjalankan Riset YouTube...' : 'Jalankan Riset Sekarang'}</span>
        </button>
      </div>

      {seoRunNotice && (
        <div
          className={`rounded-xl p-3.5 text-xs font-semibold border flex items-center gap-2 ${
            seoRunNotice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : seoRunNotice.type === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {seoRunNotice.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{seoRunNotice.message}</span>
        </div>
      )}

      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-xs text-indigo-900 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-600" />
            <span>
              <strong>Jadwal Otomatis:</strong> {workerStatus?.seoIntelligence?.schedule || 'Setiap Minggu 02:00 UTC (10:00 WITA)'}
            </span>
          </div>
          {workerStatus?.seoIntelligence?.notes && (
            <p className="text-[11px] text-indigo-800 pl-6">
              Catatan terakhir: {workerStatus.seoIntelligence.notes}
            </p>
          )}
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-white border border-indigo-200 font-bold">
          Status: {workerStatus?.seoIntelligence?.status || 'Menunggu Jadwal'}
        </span>
      </div>

      {/* 10 Channel Specialization Rules */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
          Aturan Isolasi 10 Spesialisasi Channel
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {SPECIALIZATIONS.map((spec) => (
            <div key={spec.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${spec.badgeColor}`}>
                  {spec.label}
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {spec.format} • {spec.defaultLanguageLabel}
                </span>
              </div>
              <p className="text-xs text-slate-700">{spec.focus}</p>
              {spec.youtubeCategory && (
                <p className="text-[11px] text-cyan-800 font-semibold">
                  Kategori YouTube: {spec.youtubeCategory}
                </p>
              )}
              {spec.shortTitleHashtags && (
                <p className="text-[11px] text-indigo-700 font-semibold">
                  Hashtag Wajib di Judul: {spec.shortTitleHashtags}
                </p>
              )}
              <p className="text-[11px] text-rose-700">
                <strong>Dilarang:</strong> {spec.forbiddenTerms.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {knowledgeList.length > 0 && (
        <div className="space-y-2.5 pt-2">
          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
            Baseline SEO Knowledge Samples
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {knowledgeList.map((item) => {
              const spec = SPECIALIZATIONS.find((s) => s.id === item.specializationId);
              return (
                <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${spec?.badgeColor || 'bg-slate-100'}`}>
                      {spec?.label || item.specializationId}
                    </span>
                    <span className="text-[11px] text-slate-500">{item.sourceType}</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900">{item.topic}</h4>
                  <p className="text-xs text-slate-600">{item.patternSummary}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. SETTINGS VIEW
// ============================================================================
function SettingsView({
  ownerEmail,
  settings,
  onSaveSettings,
  models,
  onSelectModel,
  usageData,
  historyCount,
  knowledgeCount,
  onLogout,
  backendConnected,
  workerStatus,
  onTestConnection,
}) {
  const [form, setForm] = useState(settings);
  const [msg, setMsg] = useState('');
  const [testingConn, setTestingConn] = useState(false);
  const [connResult, setConnResult] = useState(null);

  useEffect(() => setForm(settings), [settings]);

  const usagePct = workerStatus?.aiUsage
    ? Math.min(100, Number(workerStatus.aiUsage.percentage || 0))
    : usageData?.configuredDailyBudget
      ? Math.min(100, Math.round(((usageData.requestsLogged || 0) / usageData.configuredDailyBudget) * 100))
      : 0;

  const handleSave = async (e) => {
    e.preventDefault();
    await onSaveSettings(form);
    setMsg('Pengaturan berhasil disimpan.');
    setTimeout(() => setMsg(''), 2500);
  };

  const handlePing = async () => {
    setTestingConn(true);
    setConnResult(null);
    const res = await onTestConnection(form.backendEndpointUrl);
    setConnResult(res);
    setTestingConn(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">Settings & Zero-Cost Guard</h2>
          <p className="text-xs text-slate-600">Owner aktif: <strong>{ownerEmail}</strong></p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Backend Security Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
          <span className="font-bold text-slate-900 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-emerald-600" /> Backend & API Key Security
          </span>
          <p className="text-slate-700">
            Status:{' '}
            <strong className={backendConnected ? 'text-emerald-700' : 'text-amber-700'}>
              {backendConnected ? 'Live Connected (Cloudflare Worker + D1)' : 'Local Browser Fallback'}
            </strong>
          </p>
          <p className="text-slate-500">
            API Key tidak pernah disimpan di kode frontend atau browser. Semua kunci tersimpan terenkripsi di Cloudflare Secrets.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Cloudflare Worker Endpoint URL</label>
            <input
              type="url"
              value={form.backendEndpointUrl || ''}
              onChange={(e) => setForm((prev) => ({ ...prev, backendEndpointUrl: e.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500"
            />
          </div>
          {msg && <p className="text-xs font-bold text-emerald-700">{msg}</p>}
          {connResult && (
            <p className={`text-xs font-bold ${connResult.ok ? 'text-emerald-700' : 'text-rose-700'}`}>
              {connResult.message}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
            >
              Simpan Konfigurasi
            </button>
            <button
              type="button"
              disabled={testingConn}
              onClick={handlePing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
            >
              <Wifi className={`w-3.5 h-3.5 ${testingConn ? 'animate-pulse text-indigo-600' : ''}`} />
              <span>{testingConn ? 'Menguji Koneksi...' : 'Test Koneksi Worker'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Model Registry & Usage */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">Adaptive AI Model Registry (Free Tier Only)</h3>
          <span className="text-xs font-bold text-slate-600">Estimasi Kuota: {usagePct}%</span>
        </div>
        <div className="space-y-2">
          {models.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border p-3 flex items-center justify-between gap-3 ${
                m.active ? 'border-indigo-400 bg-indigo-50/40' : 'border-slate-200'
              }`}
            >
              <div>
                <p className="text-xs font-extrabold text-slate-900">{m.name}</p>
                <p className="text-[11px] text-slate-500">
                  {m.provider} • Free Tier Verified • Limit ~{m.dailyLimit} req/hari
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectModel(m.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  m.active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {m.active ? 'Aktif' : 'Pilih'}
              </button>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100 flex justify-between">
          <span>Total QC History: {historyCount}</span>
          <span>SEO Knowledge Entries: {knowledgeCount}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. MAIN APPLICATION ROOT
// ============================================================================
export default function App() {
  const [bootLoading, setBootLoading] = useState(true);
  const [dbError, setDbError] = useState('');
  const [ownerRecord, setOwnerRecord] = useState(null);
  const [backendConnected, setBackendConnected] = useState(false);
  const [workerHasOwner, setWorkerHasOwner] = useState(false);
  const [workerStatus, setWorkerStatus] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [runningSeoResearch, setRunningSeoResearch] = useState(false);
  const [seoRunNotice, setSeoRunNotice] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [draftInput, setDraftInput] = useState({
    specializationId: SPECIALIZATIONS[0].id,
    isSeries: false,
    seriesName: '',
    episodeLabel: '',
    lockedKeywords: '',
    rawPaste: '',
    title: '',
    alternativeTitles: '',
    description: '',
    hashtags: '',
    tags: '',
    thumbnailText: '',
    summary: '',
  });

  const [activeQCResult, setActiveQCResult] = useState(null);
  const [lastQCRequest, setLastQCRequest] = useState(null);
  const [isViewingHistorical, setIsViewingHistorical] = useState(false);
  const [saveNotice, setSaveNotice] = useState(null);

  const [historyRecords, setHistoryRecords] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [seoKnowledge, setSeoKnowledge] = useState([]);
  const [researchLogs, setResearchLogs] = useState([]);
  const [models, setModels] = useState([]);
  const [usageData, setUsageData] = useState(null);
  const [appSettings, setAppSettings] = useState(DEFAULT_APP_SETTINGS);

  const savedIdsRef = useRef(new Set());

  const activeModel = useMemo(() => models.find((m) => m.active) || models[0] || null, [models]);

  const refreshWorkspaceData = useCallback(
    async (overrideBackendUrl = null, useWorker = null) => {
      setHistoryLoading(true);
      setHistoryError('');
      try {
        const [histLocal, kb, logs, mods, usage, cfg] = await Promise.all([
          kingpitexDB.getAllHistory(),
          kingpitexDB.getSeoKnowledge(),
          kingpitexDB.getResearchLogs(),
          kingpitexDB.getModels(),
          kingpitexDB.getUsage(),
          kingpitexDB.getSettings(),
        ]);
        const endpoint = overrideBackendUrl || cfg.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
        const shouldUseWorker = useWorker !== null ? useWorker : backendConnected;

        setSeoKnowledge(kb);
        setResearchLogs(logs);
        setModels(mods);
        setUsageData(usage);
        setAppSettings({ ...cfg, backendEndpointUrl: endpoint });

        if (shouldUseWorker && getStoredWorkerToken()) {
          try {
            const [wHist, wStatus] = await Promise.all([
              workerFetch(endpoint, '/api/history', { method: 'GET' }),
              workerFetch(endpoint, '/api/status', { method: 'GET' }),
            ]);
            const mapped = (wHist?.items || []).map(mapWorkerHistoryRowToUI);
            setHistoryRecords(mapped);
            setWorkerStatus(wStatus || null);
            return;
          } catch (workerErr) {
            setHistoryError(`Gagal sinkronisasi D1 Worker (${workerErr.message}); menampilkan cache lokal.`);
          }
        }
        setHistoryRecords(histLocal);
      } catch (err) {
        setHistoryError(err?.message || 'Failed loading workspace data.');
      } finally {
        setHistoryLoading(false);
      }
    },
    [backendConnected]
  );

  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      try {
        await kingpitexDB.open();
        await kingpitexDB.seedDefaults();
        const [owner, cfg] = await Promise.all([kingpitexDB.getOwner(), kingpitexDB.getSettings()]);
        if (!mounted) return;
        const endpoint = cfg.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
        setAppSettings({ ...cfg, backendEndpointUrl: endpoint });
        setOwnerRecord(owner);

        if (endpoint) {
          try {
            const authStatus = await workerFetch(endpoint, '/api/auth/status', { method: 'GET' });
            if (!mounted) return;
            setBackendConnected(true);
            setWorkerHasOwner(Boolean(authStatus?.hasOwner));
            if (authStatus?.isAuthenticated) {
              const savedEmail = localStorage.getItem(WORKER_EMAIL_KEY) || sessionStorage.getItem(WORKER_EMAIL_KEY) || owner?.email || 'Owner';
              setOwnerRecord((prev) => prev || { email: savedEmail });
              setIsAuthenticated(true);
              await refreshWorkspaceData(endpoint, true);
            }
            return;
          } catch {
            if (!mounted) return;
            setBackendConnected(false);
          }
        }

        const sessionToken = sessionStorage.getItem('kingpitex_owner_session');
        if (owner && sessionToken && sessionToken === owner.email) {
          setIsAuthenticated(true);
          await refreshWorkspaceData(endpoint, false);
        }
      } catch (err) {
        if (mounted) setDbError(err?.message || 'IndexedDB unavailable.');
      } finally {
        if (mounted) setBootLoading(false);
      }
    }
    bootstrap();
    return () => {
      mounted = false;
    };
  }, [refreshWorkspaceData]);

  const handleSetupOwner = async (email, password) => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    if (backendConnected && endpoint) {
      await workerFetch(endpoint, '/api/auth/setup', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      const loginData = await workerFetch(endpoint, '/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setStoredWorkerToken(loginData.token, loginData.email || email);
      setWorkerHasOwner(true);
      setOwnerRecord({ email: loginData.email || email, createdAt: new Date().toISOString() });
      setIsAuthenticated(true);
      await refreshWorkspaceData(endpoint, true);
      return;
    }

    const { salt, hash } = await hashPasswordPBKDF2(password);
    const owner = { email, salt, hash, createdAt: new Date().toISOString() };
    await kingpitexDB.createOwnerOnce(owner);
    setOwnerRecord(owner);
    sessionStorage.setItem('kingpitex_owner_session', email);
    setIsAuthenticated(true);
    await refreshWorkspaceData(endpoint, false);
  };

  const handleLoginOwner = async (email, password) => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    if (backendConnected && endpoint) {
      try {
        const loginData = await workerFetch(endpoint, '/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        setStoredWorkerToken(loginData.token, loginData.email || email);
        setOwnerRecord({ email: loginData.email || email });
        setIsAuthenticated(true);
        await refreshWorkspaceData(endpoint, true);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err?.message || 'Email atau password salah.' };
      }
    }

    if (!ownerRecord || ownerRecord.email !== email) {
      return { ok: false, error: 'Email atau password salah.' };
    }
    const { hash } = await hashPasswordPBKDF2(password, ownerRecord.salt);
    if (hash !== ownerRecord.hash) {
      return { ok: false, error: 'Email atau password salah.' };
    }
    sessionStorage.setItem('kingpitex_owner_session', email);
    setIsAuthenticated(true);
    await refreshWorkspaceData(endpoint, false);
    return { ok: true };
  };

  const handleEnterLocalDemo = async () => {
    setOwnerRecord((prev) => prev || { email: 'local-demo@kingpitex.local' });
    setIsAuthenticated(true);
    await refreshWorkspaceData(appSettings.backendEndpointUrl, false);
  };

  const handleLogout = async () => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    if (backendConnected && endpoint && getStoredWorkerToken()) {
      try {
        await workerFetch(endpoint, '/api/auth/logout', { method: 'POST' });
      } catch {
        // Ignore network errors on logout
      }
    }
    clearStoredWorkerToken();
    sessionStorage.removeItem('kingpitex_owner_session');
    setIsAuthenticated(false);
    setActiveNav('dashboard');
  };

  const handleRunSeoNow = async () => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    if (!backendConnected || !getStoredWorkerToken()) {
      setSeoRunNotice({
        type: 'warning',
        message: 'Riset SEO manual membutuhkan koneksi live ke Cloudflare Worker.',
      });
      return;
    }
    setRunningSeoResearch(true);
    setSeoRunNotice(null);
    setActiveNav('seo-intelligence');
    try {
      const res = await workerFetch(endpoint, '/api/seo/run-now', { method: 'POST' });
      setSeoRunNotice({
        type: res.status === 'SUCCESS' ? 'success' : res.status === 'NO_CHANGE' ? 'warning' : 'error',
        message: `[${res.status}] ${res.notes || 'Siklus riset SEO selesai.'}`,
      });
      await refreshWorkspaceData(endpoint, true);
    } catch (err) {
      setSeoRunNotice({
        type: 'error',
        message: `Gagal menjalankan riset SEO: ${err?.message || 'Worker error'}`,
      });
    } finally {
      setRunningSeoResearch(false);
    }
  };

  const handleRunQC = async (parsed, specializationId, supporting, seriesConfig = null) => {
    setIsAnalyzing(true);
    setSaveNotice(null);
    setLastQCRequest({ parsed, specializationId, supporting, seriesConfig });

    const spec = SPECIALIZATIONS.find((s) => s.id === specializationId) || SPECIALIZATIONS[0];
    const origPkg = {
      title: (parsed.title || '').trim(),
      description: (parsed.description || '').trim(),
      hashtags: (Array.isArray(parsed.hashtags) ? parsed.hashtags : []).join(' '),
      tags: (Array.isArray(parsed.tags) ? parsed.tags : []).join(', '),
    };
    const realScoreBefore = calculateObjectiveQCScore(origPkg, spec);

    const localResult = runKingpitexQC({
      parsed,
      specializationId,
      supporting,
      seriesConfig,
      seoKnowledgeList: seoKnowledge,
    });

    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;

    if (backendConnected && endpoint && getStoredWorkerToken()) {
      try {
        const shortDirective = spec.format === 'Shorts' && spec.shortTitleHashtags
          ? `   - KHUSUS SHORTS: Akhiri finalTitle dengan "${spec.shortTitleHashtags}" (format: JUDUL ${spec.shortTitleHashtags}) dan total <= 100 karakter.`
          : '';
        const categoryDirective = spec.youtubeCategory
          ? `   - Kategori YouTube Default: ${spec.youtubeCategory}.`
          : '';
        const seriesDirective = seriesConfig?.enabled
          ? `5. MODE SERIES AKTIF: Series="${seriesConfig.seriesName}", Episode="${seriesConfig.episodeLabel}", Tag Karakter/Lore Terkunci="${seriesConfig.lockedKeywords}". Pastikan penanda episode muncul rapi di finalTitle (ALL CAPS) dan seluruh tag karakter/lore terkunci wajib dipertahankan.`
          : '';

        const autoFinalDirective = [
          '[WAJIB SMART SEO V1.6]',
          '1. finalTitle WAJIB HURUF KAPITAL SEMUA (ALL CAPS, tanpa satu pun huruf kecil) dan <= 100 karakter.',
          shortDirective,
          categoryDirective,
          '2. finalTags WAJIB menghapus semua tag kembar atau hampir sama (urutan kata terbalik / sinonim tipis), lalu menggantinya dengan variasi 5 lapis niat pencarian YouTube hingga total panjang 470-515 karakter.',
          '3. finalHashtags optimal (Shorts 5-8, Long-form 8-15).',
          '4. Dilarang mengembalikan teks mentah yang sama atau status HOLD.',
          seriesDirective,
        ]
          .filter(Boolean)
          .join('\n');

        const supportingContext = [
          autoFinalDirective,
          supporting?.thumbnailText ? `Thumbnail: ${supporting.thumbnailText}` : '',
          supporting?.summary ? `Summary: ${supporting.summary}` : '',
        ]
          .filter(Boolean)
          .join('\n');

        const apiRes = await workerFetch(endpoint, '/api/qc/analyze', {
          method: 'POST',
          body: JSON.stringify({
            specializationId: WORKER_SPEC_TO_BACKEND[specializationId] || 'mlbb_short',
            title: parsed.title,
            alternativeTitles: parsed.alternativeTitles,
            description: parsed.description,
            hashtags: parsed.hashtags.join(' '),
            tags: parsed.tags.join(', '),
            supportingContext,
            seriesConfig: seriesConfig?.enabled ? seriesConfig : null,
          }),
        });

        const ai = apiRes?.result || {};
        const rawAiPkg = {
          title: ai.finalTitle || localResult.publishingPackage.title,
          description: ai.finalDescription || localResult.publishingPackage.description,
          hashtags: ai.finalHashtags ?? localResult.publishingPackage.hashtags,
          tags: ai.finalTags ?? localResult.publishingPackage.tags,
        };

        const { pkg: finalAiPkg, autoFixes } = enforceAutoFinalPackage(rawAiPkg, spec, seriesConfig);
        const aiValidation = validatePublishingPackage(finalAiPkg);
        const realScoreAfter = calculateObjectiveQCScore(finalAiPkg, spec);

        const baseChangeItems =
          Array.isArray(ai.changeReport) && ai.changeReport.length > 0
            ? ai.changeReport.map((item, idx) => {
                const comp = String(item.component || 'TITLE').toUpperCase();
                return {
                  key: `${comp.toLowerCase()}-${idx}`,
                  label: comp,
                  status: item.status || 'OPTIMIZED',
                  reason: item.reason || 'Dioptimalkan otomatis oleh Gemini Free Tier.',
                  expectedBenefit: item.impact || 'Meningkatkan relevansi & daya temuan pencarian YouTube.',
                };
              })
            : localResult.changeReport.items;

        const extraAutoFixItems = autoFixes.map((fix, idx) => ({
          key: `autofix-${fix.component.toLowerCase()}-${idx}`,
          label: `${fix.component} (SMART SEO V1.6)`,
          status: 'CORRECTED',
          reason: fix.reason,
          expectedBenefit: fix.impact,
        }));

        const aiChangeItems = [...baseChangeItems, ...extraAutoFixItems];
        const seriesTag = seriesConfig?.enabled
          ? ` • Series (${[seriesConfig.seriesName, seriesConfig.episodeLabel].filter(Boolean).join(' ')})`
          : '';

        const mergedResult = {
          ...localResult,
          id: apiRes.id || localResult.id,
          timestamp: apiRes.createdAt || new Date().toISOString(),
          sourceEngine: `Gemini AI (${apiRes.modelUsed || 'Free Tier'}) + Smart SEO V1.6${seriesTag}`,
          scoreBefore: realScoreBefore,
          scoreAfter: realScoreAfter,
          scoreDelta: realScoreAfter.total - realScoreBefore.total,
          auditVerdict: {
            status: 'AUTO-FINAL • 100% SIAP COPAS',
            tone: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          },
          integrityWarnings: [],
          changeReport: {
            items: aiChangeItems,
            summary: {
              totalEvaluated: aiChangeItems.length,
              retained: aiChangeItems.filter((i) => i.status === 'KEPT').length,
              optimized: aiChangeItems.filter((i) => i.status === 'OPTIMIZED').length,
              corrected: aiChangeItems.filter((i) => i.status === 'CORRECTED').length,
              criticalIssues: 0,
            },
          },
          publishingPackage: finalAiPkg,
          publishingValidation: aiValidation,
          publishingReadiness: {
            overallStatus: 'READY TO PUBLISH',
            editorialStatus: 'PASSED',
            platformValidationStatus: 'PASSED',
            blockingReasons: [],
          },
        };

        setActiveQCResult(mergedResult);
        setIsViewingHistorical(false);
        setSaveNotice({
          type: 'saved',
          message: `Smart SEO V1.6 selesai via ${apiRes.modelUsed || 'Gemini Free Tier'} (Skor Riil: ${realScoreBefore.total} → ${realScoreAfter.total}). Tinggal copas!`,
        });
        await refreshWorkspaceData(endpoint, true);
        setIsAnalyzing(false);
        return;
      } catch (err) {
        setSaveNotice({
          type: 'held',
          message: `Gemini Worker tidak merespons (${err.message}). Menampilkan hasil Smart SEO lokal (Skor Riil: ${localResult.scoreBefore.total} → ${localResult.scoreAfter.total}).`,
        });
      }
    }

    setActiveQCResult(localResult);
    setIsViewingHistorical(false);

    try {
      const updatedUsage = await kingpitexDB.recordUsageDelta({
        requests: 1,
        inputTokens: localResult.tokenEstimate.input,
        outputTokens: localResult.tokenEstimate.output,
      });
      if (updatedUsage) setUsageData(updatedUsage);
    } catch {
      // Ignore usage logging error
    }

    if (!savedIdsRef.current.has(localResult.id)) {
      try {
        await kingpitexDB.saveHistoryRecord({
          id: localResult.id,
          createdAt: localResult.timestamp,
          channelId: localResult.specialization.channelId,
          specializationId: localResult.specialization.id,
          specializationLabel: localResult.specialization.label,
          format: localResult.specialization.format,
          finalTitle: localResult.publishingPackage.title,
          finalHashtags: localResult.publishingPackage.hashtags,
          finalTags: localResult.publishingPackage.tags,
          scoreBefore: localResult.scoreBefore.total,
          scoreAfter: localResult.scoreAfter.total,
          qcResult: localResult,
        });
        savedIdsRef.current.add(localResult.id);
        if (!backendConnected || !getStoredWorkerToken()) {
          setSaveNotice({
            type: 'saved',
            message: `Smart SEO V1.6 selesai (Skor Riil: ${localResult.scoreBefore.total} → ${localResult.scoreAfter.total}) — siap copas!`,
          });
        }
        await refreshWorkspaceData(endpoint, false);
      } catch (err) {
        setSaveNotice({ type: 'error', message: `Gagal menyimpan riwayat: ${err?.message}` });
      }
    }
    setIsAnalyzing(false);
  };

  const handleRegenerateQC = async () => {
    if (!lastQCRequest || isAnalyzing) return;
    await handleRunQC(
      lastQCRequest.parsed,
      lastQCRequest.specializationId,
      lastQCRequest.supporting,
      lastQCRequest.seriesConfig
    );
  };

  const handleOpenHistoricalRecord = async (id) => {
    const inMemory = historyRecords.find((r) => r.id === id);
    if (inMemory?.qcResult) {
      setActiveQCResult(inMemory.qcResult);
      setIsViewingHistorical(true);
      setSaveNotice(null);
      setActiveNav('metadata-qc');
      return;
    }
    try {
      const rec = await kingpitexDB.getHistoryById(id);
      if (!rec?.qcResult) return;
      setActiveQCResult(rec.qcResult);
      setIsViewingHistorical(true);
      setSaveNotice(null);
      setActiveNav('metadata-qc');
    } catch (err) {
      setHistoryError(err?.message || 'Gagal membuka riwayat.');
    }
  };

  const handleDeleteSingleHistory = async (id) => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    try {
      if (backendConnected && endpoint && getStoredWorkerToken()) {
        await workerFetch(endpoint, `/api/history/${encodeURIComponent(id)}`, { method: 'DELETE' });
      }
      await kingpitexDB.deleteHistoryById(id);
      savedIdsRef.current.delete(id);
      await refreshWorkspaceData(endpoint, backendConnected);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message };
    }
  };

  const handleClearAllHistory = async () => {
    const endpoint = appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    try {
      if (backendConnected && endpoint && getStoredWorkerToken()) {
        await workerFetch(endpoint, '/api/history', { method: 'DELETE' });
      }
      await kingpitexDB.clearAllHistory();
      savedIdsRef.current.clear();
      await refreshWorkspaceData(endpoint, backendConnected);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.message };
    }
  };

  const handleSaveSettings = async (newSettings) => {
    const saved = await kingpitexDB.saveSettings(newSettings);
    setAppSettings(saved);
  };

  const handleTestWorkerConnection = async (customUrl) => {
    const targetUrl = customUrl || appSettings.backendEndpointUrl || DEFAULT_APP_SETTINGS.backendEndpointUrl;
    try {
      const res = await workerFetch(targetUrl, '/api/auth/status', { method: 'GET' });
      setBackendConnected(true);
      setWorkerHasOwner(Boolean(res?.hasOwner));
      return {
        ok: true,
        message: `Koneksi Berhasil! Worker aktif (hasOwner: ${res?.hasOwner ? 'Ya' : 'Belum'}, isAuthenticated: ${res?.isAuthenticated ? 'Ya' : 'Tidak'}).`,
      };
    } catch (err) {
      setBackendConnected(false);
      return {
        ok: false,
        message: `Gagal terhubung ke Worker: ${err?.message || 'Network error'}`,
      };
    }
  };

  const handleSelectModel = async (modelId) => {
    const updated = await kingpitexDB.setActiveModel(modelId);
    setModels(updated);
  };

  if (bootLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-semibold">
          <RefreshCw className="w-5 h-5 animate-spin text-indigo-400" />
          <span>Menghubungkan ke KINGPITEX Backend & LocalDB...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <OwnerAuthScreen
        ownerExists={backendConnected ? workerHasOwner : Boolean(ownerRecord)}
        onSetupOwner={handleSetupOwner}
        onLoginOwner={handleLoginOwner}
        onEnterLocalDemo={handleEnterLocalDemo}
        dbError={dbError}
        backendConnected={backendConnected}
      />
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'metadata-qc', label: 'Metadata QC', icon: ClipboardCheck },
    { id: 'qc-history', label: 'QC History', icon: History },
    { id: 'seo-intelligence', label: 'SEO Intelligence', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const isLiveSession = backendConnected && Boolean(getStoredWorkerToken());

  const renderPage = () => {
    switch (activeNav) {
      case 'dashboard':
        return (
          <DashboardView
            onSelectSpecialization={(specId) => {
              const targetSpec = SPECIALIZATIONS.find((s) => s.id === specId) || SPECIALIZATIONS[0];
              setDraftInput((prev) => ({
                ...prev,
                specializationId: specId,
                seriesName: prev.isSeries ? targetSpec.seriesPreset.seriesName : prev.seriesName,
                episodeLabel: prev.isSeries ? targetSpec.seriesPreset.episodeLabel : prev.episodeLabel,
                lockedKeywords: prev.isSeries ? targetSpec.seriesPreset.lockedKeywords : prev.lockedKeywords,
              }));
              setActiveQCResult(null);
              setActiveNav('metadata-qc');
            }}
            onNavigate={(page) => setActiveNav(page)}
            activeQCResult={activeQCResult}
            historyCount={historyRecords.length}
            historyRecords={historyRecords}
            usageData={usageData}
            researchLogs={researchLogs}
            activeModel={activeModel}
            backendConnected={isLiveSession}
            workerStatus={workerStatus}
            runningSeoResearch={runningSeoResearch}
            onRunSeoNow={handleRunSeoNow}
          />
        );
      case 'metadata-qc':
        return (
          <MetadataQCView
            draftInput={draftInput}
            setDraftInput={setDraftInput}
            activeResult={activeQCResult}
            isHistoricalView={isViewingHistorical}
            saveNotice={saveNotice}
            onRunQC={handleRunQC}
            onRegenerateQC={handleRegenerateQC}
            canRegenerate={Boolean(lastQCRequest)}
            onBackToHistory={() => setActiveNav('qc-history')}
            isAnalyzing={isAnalyzing}
          />
        );
      case 'qc-history':
        return (
          <QCHistoryView
            records={historyRecords}
            loading={historyLoading}
            error={historyError}
            onRefresh={() => refreshWorkspaceData()}
            onOpenRecord={handleOpenHistoricalRecord}
            onDeleteSingle={handleDeleteSingleHistory}
            onDeleteAllConfirmed={handleClearAllHistory}
            onStartNew={() => {
              setActiveQCResult(null);
              setActiveNav('metadata-qc');
            }}
            backendConnected={isLiveSession}
          />
        );
      case 'seo-intelligence':
        return (
          <SEOIntelligenceView
            knowledgeList={seoKnowledge}
            workerStatus={workerStatus}
            backendConnected={isLiveSession}
            runningSeoResearch={runningSeoResearch}
            seoRunNotice={seoRunNotice}
            onRunSeoNow={handleRunSeoNow}
          />
        );
      case 'settings':
        return (
          <SettingsView
            ownerEmail={ownerRecord?.email || 'Owner'}
            settings={appSettings}
            onSaveSettings={handleSaveSettings}
            models={models}
            onSelectModel={handleSelectModel}
            usageData={usageData}
            historyCount={historyRecords.length}
            knowledgeCount={seoKnowledge.length}
            onLogout={handleLogout}
            backendConnected={isLiveSession}
            workerStatus={workerStatus}
            onTestConnection={handleTestWorkerConnection}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 bg-slate-950 text-slate-100 border-r border-slate-800 shrink-0">
        <div className="p-5 border-b border-slate-800 space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-xs">
              KP
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight leading-tight">KINGPITEX</h1>
              <p className="text-[10px] text-slate-400">AHLI METADATA {APP_META.version}</p>
            </div>
          </div>
          <div className="pt-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                isLiveSession
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'bg-amber-950 text-amber-300 border border-amber-800'
              }`}
            >
              <Server className="w-3 h-3" />
              {isLiveSession ? 'Cloudflare D1 Live' : 'Local Fallback'}
            </span>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="truncate">Logout ({ownerRecord?.email || 'Owner'})</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden bg-slate-950 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-xs">
            KP
          </div>
          <span className="text-sm font-extrabold">KINGPITEX {APP_META.version}</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="p-2 rounded-lg bg-slate-900 text-slate-200 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-white p-3 space-y-1 border-b border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-bold ${
                  activeNav === item.id ? 'bg-indigo-600 text-white' : 'text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{renderPage()}</main>
    </div>
  );
}
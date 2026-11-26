// src/lib/security.js
// =====================================================================
//  CAMADA DE SEGURANÇA FRONTEND — Mundial Imóveis
//  Centraliza: validação de inputs, sanitização, rate limit, honeypot,
//  trim de API responses, proteção contra XSS, e utilitários de cookies.
// =====================================================================

// ─────────────────────────────────────────────
//  1. SANITIZAÇÃO DE STRINGS (proteção XSS)
//  Por quê: evita que um usuário injete <script> em campos de texto
//  que são exibidos no HTML.
// ─────────────────────────────────────────────
export function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim();
}

// ─────────────────────────────────────────────
//  2. VALIDAÇÃO DE INPUTS
//  Por quê: garante que os dados enviados pelos formulários respeitam
//  o formato esperado antes de qualquer processamento.
// ─────────────────────────────────────────────
export const validators = {
  name: (v) => typeof v === 'string' && v.trim().length >= 2 && v.trim().length <= 100,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: (v) => /^[\d\s\(\)\-\+]{8,20}$/.test(v),
  message: (v) => typeof v === 'string' && v.trim().length >= 10 && v.trim().length <= 2000,
  price: (v) => typeof v === 'number' && v >= 0 && v <= 999_999_999,
  area: (v) => typeof v === 'number' && v >= 0 && v <= 99_999,
  url: (v) => {
    try { new URL(v); return true; } catch { return false; }
  },
};

export function validateForm(data, schema) {
  const errors = {};
  for (const [field, validator] of Object.entries(schema)) {
    if (!validator(data[field])) {
      errors[field] = `Campo "${field}" inválido.`;
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

// ─────────────────────────────────────────────
//  3. RATE LIMITING no FRONTEND (debounce de envio)
//  Por quê: impede que um bot envie centenas de formulários por segundo.
//  Complementa o rate limit do servidor (que deve existir no backend).
// ─────────────────────────────────────────────
const submitTimestamps = {};

export function checkRateLimit(formId, limitMs = 10_000) {
  const now = Date.now();
  const last = submitTimestamps[formId] || 0;
  if (now - last < limitMs) {
    const remaining = Math.ceil((limitMs - (now - last)) / 1000);
    return { allowed: false, message: `Aguarde ${remaining}s antes de tentar novamente.` };
  }
  submitTimestamps[formId] = now;
  return { allowed: true };
}

// ─────────────────────────────────────────────
//  4. HONEYPOT FIELD (bot protection)
//  Por quê: bots tendem a preencher todos os campos de formulário.
//  Um campo oculto ao usuário real, se preenchido, indica um bot.
//  Como usar: inclua <input name="website" style={{display:'none'}} />
//  no formulário e valide com isHoneypotEmpty() antes de submeter.
// ─────────────────────────────────────────────
export function isHoneypotEmpty(value) {
  return !value || value.trim() === '';
}

// ─────────────────────────────────────────────
//  5. TRIM DE RESPOSTAS DE API (data minimization)
//  Por quê: não exponha campos desnecessários de objetos que vêm
//  do backend — só trafegue o que a UI de fato precisa exibir.
// ─────────────────────────────────────────────
export function trimPropertyResponse(raw) {
  if (!raw) return null;
  return {
    id: raw.id,
    title: sanitizeString(raw.title),
    transaction_type: raw.transaction_type,
    property_type: raw.property_type,
    price: raw.price,
    city: sanitizeString(raw.city),
    neighborhood: sanitizeString(raw.neighborhood),
    bedrooms: raw.bedrooms,
    bathrooms: raw.bathrooms,
    parking_spots: raw.parking_spots,
    area: raw.area,
    description: sanitizeString(raw.description),
    features: Array.isArray(raw.features) ? raw.features.map(sanitizeString) : [],
    images: Array.isArray(raw.images) ? raw.images.slice(0, 20) : [],
    // Nunca exponha: owner_id, internal_notes, raw_contact_info, etc.
  };
}

export function trimLeadResponse(raw) {
  if (!raw) return null;
  return {
    id: raw.id,
    name: sanitizeString(raw.name),
    status: raw.status,
    created_at: raw.created_at,
    // Nunca exponha email/telefone completos para usuários não-admin
  };
}

// ─────────────────────────────────────────────
//  6. PROTEÇÃO DE COOKIES
//  Por quê: cookies com httpOnly e Secure são inacessíveis ao JS,
//  reduzindo risco de roubo por XSS. SameSite=Strict bloqueia CSRF.
//  Nota: httpOnly SÓ pode ser definido pelo servidor (backend).
//  Este utilitário é para cookies que o frontend precisa escrever.
// ─────────────────────────────────────────────
export const CookieOptions = {
  secure: true,       // Apenas HTTPS
  sameSite: 'Strict', // Bloqueia CSRF
  path: '/',
};

export function setSecureCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict${secure}`;
}

export function getSecureCookie(name) {
  const match = document.cookie.match(new RegExp('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)'));
  return match ? decodeURIComponent(match[2]) : null;
}

export function deleteSecureCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict`;
}

// ─────────────────────────────────────────────
//  7. VALIDAÇÃO DE UPLOAD DE ARQUIVOS
//  Por quê: evita uploads de arquivos maliciosos (.exe, .php, scripts).
//  Restringe tamanho e tipo MIME antes de enviar ao servidor.
// ─────────────────────────────────────────────
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE_MB = 5;

export function validateFileUpload(file) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { valid: false, error: 'Tipo de arquivo não permitido. Use JPEG, PNG, WebP ou GIF.' };
  }
  if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
    return { valid: false, error: `Arquivo muito grande. Máximo ${MAX_FILE_SIZE_MB}MB.` };
  }
  return { valid: true };
}

// ─────────────────────────────────────────────
//  8. CONTENT SECURITY POLICY (CSP) — aplicada via meta tag
//  Por quê: limita de quais origens scripts, estilos e imagens
//  podem ser carregados, mitigando XSS e injeção de conteúdo.
//  Nota: a versão mais segura é via HTTP Header (veja vercel.json).
// ─────────────────────────────────────────────
export const CSP_META = `
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline' https://unpkg.com;
  img-src 'self' data: https: blob:;
  connect-src 'self' https://*.supabase.co;
  font-src 'self' https:;
  frame-ancestors 'none';
`.replace(/\s+/g, ' ').trim();

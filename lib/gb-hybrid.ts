export const UI_ORIGIN = 'https://gbstudynexttopper.vercel.app';
export const UI_HOST = 'gbstudynexttopper.vercel.app';
export const PW_ORIGIN = 'https://pw.delta-verse.xyz';
export const PW_HOST = 'pw.delta-verse.xyz';

export const BRAND_NAME = 'GB STUDY';
export const TELEGRAM_URL = 'https://t.me/GBFreestudy';
export const TELEGRAM_HANDLE = 'GBFreestudy';
export const CONTACT_SUPPORT_URL = 'https://t.me/sarvottamji';
export const CONTACT_SUPPORT_HANDLE = 'sarvottamji';
export const ICON_PAGE_URL = 'https://ibb.co/0R7qc34v';
export const ICON_DIRECT_URL = 'https://i.ibb.co/Q3g9fGSt/1791541921524.png';
export const ICON_LOCAL_PATH = '/gb-icon.png';
export const GB_MEDIA_PATH = '/api/gb-media';

export const DEFAULT_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export const HLS_SIGNING_QUERY_KEYS = [
  'Signature',
  'Key-Pair-Id',
  'Policy',
  'Expires',
  'token',
  'md5',
  'hdnts',
];

export const HOP_BY_HOP_REQUEST_HEADERS = new Set([
  'host',
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-length',
  'accept-encoding',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
  'x-forwarded-port',
  'x-real-ip',
  'true-client-ip',
  'forwarded',
  'via',
  'cdn-loop',
  'cf-connecting-ip',
  'cf-ipcountry',
  'cf-ray',
  'cf-visitor',
  'cf-worker',
  'cf-ew-via',
]);

export const HOP_BY_HOP_RESPONSE_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-encoding',
  'content-length',
  'x-frame-options',
  'strict-transport-security',
  'nel',
  'report-to',
  'reporting-endpoints',
  'set-cookie',
]);

const HEX24_RE = /^[0-9a-f]{24}$/i;

export function isHex24(val: string | null | undefined): val is string {
  return typeof val === 'string' && HEX24_RE.test(val.trim());
}

export function extractHex24(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') {
    const t = val.trim();
    return HEX24_RE.test(t) ? t : '';
  }
  if (typeof val === 'object') {
    const o = val as Record<string, unknown>;
    return (
      extractHex24(o.batchSubjectId) ||
      extractHex24(o._id) ||
      extractHex24(o.id) ||
      extractHex24(o.subjectId) ||
      ''
    );
  }
  return '';
}

export function parseIpv4Parts(ip: string): number[] | null {
  const m = ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return null;
  const parts = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
  if (parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return parts;
}

export function isIpLiteral(host: string): boolean {
  return Boolean(parseIpv4Parts(host)) || host.includes(':');
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  let ip = rawIp.trim().toLowerCase();
  if (ip.startsWith('[') && ip.endsWith(']')) {
    ip = ip.slice(1, -1);
  }
  const zoneIdx = ip.indexOf('%');
  if (zoneIdx >= 0) {
    ip = ip.slice(0, zoneIdx);
  }
  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  const parts = parseIpv4Parts(ip);
  if (parts) {
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true;
    return false;
  }
  if (ip.includes(':')) {
    if (ip === '::' || ip === '::1') return true;
    if (ip.startsWith('fe8') || ip.startsWith('fe9') || ip.startsWith('fea') || ip.startsWith('feb')) return true;
    if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('ff')) return true;
    return false;
  }
  return true;
}

export function isAllowedExternalMediaUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
    if (!host) return null;
    if (
      host === 'localhost' ||
      host.endsWith('.localhost') ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host === 'metadata.google.internal'
    ) {
      return null;
    }
    if (isIpLiteral(host) && isPrivateOrReservedIp(host)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function rewriteBrandAndOriginStrings(text: string, proxyOrigin: string): string {
  const escapedProxy = proxyOrigin.replace(/\//g, '\\/');
  return text
    .replace(/https:\\\/\\\/gbstudynexttopper\.vercel\.app/g, escapedProxy)
    .replace(/https:\/\/gbstudynexttopper\.vercel\.app/g, proxyOrigin)
    .replace(/https:\\\/\\\/pw\.delta-verse\.xyz/g, escapedProxy)
    .replace(/https:\/\/pw\.delta-verse\.xyz/g, proxyOrigin)
    .replace(/https:\\\/\\\/i\.ibb\.co\\\/Q3g9fGSt\\\/1791541921524\.png/g, ICON_LOCAL_PATH)
    .replace(/https:\/\/i\.ibb\.co\/Q3g9fGSt\/1791541921524\.png/g, ICON_LOCAL_PATH)
    .replace(/Next Toppers - GB STUDY/g, BRAND_NAME)
    .replace(/https:\/\/t\.me\/LearnX_9\/58/g, TELEGRAM_URL)
    .replace(/https:\/\/t\.me\/LearnX_9/g, TELEGRAM_URL)
    .replace(/LearnX_9\/58/g, TELEGRAM_HANDLE)
    .replace(/LearnX_9/g, TELEGRAM_HANDLE)
    .replace(/https:\/\/t\.me\/Mikkimeoww/g, CONTACT_SUPPORT_URL)
    .replace(/Mikkimeoww/g, CONTACT_SUPPORT_HANDLE)
    .replace(/https:\/\/t\.me\/delta_dv/g, TELEGRAM_URL)
    .replace(/https:\/\/telegram\.me\/delta_dv/g, TELEGRAM_URL)
    .replace(/@delta_dv/g, TELEGRAM_URL)
    .replace(/Delta Verse/g, BRAND_NAME)
    .replace(/DeltaVerse/g, BRAND_NAME);
}

const GB_LAYOUT_ENHANCER = `;(function(){try{if(typeof window==='undefined')return;if(!window.__gbWoPatched&&typeof window.open==='function'){window.__gbWoPatched=1;var _wo=window.open.bind(window);window.open=function(u,t,f){var w=_wo(u,t,f);if(!w&&u&&typeof u==='string'&&u!=='about:blank'){try{var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove();}catch(e){}}return w;};}function applyCleanStyle(){try{if(!document.querySelector('#gb-platform-clean')){var st=document.createElement('style');st.id='gb-platform-clean';st.textContent='a[data-gb-downloads="1"], #gb-downloads-btn, a[href*="download"], a[href*="zips"] { display: none !important; }';(document.head||document.documentElement).appendChild(st);}}catch(e){}}function fixSidebar(){try{var navs=document.querySelectorAll('nav');navs.forEach(function(nav){nav.querySelectorAll('a').forEach(function(a){var h=a.getAttribute('href')||'';var txt=(a.textContent||'').trim().toLowerCase();if(a.getAttribute('data-gb-downloads')==='1'||h.includes('download')||h.includes('zip')||txt.includes('platform zip')||txt.includes('download')){a.remove();}});});var fb=document.querySelector('#gb-downloads-btn');if(fb)fb.remove();}catch(e){}}function fixBanners(){try{document.querySelectorAll('img').forEach(function(img){var s=img.getAttribute('src')||img.src||'';if(!s||s.trim()===''||s.includes('undefined')||s.includes('null')){img.src='/gb-icon.png';}if(!img.dataset.gbErr){img.dataset.gbErr='1';img.addEventListener('error',function(){this.src='/gb-icon.png';});}});}catch(e){}}function runAll(){applyCleanStyle();fixSidebar();fixBanners();}function start(){if(window.__gbEnhancerOn)return;window.__gbEnhancerOn=1;runAll();setInterval(runAll,1000);}if(document.readyState==='complete'){setTimeout(start,1200);}else{window.addEventListener('load',function(){setTimeout(start,1200);},{once:true});}}catch(e){}})();`;

export function rewriteNtHtmlOrRsc(body: string, proxyOrigin: string, isFullHtml: boolean, pathname = ''): string {
  let out = body;

  if (isFullHtml) {
    // Strip upstream edge-injected <head> scripts that aren't in React's tree (cause of React #418)
    out = out.replace(/<script>document\.querySelectorAll\([\s\S]*?\}\)\(\);<\/script>/g, '');
    out = out.replace(/<script[^>]*googletagmanager\.com\/gtm\.js[^>]*><\/script>/gi, '');
    out = out.replace(/<title>Next Toppers - GB STUDY<\/title>/gi, `<title>${BRAND_NAME}</title>`);

    // Align SSR <aside> Batches link with /study/batches and active highlight matching 7891 M()
    const isBatchesRoute = pathname === '/study/batches' || pathname.startsWith('/study/batches/');
    out = out.replace(/<aside\b[\s\S]*?<\/aside>/, (asideHtml) =>
      asideHtml.replace(
        /<a href="\/study\/nexttoppers">([\s\S]*?)<\/a>/,
        (_full, inner: string) => {
          const updatedInner = isBatchesRoute
            ? inner.replace('hover:bg-foreground/20 text-background', 'bg-foreground/90 !text-background')
            : inner;
          return `<a href="/study/batches">${updatedInner}</a>`;
        },
      ),
    );

    // Restore Batches link inside /contact SSR Resources & Links so it matches contact/page client JS (#418)
    out = out.replace(
      /(<a href="\/study"([^>]*)>Study Home<\/a>)(<a href="\/study\/mybatches")/g,
      '$1<a href="/study/batches"$2>Batches</a>$3',
    );
  }

  out = rewriteBrandAndOriginStrings(out, proxyOrigin);
  return out;
}

export function rewriteNtJsChunk(body: string, proxyOrigin: string, pathname = ''): string {
  let out = rewriteBrandAndOriginStrings(body, proxyOrigin);

  // Sync sidebar array in 7891 chunk with upstream's 6-link SSR <aside> to prevent React #418 hydration mismatch
  out = out.replace(
    /\[\{icon:"study",text:"Study",href:"\/study"\},[\s\S]*?\{icon:"contact",text:"Contact Us",href:"\/contact"\}\]/,
    '[{icon:"study",text:"Study",href:"/study"},{icon:"nexttoppers",text:"Batches",href:"/study/batches"},{icon:"mybatches",text:"My Batches",href:"/study/mybatches"},{icon:"history",text:"History",href:"/history"},{icon:"telegram",text:"Join Telegram",href:o||"/contact"},{icon:"contact",text:"Contact Us",href:"/contact"}]',
  );

  // Safe localStorage guards inside restricted third-party iframe previews
  out = out.replace(
    /let e=localStorage\.getItem\("USER_THEME"\);("LIGHT"===e\|\|"DARK"===e\|\|"SYSTEM"===e)\?(\w+)\(e\):localStorage\.setItem\("USER_THEME","SYSTEM"\)/g,
    'try{let e=localStorage.getItem("USER_THEME");($1)?$2(e):localStorage.setItem("USER_THEME","SYSTEM")}catch(e){}',
  );
  out = out.replace(
    'localStorage.setItem("USER_THEME",o)',
    '(()=>{try{localStorage.setItem("USER_THEME",o)}catch(e){}})()',
  );

  // Guard window.fetch override in watch/layout and live/layout when window.fetch has only a getter
  out = out.replace(
    /let ([a-zA-Z0-9_$]+)=window\.fetch;return window\.fetch=([\s\S]{10,1500}?),\(\)=>\{window\.fetch=\1\}/g,
    'let $1=window.fetch;try{window.fetch=$2}catch(err){}return()=>{try{window.fetch=$1}catch(err){}}',
  );

  // Guard popup window.open("", "_blank") when opening PDFs inside sandboxed iframes
  out = out.replace(
    /let ([a-zA-Z0-9_$]+)=window\.open\("","_blank"\);/g,
    'let $1=null;try{$1=window.open("","_blank")}catch(_){};',
  );

  // Disable HLS.js blob Web Workers to avoid CSP/sandbox Worker errors
  out = out.replace(/enableWorker:!0/g, 'enableWorker:!1');

  if (pathname.includes('/chunks/app/layout-')) {
    out = `${GB_LAYOUT_ENHANCER}\n${out}`;
  }

  return out;
}

export function rewriteNtJsonResponse(pathname: string, body: string, proxyOrigin: string): string {
  const rewritten = rewriteBrandAndOriginStrings(body, proxyOrigin);
  try {
    const data = JSON.parse(rewritten) as Record<string, unknown>;

    if (pathname === '/api/auth/serverInfo') {
      data.webName = BRAND_NAME;
      data.sidebarTitle = BRAND_NAME;
      data.sidebarLogoUrl = ICON_LOCAL_PATH;
      data.tg_channel = TELEGRAM_URL;
      data.tg_username = TELEGRAM_HANDLE;
      data.tg_bot = CONTACT_SUPPORT_HANDLE;
      return JSON.stringify(data);
    }

    if (pathname === '/api/AllBatches' && Array.isArray(data.data) && !Array.isArray(data.batches)) {
      data.batches = data.data;
      return JSON.stringify(data);
    }
  } catch {
    // Non-JSON or malformed JSON passes through cleanly
  }
  return rewritten;
}

export function rewriteCspHeader(csp: string): string {
  return csp
    .replace(/frame-ancestors[^;]*(;|$)/gi, '')
    .replace(/img-src\s+/gi, 'img-src https://i.ibb.co https://ibb.co ')
    .replace(/style-src\s+/gi, "style-src 'unsafe-inline' https://fonts.googleapis.com ")
    .replace(/font-src\s+/gi, 'font-src https://fonts.gstatic.com ')
    .trim();
}

export function shouldRouteApiToPwDirect(pathname: string): boolean {
  return (
    pathname === '/api/stream-proxy' ||
    pathname === '/api/get-video-url' ||
    pathname === '/api/get-otp' ||
    pathname === '/api/guest/create' ||
    pathname === '/api/guest/check-session' ||
    pathname.startsWith('/api/verify/') ||
    pathname.startsWith('/api/tests/') ||
    pathname.startsWith('/api/aura-media/')
  );
}

export function shouldFallbackApiToPw(pathname: string): boolean {
  return (
    pathname === '/api/AllBatches' ||
    pathname === '/api/searchBatch' ||
    pathname === '/api/BatchInfo' ||
    pathname === '/api/SubjectInfo' ||
    pathname === '/api/TopicInfo' ||
    pathname === '/api/Schedule' ||
    pathname === '/api/GetPdf' ||
    pathname === '/api/todays-schedule' ||
    pathname === '/api/weekly-schedules' ||
    pathname === '/api/get-user-details-list'
  );
}

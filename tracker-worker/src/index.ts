import { renderLoginHtml, renderDashboardHtml } from './adminPage';

export interface Env {
  DB: D1Database;
  ADMIN_SECRET?: string;
  ALLOWED_ORIGIN?: string;
}

const SESSION_COOKIE = 'donkden_admin';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

let schemaInitialized = false;

async function ensureSchema(db: D1Database): Promise<void> {
  if (schemaInitialized) return;
  await db.batch([
    db.prepare(
      `CREATE TABLE IF NOT EXISTS visits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        visited_at TEXT NOT NULL,
        vn_date TEXT NOT NULL,
        ip TEXT NOT NULL,
        country TEXT NOT NULL,
        region TEXT NOT NULL,
        city TEXT NOT NULL,
        isp TEXT NOT NULL,
        timezone TEXT NOT NULL,
        user_agent TEXT NOT NULL,
        path TEXT NOT NULL,
        referrer TEXT NOT NULL,
        lang_mode TEXT NOT NULL
      )`
    ),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_visits_time ON visits(visited_at DESC)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_visits_vn_date ON visits(vn_date)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_visits_ip ON visits(ip)`),
  ]);
  schemaInitialized = true;
}

function getCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const allowedOrigin = env.ALLOWED_ORIGIN || 'https://cosmicvn-blip.github.io';
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  const allow = origin === allowedOrigin || isLocal ? origin : allowedOrigin;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function toHex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function sha256Bytes(text: string): Promise<Uint8Array> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return new Uint8Array(digest);
}

async function constantTimePasswordMatch(input: string, secret: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256Bytes(input), sha256Bytes(secret)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function hmacSign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return toHex(sig);
}

function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

async function createSessionToken(secret: string): Promise<string> {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = String(exp);
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

async function verifySession(request: Request, env: Env): Promise<boolean> {
  if (!env.ADMIN_SECRET) return false;
  const cookies = parseCookies(request.headers.get('Cookie'));
  const token = cookies[SESSION_COOKIE];
  if (!token) return false;
  const dot = token.indexOf('.');
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expectedSig = await hmacSign(payload, env.ADMIN_SECRET);
  return constantTimePasswordMatch(sig, expectedSig);
}

function vnTodayDate(): string {
  const now = new Date(Date.now() + 7 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

function cleanStr(val: unknown, maxLen: number): string {
  return String(val ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function escapeCsvCell(val: unknown): string {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'OPTIONS' && pathname === '/api/visit') {
      return new Response(null, { status: 204, headers: getCorsHeaders(request, env) });
    }

    if (pathname === '/health') {
      return Response.json({ ok: true, service: 'donkden-90k-acres-tracker' });
    }

    // Public visit tracking beacon
    if (request.method === 'POST' && pathname === '/api/visit') {
      const cors = getCorsHeaders(request, env);
      try {
        await ensureSchema(env.DB);
        const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
        const cf = (request as Request & { cf?: IncomingRequestCfProperties }).cf;

        const ip = cleanStr(request.headers.get('CF-Connecting-IP') || '0.0.0.0', 64);
        const country = cleanStr(cf?.country || 'Unknown', 16);
        const region = cleanStr(cf?.region || '', 64);
        const city = cleanStr(cf?.city || '', 64);
        const isp = cleanStr(cf?.asOrganization || '', 96);
        const timezone = cleanStr(cf?.timezone || '', 64);
        const userAgent = cleanStr(request.headers.get('User-Agent') || '', 240);
        const path = cleanStr(body.path || '/', 120);
        const referrer = cleanStr(body.referrer || '', 180);
        const langMode = cleanStr(body.langMode || '', 16);

        await env.DB.prepare(
          `INSERT INTO visits (visited_at, vn_date, ip, country, region, city, isp, timezone, user_agent, path, referrer, lang_mode)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            new Date().toISOString(),
            vnTodayDate(),
            ip,
            country,
            region,
            city,
            isp,
            timezone,
            userAgent,
            path,
            referrer,
            langMode
          )
          .run();

        return Response.json({ ok: true }, { headers: cors });
      } catch {
        return Response.json({ ok: false }, { status: 500, headers: cors });
      }
    }

    // Owner-only private login & dashboard
    if (pathname === '/admin' || pathname === '/admin/') {
      if (!env.ADMIN_SECRET) {
        return new Response('ADMIN_SECRET is not configured on this Worker yet.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
      const authed = await verifySession(request, env);
      return new Response(authed ? renderDashboardHtml() : renderLoginHtml(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }

    if (request.method === 'POST' && pathname === '/admin/login') {
      if (!env.ADMIN_SECRET) {
        return new Response('ADMIN_SECRET not configured.', { status: 503 });
      }
      const form = await request.formData();
      const secretInput = String(form.get('secret') || '');
      const valid = await constantTimePasswordMatch(secretInput, env.ADMIN_SECRET);
      if (!valid) {
        return new Response(renderLoginHtml('Sai mật khẩu quản trị. Vui lòng thử lại.'), {
          status: 401,
          headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
        });
      }
      const token = await createSessionToken(env.ADMIN_SECRET);
      const secureFlag = url.protocol === 'https:' ? '; Secure' : '';
      return new Response(null, {
        status: 302,
        headers: {
          Location: '/admin',
          'Set-Cookie': `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=604800${secureFlag}`,
        },
      });
    }

    if (request.method === 'POST' && pathname === '/admin/logout') {
      const secureFlag = url.protocol === 'https:' ? '; Secure' : '';
      return new Response(null, {
        status: 302,
        headers: {
          Location: '/admin',
          'Set-Cookie': `${SESSION_COOKIE}=; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=0${secureFlag}`,
        },
      });
    }

    if (pathname.startsWith('/admin/api/')) {
      const authed = await verifySession(request, env);
      if (!authed) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
      }
      await ensureSchema(env.DB);

      if (request.method === 'GET' && pathname === '/admin/api/stats') {
        const today = vnTodayDate();
        const [summaryRow, todayRow, countriesRes, logsRes] = await Promise.all([
          env.DB.prepare(
            `SELECT COUNT(*) AS totalVisits, COUNT(DISTINCT ip) AS uniqueIps FROM visits`
          ).first<{ totalVisits: number; uniqueIps: number }>(),
          env.DB.prepare(`SELECT COUNT(*) AS todayVisits FROM visits WHERE vn_date = ?`)
            .bind(today)
            .first<{ todayVisits: number }>(),
          env.DB.prepare(
            `SELECT country, COUNT(*) AS visits, COUNT(DISTINCT ip) AS unique_ips
             FROM visits GROUP BY country ORDER BY visits DESC LIMIT 30`
          ).all(),
          env.DB.prepare(
            `SELECT id, visited_at, ip, country, region, city, isp, timezone, user_agent, path, referrer, lang_mode
             FROM visits ORDER BY id DESC LIMIT 200`
          ).all(),
        ]);

        return Response.json(
          {
            summary: {
              totalVisits: Number(summaryRow?.totalVisits || 0),
              uniqueIps: Number(summaryRow?.uniqueIps || 0),
              todayVisits: Number(todayRow?.todayVisits || 0),
            },
            countries: countriesRes.results || [],
            recentLogs: logsRes.results || [],
          },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      }

      if (request.method === 'GET' && pathname === '/admin/api/export.csv') {
        const rows = await env.DB.prepare(
          `SELECT visited_at, ip, country, region, city, isp, timezone, lang_mode, path, referrer, user_agent
           FROM visits ORDER BY id DESC LIMIT 5000`
        ).all();

        const header = [
          'visited_at',
          'ip',
          'country',
          'region',
          'city',
          'isp',
          'timezone',
          'lang_mode',
          'path',
          'referrer',
          'user_agent',
        ].join(',');

        const lines = (rows.results || []).map((r: Record<string, unknown>) =>
          [
            r.visited_at,
            r.ip,
            r.country,
            r.region,
            r.city,
            r.isp,
            r.timezone,
            r.lang_mode,
            r.path,
            r.referrer,
            r.user_agent,
          ]
            .map(escapeCsvCell)
            .join(',')
        );

        return new Response([header, ...lines].join('\n'), {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="donkden-visitor-ips.csv"',
            'Cache-Control': 'no-store',
          },
        });
      }

      if (request.method === 'DELETE' && pathname === '/admin/api/logs') {
        await env.DB.prepare(`DELETE FROM visits`).run();
        return Response.json({ ok: true });
      }
    }

    return new Response('Not found', { status: 404 });
  },
};

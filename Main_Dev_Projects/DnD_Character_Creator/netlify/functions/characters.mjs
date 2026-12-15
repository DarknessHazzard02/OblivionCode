// Made by: Hazzard
// Netlify Function: almacena y sincroniza personajes por Código de Mesa usando Netlify Blobs (site-scoped).
// La lista de personajes es visible con el Código de Mesa; cargar, guardar, borrar, respaldar o sincronizar requiere el Código Numérico (4-8 dígitos).
import { getStore } from '@netlify/blobs';

const TABLE_RE = /^[a-z0-9][a-z0-9_-]{3,31}$/;
const ID_RE = /^[a-zA-Z0-9_-]{4,40}$/;
const PIN_RE = /^\d{4,8}$/;
const MAX_CHAR_BYTES = 48 * 1024;
const MAX_BULK_CHARS = 100;
const MAX_BODY_BYTES = 2 * 1024 * 1024;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function normTable(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

function normPin(raw) {
  return String(raw ?? '').trim();
}

function charKey(table, docId) {
  return `tables/${table}/chars/${docId}`;
}

function metaKey(table) {
  return `tables/${table}/meta`;
}

async function hashPin(table, pin) {
  const bytes = new TextEncoder().encode(`${table}:${pin}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}

function toSummary(rec) {
  const st = rec?.st && typeof rec.st === 'object' ? rec.st : {};
  return {
    docId: rec.docId,
    updatedAt: rec.updatedAt || '',
    summary: {
      nm: typeof st.nm === 'string' ? st.nm.slice(0, 60) : '',
      cls: typeof st.cls === 'string' ? st.cls.slice(0, 30) : '',
      lvl: Number.isInteger(st.lvl) ? st.lvl : 1,
      pl: typeof st.pl === 'string' ? st.pl.slice(0, 40) : ''
    }
  };
}

function validateChar(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return { error: 'Invalid character object.' };
  }
  const docId = String(entry.docId ?? '').trim();
  if (!ID_RE.test(docId)) {
    return { error: 'Invalid character docId (4-40 alphanumeric, _ or -).' };
  }
  if (!entry.st || typeof entry.st !== 'object' || Array.isArray(entry.st)) {
    return { error: 'Missing character sheet (st).' };
  }
  const record = {
    v: 1,
    docId,
    updatedAt: typeof entry.updatedAt === 'string' && !Number.isNaN(Date.parse(entry.updatedAt))
      ? entry.updatedAt
      : new Date().toISOString(),
    st: entry.st,
    pl: entry.pl && typeof entry.pl === 'object' && !Array.isArray(entry.pl) ? entry.pl : null,
    mesa: entry.mesa && typeof entry.mesa === 'object' && !Array.isArray(entry.mesa) ? entry.mesa : null
  };
  const size = new TextEncoder().encode(JSON.stringify(record)).length;
  if (size > MAX_CHAR_BYTES) {
    return { error: `Character "${docId}" exceeds max size (${MAX_CHAR_BYTES} bytes).`, status: 413 };
  }
  return { record };
}

async function verifyExistingPin(store, table, pin) {
  const meta = await store.get(metaKey(table), { type: 'json' });
  if (!meta || typeof meta.pinHash !== 'string' || !meta.pinHash) {
    return { ok: false, status: 428, needsPin: true, error: 'This table has no numeric code yet. Enter a 4-8 digit code and activate it first.' };
  }
  if (!PIN_RE.test(pin)) {
    return { ok: false, status: 403, error: 'Enter a valid numeric code (4-8 digits).' };
  }
  const h = await hashPin(table, pin);
  if (h !== meta.pinHash) {
    return { ok: false, status: 403, error: 'Incorrect numeric code.' };
  }
  return { ok: true, meta };
}

export function createHandler(getStoreFn) {
  return async function handler(req) {
    const method = req.method.toUpperCase();
    const url = new URL(req.url);

    let store;
    try {
      store = getStoreFn();
    } catch {
      return json({ error: 'Storage unavailable.' }, 503);
    }

    if (method === 'GET') {
      const table = normTable(url.searchParams.get('table'));
      if (!TABLE_RE.test(table)) {
        return json({ error: 'Invalid table code (4-32 chars: letters, numbers, - or _).' }, 400);
      }
      const pin = normPin(req.headers.get('x-table-pin') || url.searchParams.get('pin'));
      const id = (url.searchParams.get('id') || '').trim();
      const full = url.searchParams.get('full') === '1';

      // Single character load: requires valid numeric PIN
      if (id) {
        if (!ID_RE.test(id)) return json({ error: 'Invalid character id.' }, 400);
        const check = await verifyExistingPin(store, table, pin);
        if (!check.ok) return json({ error: check.error, ...(check.needsPin ? { needsPin: true } : {}) }, check.status);
        const rec = await store.get(charKey(table, id), { type: 'json' });
        if (!rec) return json({ error: 'Character not found.' }, 404);
        return json({ table, hasPin: true, character: rec });
      }

      // Full table load (for DM sync / table backup): requires valid numeric PIN
      if (full) {
        const check = await verifyExistingPin(store, table, pin);
        if (!check.ok) return json({ error: check.error, ...(check.needsPin ? { needsPin: true } : {}) }, check.status);
        const prefix = `tables/${table}/chars/`;
        const listed = await store.list({ prefix });
        const blobs = Array.isArray(listed?.blobs) ? listed.blobs : [];
        const rows = await Promise.all(
          blobs.map(async b => {
            try {
              return await store.get(b.key, { type: 'json' });
            } catch {
              return null;
            }
          })
        );
        const characters = rows
          .filter(r => r && typeof r === 'object' && r.docId && r.st)
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
        return json({ table, hasPin: true, count: characters.length, characters });
      }

      // Public list view: no PIN needed, returns ONLY summary metadata (no st/pl/mesa)
      const meta = await store.get(metaKey(table), { type: 'json' });
      const hasPin = Boolean(meta && typeof meta.pinHash === 'string' && meta.pinHash);
      const prefix = `tables/${table}/chars/`;
      const listed = await store.list({ prefix });
      const blobs = Array.isArray(listed?.blobs) ? listed.blobs : [];
      const rows = await Promise.all(
        blobs.map(async b => {
          try {
            return await store.get(b.key, { type: 'json' });
          } catch {
            return null;
          }
        })
      );
      const characters = rows
        .filter(r => r && typeof r === 'object' && r.docId && r.st)
        .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
        .map(toSummary);
      return json({ table, hasPin, count: characters.length, characters });
    }

    if (method === 'PUT' || method === 'POST') {
      const rawText = await req.text();
      if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
        return json({ error: 'Request payload too large.' }, 413);
      }
      let body;
      try {
        body = JSON.parse(rawText);
      } catch {
        return json({ error: 'Invalid JSON body.' }, 400);
      }
      const table = normTable(body?.table);
      if (!TABLE_RE.test(table)) {
        return json({ error: 'Invalid table code (4-32 chars: letters, numbers, - or _).' }, 400);
      }
      const pin = normPin(req.headers.get('x-table-pin') || body?.pin);
      if (!PIN_RE.test(pin)) {
        return json({ error: 'Numeric code required (4 to 8 digits).' }, 400);
      }

      const existingMeta = await store.get(metaKey(table), { type: 'json' });
      const h = await hashPin(table, pin);
      if (existingMeta && typeof existingMeta.pinHash === 'string' && existingMeta.pinHash) {
        if (existingMeta.pinHash !== h) {
          return json({ error: 'Incorrect numeric code.' }, 403);
        }
      } else {
        await store.setJSON(metaKey(table), { pinHash: h, updatedAt: new Date().toISOString() });
      }

      // Activate/verify PIN only (useful for locking an existing table)
      if (body.action === 'set-pin') {
        return json({ table, hasPin: true });
      }

      // Bulk restore mode (database backup restore)
      if (Array.isArray(body.characters)) {
        if (body.characters.length > MAX_BULK_CHARS) {
          return json({ error: `Too many characters (max ${MAX_BULK_CHARS}).` }, 400);
        }
        const validated = [];
        for (const item of body.characters) {
          const res = validateChar(item);
          if (res.error) return json({ error: res.error }, res.status || 400);
          validated.push(res.record);
        }
        if (body.replace === true) {
          const prefix = `tables/${table}/chars/`;
          const listed = await store.list({ prefix });
          const keepKeys = new Set(validated.map(r => charKey(table, r.docId)));
          const existing = Array.isArray(listed?.blobs) ? listed.blobs : [];
          await Promise.all(
            existing
              .filter(b => !keepKeys.has(b.key))
              .map(b => store.delete(b.key))
          );
        }
        await Promise.all(
          validated.map(rec => store.setJSON(charKey(table, rec.docId), rec))
        );
        return json({ table, hasPin: true, restored: validated.length, replace: body.replace === true });
      }

      // Single character save
      const res = validateChar({ ...body.character, updatedAt: new Date().toISOString() });
      if (res.error) return json({ error: res.error }, res.status || 400);
      await store.setJSON(charKey(table, res.record.docId), res.record);
      return json({ table, hasPin: true, character: res.record });
    }

    if (method === 'DELETE') {
      const table = normTable(url.searchParams.get('table'));
      const id = (url.searchParams.get('id') || '').trim();
      const pin = normPin(req.headers.get('x-table-pin') || url.searchParams.get('pin'));
      if (!TABLE_RE.test(table)) {
        return json({ error: 'Invalid table code.' }, 400);
      }
      if (!ID_RE.test(id)) {
        return json({ error: 'Invalid character id.' }, 400);
      }
      const check = await verifyExistingPin(store, table, pin);
      if (!check.ok) return json({ error: check.error, ...(check.needsPin ? { needsPin: true } : {}) }, check.status);
      await store.delete(charKey(table, id));
      return json({ table, deleted: id });
    }

    return json({ error: 'Method not allowed.' }, 405);
  };
}

export default createHandler(() => getStore('characters'));

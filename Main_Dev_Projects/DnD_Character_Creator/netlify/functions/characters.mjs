// Made by: Hazzard
// Netlify Function: almacena y sincroniza personajes por Código de Mesa usando Netlify Blobs (site-scoped).
import { getStore } from '@netlify/blobs';

const TABLE_RE = /^[a-z0-9][a-z0-9_-]{3,31}$/;
const ID_RE = /^[a-zA-Z0-9_-]{4,40}$/;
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

function charKey(table, docId) {
  return `tables/${table}/chars/${docId}`;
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

export function createHandler(getStoreFn) {
  return async function handler(req) {
    const method = req.method.toUpperCase();
    const url = new URL(req.url);

    let store;
    try {
      store = getStoreFn();
    } catch (err) {
      return json({ error: 'Storage unavailable.' }, 503);
    }

    if (method === 'GET') {
      const table = normTable(url.searchParams.get('table'));
      if (!TABLE_RE.test(table)) {
        return json({ error: 'Invalid table code (4-32 chars: letters, numbers, - or _).' }, 400);
      }
      const id = (url.searchParams.get('id') || '').trim();
      if (id) {
        if (!ID_RE.test(id)) return json({ error: 'Invalid character id.' }, 400);
        const rec = await store.get(charKey(table, id), { type: 'json' });
        if (!rec) return json({ error: 'Character not found.' }, 404);
        return json({ table, character: rec });
      }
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
      return json({ table, count: characters.length, characters });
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
        return json({ table, restored: validated.length, replace: body.replace === true });
      }

      // Single character save
      const res = validateChar({ ...body.character, updatedAt: new Date().toISOString() });
      if (res.error) return json({ error: res.error }, res.status || 400);
      await store.setJSON(charKey(table, res.record.docId), res.record);
      return json({ table, character: res.record });
    }

    if (method === 'DELETE') {
      const table = normTable(url.searchParams.get('table'));
      const id = (url.searchParams.get('id') || '').trim();
      if (!TABLE_RE.test(table)) {
        return json({ error: 'Invalid table code.' }, 400);
      }
      if (!ID_RE.test(id)) {
        return json({ error: 'Invalid character id.' }, 400);
      }
      await store.delete(charKey(table, id));
      return json({ table, deleted: id });
    }

    return json({ error: 'Method not allowed.' }, 405);
  };
}

export default createHandler(() => getStore('characters'));

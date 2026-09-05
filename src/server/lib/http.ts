// HTTP response helpers for Nitro API routes. Mirror the SolidStart source's
// `data/api.ts` envelope ({ ok, ... }) so the Analog client and any external
// consumer see identical JSON shapes. h3's send() handles serialization.

import { send, setResponseHeader, setResponseStatus } from 'h3';
import type { H3Event } from 'h3';

export function okEnvelope(event: H3Event, data: Record<string, unknown>, status = 200) {
  setResponseHeader(event, 'content-type', 'application/json; charset=utf-8');
  setResponseHeader(event, 'cache-control', 'public, max-age=60');
  setResponseStatus(event, status);
  return send(event, JSON.stringify({ ok: true, ...data }), 'application/json');
}

export function badRequest(event: H3Event, message: string) {
  setResponseHeader(event, 'content-type', 'application/json; charset=utf-8');
  setResponseStatus(event, 400);
  return send(event, JSON.stringify({ ok: false, error: message }), 'application/json');
}

export function notFound(event: H3Event, message = 'Not found') {
  setResponseHeader(event, 'content-type', 'application/json; charset=utf-8');
  setResponseStatus(event, 404);
  return send(event, JSON.stringify({ ok: false, error: message }), 'application/json');
}

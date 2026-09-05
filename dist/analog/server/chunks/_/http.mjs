import { s as setResponseHeader, a as setResponseStatus, b as send } from '../nitro/nitro.mjs';

function okEnvelope(event, data, status = 200) {
  setResponseHeader(event, "content-type", "application/json; charset=utf-8");
  setResponseHeader(event, "cache-control", "public, max-age=60");
  setResponseStatus(event, status);
  return send(event, JSON.stringify({ ok: true, ...data }), "application/json");
}
function badRequest(event, message) {
  setResponseHeader(event, "content-type", "application/json; charset=utf-8");
  setResponseStatus(event, 400);
  return send(event, JSON.stringify({ ok: false, error: message }), "application/json");
}

export { badRequest as b, okEnvelope as o };
//# sourceMappingURL=http.mjs.map

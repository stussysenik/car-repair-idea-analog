import { d as defineEventHandler, s as setResponseHeader, a as setResponseStatus, b as send } from '../../nitro/nitro.mjs';
import { l as loadShops } from '../../_/shops.mjs';
import { b as badRequest, o as okEnvelope } from '../../_/http.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'node:module';
import '../../_/db-path.mjs';

const index = defineEventHandler((event) => {
  var _a, _b, _c;
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const params = url.searchParams;
  const num = (k) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : void 0;
  };
  const typeParam = params.get("type");
  const type = typeParam ? typeParam : void 0;
  if (type && !["dealer", "repair", "parts", "body", "tires", "all"].includes(type)) {
    return badRequest(event, "invalid type");
  }
  const sortByParam = params.get("sort_by");
  const sortBy = sortByParam === "rating" || sortByParam === "reviews" || sortByParam === "distance" ? sortByParam : void 0;
  const brand = params.get("brand") || void 0;
  try {
    const shops = loadShops({
      type,
      brand,
      lat: num("lat"),
      lng: num("lng"),
      radius_km: num("radius_km"),
      min_rating: num("min_rating"),
      open_now: params.get("open_now") === "true",
      sort_by: sortBy,
      limit: num("limit")
    });
    return okEnvelope(
      event,
      {
        count: shops.length,
        shops: shops.map((s) => {
          var _a2;
          return {
            ...s,
            photo_url: s.photo_ref ? `/api/shops/photo?ref=${encodeURIComponent(s.photo_ref)}&name=${encodeURIComponent(s.name)}&type=${s.type}` : null,
            photo_urls: ((_a2 = s.photo_urls) != null ? _a2 : []).map(
              (p) => `/api/shops/photo?ref=${encodeURIComponent(p)}&name=${encodeURIComponent(s.name)}&type=${s.type}`
            ),
            photo_ref: s.photo_ref
          };
        })
      },
      200
    );
  } catch (err) {
    setResponseHeader(event, "content-type", "application/json; charset=utf-8");
    setResponseStatus(event, 500);
    return send(
      event,
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
        stack: err instanceof Error ? (_c = err.stack) == null ? void 0 : _c.split("\n").slice(0, 5).join("\n") : void 0
      }),
      "application/json"
    );
  }
});

export { index as default };
//# sourceMappingURL=index2.mjs.map

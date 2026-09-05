import { d as defineEventHandler, c as sendRedirect, e as setHeader, f as sendStream } from '../../../nitro/nitro.mjs';
import { s as shopPhotoUrl } from '../../../_/shops.mjs';
import { b as badRequest } from '../../../_/http.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'node:module';
import '../../../_/db-path.mjs';

const REAL_SHOP_FALLBACKS = {
  repair: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80",
  dealer: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
  parts: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
  tires: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
  body: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80"
};
const photo = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const ref = url.searchParams.get("ref");
  const type = (_c = url.searchParams.get("type")) != null ? _c : "repair";
  const maxwidth = url.searchParams.get("maxwidth") ? Number(url.searchParams.get("maxwidth")) : 800;
  if (!ref) return badRequest(event, "ref is required");
  const streamImage = async (imageUrl) => {
    var _a2;
    const res = await fetch(imageUrl);
    if (!res.ok) return null;
    setHeader(event, "content-type", (_a2 = res.headers.get("content-type")) != null ? _a2 : "image/jpeg");
    setHeader(event, "cache-control", "public, max-age=86400, stale-while-revalidate=604800");
    return sendStream(event, res.body);
  };
  if (ref.startsWith("http://") || ref.startsWith("https://")) {
    try {
      const streamed = await streamImage(ref);
      if (streamed) return streamed;
    } catch {
    }
  }
  if (process.env.GOOGLE_MAPS_API_KEY && !ref.startsWith("http")) {
    try {
      const streamed = await streamImage(shopPhotoUrl(ref, maxwidth));
      if (streamed) return streamed;
    } catch {
    }
  }
  const fallbackUrl = (_d = REAL_SHOP_FALLBACKS[type]) != null ? _d : REAL_SHOP_FALLBACKS.repair;
  try {
    const streamed = await streamImage(fallbackUrl);
    if (streamed) return streamed;
  } catch {
  }
  sendRedirect(event, fallbackUrl, 302);
});

export { photo as default };
//# sourceMappingURL=photo.mjs.map

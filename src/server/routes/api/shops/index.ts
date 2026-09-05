import { defineEventHandler, send, setResponseHeader, setResponseStatus } from 'h3';
import type { ShopType } from '~/data/shops';
import { loadShops } from '~/data/shops';
import { badRequest, okEnvelope } from '~/server/lib/http';

// GET /api/shops — query the local shops table with full Google Places intelligence.
// Query: type (dealer|repair|parts|body|tires|all), brand, lat, lng, radius_km,
//        min_rating, open_now, sort_by (distance|rating|reviews), limit
export default defineEventHandler((event) => {
  const url = new URL(event.node.req.url ?? '/', `http://${event.node.req.headers.host ?? 'localhost'}`);
  const params = url.searchParams;

  const num = (k: string) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : undefined;
  };

  const typeParam = params.get('type');
  const type = typeParam ? (typeParam as ShopType | 'all') : undefined;
  if (type && !['dealer', 'repair', 'parts', 'body', 'tires', 'all'].includes(type)) {
    return badRequest(event, 'invalid type');
  }

  const sortByParam = params.get('sort_by');
  const sortBy =
    sortByParam === 'rating' || sortByParam === 'reviews' || sortByParam === 'distance' ? sortByParam : undefined;

  const brand = params.get('brand') || undefined;

  try {
    const shops = loadShops({
      type,
      brand,
      lat: num('lat'),
      lng: num('lng'),
      radius_km: num('radius_km'),
      min_rating: num('min_rating'),
      open_now: params.get('open_now') === 'true',
      sort_by: sortBy,
      limit: num('limit'),
    });

    return okEnvelope(
      event,
      {
        count: shops.length,
        shops: shops.map((s) => ({
          ...s,
          photo_url: s.photo_ref
            ? `/api/shops/photo?ref=${encodeURIComponent(s.photo_ref)}&name=${encodeURIComponent(s.name)}&type=${s.type}`
            : null,
          photo_urls: (s.photo_urls ?? []).map(
            (p) => `/api/shops/photo?ref=${encodeURIComponent(p)}&name=${encodeURIComponent(s.name)}&type=${s.type}`,
          ),
          photo_ref: s.photo_ref,
        })),
      },
      200,
    );
  } catch (err) {
    setResponseHeader(event, 'content-type', 'application/json; charset=utf-8');
    setResponseStatus(event, 500);
    return send(
      event,
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
        stack: err instanceof Error ? err.stack?.split('\n').slice(0, 5).join('\n') : undefined,
      }),
      'application/json',
    );
  }
});

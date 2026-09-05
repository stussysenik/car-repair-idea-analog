import { defineEventHandler, sendRedirect, sendStream, setHeader } from 'h3';
import { shopPhotoUrl } from '~/data/shops';
import { badRequest } from '~/server/lib/http';

const REAL_SHOP_FALLBACKS: Record<string, string> = {
  repair: 'https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80',
  dealer: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80',
  parts: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80',
  tires: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80',
  body: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
};

// GET /api/shops/photo?ref=<photo_reference_or_url>&name=<optional_name>&type=<optional_type>
// Proxy for Place Photos. Streams real high-res photography from Google Places
// or real automotive workshops. Port of the SolidStart source route.
export default defineEventHandler(async (event) => {
  const url = new URL(event.node.req.url ?? '/', `http://${event.node.req.headers.host ?? 'localhost'}`);
  const ref = url.searchParams.get('ref');
  const type = url.searchParams.get('type') ?? 'repair';
  const maxwidth = url.searchParams.get('maxwidth') ? Number(url.searchParams.get('maxwidth')) : 800;

  if (!ref) return badRequest(event, 'ref is required');

  const streamImage = async (imageUrl: string) => {
    const res = await fetch(imageUrl);
    if (!res.ok) return null;
    setHeader(event, 'content-type', res.headers.get('content-type') ?? 'image/jpeg');
    setHeader(event, 'cache-control', 'public, max-age=86400, stale-while-revalidate=604800');
    return sendStream(event, res.body as ReadableStream);
  };

  // If ref is a direct image URL (e.g. real photo CDN)
  if (ref.startsWith('http://') || ref.startsWith('https://')) {
    try {
      const streamed = await streamImage(ref);
      if (streamed) return streamed;
    } catch {}
  }

  // If ref is a Google Places photo_reference and key is configured
  if (process.env.GOOGLE_MAPS_API_KEY && !ref.startsWith('http')) {
    try {
      const streamed = await streamImage(shopPhotoUrl(ref, maxwidth));
      if (streamed) return streamed;
    } catch {}
  }

  // Real workshop / dealer photo fallback
  const fallbackUrl = REAL_SHOP_FALLBACKS[type] ?? REAL_SHOP_FALLBACKS.repair;
  try {
    const streamed = await streamImage(fallbackUrl);
    if (streamed) return streamed;
  } catch {}

  // Last-resort fallback
  sendRedirect(event, fallbackUrl, 302);
});

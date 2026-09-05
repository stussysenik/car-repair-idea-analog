import { defineEventHandler, getQuery } from 'h3';
import { carFacets, filterCars, sortCars } from '~/core';
import { loadCars } from '~/data/database';
import { okEnvelope } from '~/server/lib/http';
import { parseFilter, parseSort } from '~/data/api-filter';

// GET /api/cars — filtered, sorted list + facets.
// Query: q, preset, make, transmission, fuel, body_type, timeless,
//        min_longevity, max_price, max_mileage, sort, dir, limit
export default defineEventHandler((event) => {
  const query = getQuery(event);
  const url = new URL(event.node.req.url ?? '/', `http://${event.node.req.headers.host ?? 'localhost'}`);
  const filter = parseFilter(url.searchParams);
  const { sortKey, sortDir } = parseSort(url.searchParams);

  const all = loadCars();
  const filtered = filterCars(all, filter);
  const sorted = sortCars(filtered, sortKey, sortDir);
  const limitRaw = Number(query.limit);
  const limit = query.limit
    ? Math.min(Math.max(Number.isFinite(limitRaw) ? limitRaw : 50, 1), 200)
    : undefined;

  return okEnvelope(
    event,
    {
      count: sorted.length,
      facets: carFacets(all),
      cars: limit ? sorted.slice(0, limit) : sorted,
    },
    200,
  );
});

import { i as lastScrapeAt, j as feedFreshness, l as loadCars } from './database-DjtCpDgZ.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import 'node:url';

async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() }
  };
}

export { load };
//# sourceMappingURL=index.server-7ALNgn_j.mjs.map

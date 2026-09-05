// Page server endpoint for the home feed (/). Analog discovers this via the
// *.server.ts convention, wraps `load` into a Nitro handler at
// /_analog/pages/index, and the paired index.page.ts consumes it with
// injectLoad<typeof load>(). Port of the SolidStart source's
// data/server.ts fetchCars / fetchFeedFreshness.

import type { PageServerLoad } from '@analogjs/router';
import { feedFreshness, lastScrapeAt, loadCars } from '~/data/database';

export interface HomeData {
  cars: ReturnType<typeof loadCars>;
  freshness: {
    total_cars: number;
    today: number;
    newest_at: string | null;
    available_now: number;
    lastScrapeAt: string | null;
  };
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<HomeData> {
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() },
  };
}

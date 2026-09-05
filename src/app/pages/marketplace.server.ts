// Page server endpoint for /marketplace. Port of the SolidStart source's
// fetchCars / fetchShops used by routes/marketplace.tsx.

import type { PageServerLoad } from '@analogjs/router';
import { loadCars } from '~/data/database';
import { loadShops, type Shop } from '~/data/shops';
import type { Car } from '~/core';

export interface MarketplaceData {
  cars: Car[];
  shops: Shop[];
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<MarketplaceData> {
  return {
    cars: loadCars(),
    shops: loadShops({ limit: 50 }),
  };
}

// Page server endpoint for /garage. Port of the SolidStart source's fetchCars
// used by routes/garage.tsx (the garage itself is client/localStorage-driven;
// this resolves the full catalog so saved cars can be enriched).

import type { PageServerLoad } from '@analogjs/router';
import { loadCars } from '~/data/database';
import type { Car } from '~/core';

export interface GarageData {
  cars: Car[];
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<GarageData> {
  return {
    cars: loadCars(),
  };
}

// Page server endpoint for /activity. Port of the SolidStart source's
// fetchCars used by routes/activity.tsx.

import type { PageServerLoad } from '@analogjs/router';
import { loadCars } from '~/data/database';
import type { Car } from '~/core';

export interface ActivityData {
  cars: Car[];
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<ActivityData> {
  return {
    cars: loadCars(),
  };
}

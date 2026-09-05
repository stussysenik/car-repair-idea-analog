// Page server endpoint for /analytics. Port of the SolidStart source's
// fetchAnalyticsSummary / fetchFuelPivot used by routes/analytics.tsx.

import type { PageServerLoad } from '@analogjs/router';
import { getAnalyticsSummary, getFuelPivot } from '~/data/database';
import type { AnalyticsSummary } from '~/data/database';

export interface AnalyticsData {
  summary: AnalyticsSummary;
  fuelPivot: Array<Record<string, unknown>>;
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<AnalyticsData> {
  return {
    summary: getAnalyticsSummary(),
    fuelPivot: getFuelPivot(),
  };
}

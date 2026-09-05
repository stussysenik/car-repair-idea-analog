// Page server endpoint for /database (encyclopedia + AST tree). Port of the
// SolidStart source's fetchAllModels/fetchCars/fetchDatabaseSummary/
// fetchModelCount/fetchModelMakes used by routes/database.tsx.

import type { PageServerLoad } from '@analogjs/router';
import { getDatabaseSummary, loadCars, getDb } from '~/data/database';
import { countModels, listModelMakes, listModels, type Model } from '~/data/models';
import type { DatabaseSummary } from '~/data/database';

export interface DatabaseData {
  summary: DatabaseSummary;
  models: Model[];
  modelMakes: string[];
  modelCount: number;
  cars: ReturnType<typeof loadCars>;
}

export async function load({ params, req, res, fetch, event }: PageServerLoad): Promise<DatabaseData> {
  const db = getDb();
  return {
    summary: getDatabaseSummary(),
    models: listModels(db, { limit: 200 }),
    modelMakes: listModelMakes(db),
    modelCount: countModels(db),
    cars: loadCars(),
  };
}

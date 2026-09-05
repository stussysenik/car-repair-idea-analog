import { b as getDb, l as loadCars, c as countModels, d as listModelMakes, e as listModels, h as getDatabaseSummary } from './database-DjtCpDgZ.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import 'node:url';

async function load({ params, req, res, fetch, event }) {
  const db = getDb();
  return {
    summary: getDatabaseSummary(),
    models: listModels(db, { limit: 200 }),
    modelMakes: listModelMakes(db),
    modelCount: countModels(db),
    cars: loadCars()
  };
}

export { load };
//# sourceMappingURL=database.server-CQ9J0fmX.mjs.map

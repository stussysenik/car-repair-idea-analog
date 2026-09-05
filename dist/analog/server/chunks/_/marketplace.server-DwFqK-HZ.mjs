import { l as loadCars } from './database-DjtCpDgZ.mjs';
import { l as loadShops } from './shops-Cij1v9hZ.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import 'node:url';

async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    shops: loadShops({ limit: 50 })
  };
}

export { load };
//# sourceMappingURL=marketplace.server-DwFqK-HZ.mjs.map

import { l as loadCars } from './database-DjtCpDgZ.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import 'node:url';

async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars()
  };
}

export { load };
//# sourceMappingURL=activity.server-DW34XSo5.mjs.map

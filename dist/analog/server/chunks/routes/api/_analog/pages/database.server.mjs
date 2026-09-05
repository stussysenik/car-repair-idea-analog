import { d as defineEventHandler } from '../../../../nitro/nitro.mjs';
import { b as getDb, l as loadCars, c as countModels, d as listModelMakes, e as listModels, h as getDatabaseSummary } from '../../../../_/database.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'node:module';
import '../../../../_/db-path.mjs';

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
const action = () => {
  return {};
};
const database_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

export { action, database_server as default, load };
//# sourceMappingURL=database.server.mjs.map

import { defineEventHandler } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { b as getDb, l as loadCars, c as countModels, d as listModelMakes, e as listModels, h as getDatabaseSummary } from '../../../../../_/database.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import '../../../../../_/db-path.mjs';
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
const action = () => {
  return {};
};
const database_page_server = defineEventHandler(async (event) => {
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

export { action, database_page_server as default, load };
//# sourceMappingURL=database.page.server.mjs.map

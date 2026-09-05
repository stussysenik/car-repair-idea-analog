import { d as defineEventHandler } from '../../../../nitro/nitro.mjs';
import { i as lastScrapeAt, j as feedFreshness, l as loadCars } from '../../../../_/database.mjs';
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
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() }
  };
}
const action = () => {
  return {};
};
const index_server = defineEventHandler(async (event) => {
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

export { action, index_server as default, load };
//# sourceMappingURL=index.server.mjs.map

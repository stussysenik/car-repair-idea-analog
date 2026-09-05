import { defineEventHandler } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { i as lastScrapeAt, j as feedFreshness, l as loadCars } from '../../../../../_/database.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import '../../../../../_/db-path.mjs';
import 'node:url';

async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() }
  };
}
const action = () => {
  return {};
};
const index_page_server = defineEventHandler(async (event) => {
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

export { action, index_page_server as default, load };
//# sourceMappingURL=index.page.server.mjs.map

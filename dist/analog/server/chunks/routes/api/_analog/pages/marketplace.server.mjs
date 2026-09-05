import { d as defineEventHandler } from '../../../../nitro/nitro.mjs';
import { l as loadCars } from '../../../../_/database.mjs';
import { l as loadShops } from '../../../../_/shops.mjs';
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
    shops: loadShops({ limit: 50 })
  };
}
const action = () => {
  return {};
};
const marketplace_server = defineEventHandler(async (event) => {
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

export { action, marketplace_server as default, load };
//# sourceMappingURL=marketplace.server.mjs.map

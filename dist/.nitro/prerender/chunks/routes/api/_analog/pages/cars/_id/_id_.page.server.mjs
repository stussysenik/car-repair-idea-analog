import { defineEventHandler } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { l as loadCars, f as findCar } from '../../../../../../_/database.mjs';
import { l as loadShops } from '../../../../../../_/shops.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import '../../../../../../_/db-path.mjs';
import 'node:url';

async function load({
  params,
  req,
  res,
  fetch,
  event
}) {
  var _a, _b, _c;
  const routeParams = (_c = (_b = (_a = event == null ? void 0 : event.context) == null ? void 0 : _a.params) != null ? _b : params) != null ? _c : {};
  const id = routeParams.id;
  const cars = loadCars();
  const car = id ? findCar(cars, id) : void 0;
  const query = { type: "repair", limit: 12 };
  if ((car == null ? void 0 : car.lat) != null && car.lng != null) {
    query.lat = car.lat;
    query.lng = car.lng;
    query.radius_km = 25;
    query.sort_by = "distance";
  }
  let shops = [];
  try {
    shops = loadShops(query);
  } catch {
    shops = [];
  }
  return { car, shops };
}
const action = () => {
  return {};
};
const _id__page_server = defineEventHandler(async (event) => {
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

export { action, _id__page_server as default, load };
//# sourceMappingURL=_id_.page.server.mjs.map

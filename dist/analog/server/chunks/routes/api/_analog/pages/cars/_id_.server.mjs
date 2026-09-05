import { d as defineEventHandler } from '../../../../../nitro/nitro.mjs';
import { l as loadCars, f as findCar } from '../../../../../_/database.mjs';
import { l as loadShops } from '../../../../../_/shops.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'node:module';
import '../../../../../_/db-path.mjs';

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
  return { car, shops, catalog: cars };
}
const action = () => {
  return {};
};
const _id__server = defineEventHandler(async (event) => {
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

export { action, _id__server as default, load };
//# sourceMappingURL=_id_.server.mjs.map

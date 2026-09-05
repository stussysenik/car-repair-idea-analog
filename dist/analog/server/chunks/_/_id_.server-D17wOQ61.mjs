import { l as loadCars, f as findCar } from './database-DjtCpDgZ.mjs';
import { l as loadShops } from './shops-Cij1v9hZ.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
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
  return { car, shops, catalog: cars };
}

export { load };
//# sourceMappingURL=_id_.server-D17wOQ61.mjs.map

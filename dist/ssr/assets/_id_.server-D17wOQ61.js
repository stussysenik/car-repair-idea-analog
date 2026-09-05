import { l as loadCars, f as findCar } from "./database-DjtCpDgZ.js";
import { l as loadShops } from "./shops-Cij1v9hZ.js";
import "node:fs";
import "node:module";
import "node:path";
import "node:url";
async function load({
  params,
  req,
  res,
  fetch,
  event
}) {
  const routeParams = event?.context?.params ?? params ?? {};
  const id = routeParams.id;
  const cars = loadCars();
  const car = id ? findCar(cars, id) : void 0;
  const query = { type: "repair", limit: 12 };
  if (car?.lat != null && car.lng != null) {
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
export {
  load
};

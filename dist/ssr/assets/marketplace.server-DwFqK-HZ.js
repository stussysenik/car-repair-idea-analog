import { l as loadCars } from "./database-DjtCpDgZ.js";
import { l as loadShops } from "./shops-Cij1v9hZ.js";
import "node:fs";
import "node:module";
import "node:path";
import "node:url";
async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    shops: loadShops({ limit: 50 })
  };
}
export {
  load
};

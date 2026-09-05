import { i as lastScrapeAt, j as feedFreshness, l as loadCars } from "./database-DjtCpDgZ.js";
import "node:fs";
import "node:module";
import "node:path";
import "node:url";
async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() }
  };
}
export {
  load
};

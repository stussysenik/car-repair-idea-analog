import { g as getFuelPivot, a as getAnalyticsSummary } from "./database-DjtCpDgZ.js";
import "node:fs";
import "node:module";
import "node:path";
import "node:url";
async function load({ params, req, res, fetch, event }) {
  return {
    summary: getAnalyticsSummary(),
    fuelPivot: getFuelPivot()
  };
}
export {
  load
};

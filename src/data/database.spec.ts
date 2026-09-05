import { existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  feedFreshness,
  getAnalyticsData,
  getDatabaseSummary,
  getDb,
  lastScrapeAt,
  loadCars,
} from "./database";

const DB_PATH = resolve(process.cwd(), "data", "timeless.db");

describe("data/database", () => {
  it("boots SQLite, seeds 208 cars, and enriches relations", () => {
    const cars = loadCars();
    expect(cars.length).toBe(208);

    // Every car has enriched market stats (CRC32-deterministic) and repairs.
    const withMarket = cars.filter((c) => c.market !== null);
    expect(withMarket.length).toBe(cars.length);

    const withRepairs = cars.filter((c) => c.common_failures.length > 0);
    expect(withRepairs.length).toBeGreaterThan(0);

    // Media + observation hydration from migrateInventoryMetadata.
    const withMedia = cars.filter((c) => c.image_count > 0);
    expect(withMedia.length).toBeGreaterThan(0);
  });

  it("produces stable CRC32 market stats for a known record", () => {
    const cars = loadCars();
    const landCruiser = cars.find((c) => c.id === "toyota-land-cruiser-2004-prime");
    expect(landCruiser).toBeDefined();
    expect(landCruiser!.market).not.toBeNull();
    // avg_price_czk is rounded to a 5000 multiple, floored at 40000.
    const avg = landCruiser!.market!.avg_price_czk;
    expect(avg % 5000).toBe(0);
    expect(avg).toBeGreaterThan(40000);
  });

  it("feedFreshness returns counts consistent with the catalog", () => {
    const freshness = feedFreshness();
    expect(freshness.total_cars).toBe(208);
  });

  it("getAnalyticsData returns overview + top lists", () => {
    const analytics = getAnalyticsData();
    expect(analytics.overview.total_cars).toBe(208);
    expect(analytics.overview.total_makes).toBeGreaterThan(0);
    expect(analytics.price_by_make.length).toBeGreaterThan(0);
    expect(analytics.common_repairs.length).toBeGreaterThan(0);
    expect(analytics.longevity_by_make.length).toBeGreaterThan(0);
    expect(analytics.best_value.length).toBe(10);
  });

  it("getDatabaseSummary returns AST trees + value/deal lists", () => {
    const summary = getDatabaseSummary();
    expect(summary.total_cars).toBe(208);
    expect(summary.makes.length).toBeGreaterThan(0);
    expect(summary.repair_categories.length).toBeGreaterThan(0);
    expect(summary.induction_types.length).toBeGreaterThan(0);
    expect(summary.timing_types.length).toBeGreaterThan(0);
    expect(summary.drivetrain_types.length).toBeGreaterThan(0);
    expect(summary.transmission_types.length).toBeGreaterThan(0);
    expect(summary.top_value.length).toBe(8);
    expect(summary.hot_deals.length).toBe(8);
  });

  it("lastScrapeAt returns null on a fresh (no scrape_log) database", () => {
    expect(lastScrapeAt()).toBeNull();
  });

  it("getDb is a singleton", () => {
    expect(getDb()).toBe(getDb());
  });

  afterAll(() => {
    // Remove the seeded DB so a fresh run re-seeds deterministically.
    // Seeding is idempotent (skips when count > 0), so this only keeps the
    // repo tree clean between full parity runs.
    for (const suffix of ["", "-wal", "-shm"]) {
      try {
        rmSync(`${DB_PATH}${suffix}`, { force: true });
      } catch {}
    }
    expect(existsSync(DB_PATH)).toBe(false);
  });
});

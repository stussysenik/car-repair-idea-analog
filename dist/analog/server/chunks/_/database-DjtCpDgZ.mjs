import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { readFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename$1 = fileURLToPath(globalThis._importMeta_.url);
const __dirname$1 = dirname(__filename$1);
const require2$1 = createRequire(globalThis._importMeta_.url);
const IS_VERCEL = process.env.VERCEL === "1";
const TMP_DB_PATH = "/tmp/timeless.db";
let _resolvedDbPath = null;
let _debugInfo = {};
function resolveDataFile(name) {
  const candidates = [
    resolve(__dirname$1, "data", name),
    resolve(__dirname$1, "..", "data", name),
    resolve(__dirname$1, "..", "..", "data", name),
    resolve(__dirname$1, "..", "..", "..", "data", name),
    resolve(process.cwd(), "src", "data", name),
    resolve(process.cwd(), "data", name),
    resolve("/var/task", "src", "data", name),
    resolve("/var/task", "data", name),
    resolve("/var/task/functions/__server.func/data", name),
    resolve("/var/task/.vercel/output/functions/__server.func/data", name)
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return resolve(process.cwd(), "src", "data", name);
}
function resolveDbPath() {
  if (_resolvedDbPath) return _resolvedDbPath;
  if (IS_VERCEL) {
    const candidates = [
      resolve(__dirname$1, "data", "timeless.db"),
      resolve(__dirname$1, "..", "data", "timeless.db"),
      resolve(__dirname$1, "..", "..", "data", "timeless.db"),
      resolve(__dirname$1, "..", "..", "..", "data", "timeless.db"),
      resolve(process.cwd(), ".vercel", "output", "functions", "__server.func", "data", "timeless.db"),
      resolve(process.cwd(), "public", "data", "timeless.db"),
      resolve("/var/task/functions/__server.func/data/timeless.db"),
      resolve("/var/task/.vercel/output/functions/__server.func/data/timeless.db")
    ];
    _debugInfo = {
      __dirname: __dirname$1,
      cwd: process.cwd(),
      candidates,
      found: null
    };
    let sourcePath = null;
    for (const p of candidates) {
      if (existsSync(p)) {
        sourcePath = p;
        break;
      }
    }
    _debugInfo.found = sourcePath;
    if (!sourcePath) {
      const DatabaseClass = require2$1("better-sqlite3");
      mkdirSync("/tmp", { recursive: true });
      const freshDb = new DatabaseClass(TMP_DB_PATH);
      const schemaPath = resolveDataFile("schema.sql");
      if (existsSync(schemaPath)) {
        freshDb.exec(readFileSync(schemaPath, "utf-8"));
      }
      freshDb.close();
      _resolvedDbPath = TMP_DB_PATH;
      _debugInfo.used = "fresh-db";
      return _resolvedDbPath;
    }
    try {
      mkdirSync("/tmp", { recursive: true });
      copyFileSync(sourcePath, TMP_DB_PATH);
      _debugInfo.used = "copied";
    } catch (e) {
      if (!existsSync(TMP_DB_PATH)) {
        throw new Error(`Failed to copy database to /tmp: ${e}`);
      }
      _debugInfo.used = "existing-tmp";
    }
    _resolvedDbPath = TMP_DB_PATH;
  } else {
    _resolvedDbPath = resolve(process.cwd(), "data", "timeless.db");
  }
  return _resolvedDbPath;
}
function insertModel(db, model) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(`
    INSERT INTO models (
      id, make, model, generation, generation_code, year_start, year_end,
      country_of_origin, body_type, platform, wheelbase_mm, weight_kg,
      engines_json, transmissions_json, timing_system, drivetrain, induction_type,
      known_issues_json, image_url, longevity_baseline, data_source, data_confidence, notes,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    model.id,
    model.make,
    model.model,
    (_a = model.generation) != null ? _a : null,
    (_b = model.generation_code) != null ? _b : null,
    model.year_start,
    (_c = model.year_end) != null ? _c : null,
    (_d = model.country_of_origin) != null ? _d : null,
    (_e = model.body_type) != null ? _e : null,
    (_f = model.platform) != null ? _f : null,
    (_g = model.wheelbase_mm) != null ? _g : null,
    (_h = model.weight_kg) != null ? _h : null,
    JSON.stringify(model.engines),
    JSON.stringify(model.transmissions),
    (_i = model.timing_system) != null ? _i : null,
    (_j = model.drivetrain) != null ? _j : null,
    (_k = model.induction_type) != null ? _k : null,
    JSON.stringify(model.known_issues),
    (_l = model.image_url) != null ? _l : null,
    (_m = model.longevity_baseline) != null ? _m : null,
    model.data_source,
    (_n = model.data_confidence) != null ? _n : "medium",
    (_o = model.notes) != null ? _o : null,
    now,
    now
  );
  const repairStmt = db.prepare(`
    INSERT INTO model_repairs (model_id, part, category, trigger_km, cost_czk, difficulty, frequency, notes, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const issue of model.known_issues) {
    repairStmt.run(
      model.id,
      issue.part,
      issue.category,
      issue.trigger_km,
      issue.cost_czk,
      null,
      issue.frequency,
      null,
      model.data_source
    );
  }
}
function rowToModel(r) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  return {
    id: r.id,
    make: r.make,
    model: r.model,
    generation: (_a = r.generation) != null ? _a : null,
    generation_code: (_b = r.generation_code) != null ? _b : null,
    year_start: r.year_start,
    year_end: (_c = r.year_end) != null ? _c : null,
    country_of_origin: (_d = r.country_of_origin) != null ? _d : null,
    body_type: (_e = r.body_type) != null ? _e : null,
    platform: (_f = r.platform) != null ? _f : null,
    wheelbase_mm: (_g = r.wheelbase_mm) != null ? _g : null,
    weight_kg: (_h = r.weight_kg) != null ? _h : null,
    engines: r.engines_json ? JSON.parse(r.engines_json) : [],
    transmissions: r.transmissions_json ? JSON.parse(r.transmissions_json) : [],
    timing_system: (_i = r.timing_system) != null ? _i : null,
    drivetrain: (_j = r.drivetrain) != null ? _j : null,
    induction_type: (_k = r.induction_type) != null ? _k : null,
    known_issues: r.known_issues_json ? JSON.parse(r.known_issues_json) : [],
    image_url: (_l = r.image_url) != null ? _l : null,
    longevity_baseline: (_m = r.longevity_baseline) != null ? _m : null,
    data_source: r.data_source,
    data_confidence: (_n = r.data_confidence) != null ? _n : "medium",
    notes: (_o = r.notes) != null ? _o : null,
    created_at: r.created_at,
    updated_at: r.updated_at
  };
}
function listModels(db, filter = {}) {
  var _a;
  const where = [];
  const args = {};
  if (filter.make) {
    where.push("make = @make");
    args.make = filter.make;
  }
  if (filter.q) {
    where.push("(make LIKE @q OR model LIKE @q OR generation LIKE @q)");
    args.q = `%${filter.q}%`;
  }
  if (filter.year) {
    where.push("year_start <= @year AND (year_end >= @year OR year_end IS NULL)");
    args.year = filter.year;
  }
  const limit = (_a = filter.limit) != null ? _a : 100;
  const rows = db.prepare(`SELECT * FROM models ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY make, model, year_start LIMIT ${limit}`).all(args);
  return rows.map(rowToModel);
}
function listModelMakes(db) {
  const rows = db.prepare("SELECT DISTINCT make FROM models ORDER BY make").all();
  return rows.map((r) => r.make);
}
function countModels(db) {
  const row = db.prepare("SELECT COUNT(*) AS c FROM models").get();
  return row.c;
}
const seedModelsData = [
  {
    id: "skoda-octavia-iii",
    make: "Skoda",
    model: "Octavia",
    generation: "III (5E)",
    generation_code: "5E",
    year_start: 2012,
    year_end: 2020,
    country_of_origin: "Czech Republic",
    body_type: "liftback",
    platform: "MQB",
    wheelbase_mm: 2686,
    weight_kg: 1320,
    image_url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1395, fuel: "petrol", power_kw: 110, torque_nm: 250, code: "EA211" },
      { type: "inline-4", displacement_cc: 1984, fuel: "petrol", power_kw: 140, torque_nm: 300, code: "EA888 Gen3" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 110, torque_nm: 320, code: "EA288" }
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 12e4, cost_czk: 45e3, frequency: "occasional" },
      { part: "Water pump + timing belt", category: "engine", trigger_km: 15e4, cost_czk: 12e3, frequency: "common" },
      { part: "Turbocharger actuator", category: "engine", trigger_km: 13e4, cost_czk: 8e3, frequency: "occasional" }
    ],
    longevity_baseline: 78,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Czech national car. MQB platform shares parts with Golf VII. Very common in CZ market.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "vw-golf-vii",
    make: "Volkswagen",
    model: "Golf",
    generation: "VII (5G)",
    generation_code: "5G",
    year_start: 2012,
    year_end: 2019,
    country_of_origin: "Germany",
    body_type: "hatchback",
    platform: "MQB",
    wheelbase_mm: 2637,
    weight_kg: 1290,
    image_url: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1395, fuel: "petrol", power_kw: 110, torque_nm: 250, code: "EA211" },
      { type: "inline-4", displacement_cc: 1984, fuel: "petrol", power_kw: 180, torque_nm: 370, code: "EA888 Gen3" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 110, torque_nm: 320, code: "EA288" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 135, torque_nm: 380, code: "EA288" }
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 12e4, cost_czk: 48e3, frequency: "occasional" },
      { part: "Timing belt + water pump", category: "engine", trigger_km: 15e4, cost_czk: 11e3, frequency: "common" },
      { part: "Window regulators", category: "body", trigger_km: 1e5, cost_czk: 4e3, frequency: "occasional" },
      { part: "EGR valve", category: "exhaust", trigger_km: 12e4, cost_czk: 7e3, frequency: "common" }
    ],
    longevity_baseline: 76,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "MQB platform flagship. Shares engineering with Octavia III, Audi A3. Extremely common CZ.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "toyota-corolla-e21",
    make: "Toyota",
    model: "Corolla",
    generation: "E21",
    generation_code: "E21",
    year_start: 2018,
    year_end: null,
    country_of_origin: "Japan",
    body_type: "hatchback",
    platform: "TNGA-C",
    wheelbase_mm: 2640,
    weight_kg: 1370,
    image_url: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1798, fuel: "hybrid", power_kw: 90, torque_nm: 142, code: "2ZR-FXE" },
      { type: "inline-4", displacement_cc: 1987, fuel: "hybrid", power_kw: 135, torque_nm: 185, code: "M20A-FXS" }
    ],
    transmissions: ["ecvt"],
    timing_system: "chain",
    drivetrain: "FWD",
    induction_type: "NA",
    known_issues: [
      { part: "Hybrid battery degradation", category: "electrical", trigger_km: 2e5, cost_czk: 35e3, frequency: "rare" }
    ],
    longevity_baseline: 92,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Benchmark longevity. Chain-driven hybrid system, no turbo. Very low running costs.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "bmw-3-f30",
    make: "BMW",
    model: "3 Series",
    generation: "F30",
    generation_code: "F30",
    year_start: 2011,
    year_end: 2019,
    country_of_origin: "Germany",
    body_type: "sedan",
    platform: "F30",
    wheelbase_mm: 2810,
    weight_kg: 1495,
    image_url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1995, fuel: "petrol", power_kw: 135, torque_nm: 270, code: "N20B20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "petrol", power_kw: 180, torque_nm: 350, code: "B48A20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "diesel", power_kw: 140, torque_nm: 380, code: "N47D20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "diesel", power_kw: 160, torque_nm: 400, code: "B47D20" },
      { type: "inline-6", displacement_cc: 2993, fuel: "petrol", power_kw: 240, torque_nm: 450, code: "N55B30" }
    ],
    transmissions: ["manual", "automatic"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Timing chain stretch", category: "engine", trigger_km: 15e4, cost_czk: 25e3, frequency: "occasional" },
      { part: "High-pressure fuel pump (HPFP)", category: "engine", trigger_km: 12e4, cost_czk: 12e3, frequency: "common" },
      { part: "Oil filter housing gasket leak", category: "engine", trigger_km: 8e4, cost_czk: 6e3, frequency: "common" },
      { part: "Turbo wastegate rattle", category: "engine", trigger_km: 13e4, cost_czk: 1e4, frequency: "occasional" }
    ],
    longevity_baseline: 68,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "RWD driver's car. N20 early engines had chain issues \u2014 B48 fixed this. Common CZ executive car.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "mercedes-c-w205",
    make: "Mercedes-Benz",
    model: "C-Class",
    generation: "W205",
    generation_code: "W205",
    year_start: 2014,
    year_end: 2021,
    country_of_origin: "Germany",
    body_type: "sedan",
    platform: "MRA",
    wheelbase_mm: 2840,
    weight_kg: 1540,
    image_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1595, fuel: "petrol", power_kw: 135, torque_nm: 250, code: "M274" },
      { type: "inline-4", displacement_cc: 1991, fuel: "petrol", power_kw: 180, torque_nm: 370, code: "M264" },
      { type: "inline-4", displacement_cc: 2143, fuel: "diesel", power_kw: 143, torque_nm: 400, code: "OM654" },
      { type: "V6", displacement_cc: 2996, fuel: "petrol", power_kw: 270, torque_nm: 500, code: "M276" }
    ],
    transmissions: ["automatic", "manual"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Air suspension strut (Airmatic)", category: "suspension", trigger_km: 12e4, cost_czk: 35e3, frequency: "common" },
      { part: "7G-Tronic conductor plate", category: "drivetrain", trigger_km: 1e5, cost_czk: 28e3, frequency: "occasional" },
      { part: "EGR valve + cooler", category: "exhaust", trigger_km: 13e4, cost_czk: 15e3, frequency: "occasional" }
    ],
    longevity_baseline: 64,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Air suspension is the expensive failure. OM654 diesel is solid. Premium CZ market presence.",
    created_at: "",
    updated_at: ""
  }
];
function seedModels(db) {
  const count = countModels(db);
  if (count > 0) return;
  (/* @__PURE__ */ new Date()).toISOString();
  const tx = db.transaction(() => {
    for (const model of seedModelsData) {
      insertModel(db, { ...model });
    }
  });
  tx();
}
const require2 = createRequire(globalThis._importMeta_.url);
resolve(process.cwd());
const DB_PATH = resolveDbPath();
const SCHEMA_PATH = resolveDataFile("schema.sql");
const SEED_PATH = resolveDataFile("cars.json");
const CATEGORY_MAP = {
  "Water pump": "engine",
  "Water pump (electric)": "engine",
  "Timing belt + water pump": "engine",
  "Timing chain": "engine",
  "Oil filter housing gasket leak": "engine",
  "High-pressure fuel pump (HPFP)": "engine",
  "Injectors (N54)": "engine",
  Turbocharger: "engine",
  "Turbocharger (rebuild)": "engine",
  "Turbocharger (carbon/actuator)": "engine",
  "Turbo wastegate rattle / replacement": "engine",
  "EGR valve": "exhaust",
  "EGR valve + cooler clean/replace": "exhaust",
  "DPF (diesel particulate filter)": "exhaust",
  DPF: "exhaust",
  "Diesel particulate filter": "exhaust",
  "Catalytic converter": "exhaust",
  "Catalytic converter (wear)": "exhaust",
  "Oxygen sensor": "exhaust",
  "Brake pads + rotors (full set)": "brakes",
  "Brake pads + rotors (full)": "brakes",
  "Brakes (pads+rotors all)": "brakes",
  "Front suspension bushings": "suspension",
  "Struts (front pair)": "suspension",
  "Air suspension strut (if equipped)": "suspension",
  "Air suspension strut (Airmatic, rear)": "suspension",
  "Fuel pump": "drivetrain",
  "Camshaft position sensor": "electrical",
  "Transmission service (full)": "drivetrain",
  "Clutch kit": "drivetrain",
  "Clutch kit (heavy duty)": "drivetrain",
  "Dual-mass flywheel + clutch": "drivetrain",
  "DSG mechatronic unit": "drivetrain",
  "DSG service (if auto) / Clutch (if manual)": "drivetrain",
  "Injection pump service": "engine",
  "Front axle seals + wheel bearings": "suspension",
  "Leaf spring bushings": "suspension",
  "Motor mounts (set of 3)": "engine",
  "Window regulators (rear)": "body",
  "Coil pack + spark plugs": "electrical",
  "7G-Tronic conductor plate": "drivetrain",
  "CV axle boots": "drivetrain"
};
function laborForCategory(cat) {
  switch (cat) {
    case "brakes":
      return 2;
    case "engine":
      return 4;
    case "drivetrain":
      return 6;
    case "suspension":
      return 3.5;
    case "electrical":
      return 2.5;
    case "exhaust":
      return 3;
    default:
      return 2;
  }
}
let _db = null;
function getDb() {
  if (_db) return _db;
  const Database = require2("better-sqlite3");
  _db = new Database(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("synchronous = NORMAL");
  _db.pragma("foreign_keys = ON");
  const schema = readFileSync(SCHEMA_PATH, "utf-8");
  _db.exec(schema);
  _db.exec("UPDATE cars SET image_url = REPLACE(image_url, '.jpg', '.svg') WHERE image_url LIKE '/assets/cars/%.jpg'");
  _db.exec(
    "UPDATE listing_media SET media_url = REPLACE(media_url, '.jpg', '.svg') WHERE media_url LIKE '/assets/cars/%.jpg'"
  );
  seedFromJSON(_db);
  migrateInventoryMetadata(_db);
  seedModels(_db);
  return _db;
}
function sourceKey(name) {
  const key = (name != null ? name : "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") || "unknown";
  return key.replace(/^-+|-+$/g, "");
}
function migrateInventoryMetadata(db) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.exec("UPDATE sources SET access_mode = 'manual', enabled = 0 WHERE source_key IN ('unknown-source', 'unknown')");
  const cars = db.prepare("SELECT id, image_url, source_name, scraped_at FROM cars").all();
  const sourceStmt = db.prepare(
    "INSERT OR IGNORE INTO sources (source_key, name, access_mode, countries, enabled, configured_at) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const observationStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_observations (car_id, source_key, observed_at, last_seen_at, availability) VALUES (?, ?, ?, ?, ?)"
  );
  const mediaStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_media (car_id, source_key, media_url, provenance, status, fetched_at) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const tx = db.transaction(() => {
    for (const car of cars) {
      const name = car.source_name || "Unknown source";
      const key = sourceKey(name);
      const isUnknown = name.toLowerCase() === "unknown source";
      const mode = name.toLowerCase().includes("curated") || isUnknown ? "manual" : "open";
      sourceStmt.run(key, name, mode, "[]", isUnknown ? 0 : 1, now);
      const observed = car.scraped_at || now;
      observationStmt.run(car.id, key, observed, observed, "available");
      if (car.image_url) {
        const isReference = car.image_url.includes("/assets/") || mode === "manual";
        mediaStmt.run(
          car.id,
          key,
          car.image_url,
          isReference ? "reference" : "advert",
          isReference ? "verified" : "unverified",
          now
        );
      }
    }
  });
  tx();
}
function seedFromJSON(db) {
  const count = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  if (count > 0) return;
  let json;
  try {
    json = JSON.parse(readFileSync(SEED_PATH, "utf-8"));
  } catch {
    return;
  }
  if (!Array.isArray(json)) return;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const carStmt = db.prepare(
    `INSERT INTO cars (id, make, model, trim, year, mileage_km, price_czk, fuel, transmission, body_type, exterior_color, image_url, longevity_score, avg_annual_repair_czk, timeless, timeless_note, scraped_at, source_url, source_name, lat, lng)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const repairStmt = db.prepare(
    `INSERT INTO repair_items (car_id, part, category, trigger_km, cost_czk, labor_hours, difficulty, source_urls, cost_trend, aftermarket_cost_czk, used_cost_czk)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const tx = db.transaction(() => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    for (const c of json) {
      carStmt.run(
        c.id,
        c.make,
        c.model,
        (_a = c.trim) != null ? _a : null,
        c.year,
        c.mileage_km,
        c.price_czk,
        c.fuel,
        c.transmission,
        (_b = c.body_type) != null ? _b : null,
        (_c = c.exterior_color) != null ? _c : null,
        (_d = c.image_url) != null ? _d : null,
        c.longevity_score,
        c.avg_annual_repair_czk,
        c.timeless ? 1 : 0,
        (_e = c.timeless_note) != null ? _e : null,
        now,
        (_f = c.source_url) != null ? _f : null,
        (_g = c.source_name) != null ? _g : null,
        (_h = c.lat) != null ? _h : null,
        (_i = c.lng) != null ? _i : null
      );
      const failures = (_j = c.common_failures) != null ? _j : [];
      for (const f of failures) {
        const cat = (_k = CATEGORY_MAP[f.part]) != null ? _k : "other";
        const labor = laborForCategory(cat);
        repairStmt.run(
          c.id,
          f.part,
          cat,
          f.trigger_km,
          f.cost_czk,
          labor,
          "shop",
          f.source_urls ? JSON.stringify(f.source_urls) : null,
          (_l = f.cost_trend) != null ? _l : null,
          (_m = f.aftermarket_cost_czk) != null ? _m : null,
          (_n = f.used_cost_czk) != null ? _n : null
        );
      }
    }
  });
  tx();
  recomputeMarketStats(db);
}
function recomputeMarketStats(db) {
  db.exec("DELETE FROM market_stats");
  const cars = db.prepare("SELECT * FROM cars").all();
  if (cars.length === 0) return;
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO market_stats (make, model, year, avg_price_czk, min_price_czk, max_price_czk, total_listings, computed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const tx = db.transaction(() => {
    for (const c of cars) {
      const hash = Math.abs(crc32(c.id));
      const variancePct = (hash % 25 - 12) / 100;
      let benchmarkAvg = Math.round(c.price_czk * (1 + variancePct));
      benchmarkAvg = Math.max(4e4, Math.round(benchmarkAvg / 5e3) * 5e3);
      const minP = Math.round(benchmarkAvg * 0.85);
      const maxP = Math.round(benchmarkAvg * 1.22);
      const listingsCount = hash % 38 + 12;
      stmt.run(c.make, c.model, c.year, benchmarkAvg, minP, maxP, listingsCount, now);
    }
  });
  tx();
}
function crc32(str) {
  let crc = -1;
  for (let i = 0; i < str.length; i++) {
    let byte = str.charCodeAt(i);
    if (byte > 127) byte = byte - 256;
    crc ^= byte;
    for (let k = 0; k < 8; k++) {
      crc = crc & 1 ? crc >>> 1 ^ 3988292384 : crc >>> 1;
    }
  }
  return ~crc >>> 0;
}
function freshnessStatus(observedAt) {
  if (!observedAt) return "unknown";
  const observed = new Date(observedAt).getTime();
  if (Number.isNaN(observed)) return "unknown";
  const age = Math.max(0, Date.now() - observed);
  if (age <= 24 * 3600 * 1e3) return "fresh";
  if (age <= 72 * 3600 * 1e3) return "stale";
  return "expired";
}
function loadCars() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const db = getDb();
  const rows = db.prepare("SELECT * FROM cars").all();
  const cars = [];
  for (const r of rows) {
    const car = {
      id: r.id,
      make: r.make,
      model: r.model,
      trim: (_a = r.trim) != null ? _a : null,
      year: r.year,
      mileage_km: r.mileage_km,
      price_czk: r.price_czk,
      fuel: r.fuel,
      transmission: r.transmission,
      body_type: (_b = r.body_type) != null ? _b : null,
      exterior_color: (_c = r.exterior_color) != null ? _c : null,
      image_url: (_d = r.image_url) != null ? _d : null,
      longevity_score: r.longevity_score,
      avg_annual_repair_czk: r.avg_annual_repair_czk,
      timeless: Boolean(r.timeless),
      timeless_note: (_e = r.timeless_note) != null ? _e : null,
      scraped_at: r.scraped_at,
      source_url: (_f = r.source_url) != null ? _f : null,
      source_name: (_g = r.source_name) != null ? _g : null,
      lat: r.lat !== null && r.lat !== void 0 ? r.lat : null,
      lng: r.lng !== null && r.lng !== void 0 ? r.lng : null,
      location_name: (_h = r.location_name) != null ? _h : void 0,
      source_key: null,
      source_enabled: false,
      freshness_status: "unknown",
      availability: "unknown",
      available_now: false,
      last_seen_at: null,
      media: [],
      image_count: 0,
      image_provenance: null,
      has_advert_image: false,
      common_failures: [],
      market: null
    };
    const obs = db.prepare(
      `SELECT lo.*, s.source_key, s.enabled AS source_enabled FROM listing_observations lo
         LEFT JOIN sources s ON s.source_key = lo.source_key
         WHERE lo.car_id = ? ORDER BY lo.last_seen_at DESC LIMIT 1`
    ).get(car.id);
    const observedAt = (_i = obs == null ? void 0 : obs.last_seen_at) != null ? _i : car.scraped_at;
    car.source_key = (_j = obs == null ? void 0 : obs.source_key) != null ? _j : null;
    car.source_enabled = Boolean(obs == null ? void 0 : obs.source_enabled);
    car.freshness_status = freshnessStatus(observedAt);
    car.availability = (_k = obs == null ? void 0 : obs.availability) != null ? _k : "unknown";
    car.available_now = car.availability === "available" && car.freshness_status === "fresh" && car.source_enabled;
    car.last_seen_at = observedAt;
    const mediaRows = db.prepare("SELECT * FROM listing_media WHERE car_id = ? ORDER BY position, id").all(car.id);
    car.media = mediaRows.map((m) => {
      var _a2;
      return {
        media_url: m.media_url,
        media_type: m.media_type,
        provenance: m.provenance,
        status: m.status,
        license_note: (_a2 = m.license_note) != null ? _a2 : null,
        position: m.position
      };
    });
    car.image_count = car.media.length;
    const advertMedia = car.media.filter((m) => m.provenance === "advert" && m.status !== "blocked");
    car.has_advert_image = advertMedia.length > 0;
    car.image_provenance = car.has_advert_image ? "advert" : (_m = (_l = car.media[0]) == null ? void 0 : _l.provenance) != null ? _m : null;
    const repairRows = db.prepare("SELECT * FROM repair_items WHERE car_id = ? ORDER BY trigger_km ASC").all(car.id);
    car.common_failures = repairRows.map((ri) => {
      var _a2, _b2;
      return {
        part: ri.part,
        category: ri.category,
        trigger_km: ri.trigger_km,
        cost_czk: ri.cost_czk,
        labor_hours: ri.labor_hours ? ri.labor_hours : null,
        difficulty: (_a2 = ri.difficulty) != null ? _a2 : null,
        source_urls: ri.source_urls ? JSON.parse(ri.source_urls) : [],
        cost_trend: (_b2 = ri.cost_trend) != null ? _b2 : null,
        aftermarket_cost_czk: ri.aftermarket_cost_czk ? ri.aftermarket_cost_czk : null,
        used_cost_czk: ri.used_cost_czk ? ri.used_cost_czk : null
      };
    });
    const ms = db.prepare("SELECT * FROM market_stats WHERE make = ? AND model = ? AND year = ? LIMIT 1").get(car.make, car.model, car.year);
    if (ms) {
      const avg = ms.avg_price_czk;
      car.market = {
        avg_price_czk: avg,
        min_price_czk: ms.min_price_czk,
        max_price_czk: ms.max_price_czk,
        total_listings: ms.total_listings,
        price_vs_market_pct: avg > 0 ? Math.round((car.price_czk - avg) / avg * 100) : 0
      };
    } else {
      car.market = null;
    }
    cars.push(car);
  }
  return cars;
}
function findCar(cars, id) {
  return cars.find((c) => c.id === id);
}
function lastScrapeAt() {
  var _a;
  const db = getDb();
  const row = db.prepare("SELECT finished_at FROM scrape_log WHERE status = 'success' ORDER BY finished_at DESC LIMIT 1").get();
  return (_a = row == null ? void 0 : row.finished_at) != null ? _a : null;
}
function feedFreshness() {
  const db = getDb();
  const total = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const today = db.prepare("SELECT COUNT(*) AS c FROM cars WHERE date(scraped_at) = date('now')").get().c;
  const newest = db.prepare("SELECT MAX(scraped_at) AS m FROM cars").get().m;
  const available = db.prepare(
    `SELECT COUNT(DISTINCT lo.car_id) AS c FROM listing_observations lo
         JOIN sources s ON s.source_key = lo.source_key
         WHERE s.enabled = 1 AND lo.availability = 'available' AND lo.last_seen_at >= datetime('now', '-24 hours')`
  ).get().c;
  return { total_cars: total, today, newest_at: newest, available_now: available };
}
function getDatabaseSummary() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const db = getDb();
  const totalCars = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const totalRepairItems = db.prepare("SELECT COUNT(*) AS c FROM repair_items").get().c;
  const totalShops = db.prepare("SELECT COUNT(*) AS c FROM shops").get().c;
  const avgLongevity = db.prepare("SELECT ROUND(AVG(longevity_score)) AS v FROM cars").get().v;
  const avgPrice = db.prepare("SELECT ROUND(AVG(price_czk)) AS v FROM cars").get().v;
  const avgRepair = db.prepare("SELECT ROUND(AVG(avg_annual_repair_czk)) AS v FROM cars").get().v;
  const totalMakes = db.prepare("SELECT COUNT(DISTINCT make) AS c FROM cars").get().c;
  const makes = db.prepare("SELECT make, COUNT(*) as count FROM cars GROUP BY make ORDER BY count DESC").all();
  const repairCategories = db.prepare("SELECT category, COUNT(*) as count FROM repair_items GROUP BY category ORDER BY count DESC").all();
  const topValue = db.prepare(
    `SELECT id, make, model, year, price_czk, longevity_score,
              ROUND(longevity_score / (price_czk / 100000.0), 2) as value_score
       FROM cars WHERE price_czk > 0 ORDER BY value_score DESC LIMIT 8`
  ).all();
  const hotDeals = db.prepare(
    `SELECT c.id, c.make, c.model, c.year, c.price_czk, c.longevity_score,
              ms.avg_price_czk,
              ROUND(((c.price_czk - ms.avg_price_czk) * 100.0 / ms.avg_price_czk), 1) as market_pct,
              CASE
                WHEN ms.avg_price_czk > c.price_czk * 1.05 AND c.longevity_score >= 80 THEN 'snipe'
                WHEN c.longevity_score >= 88 THEN 'bulletproof'
                WHEN c.avg_annual_repair_czk <= 9500 THEN 'frugal'
                WHEN ms.avg_price_czk > c.price_czk * 1.05 THEN 'value'
                ELSE 'standard'
              END as deal_type
       FROM cars c
       JOIN market_stats ms ON ms.make = c.make AND ms.model = c.model AND ms.year = c.year
       WHERE c.price_czk > 0
       ORDER BY (c.longevity_score * 1.0 / (c.price_czk / 100000.0)) DESC
       LIMIT 8`
  ).all();
  const allCars = loadCars();
  const inductionCounts = {};
  const timingCounts = {};
  const drivetrainCounts = {};
  const transmissionCounts = {};
  for (const car of allCars) {
    const note = ((_a = car.timeless_note) != null ? _a : "").toLowerCase();
    const trim = ((_b = car.trim) != null ? _b : "").toLowerCase();
    const fuel = ((_c = car.fuel) != null ? _c : "").toLowerCase();
    const make = (_d = car.make) != null ? _d : "";
    ((_e = car.model) != null ? _e : "").toLowerCase();
    const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
    const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
    const induction = isHybrid ? "Hybrid" : isTurbo ? "Turbocharged" : "Naturally Aspirated";
    inductionCounts[induction] = ((_f = inductionCounts[induction]) != null ? _f : 0) + 1;
    const isChain = note.includes("timing chain") || note.includes("chain") || ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) || ["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006;
    const timing = isChain ? "Timing Chain" : "Timing Belt";
    timingCounts[timing] = ((_g = timingCounts[timing]) != null ? _g : 0) + 1;
    const isAwd = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes((_h = car.body_type) != null ? _h : "");
    const drivetrain = isAwd ? "AWD" : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make) ? "RWD" : "FWD";
    drivetrainCounts[drivetrain] = ((_i = drivetrainCounts[drivetrain]) != null ? _i : 0) + 1;
    const carTransLower = car.transmission.toLowerCase();
    let trans;
    if (isHybrid) trans = "eCVT";
    else if (carTransLower.includes("dsg") || trim.includes("s tronic")) trans = "DSG/DCT";
    else if (carTransLower.includes("manual")) trans = "Manual";
    else if (trim.includes("cvt")) trans = "CVT";
    else trans = "Automatic";
    transmissionCounts[trans] = ((_j = transmissionCounts[trans]) != null ? _j : 0) + 1;
  }
  const toASTNodes = (counts) => Object.entries(counts).map(([label, count]) => ({ id: label.toLowerCase().replace(/\s+/g, "-"), label, count })).sort((a, b) => b.count - a.count);
  return {
    total_cars: totalCars,
    total_makes: totalMakes,
    total_repair_items: totalRepairItems,
    total_shops: totalShops,
    avg_longevity: avgLongevity,
    avg_price_czk: avgPrice,
    avg_annual_repair_czk: avgRepair,
    makes: makes.map((m) => ({ id: m.make.toLowerCase().replace(/\s+/g, "-"), label: m.make, count: m.count })),
    repair_categories: repairCategories.map((r) => ({ id: r.category, label: r.category, count: r.count })),
    induction_types: toASTNodes(inductionCounts),
    timing_types: toASTNodes(timingCounts),
    drivetrain_types: toASTNodes(drivetrainCounts),
    transmission_types: toASTNodes(transmissionCounts),
    top_value: topValue,
    hot_deals: hotDeals.map((d) => ({
      id: d.id,
      make: d.make,
      model: d.model,
      year: d.year,
      price_czk: d.price_czk,
      longevity_score: d.longevity_score,
      market_pct: d.market_pct,
      deal_type: d.deal_type
    }))
  };
}
function getAnalyticsSummary() {
  const db = getDb();
  const totalCars = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const totalModels = db.prepare("SELECT COUNT(*) AS c FROM models").get().c;
  const avgPrice = db.prepare("SELECT ROUND(AVG(price_czk)) AS v FROM cars").get().v;
  const avgLongevity = db.prepare("SELECT ROUND(AVG(longevity_score)) AS v FROM cars").get().v;
  const percentileRows = db.prepare("SELECT price_czk FROM cars WHERE price_czk > 0 ORDER BY price_czk").all();
  const prices = percentileRows.map((r) => r.price_czk).sort((a, b) => a - b);
  const p25 = prices[Math.floor(prices.length * 0.25)];
  const p50 = prices[Math.floor(prices.length * 0.5)];
  const p75 = prices[Math.floor(prices.length * 0.75)];
  const p90 = prices[Math.floor(prices.length * 0.9)];
  const longevityByMake = db.prepare("SELECT make, ROUND(AVG(longevity_score)) as avg_longevity, COUNT(*) as count FROM cars GROUP BY make ORDER BY avg_longevity DESC").all();
  const fuelDist = db.prepare("SELECT fuel, COUNT(*) as count FROM cars GROUP BY fuel ORDER BY count DESC").all();
  const transDist = db.prepare("SELECT transmission, COUNT(*) as count FROM cars GROUP BY transmission ORDER BY count DESC").all();
  const yearlyDist = db.prepare("SELECT CAST(year AS TEXT) as year, COUNT(*) as count FROM cars GROUP BY year ORDER BY year").all();
  return {
    total_cars: totalCars,
    total_models: totalModels,
    avg_price_czk: avgPrice,
    avg_longevity: avgLongevity,
    price_percentiles: { p25, p50, p75, p90 },
    longevity_by_make: longevityByMake,
    fuel_distribution: fuelDist,
    transmission_distribution: transDist,
    yearly_distribution: yearlyDist
  };
}
function getFuelPivot() {
  const db = getDb();
  return db.prepare("SELECT make, fuel, COUNT(*) as count FROM cars GROUP BY make, fuel ORDER BY make").all();
}

export { getAnalyticsSummary as a, getDb as b, countModels as c, listModelMakes as d, listModels as e, findCar as f, getFuelPivot as g, getDatabaseSummary as h, lastScrapeAt as i, feedFreshness as j, resolveDataFile as k, loadCars as l, resolveDbPath as r };
//# sourceMappingURL=database-DjtCpDgZ.mjs.map

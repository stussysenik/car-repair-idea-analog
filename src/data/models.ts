// Models — the vehicle encyclopedia. CRUD + queries for the knowledge base.
import type Database from "better-sqlite3";

export interface EngineSpec {
  type: string; // "inline-4", "V6", etc.
  displacement_cc: number;
  fuel: "petrol" | "diesel" | "hybrid" | "electric";
  power_kw: number;
  torque_nm: number;
  code: string; // engine code, e.g. "B48A20"
}

export interface KnownIssue {
  part: string;
  category: string;
  trigger_km: number;
  cost_czk: number;
  frequency: "common" | "occasional" | "rare";
}

export interface Model {
  id: string;
  make: string;
  model: string;
  generation: string | null;
  generation_code: string | null;
  year_start: number;
  year_end: number | null;
  country_of_origin: string | null;
  body_type: string | null;
  platform: string | null;
  wheelbase_mm: number | null;
  weight_kg: number | null;
  engines: EngineSpec[];
  transmissions: string[];
  timing_system: string | null;
  drivetrain: string | null;
  induction_type: string | null;
  known_issues: KnownIssue[];
  image_url: string | null;
  longevity_baseline: number | null;
  data_source: string;
  data_confidence: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ModelRepair {
  id: number;
  model_id: string;
  part: string;
  category: string;
  trigger_km: number;
  cost_czk: number;
  labor_hours: number | null;
  difficulty: string | null;
  frequency: string;
  cost_trend: string | null;
  notes: string | null;
  source: string | null;
}

// ── Create ───────────────────────────────────────────

export function insertModel(db: Database.Database, model: Omit<Model, "engines" | "known_issues"> & {
  engines: EngineSpec[];
  known_issues: KnownIssue[];
}): void {
  const now = new Date().toISOString();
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
    model.generation ?? null,
    model.generation_code ?? null,
    model.year_start,
    model.year_end ?? null,
    model.country_of_origin ?? null,
    model.body_type ?? null,
    model.platform ?? null,
    model.wheelbase_mm ?? null,
    model.weight_kg ?? null,
    JSON.stringify(model.engines),
    JSON.stringify(model.transmissions),
    model.timing_system ?? null,
    model.drivetrain ?? null,
    model.induction_type ?? null,
    JSON.stringify(model.known_issues),
    model.image_url ?? null,
    model.longevity_baseline ?? null,
    model.data_source,
    model.data_confidence ?? "medium",
    model.notes ?? null,
    now,
    now,
  );

  // Insert model_repairs from known_issues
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
      model.data_source,
    );
  }
}

// ── Read ─────────────────────────────────────────────

export function rowToModel(r: Record<string, unknown>): Model {
  return {
    id: r.id as string,
    make: r.make as string,
    model: r.model as string,
    generation: (r.generation as string) ?? null,
    generation_code: (r.generation_code as string) ?? null,
    year_start: r.year_start as number,
    year_end: (r.year_end as number) ?? null,
    country_of_origin: (r.country_of_origin as string) ?? null,
    body_type: (r.body_type as string) ?? null,
    platform: (r.platform as string) ?? null,
    wheelbase_mm: (r.wheelbase_mm as number) ?? null,
    weight_kg: (r.weight_kg as number) ?? null,
    engines: r.engines_json ? JSON.parse(r.engines_json as string) : [],
    transmissions: r.transmissions_json ? JSON.parse(r.transmissions_json as string) : [],
    timing_system: (r.timing_system as string) ?? null,
    drivetrain: (r.drivetrain as string) ?? null,
    induction_type: (r.induction_type as string) ?? null,
    known_issues: r.known_issues_json ? JSON.parse(r.known_issues_json as string) : [],
    image_url: (r.image_url as string) ?? null,
    longevity_baseline: (r.longevity_baseline as number) ?? null,
    data_source: r.data_source as string,
    data_confidence: (r.data_confidence as string) ?? "medium",
    notes: (r.notes as string) ?? null,
    created_at: r.created_at as string,
    updated_at: r.updated_at as string,
  };
}

export function getModelById(db: Database.Database, id: string): Model | undefined {
  const row = db.prepare("SELECT * FROM models WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  return row ? rowToModel(row) : undefined;
}

export function listModels(db: Database.Database, filter: {
  make?: string;
  q?: string;
  year?: number;
  limit?: number;
} = {}): Model[] {
  const where: string[] = [];
  const args: Record<string, unknown> = {};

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

  const limit = filter.limit ?? 100;

  const rows = db
    .prepare(`SELECT * FROM models ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY make, model, year_start LIMIT ${limit}`)
    .all(args) as Array<Record<string, unknown>>;

  return rows.map(rowToModel);
}

export function getModelRepairs(db: Database.Database, modelId: string): ModelRepair[] {
  return db
    .prepare("SELECT * FROM model_repairs WHERE model_id = ? ORDER BY trigger_km ASC")
    .all(modelId) as ModelRepair[];
}

export function listModelMakes(db: Database.Database): string[] {
  const rows = db
    .prepare("SELECT DISTINCT make FROM models ORDER BY make")
    .all() as Array<{ make: string }>;
  return rows.map((r) => r.make);
}

export function countModels(db: Database.Database): number {
  const row = db.prepare("SELECT COUNT(*) AS c FROM models").get() as { c: number };
  return row.c;
}

// ── Update ───────────────────────────────────────────

export function updateModel(db: Database.Database, id: string, updates: Partial<Model>): void {
  const fields: string[] = [];
  const args: Record<string, unknown> = { id };

  if (updates.engines !== undefined) {
    fields.push("engines_json = @engines");
    args.engines = JSON.stringify(updates.engines);
  }
  if (updates.known_issues !== undefined) {
    fields.push("known_issues_json = @known_issues");
    args.known_issues = JSON.stringify(updates.known_issues);
  }
  if (updates.longevity_baseline !== undefined) {
    fields.push("longevity_baseline = @longevity_baseline");
    args.longevity_baseline = updates.longevity_baseline;
  }
  if (updates.notes !== undefined) {
    fields.push("notes = @notes");
    args.notes = updates.notes;
  }
  if (updates.data_confidence !== undefined) {
    fields.push("data_confidence = @data_confidence");
    args.data_confidence = updates.data_confidence;
  }

  if (fields.length === 0) return;

  fields.push("updated_at = @updated_at");
  args.updated_at = new Date().toISOString();

  db.prepare(`UPDATE models SET ${fields.join(", ")} WHERE id = @id`).run(args);
}

// ── Delete ───────────────────────────────────────────

export function deleteModel(db: Database.Database, id: string): void {
  db.prepare("DELETE FROM models WHERE id = ?").run(id);
}

// ── Seed data (exported for SSR initialValue) ────────

export const seedModelsData: Array<Omit<Model, "engines" | "known_issues"> & {
  engines: EngineSpec[];
  known_issues: KnownIssue[];
}> = [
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
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 110, torque_nm: 320, code: "EA288" },
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 120000, cost_czk: 45000, frequency: "occasional" },
      { part: "Water pump + timing belt", category: "engine", trigger_km: 150000, cost_czk: 12000, frequency: "common" },
      { part: "Turbocharger actuator", category: "engine", trigger_km: 130000, cost_czk: 8000, frequency: "occasional" },
    ],
    longevity_baseline: 78,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Czech national car. MQB platform shares parts with Golf VII. Very common in CZ market.",
    created_at: "",
    updated_at: "",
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
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 135, torque_nm: 380, code: "EA288" },
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 120000, cost_czk: 48000, frequency: "occasional" },
      { part: "Timing belt + water pump", category: "engine", trigger_km: 150000, cost_czk: 11000, frequency: "common" },
      { part: "Window regulators", category: "body", trigger_km: 100000, cost_czk: 4000, frequency: "occasional" },
      { part: "EGR valve", category: "exhaust", trigger_km: 120000, cost_czk: 7000, frequency: "common" },
    ],
    longevity_baseline: 76,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "MQB platform flagship. Shares engineering with Octavia III, Audi A3. Extremely common CZ.",
    created_at: "",
    updated_at: "",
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
      { type: "inline-4", displacement_cc: 1987, fuel: "hybrid", power_kw: 135, torque_nm: 185, code: "M20A-FXS" },
    ],
    transmissions: ["ecvt"],
    timing_system: "chain",
    drivetrain: "FWD",
    induction_type: "NA",
    known_issues: [
      { part: "Hybrid battery degradation", category: "electrical", trigger_km: 200000, cost_czk: 35000, frequency: "rare" },
    ],
    longevity_baseline: 92,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Benchmark longevity. Chain-driven hybrid system, no turbo. Very low running costs.",
    created_at: "",
    updated_at: "",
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
      { type: "inline-6", displacement_cc: 2993, fuel: "petrol", power_kw: 240, torque_nm: 450, code: "N55B30" },
    ],
    transmissions: ["manual", "automatic"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Timing chain stretch", category: "engine", trigger_km: 150000, cost_czk: 25000, frequency: "occasional" },
      { part: "High-pressure fuel pump (HPFP)", category: "engine", trigger_km: 120000, cost_czk: 12000, frequency: "common" },
      { part: "Oil filter housing gasket leak", category: "engine", trigger_km: 80000, cost_czk: 6000, frequency: "common" },
      { part: "Turbo wastegate rattle", category: "engine", trigger_km: 130000, cost_czk: 10000, frequency: "occasional" },
    ],
    longevity_baseline: 68,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "RWD driver's car. N20 early engines had chain issues — B48 fixed this. Common CZ executive car.",
    created_at: "",
    updated_at: "",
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
      { type: "V6", displacement_cc: 2996, fuel: "petrol", power_kw: 270, torque_nm: 500, code: "M276" },
    ],
    transmissions: ["automatic", "manual"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Air suspension strut (Airmatic)", category: "suspension", trigger_km: 120000, cost_czk: 35000, frequency: "common" },
      { part: "7G-Tronic conductor plate", category: "drivetrain", trigger_km: 100000, cost_czk: 28000, frequency: "occasional" },
      { part: "EGR valve + cooler", category: "exhaust", trigger_km: 130000, cost_czk: 15000, frequency: "occasional" },
    ],
    longevity_baseline: 64,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Air suspension is the expensive failure. OM654 diesel is solid. Premium CZ market presence.",
    created_at: "",
    updated_at: "",
  },
];

// ── Seed initial data ────────────────────────────────

export function seedModels(db: Database.Database): void {
  const count = countModels(db);
  if (count > 0) return;

  const now = new Date().toISOString();

  const tx = db.transaction(() => {
    for (const model of seedModelsData) {
      insertModel(db, { ...model, created_at: now, updated_at: now });
    }
  });
  tx();
}

import { d as defineEventHandler, g as getQuery } from '../../nitro/nitro.mjs';
import { l as loadCars } from '../../_/database.mjs';
import { o as okEnvelope } from '../../_/http.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'node:module';
import '../../_/db-path.mjs';

function getAtomicProperties(car) {
  var _a, _b, _c, _d, _e, _f;
  const note = ((_a = car.timeless_note) != null ? _a : "").toLowerCase();
  const trim = ((_b = car.trim) != null ? _b : "").toLowerCase();
  const make = (_c = car.make) != null ? _c : "";
  const fuel = ((_d = car.fuel) != null ? _d : "").toLowerCase();
  const model = ((_e = car.model) != null ? _e : "").toLowerCase();
  let engine;
  if (note.includes("2gr-fe") || trim.includes("350") && make === "Lexus") {
    engine = "Toyota 2GR-FE 3.5L V6";
  } else if (note.includes("vk45de") || model.includes("fx") && make === "Infiniti") {
    engine = "Nissan VK45DE 4.5L V8";
  } else if (note.includes("k24") || trim.includes("2.4") && make === "Honda") {
    engine = "Honda K24 2.4L i-VTEC";
  } else if (note.includes("n54") || trim.includes("n54")) {
    engine = "BMW N54 3.0L Twin-Turbo Inline-6";
  } else if (note.includes("skyactiv") || trim.includes("skyactiv") && make === "Mazda") {
    engine = "Mazda Skyactiv-G 2.0L";
  } else if (note.includes("2ar") || trim.includes("300h") && make === "Lexus") {
    engine = "Toyota 2AR-FXE 2.5L Hybrid";
  } else if (trim.includes("1.4 tsi") || trim.includes("1.4 tfsi")) {
    engine = "VW EA211 1.4 TSI Turbo";
  } else if (trim.includes("2.0 tdi")) {
    engine = "VW EA288 2.0 TDI Turbo Diesel";
  } else if (trim.includes("b47") || trim.includes("520d")) {
    engine = "BMW B47 2.0L Turbo Diesel";
  } else if (trim.includes("d4") && make === "Volvo") {
    engine = "Volvo D4 Drive-E 2.0L Diesel";
  } else if (trim.includes("puretech")) {
    engine = "PSA PureTech 1.2/1.6 Turbo";
  } else if (trim.includes("ecoboost")) {
    engine = "Ford EcoBoost 1.0/1.5 Turbo";
  } else if (trim.includes("1.6 gdi")) {
    engine = "Hyundai/Kia Gamma 1.6 GDI";
  } else if (trim.includes("1.4 mpi")) {
    engine = "Hyundai/Kia Kappa 1.4 MPI";
  } else if (trim.includes("1.2 dig-t") || trim.includes("1.6 dci")) {
    engine = "Renault-Nissan Energy Engine";
  } else if (trim.includes("1.6 i-dtec")) {
    engine = "Honda EarthDreams 1.6 i-DTEC";
  } else if (trim.includes("3.0 td6")) {
    engine = "Jaguar-Land Rover AJD-V6 3.0D";
  } else if (trim.includes("flat-6") || model.includes("911") && make === "Porsche") {
    engine = "Porsche MA1 Flat-6 3.8L";
  } else {
    engine = car.trim ? car.trim : `${car.make} ${car.fuel}`;
  }
  const isChain = note.includes("timing chain") || note.includes("chain") || ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) || ["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006;
  const timing = isChain ? "Lifetime Timing Chain" : "Belt-Driven (Service Interval)";
  const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
  const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tfsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
  const induction = isHybrid ? "Atkinson Hybrid + eCVT" : isTurbo ? "Exhaust Turbocharged" : "Naturally Aspirated (NA)";
  const isAwd = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes((_f = car.body_type) != null ? _f : "");
  const drivetrain = isAwd ? "All-Wheel Drive (AWD)" : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make) ? "Rear-Wheel Drive (RWD)" : "Front-Wheel Drive (FWD)";
  let trans;
  const carTransLower = car.transmission.toLowerCase();
  if (isHybrid) {
    trans = "eCVT Planetary Split";
  } else if (carTransLower.includes("dsg") || trim.includes("s tronic") || trim.includes("dsg")) {
    trans = "Dual-Clutch (DSG/DCT)";
  } else if (carTransLower.includes("manual")) {
    trans = "Manual Transmission";
  } else if (trim.includes("cvt")) {
    trans = "Continuously Variable (CVT)";
  } else {
    trans = "Torque-Converter Automatic";
  }
  let diyScore = 8;
  if (isTurbo) diyScore -= 2;
  if (isHybrid) diyScore -= 1;
  if (["Porsche", "Land Rover", "Jaguar"].includes(make)) diyScore -= 3;
  if (isChain && !isTurbo) diyScore += 2;
  if (trans.includes("Dual-Clutch")) diyScore -= 1;
  diyScore = Math.max(3, Math.min(10, diyScore));
  const isNa = !isTurbo && !isHybrid;
  let simplicityScore = 5;
  if (isNa) simplicityScore += 3;
  if (isChain) simplicityScore += 2;
  if (trans.includes("Manual")) simplicityScore += 1;
  if (isTurbo) simplicityScore -= 2;
  simplicityScore = Math.max(1, Math.min(10, simplicityScore));
  const isFewestParts = isNa && isChain;
  return {
    engine,
    timing,
    is_chain: isChain,
    induction,
    is_na: isNa,
    is_turbo: isTurbo,
    is_hybrid: isHybrid,
    is_fewest_parts: isFewestParts,
    simplicity_score: simplicityScore,
    drivetrain,
    transmission: trans,
    diy_score: diyScore
  };
}

function fuzzyMatch(query, text) {
  var _a, _b;
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (q === "") return 1;
  if (q.length > t.length) return 0;
  const idx = t.indexOf(q);
  if (idx !== -1) {
    const atBoundary = idx === 0 || isBoundary((_a = t[idx - 1]) != null ? _a : "");
    const posBonus = 1 - idx / (t.length + 1);
    return 0.9 + (atBoundary ? 0.1 : 0) * 0.5 + posBonus * 0.05;
  }
  let qi = 0;
  let score = 0;
  let prevMatchIdx = -2;
  const matches = [];
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      matches.push(ti);
      if (ti === prevMatchIdx + 1) {
        score += 0.15;
      }
      if (ti === 0 || isBoundary((_b = t[ti - 1]) != null ? _b : "")) score += 0.1;
      prevMatchIdx = ti;
      qi++;
    }
  }
  if (qi < q.length) return 0;
  const span = matches[matches.length - 1] - matches[0] + 1;
  const compactness = q.length / span;
  const positionPenalty = matches[0] / (t.length + 1);
  const raw = 0.45 + score * 0.5 + compactness * 0.2 - positionPenalty * 0.1;
  return Math.min(0.89, Math.max(0.05, raw));
}
function isBoundary(ch) {
  return ch === " " || ch === "-" || ch === "/" || ch === "(" || ch === ",";
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function filterCars(cars, f) {
  var _a, _b, _c, _e, _f, _g, _h, _i, _j;
  const minLongevity = (_a = f.min_longevity) != null ? _a : 0;
  const maxPrice = (_b = f.max_price) != null ? _b : Number.MAX_SAFE_INTEGER;
  const maxMileage = (_c = f.max_mileage) != null ? _c : Number.MAX_SAFE_INTEGER;
  const makes = f.make ? f.make.split(",").map((s) => s.trim()) : [];
  const transmissions = f.transmission ? f.transmission.split(",").map((s) => s.trim()) : [];
  const fuels = f.fuel ? f.fuel.split(",").map((s) => s.trim()) : [];
  const bodyTypes = f.body_type ? f.body_type.split(",").map((s) => s.trim()) : [];
  const timelessOnly = f.timeless === true;
  const preset = (_e = f.preset) != null ? _e : "";
  const query = ((_f = f.q) != null ? _f : "").toLowerCase().trim();
  const userLat = (_g = f.lat) != null ? _g : null;
  const userLng = (_h = f.lng) != null ? _h : null;
  const maxDistKm = (_i = f.max_dist_km) != null ? _i : null;
  const savedIds = (_j = f.saved_ids) != null ? _j : [];
  const enriched = cars.map((c) => {
    if (userLat !== null && userLng !== null && c.lat !== null && c.lng !== null) {
      return { ...c, _distance_km: Math.round(haversineKm(userLat, userLng, c.lat, c.lng) * 10) / 10 };
    }
    return c;
  });
  return enriched.filter((c) => {
    var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j2, _k, _l, _m, _n, _o, _p;
    if (((_a2 = c.longevity_score) != null ? _a2 : 0) < minLongevity) return false;
    if (((_b2 = c.price_czk) != null ? _b2 : 0) > maxPrice) return false;
    if (((_c2 = c.mileage_km) != null ? _c2 : 0) > maxMileage) return false;
    const atomic = getAtomicProperties(c);
    if (preset === "saved") {
      if (savedIds.length === 0 || !savedIds.includes(c.id)) return false;
    }
    if (preset === "fewest_parts") {
      if (!atomic.is_fewest_parts) return false;
    } else if (preset === "naturally_aspirated") {
      if (!atomic.is_na) return false;
    } else if (preset === "timing_chain") {
      if (!atomic.is_chain) return false;
    } else if (preset === "snipe") {
      const m = (_e2 = (_d2 = c.market) == null ? void 0 : _d2.price_vs_market_pct) != null ? _e2 : 0;
      const s = (_f2 = c.longevity_score) != null ? _f2 : 0;
      if (!(m <= -4 && s >= 75)) return false;
    } else if (preset === "bulletproof") {
      if (((_g2 = c.longevity_score) != null ? _g2 : 0) < 88) return false;
    } else if (preset === "frugal") {
      if (((_h2 = c.avg_annual_repair_czk) != null ? _h2 : 0) > 1e4) return false;
    } else if (preset === "suv") {
      if (((_i2 = c.body_type) != null ? _i2 : "").toLowerCase() !== "suv") return false;
    } else if (preset === "timeless") {
      if (!c.timeless) return false;
    } else if (preset === "low_mileage") {
      if (((_j2 = c.mileage_km) != null ? _j2 : 0) > 11e4) return false;
    }
    if (query !== "") {
      const haystack = [
        c.make,
        c.model,
        (_k = c.trim) != null ? _k : "",
        (_l = c.timeless_note) != null ? _l : "",
        (_m = c.body_type) != null ? _m : "",
        atomic.engine,
        (_n = c.location_name) != null ? _n : ""
      ].join(" ");
      if (fuzzyMatch(query, haystack) === 0) return false;
    }
    if (makes.length && !makes.includes(c.make)) return false;
    if (transmissions.length && !transmissions.includes(c.transmission)) return false;
    if (fuels.length && !fuels.includes(c.fuel)) return false;
    if (bodyTypes.length && !bodyTypes.includes((_o = c.body_type) != null ? _o : "")) return false;
    if (timelessOnly && !c.timeless) return false;
    if (maxDistKm !== null && ((_p = c._distance_km) != null ? _p : Number.MAX_SAFE_INTEGER) > maxDistKm) return false;
    return true;
  });
}
function carFacets(cars) {
  const makes = Array.from(new Set(cars.map((c) => c.make))).sort();
  const transmissions = Array.from(new Set(cars.map((c) => c.transmission)));
  const fuels = Array.from(new Set(cars.map((c) => c.fuel)));
  const bodyTypes = Array.from(new Set(cars.map((c) => c.body_type).filter((b) => !!b)));
  return {
    makes,
    transmissions,
    fuels,
    body_types: bodyTypes,
    max_price: Math.max(...cars.map((c) => c.price_czk)),
    min_longevity: Math.min(...cars.map((c) => c.longevity_score)),
    max_longevity: Math.max(...cars.map((c) => c.longevity_score))
  };
}

function dealScore(c) {
  var _a, _b, _c, _d, _e;
  const market = (_b = (_a = c.market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0;
  const longevity = (_c = c.longevity_score) != null ? _c : 50;
  const repair = (_d = c.avg_annual_repair_czk) != null ? _d : 0;
  const dist = (_e = c._distance_km) != null ? _e : null;
  let score = market - longevity / 10 + repair / 5e3;
  if (dist !== null) {
    score += dist / 10;
  }
  return Math.round(score * 100) / 100;
}
function sortCars(cars, by, dir = "asc") {
  const cmp = dir === "desc" ? -1 : 1;
  const out = [...cars];
  if (by === "deal") {
    out.sort((a, b) => (dealScore(a) - dealScore(b)) * cmp);
    return out;
  }
  if (by === "simplicity") {
    out.sort((a, b) => {
      const sa = getAtomicProperties(a).simplicity_score;
      const sb = getAtomicProperties(b).simplicity_score;
      return (sa - sb) * cmp;
    });
    return out;
  }
  let key;
  switch (by) {
    case "price":
      key = "price_czk";
      break;
    case "longevity":
      key = "longevity_score";
      break;
    case "repair":
      key = "avg_annual_repair_czk";
      break;
    case "mileage":
      key = "mileage_km";
      break;
    case "year":
      key = "year";
      break;
    case "value":
      key = "_value_score";
      break;
    case "newest":
      key = "scraped_at";
      break;
    case "distance":
      key = "_distance_km";
      break;
    default:
      key = "longevity_score";
  }
  if (key === "_value_score") {
    for (const c of out) {
      c._value_score = c.price_czk > 0 ? c.longevity_score / (c.price_czk / 1e5) : 0;
    }
  }
  out.sort((a, b) => {
    var _a, _b;
    const av = (_a = a[key]) != null ? _a : Number.MAX_SAFE_INTEGER;
    const bv = (_b = b[key]) != null ? _b : Number.MAX_SAFE_INTEGER;
    return (av - bv) * cmp;
  });
  return out;
}

function parseFilter(params) {
  var _a, _b, _c, _d, _e, _f;
  const num = (k) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : void 0;
  };
  return {
    q: (_a = params.get("q")) != null ? _a : void 0,
    preset: (_b = params.get("preset")) != null ? _b : void 0,
    make: (_c = params.get("make")) != null ? _c : void 0,
    transmission: (_d = params.get("transmission")) != null ? _d : void 0,
    fuel: (_e = params.get("fuel")) != null ? _e : void 0,
    body_type: (_f = params.get("body_type")) != null ? _f : void 0,
    timeless: params.get("timeless") === "true" || void 0,
    min_longevity: num("min_longevity"),
    max_price: num("max_price"),
    max_mileage: num("max_mileage"),
    max_tco: num("max_tco")
  };
}
function parseSort(params) {
  var _a;
  const sortKey = (_a = params.get("sort")) != null ? _a : "deal";
  const sortDir = params.get("dir") === "desc" ? "desc" : "asc";
  return { sortKey, sortDir };
}

const index = defineEventHandler((event) => {
  var _a, _b;
  const query = getQuery(event);
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const filter = parseFilter(url.searchParams);
  const { sortKey, sortDir } = parseSort(url.searchParams);
  const all = loadCars();
  const filtered = filterCars(all, filter);
  const sorted = sortCars(filtered, sortKey, sortDir);
  const limitRaw = Number(query.limit);
  const limit = query.limit ? Math.min(Math.max(Number.isFinite(limitRaw) ? limitRaw : 50, 1), 200) : void 0;
  return okEnvelope(
    event,
    {
      count: sorted.length,
      facets: carFacets(all),
      cars: limit ? sorted.slice(0, limit) : sorted
    },
    200
  );
});

export { index as default };
//# sourceMappingURL=index.mjs.map

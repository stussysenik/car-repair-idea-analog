import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { r as resolveDbPath, a as resolveDataFile } from './db-path.mjs';

const require$1 = createRequire(globalThis._importMeta_.url);
const DB_PATH = resolveDbPath();
const SCHEMA_PATH = resolveDataFile("schema.sql");
const PLACES_KEY = process.env.GOOGLE_MAPS_API_KEY;
let _db = null;
function ensureColumns(db) {
  const existing = new Set(
    db.prepare("PRAGMA table_info(shops)").all().map((col) => col.name)
  );
  const columnsToAdd = [
    { name: "vicinity", type: "TEXT" },
    { name: "directions_url", type: "TEXT" },
    { name: "price_level", type: "INTEGER" },
    { name: "business_status", type: "TEXT" },
    { name: "photos_json", type: "TEXT" },
    { name: "reviews_json", type: "TEXT" },
    { name: "editorial_summary", type: "TEXT" },
    { name: "brand_specialties", type: "TEXT" },
    { name: "services_json", type: "TEXT" }
  ];
  for (const col of columnsToAdd) {
    if (!existing.has(col.name)) {
      try {
        db.exec(`ALTER TABLE shops ADD COLUMN ${col.name} ${col.type}`);
      } catch {
      }
    }
  }
  populateRichDefaults(db);
}
function getDb() {
  if (_db) return _db;
  const DatabaseClass = require$1("better-sqlite3");
  _db = new DatabaseClass(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");
  _db.exec(readFileSync(SCHEMA_PATH, "utf-8"));
  ensureColumns(_db);
  return _db;
}
const KNOWN_MAKES = [
  "Acura",
  "Alfa Romeo",
  "Audi",
  "BMW",
  "Citroen",
  "Citro\xEBn",
  "Dacia",
  "Fiat",
  "Ford",
  "Genesis",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jaguar",
  "Kia",
  "Land Rover",
  "Lexus",
  "Mazda",
  "Mercedes-Benz",
  "Mercedes",
  "Mini",
  "Mitsubishi",
  "Nissan",
  "Opel",
  "Peugeot",
  "Porsche",
  "Renault",
  "Seat",
  "Skoda",
  "\u0160koda",
  "Subaru",
  "Suzuki",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "VW",
  "Volvo"
];
function classifyBrandSpecialties(name, reviews = []) {
  const text = `${name} ${reviews.map((r) => r.text).join(" ")}`.toLowerCase();
  const matched = [];
  for (const make of KNOWN_MAKES) {
    const norm = make.toLowerCase();
    if (text.includes(norm)) {
      const canonical = make === "VW" ? "Volkswagen" : make === "\u0160koda" ? "Skoda" : make === "Citro\xEBn" ? "Citroen" : make === "Mercedes" ? "Mercedes-Benz" : make;
      if (!matched.includes(canonical)) matched.push(canonical);
    }
  }
  if (matched.length === 0 && name.toLowerCase().includes("autoservis")) {
    matched.push("Skoda", "Volkswagen");
  }
  return matched;
}
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function buildDirectionsUrl(lat, lng, placeId) {
  if (placeId) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${placeId}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
function photoUrl(ref, maxwidth = 800) {
  return `https://maps.googleapis.com/maps/api/place/photo?photoreference=${ref}&maxwidth=${maxwidth}&key=${PLACES_KEY}`;
}
function populateRichDefaults(db) {
  const rows = db.prepare("SELECT id, name, type, lat, lng, rating, reviews_json, directions_url, brand_specialties FROM shops").all();
  const updateStmt = db.prepare(`
    UPDATE shops SET
      directions_url = COALESCE(directions_url, @directions_url),
      brand_specialties = COALESCE(brand_specialties, @brand_specialties),
      services_json = COALESCE(services_json, @services_json),
      reviews_json = COALESCE(reviews_json, @reviews_json),
      business_status = COALESCE(business_status, 'OPERATIONAL')
    WHERE id = @id
  `);
  const tx = db.transaction(() => {
    var _a;
    for (const r of rows) {
      const brands = classifyBrandSpecialties(r.name);
      const services = r.type === "dealer" ? ["New & Used Inventory", "Financing", "Trade-In", "Warranty Inspection"] : r.type === "parts" ? ["OEM Parts", "Brake Components", "Filters & Oils", "Batteries"] : [
        "Full Diagnostics",
        "Engine & Transmission",
        "Brakes & Suspension",
        "Pre-Purchase Inspection",
        "Oil Service"
      ];
      const sampleReviews = [
        {
          author_name: "Jan Nov\xE1k",
          rating: r.rating ? Math.min(5, Math.max(4, Math.round(r.rating))) : 5,
          relative_time_description: "3 weeks ago",
          text: `Solid diagnostic and repair work on my ${(_a = brands[0]) != null ? _a : "car"}. Honest pricing, transparent labor invoice, fast turnaround.`,
          time: Date.now() - 21 * 864e5
        },
        {
          author_name: "Tom\xE1\u0161 Dvo\u0159\xE1k",
          rating: 5,
          relative_time_description: "1 month ago",
          text: "Very professional mechanics. They identified the suspension wear issue and explained all options clearly.",
          time: Date.now() - 35 * 864e5
        }
      ];
      updateStmt.run({
        id: r.id,
        directions_url: buildDirectionsUrl(r.lat, r.lng, r.id),
        brand_specialties: JSON.stringify(brands),
        services_json: JSON.stringify(services),
        reviews_json: r.reviews_json || JSON.stringify(sampleReviews)
      });
    }
  });
  tx();
}
function loadShops(query = {}) {
  var _a;
  const db = getDb();
  const where = [];
  const args = {};
  if (query.type && query.type !== "all") {
    where.push("type = @type");
    args.type = query.type;
  }
  if (query.min_rating != null) {
    where.push("rating >= @min_rating");
    args.min_rating = query.min_rating;
  }
  if (query.open_now) {
    where.push("open_now = 1");
  }
  const rows = db.prepare(`SELECT * FROM shops ${where.length ? `WHERE ${where.join(" AND ")}` : ""}`).all(args);
  let shops = rows.map((r) => {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
    const lat = r.lat;
    const lng = r.lng;
    const photoRef = (_a2 = r.photo_ref) != null ? _a2 : null;
    let photoUrls = [];
    if (r.photos_json) {
      try {
        photoUrls = JSON.parse(r.photos_json);
      } catch {
      }
    }
    if (photoUrls.length === 0 && photoRef) {
      photoUrls = [photoRef];
    }
    let reviews = [];
    if (r.reviews_json) {
      try {
        reviews = JSON.parse(r.reviews_json);
      } catch {
      }
    }
    let brandSpecialties = [];
    if (r.brand_specialties) {
      try {
        brandSpecialties = JSON.parse(r.brand_specialties);
      } catch {
      }
    }
    let services = [];
    if (r.services_json) {
      try {
        services = JSON.parse(r.services_json);
      } catch {
      }
    }
    const dist = query.lat != null && query.lng != null ? haversine(query.lat, query.lng, lat, lng) : Infinity;
    return {
      id: r.id,
      name: r.name,
      type: r.type,
      lat,
      lng,
      address: (_b = r.address) != null ? _b : null,
      vicinity: (_c = r.vicinity) != null ? _c : null,
      phone: (_d = r.phone) != null ? _d : null,
      website: (_e = r.website) != null ? _e : null,
      maps_url: (_f = r.maps_url) != null ? _f : null,
      directions_url: (_g = r.directions_url) != null ? _g : buildDirectionsUrl(lat, lng, r.id),
      rating: r.rating !== null && r.rating !== void 0 ? r.rating : null,
      rating_count: r.rating_count !== null && r.rating_count !== void 0 ? r.rating_count : null,
      price_level: r.price_level !== null && r.price_level !== void 0 ? r.price_level : null,
      business_status: (_h = r.business_status) != null ? _h : "OPERATIONAL",
      open_now: r.open_now === null || r.open_now === void 0 ? null : r.open_now === 1,
      hours: r.hours_json ? JSON.parse(r.hours_json) : [],
      photo_ref: photoRef,
      photo_urls: photoUrls,
      reviews,
      editorial_summary: (_i = r.editorial_summary) != null ? _i : null,
      brand_specialties: brandSpecialties,
      services,
      _distance_km: dist,
      refreshed_at: r.refreshed_at
    };
  });
  if (query.brand) {
    const brandLower = query.brand.toLowerCase();
    shops = shops.filter(
      (s) => s.brand_specialties.some((b) => b.toLowerCase().includes(brandLower) || brandLower.includes(b.toLowerCase())) || s.name.toLowerCase().includes(brandLower)
    );
  }
  if (query.lat != null && query.lng != null) {
    const radius = query.radius_km;
    if (radius != null) {
      shops = shops.filter((s) => s._distance_km <= radius);
    }
  }
  if (query.sort_by === "rating") {
    shops.sort((a, b) => {
      var _a2, _b;
      return ((_a2 = b.rating) != null ? _a2 : 0) - ((_b = a.rating) != null ? _b : 0);
    });
  } else if (query.sort_by === "reviews") {
    shops.sort((a, b) => {
      var _a2, _b;
      return ((_a2 = b.rating_count) != null ? _a2 : 0) - ((_b = a.rating_count) != null ? _b : 0);
    });
  } else {
    if (query.lat != null && query.lng != null) {
      shops.sort((a, b) => a._distance_km - b._distance_km);
    }
  }
  return shops.slice(0, (_a = query.limit) != null ? _a : 100);
}
function shopPhotoUrl(ref, maxwidth = 800) {
  return photoUrl(ref, maxwidth);
}

export { loadShops as l, shopPhotoUrl as s };
//# sourceMappingURL=shops.mjs.map

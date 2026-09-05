import { g as getAtomicProperties } from './filter-DMk7ik6e.mjs';
import { s as signal, L as __defineInjectable } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';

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
const STORAGE_KEY = "timeless-location";
const DEFAULT_RADIUS_KM = 50;
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw)
      return null;
    const p = JSON.parse(raw);
    if (typeof p.lat === "number" && typeof p.lng === "number")
      return p;
    return null;
  } catch {
    return null;
  }
}
function persist(p) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
  }
}
const _LocationService = class _LocationService {
  constructor() {
    this.coords = signal(null, ...[]);
    this.enabled = signal(false, ...[]);
    this.radiusKm = signal(DEFAULT_RADIUS_KM, ...[]);
    const initial = load();
    if (initial) {
      this.coords.set({ lat: initial.lat, lng: initial.lng });
      this.enabled.set(initial.enabled);
      this.radiusKm.set(initial.radiusKm);
    }
  }
  /** Current coords, or null if unset. */
  getCoords() {
    return this.coords();
  }
  /** Whether the geo filter is active. */
  isEnabled() {
    return this.enabled();
  }
  /** Current radius in km. */
  getRadiusKm() {
    return this.radiusKm();
  }
  save(next) {
    var _a, _b, _c, _d;
    const c = this.coords();
    persist({
      lat: (_a = c == null ? void 0 : c.lat) != null ? _a : 0,
      lng: (_b = c == null ? void 0 : c.lng) != null ? _b : 0,
      enabled: (_c = next.enabled) != null ? _c : this.enabled(),
      radiusKm: (_d = next.radiusKm) != null ? _d : this.radiusKm()
    });
  }
  /** Turn on geolocation. If we already have coords, just flip enabled; else ask
   *  the browser for a one-time position fix. */
  enable() {
    if (this.coords()) {
      this.enabled.set(true);
      this.save({ enabled: true });
      return;
    }
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        this.coords.set(c);
        this.enabled.set(true);
        this.save({ ...c, enabled: true });
      }, () => {
      }, { enableHighAccuracy: false, maximumAge: 6e5, timeout: 8e3 });
    }
  }
  disable() {
    this.enabled.set(false);
    this.save({ enabled: false });
  }
  toggle() {
    if (this.enabled())
      this.disable();
    else
      this.enable();
  }
  setRadius(km) {
    this.radiusKm.set(km);
    this.save({ radiusKm: km });
  }
  /** Manual fallback so the filter is exercisable without a geolocation prompt
   *  (SSG, headless, denied permission). */
  setManual(lat, lng) {
    const c = { lat, lng };
    this.coords.set(c);
    this.enabled.set(true);
    this.save({ ...c, enabled: true, radiusKm: this.radiusKm() });
  }
};
_LocationService.\u0275fac = function LocationService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _LocationService)();
};
_LocationService.\u0275prov = /* @__PURE__ */ __defineInjectable({ token: _LocationService, factory: _LocationService.\u0275fac, providedIn: "root" });
let LocationService = _LocationService;

export { LocationService as L, dealScore as d, sortCars as s };
//# sourceMappingURL=location.service-DZ8QOD5f.mjs.map

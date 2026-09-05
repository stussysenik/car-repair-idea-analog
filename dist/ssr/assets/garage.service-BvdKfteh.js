import { s as signal, c as computed, L as __defineInjectable } from "../main.server.js";
const STORAGE_KEY = "timeless-garage";
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw)
      return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
function persist(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
  }
}
class GarageService {
  constructor() {
    this.state = signal(load(), ...[]);
    this.entries = computed(() => Object.values(this.state()), ...[]);
    this.count = computed(() => this.entries().length, ...[]);
    this.ids = computed(() => new Set(Object.keys(this.state())), ...[]);
  }
  has(id) {
    return Boolean(this.state()[id]);
  }
  add(id, status = "wanted") {
    this.state.update((prev) => {
      if (prev[id])
        return prev;
      const entry = { car_id: id, status, added_at: (/* @__PURE__ */ new Date()).toISOString(), verdict: null };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  }
  remove(id) {
    this.state.update((prev) => {
      if (!prev[id])
        return prev;
      const next = { ...prev };
      delete next[id];
      persist(next);
      return next;
    });
  }
  toggle(id) {
    this.state.update((prev) => {
      if (prev[id]) {
        const next2 = { ...prev };
        delete next2[id];
        persist(next2);
        return next2;
      }
      const entry = {
        car_id: id,
        status: "wanted",
        added_at: (/* @__PURE__ */ new Date()).toISOString(),
        verdict: null
      };
      const next = { ...prev, [id]: entry };
      persist(next);
      return next;
    });
  }
  setStatus(id, status) {
    this.state.update((prev) => {
      const existing = prev[id];
      if (!existing)
        return prev;
      const next = { ...prev, [id]: { ...existing, status } };
      persist(next);
      return next;
    });
  }
  setVerdict(id, verdict) {
    this.state.update((prev) => {
      const existing = prev[id];
      if (!existing)
        return prev;
      const next = {
        ...prev,
        [id]: { ...existing, verdict: { ...verdict, logged_at: (/* @__PURE__ */ new Date()).toISOString() } }
      };
      persist(next);
      return next;
    });
  }
  static {
    this.ɵfac = function GarageService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || GarageService)();
    };
  }
  static {
    this.ɵprov = /* @__PURE__ */ __defineInjectable({ token: GarageService, factory: GarageService.ɵfac, providedIn: "root" });
  }
}
export {
  GarageService as G
};

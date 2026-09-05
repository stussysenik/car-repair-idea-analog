import { i as inject, a as injectLoad, s as signal, c as computed, L as __defineInjectable, ɵ as __defineComponent, A as __elementStart, d as __text, B as __elementEnd, C as __listener, f as __conditionalCreate, k as __repeaterCreate, z as __repeaterTrackByIdentity, h as __advance, H as __classProp, x as __textInterpolate1, j as __conditional, m as __repeater, t as __getCurrentView, l as __nextContext, F as __property, r as __textInterpolate, G as __element, D as __textInterpolate3, E as __textInterpolate4, q as __textInterpolate2, p as __sanitizeUrl, v as __restoreView, w as __resetView } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { F as FormsModule, D as DefaultValueAccessor, a as NgControlStatus, b as NgModel, S as ScoreRingComponent } from './score-ring.component-M1LofQE0.mjs';
import { h as haversineKm, a as getDealRating } from './filter-DMk7ik6e.mjs';
import { f as fmt } from './format-DYZ62BRQ.mjs';
import { L as LocationService, d as dealScore } from './location.service-DZ8QOD5f.mjs';
import { N as NgClass } from './common_module-CYpL3tvQ.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'rxjs';
import 'rxjs/operators';
import 'node:async_hooks';

const FALLBACK_RATES = {
  CZK: 1,
  EUR: 25.2,
  USD: 22.8,
  GBP: 29.5
};
let _cached = null;
function getRates() {
  if (_cached)
    return _cached;
  _cached = {
    base: "CZK",
    rates: { ...FALLBACK_RATES },
    fetched_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  return _cached;
}
function convertFromCzk(amountCzk, target) {
  if (target === "CZK")
    return amountCzk;
  const rate = getRates().rates[target];
  return Math.round(amountCzk / rate);
}
function formatCurrency(amount, currency) {
  const symbols = {
    CZK: "K\u010D",
    EUR: "\u20AC",
    USD: "$",
    GBP: "\xA3"
  };
  const formatted = amount.toLocaleString("en-US").replace(/,/g, " ");
  return currency === "CZK" ? `${formatted} ${symbols[currency]}` : `${symbols[currency]}${formatted}`;
}
function convertAndFormat(amountCzk, target) {
  return formatCurrency(convertFromCzk(amountCzk, target), target);
}
const ALL_CURRENCIES = ["CZK", "EUR", "USD", "GBP"];
const STORAGE_KEY = "timeless-currency";
const _CurrencyService = class _CurrencyService {
  constructor() {
    this.currency = signal("CZK", ...[]);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && ALL_CURRENCIES.includes(saved)) {
        this.currency.set(saved);
      }
    } catch {
    }
  }
  getCurrency() {
    return this.currency();
  }
  setCurrency(next) {
    this.currency.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
    }
  }
};
_CurrencyService.\u0275fac = function CurrencyService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CurrencyService)();
};
_CurrencyService.\u0275prov = /* @__PURE__ */ __defineInjectable({ token: _CurrencyService, factory: _CurrencyService.\u0275fac, providedIn: "root" });
let CurrencyService = _CurrencyService;
const _forTrack0 = ($index, $item) => $item.car.id;
const _forTrack1 = ($index, $item) => $item.id;
function MarketplaceComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "div", 10)(1, "input", 26);
    __listener("ngModelChange", function MarketplaceComponent_Conditional_14_Template_input_ngModelChange_1_listener($event) {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.manualLat.set($event));
    });
    __elementEnd();
    __elementStart(2, "input", 27);
    __listener("ngModelChange", function MarketplaceComponent_Conditional_14_Template_input_ngModelChange_2_listener($event) {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.manualLng.set($event));
    });
    __elementEnd();
    __elementStart(3, "button", 28);
    __listener("click", function MarketplaceComponent_Conditional_14_Template_button_click_3_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.applyManualLocation());
    });
    __text(4, "Set");
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance();
    __property("ngModel", ctx_r1.manualLat());
    __advance();
    __property("ngModel", ctx_r1.manualLng());
  }
}
function MarketplaceComponent_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = __getCurrentView();
    __elementStart(0, "button", 29);
    __listener("click", function MarketplaceComponent_For_20_Template_button_click_0_listener() {
      const km_r4 = __restoreView(_r3).$implicit;
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.location.setRadius(km_r4));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const km_r4 = ctx.$implicit;
    const ctx_r1 = __nextContext();
    __classProp("filter-chip--active", ctx_r1.location.getRadiusKm() === km_r4);
    __advance();
    __textInterpolate1("", km_r4, " km");
  }
}
function MarketplaceComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __elementStart(0, "button", 29);
    __listener("click", function MarketplaceComponent_For_25_Template_button_click_0_listener() {
      const cur_r6 = __restoreView(_r5).$implicit;
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.currency.setCurrency(cur_r6));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const cur_r6 = ctx.$implicit;
    const ctx_r1 = __nextContext();
    __classProp("filter-chip--active", ctx_r1.currency.getCurrency() === cur_r6);
    __advance();
    __textInterpolate(cur_r6);
  }
}
function MarketplaceComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 19)(1, "div", 30);
    __text(2, "\u25CE");
    __elementEnd();
    __elementStart(3, "p");
    __text(4, "Set your location to see nearby deals.");
    __elementEnd();
    __elementStart(5, "p", 31);
    __text(6, "Use the location button above or enter coordinates manually (lat/lng).");
    __elementEnd()();
  }
}
function MarketplaceComponent_Conditional_32_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __text(0);
  }
  if (rf & 2) {
    const item_r7 = __nextContext().$implicit;
    const ctx_r1 = __nextContext(2);
    __textInterpolate1(" \xB7 ", ctx_r1.Math.abs(item_r7.car.market.price_vs_market_pct), "% under market ");
  }
}
function MarketplaceComponent_Conditional_32_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 42);
    __text(1, "View source \u2197");
    __elementEnd();
  }
}
function MarketplaceComponent_Conditional_32_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 32)(1, "div", 33)(2, "span", 34);
    __text(3);
    __elementEnd();
    __elementStart(4, "span", 35);
    __text(5);
    __elementEnd()();
    __elementStart(6, "div", 36);
    __text(7);
    __elementEnd();
    __elementStart(8, "div", 37);
    __text(9);
    __elementEnd();
    __elementStart(10, "div", 38)(11, "span", 39);
    __text(12);
    __elementEnd();
    __element(13, "app-score-ring", 40);
    __elementEnd();
    __elementStart(14, "div", 41);
    __text(15);
    __conditionalCreate(16, MarketplaceComponent_Conditional_32_For_2_Conditional_16_Template, 1, 1);
    __elementEnd();
    __conditionalCreate(17, MarketplaceComponent_Conditional_32_For_2_Conditional_17_Template, 2, 0, "span", 42);
    __elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __property("href", "/cars/" + item_r7.car.id, __sanitizeUrl);
    __advance(2);
    __property("ngClass", ctx_r1.dealBadge(item_r7.car));
    __advance();
    __textInterpolate(ctx_r1.dealLabel(item_r7.car));
    __advance(2);
    __textInterpolate1("", item_r7.dist, " km away");
    __advance(2);
    __textInterpolate3(" ", item_r7.car.make, " ", item_r7.car.model, "", item_r7.car.trim ? " " + item_r7.car.trim : "", " ");
    __advance(2);
    __textInterpolate4(" ", item_r7.car.year, " \xB7 ", ctx_r1.fmt(item_r7.car.mileage_km), " km \xB7 ", item_r7.car.fuel, " \xB7 ", item_r7.car.transmission, " ");
    __advance(3);
    __textInterpolate(ctx_r1.priceDisplay(item_r7.car.price_czk));
    __advance();
    __property("score", item_r7.car.longevity_score);
    __advance(2);
    __textInterpolate1(" ~", ctx_r1.fmt(item_r7.car.avg_annual_repair_czk), " K\u010D/yr upkeep ");
    __advance();
    __conditional(item_r7.car.market && item_r7.car.market.price_vs_market_pct < 0 ? 16 : -1);
    __advance();
    __conditional(item_r7.car.source_url ? 17 : -1);
  }
}
function MarketplaceComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __repeaterCreate(1, MarketplaceComponent_Conditional_32_For_2_Template, 18, 16, "a", 32, _forTrack0);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance();
    __repeater(ctx_r1.hotDeals());
  }
}
function MarketplaceComponent_For_40_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 47);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const item_r8 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("\xB7 ", item_r8.dist, " km");
  }
}
function MarketplaceComponent_For_40_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 53);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const m_r9 = ctx;
    __classProp("marketplace__rank-market--good", m_r9.price_vs_market_pct < 0)("marketplace__rank-market--bad", m_r9.price_vs_market_pct > 5);
    __advance();
    __textInterpolate2(" ", m_r9.price_vs_market_pct > 0 ? "+" : "", "", m_r9.price_vs_market_pct, "% ");
  }
}
function MarketplaceComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 22)(1, "span", 43);
    __text(2);
    __elementEnd();
    __elementStart(3, "div", 44)(4, "div", 45);
    __text(5);
    __elementEnd();
    __elementStart(6, "div", 46);
    __text(7);
    __conditionalCreate(8, MarketplaceComponent_For_40_Conditional_8_Template, 2, 1, "span", 47);
    __elementEnd()();
    __elementStart(9, "div", 48)(10, "span", 49);
    __text(11);
    __elementEnd();
    __element(12, "app-score-ring", 40);
    __elementEnd();
    __elementStart(13, "div", 50)(14, "span", 51);
    __text(15);
    __elementEnd();
    __conditionalCreate(16, MarketplaceComponent_For_40_Conditional_16_Template, 2, 6, "span", 52);
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_20_0;
    const item_r8 = ctx.$implicit;
    const \u0275$index_121_r10 = ctx.$index;
    const ctx_r1 = __nextContext();
    __property("href", "/cars/" + item_r8.car.id, __sanitizeUrl);
    __advance(2);
    __textInterpolate1("#", \u0275$index_121_r10 + 1);
    __advance(3);
    __textInterpolate3(" ", item_r8.car.make, " ", item_r8.car.model, "", item_r8.car.trim ? " " + item_r8.car.trim : "", " ");
    __advance(2);
    __textInterpolate3(" ", item_r8.car.year, " \xB7 ", ctx_r1.fmt(item_r8.car.mileage_km), " km \xB7 ", item_r8.car.fuel, " ");
    __advance();
    __conditional(item_r8.dist !== null ? 8 : -1);
    __advance(2);
    __property("ngClass", ctx_r1.dealBadge(item_r8.car));
    __advance();
    __textInterpolate(ctx_r1.dealLabel(item_r8.car));
    __advance();
    __property("score", item_r8.car.longevity_score);
    __advance(3);
    __textInterpolate(ctx_r1.priceDisplay(item_r8.car.price_czk));
    __advance();
    __conditional((tmp_20_0 = item_r8.car.market) ? 16 : -1, tmp_20_0);
  }
}
function MarketplaceComponent_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = __getCurrentView();
    __elementStart(0, "button", 9);
    __listener("click", function MarketplaceComponent_For_48_Template_button_click_0_listener() {
      const t_r12 = __restoreView(_r11).$implicit;
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.shopTypeFilter.set(t_r12));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const t_r12 = ctx.$implicit;
    const ctx_r1 = __nextContext();
    __classProp("filter-chip--active", ctx_r1.shopTypeFilter() === t_r12);
    __advance();
    __textInterpolate(ctx_r1.SHOP_TYPE_LABEL[t_r12]);
  }
}
function MarketplaceComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 19)(1, "p");
    __text(2, "Set your location to find nearby shops.");
    __elementEnd()();
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __text(0);
  }
  if (rf & 2) {
    const s_r13 = __nextContext(2).$implicit;
    __textInterpolate1(" (", s_r13.rating_count, ") ");
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 61);
    __text(1);
    __conditionalCreate(2, MarketplaceComponent_Conditional_50_For_2_Conditional_9_Conditional_2_Template, 1, 1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("\u2605 ", s_r13.rating.toFixed(1), " ");
    __advance();
    __conditional(s_r13.rating_count ? 2 : -1);
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 62);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("", s_r13._distance_km.toFixed(1), " km");
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 63);
    __text(1, "\u25CF Open");
    __elementEnd();
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 64);
    __text(1, "Closed");
    __elementEnd();
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 65);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("\u{1F4CD} ", s_r13.address);
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_14_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 64);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const b_r14 = ctx.$implicit;
    __advance();
    __textInterpolate(b_r14);
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 66);
    __repeaterCreate(1, MarketplaceComponent_Conditional_50_For_2_Conditional_14_For_2_Template, 2, 1, "span", 64, __repeaterTrackByIdentity);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    __advance();
    __repeater(s_r13.brand_specialties.slice(0, 4));
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 68);
    __text(1, "\u{1F4DE} Call");
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    const ctx_r1 = __nextContext(2);
    __property("href", ctx_r1.phoneHref(s_r13.phone), __sanitizeUrl);
  }
}
function MarketplaceComponent_Conditional_50_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 69);
    __text(1, "Directions \u2197");
    __elementEnd();
  }
  if (rf & 2) {
    const s_r13 = __nextContext().$implicit;
    __property("href", s_r13.directions_url || s_r13.maps_url || "#", __sanitizeUrl);
  }
}
function MarketplaceComponent_Conditional_50_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "article", 54)(1, "div", 55);
    __element(2, "img", 56);
    __elementStart(3, "span", 57);
    __text(4);
    __elementEnd()();
    __elementStart(5, "div", 58)(6, "h4", 59);
    __text(7);
    __elementEnd();
    __elementStart(8, "div", 60);
    __conditionalCreate(9, MarketplaceComponent_Conditional_50_For_2_Conditional_9_Template, 3, 2, "span", 61);
    __conditionalCreate(10, MarketplaceComponent_Conditional_50_For_2_Conditional_10_Template, 2, 1, "span", 62);
    __conditionalCreate(11, MarketplaceComponent_Conditional_50_For_2_Conditional_11_Template, 2, 0, "span", 63);
    __conditionalCreate(12, MarketplaceComponent_Conditional_50_For_2_Conditional_12_Template, 2, 0, "span", 64);
    __elementEnd();
    __conditionalCreate(13, MarketplaceComponent_Conditional_50_For_2_Conditional_13_Template, 2, 1, "div", 65);
    __conditionalCreate(14, MarketplaceComponent_Conditional_50_For_2_Conditional_14_Template, 3, 0, "div", 66);
    __elementStart(15, "div", 67);
    __conditionalCreate(16, MarketplaceComponent_Conditional_50_For_2_Conditional_16_Template, 2, 1, "a", 68);
    __conditionalCreate(17, MarketplaceComponent_Conditional_50_For_2_Conditional_17_Template, 2, 1, "a", 69);
    __elementEnd()()();
  }
  if (rf & 2) {
    const s_r13 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __advance(2);
    __property("alt", s_r13.name)("src", ctx_r1.shopPhoto(s_r13), __sanitizeUrl);
    __advance(2);
    __textInterpolate1(" ", s_r13.type === "dealer" ? "Dealer" : s_r13.type === "parts" ? "Parts" : "Repair", " ");
    __advance(3);
    __textInterpolate(s_r13.name);
    __advance(2);
    __conditional(s_r13.rating != null ? 9 : -1);
    __advance();
    __conditional(s_r13._distance_km < ctx_r1.posInf ? 10 : -1);
    __advance();
    __conditional(s_r13.open_now === true ? 11 : -1);
    __advance();
    __conditional(s_r13.open_now === false ? 12 : -1);
    __advance();
    __conditional(s_r13.address ? 13 : -1);
    __advance();
    __conditional((s_r13.brand_specialties == null ? null : s_r13.brand_specialties.length) ? 14 : -1);
    __advance(2);
    __conditional(s_r13.phone ? 16 : -1);
    __advance();
    __conditional(s_r13.directions_url || s_r13.maps_url ? 17 : -1);
  }
}
function MarketplaceComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 25);
    __repeaterCreate(1, MarketplaceComponent_Conditional_50_For_2_Template, 18, 12, "article", 54, _forTrack1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance();
    __repeater(ctx_r1.filteredShops());
  }
}
const CURRENCIES = ["CZK", "EUR", "USD", "GBP"];
const RADIUS_OPTIONS = [25, 50, 100, 200];
const SHOP_TYPES = ["all", "dealer", "repair", "parts"];
const SHOP_TYPE_LABEL = {
  all: "All",
  dealer: "Dealers",
  repair: "Mechanics",
  parts: "Parts"
};
const _MarketplaceComponent = class _MarketplaceComponent {
  constructor() {
    this.location = inject(LocationService);
    this.currency = inject(CurrencyService);
    this.loadResult = toSignal(injectLoad());
    this.fmt = fmt;
    this.Math = Math;
    this.CURRENCIES = CURRENCIES;
    this.RADIUS_OPTIONS = RADIUS_OPTIONS;
    this.SHOP_TYPES = SHOP_TYPES;
    this.SHOP_TYPE_LABEL = SHOP_TYPE_LABEL;
    this.manualLat = signal("50.0875", ...[]);
    this.manualLng = signal("14.4214", ...[]);
    this.shopTypeFilter = signal("all", ...[]);
    this.cars = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.cars) != null ? _b : [];
    }, ...[]);
    this.shops = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.shops) != null ? _b : [];
    }, ...[]);
    this.scored = computed(() => {
      const coords = this.location.getCoords();
      return this.cars().map((car) => {
        let dist = null;
        if (coords && car.lat != null && car.lng != null) {
          dist = Math.round(haversineKm(coords.lat, coords.lng, car.lat, car.lng) * 10) / 10;
        }
        return {
          car,
          dist,
          score: dealScore({ ...car, _distance_km: dist != null ? dist : void 0 })
        };
      });
    }, ...[]);
    this.hotDeals = computed(() => this.scored().filter((x) => x.dist !== null && x.dist <= this.location.getRadiusKm()).sort((a, b) => a.score - b.score).slice(0, 12), ...[]);
    this.rankedCars = computed(() => [...this.scored()].sort((a, b) => a.score - b.score).slice(0, 30), ...[]);
    this.filteredShops = computed(() => {
      const type = this.shopTypeFilter();
      const all = this.shops();
      if (type === "all")
        return all;
      return all.filter((s) => s.type === type);
    }, ...[]);
    this.posInf = Infinity;
  }
  applyManualLocation() {
    const lat = Number(this.manualLat());
    const lng = Number(this.manualLng());
    if (Number.isFinite(lat) && Number.isFinite(lng))
      this.location.setManual(lat, lng);
  }
  priceDisplay(czk) {
    const cur = this.currency.getCurrency();
    return cur === "CZK" ? `${fmt(czk)} K\u010D` : convertAndFormat(czk, cur);
  }
  dealLabel(car) {
    return getDealRating(car).label;
  }
  dealBadge(car) {
    return getDealRating(car).badge_class;
  }
  /** Build a `tel:` href with whitespace stripped (regex literals break the template parser). */
  phoneHref(phone) {
    return "tel:" + phone.replace(/\s+/g, "");
  }
  shopPhoto(s) {
    const ref = s.photo_ref ? encodeURIComponent(s.photo_ref) : "fallback";
    return `/api/shops/photo?ref=${ref}&name=${encodeURIComponent(s.name)}&type=${s.type}`;
  }
};
_MarketplaceComponent.\u0275fac = function MarketplaceComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MarketplaceComponent)();
};
_MarketplaceComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _MarketplaceComponent, selectors: [["app-marketplace"]], decls: 51, vars: 7, consts: [[1, "marketplace"], [1, "marketplace__hero"], [1, "marketplace__hero-text"], [1, "marketplace__title"], [1, "marketplace__title-dot"], [1, "marketplace__lead"], [1, "marketplace__hero-actions"], [1, "marketplace__location-panel"], [1, "marketplace__location-row"], ["type", "button", 1, "filter-chip", 3, "click"], [1, "marketplace__manual-loc"], [1, "marketplace__controls-row"], [1, "marketplace__radius"], [1, "marketplace__control-label"], ["type", "button", 1, "filter-chip", "filter-chip--sm", 3, "filter-chip--active"], [1, "marketplace__currency"], [1, "marketplace__section"], [1, "marketplace__section-title"], [1, "marketplace__section-sub"], [1, "empty-state"], [1, "marketplace__deal-grid"], [1, "marketplace__rank-list"], [1, "marketplace__rank-row", 3, "href"], [1, "marketplace__shop-filters"], ["type", "button", 1, "filter-chip", 3, "filter-chip--active"], [1, "marketplace__shop-grid"], ["placeholder", "lat", "type", "text", 1, "marketplace__loc-input", 3, "ngModelChange", "ngModel"], ["placeholder", "lng", "type", "text", 1, "marketplace__loc-input", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-apply", "btn-apply--sm", 3, "click"], ["type", "button", 1, "filter-chip", "filter-chip--sm", 3, "click"], [1, "empty-state__icon"], [1, "empty-state__hint"], [1, "marketplace__deal-card", 3, "href"], [1, "marketplace__deal-badge-row"], [1, "tag", 3, "ngClass"], [1, "marketplace__deal-dist"], [1, "marketplace__deal-name"], [1, "marketplace__deal-specs"], [1, "marketplace__deal-price-row"], [1, "marketplace__deal-price"], ["size", "sm", 3, "score"], [1, "marketplace__deal-tco"], [1, "marketplace__deal-buy"], [1, "marketplace__rank-num"], [1, "marketplace__rank-main"], [1, "marketplace__rank-name"], [1, "marketplace__rank-specs"], [1, "marketplace__rank-dist"], [1, "marketplace__rank-metrics"], [1, "tag", "tag--sm", 3, "ngClass"], [1, "marketplace__rank-price"], [1, "marketplace__rank-amount"], [1, "marketplace__rank-market", 3, "marketplace__rank-market--good", "marketplace__rank-market--bad"], [1, "marketplace__rank-market"], [1, "marketplace__shop-card"], [1, "marketplace__shop-media"], ["loading", "lazy", 3, "alt", "src"], [1, "marketplace__shop-type", "tag", "tag--sm", "tag--neutral"], [1, "marketplace__shop-body"], [1, "marketplace__shop-name"], [1, "marketplace__shop-meta"], [1, "marketplace__shop-rating"], [1, "marketplace__shop-dist"], [1, "tag", "tag--sm", "tag--success"], [1, "tag", "tag--sm", "tag--neutral"], [1, "marketplace__shop-address"], [1, "marketplace__shop-brands"], [1, "marketplace__shop-actions"], [1, "btn-shop", "btn-shop--sm", 3, "href"], ["target", "_blank", "rel", "noreferrer", 1, "btn-shop", "btn-shop--sm", "btn-shop--primary", 3, "href"]], template: function MarketplaceComponent_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
    __text(4, "The Marketplace");
    __elementStart(5, "span", 4);
    __text(6, ".");
    __elementEnd()();
    __elementStart(7, "p", 5);
    __text(8, " Buy scientifically. Every listing ranked by mechanical optimization \xD7 distance \xD7 value. Real shops nearby. Real prices in your currency. ");
    __elementEnd()();
    __elementStart(9, "div", 6)(10, "div", 7)(11, "div", 8)(12, "button", 9);
    __listener("click", function MarketplaceComponent_Template_button_click_12_listener() {
      return ctx.location.toggle();
    });
    __text(13);
    __elementEnd();
    __conditionalCreate(14, MarketplaceComponent_Conditional_14_Template, 5, 2, "div", 10);
    __elementEnd();
    __elementStart(15, "div", 11)(16, "div", 12)(17, "span", 13);
    __text(18, "Radius");
    __elementEnd();
    __repeaterCreate(19, MarketplaceComponent_For_20_Template, 2, 3, "button", 14, __repeaterTrackByIdentity);
    __elementEnd();
    __elementStart(21, "div", 15)(22, "span", 13);
    __text(23, "Currency");
    __elementEnd();
    __repeaterCreate(24, MarketplaceComponent_For_25_Template, 2, 3, "button", 14, __repeaterTrackByIdentity);
    __elementEnd()()()()();
    __elementStart(26, "div", 16)(27, "h2", 17);
    __text(28, " \u{1F525} Hot Deals Near You ");
    __elementStart(29, "span", 18);
    __text(30);
    __elementEnd()();
    __conditionalCreate(31, MarketplaceComponent_Conditional_31_Template, 7, 0, "div", 19)(32, MarketplaceComponent_Conditional_32_Template, 3, 0, "div", 20);
    __elementEnd();
    __elementStart(33, "div", 16)(34, "h2", 17);
    __text(35, " All Rankings ");
    __elementStart(36, "span", 18);
    __text(37, "Sorted by deal score (price vs market + longevity + repair cost + distance)");
    __elementEnd()();
    __elementStart(38, "div", 21);
    __repeaterCreate(39, MarketplaceComponent_For_40_Template, 17, 14, "a", 22, _forTrack0);
    __elementEnd()();
    __elementStart(41, "div", 16)(42, "h2", 17);
    __text(43, " \u{1F4CD} Nearby Shops & Dealers ");
    __elementStart(44, "span", 18);
    __text(45, "Google Places intelligence");
    __elementEnd()();
    __elementStart(46, "div", 23);
    __repeaterCreate(47, MarketplaceComponent_For_48_Template, 2, 3, "button", 24, __repeaterTrackByIdentity);
    __elementEnd();
    __conditionalCreate(49, MarketplaceComponent_Conditional_49_Template, 3, 0, "div", 19)(50, MarketplaceComponent_Conditional_50_Template, 3, 0, "div", 25);
    __elementEnd()();
  }
  if (rf & 2) {
    __advance(12);
    __classProp("filter-chip--active", ctx.location.isEnabled());
    __advance();
    __textInterpolate1(" \u25CE ", ctx.location.isEnabled() ? "Location on" : "Set location", " ");
    __advance();
    __conditional(!ctx.location.isEnabled() ? 14 : -1);
    __advance(5);
    __repeater(ctx.RADIUS_OPTIONS);
    __advance(5);
    __repeater(ctx.CURRENCIES);
    __advance(6);
    __textInterpolate1("Best mechanical value within ", ctx.location.getRadiusKm(), " km");
    __advance();
    __conditional(!ctx.location.isEnabled() || ctx.hotDeals().length === 0 ? 31 : 32);
    __advance(8);
    __repeater(ctx.rankedCars());
    __advance(8);
    __repeater(ctx.SHOP_TYPES);
    __advance(2);
    __conditional(!ctx.location.isEnabled() || ctx.filteredShops().length === 0 ? 49 : 50);
  }
}, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, NgClass, ScoreRingComponent], encapsulation: 2 });
let MarketplaceComponent = _MarketplaceComponent;

export { MarketplaceComponent as default };
//# sourceMappingURL=marketplace.page-Dzt36H6H.mjs.map

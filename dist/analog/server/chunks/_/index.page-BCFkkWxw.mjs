import { i as inject, a as injectLoad, c as computed, s as signal, K as effect, L as __defineInjectable, ɵ as __defineComponent, A as __elementStart, f as __conditionalCreate, d as __text, B as __elementEnd, C as __listener, G as __element, h as __advance, F as __property, j as __conditional, x as __textInterpolate1, H as __classProp, M as __attribute, q as __textInterpolate2, r as __textInterpolate, N as __classMap, D as __textInterpolate3, E as __textInterpolate4, k as __repeaterCreate, m as __repeater, b as __domElementStart, e as __domElementEnd, z as __repeaterTrackByIdentity, u as __domListener, I as input, l as __nextContext, J as output, t as __getCurrentView, o as __domProperty, v as __restoreView, w as __resetView, p as __sanitizeUrl } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { S as ScoreRingComponent, F as FormsModule, D as DefaultValueAccessor, a as NgControlStatus, b as NgModel } from './score-ring.component-M1LofQE0.mjs';
import { f as filterCars, a as getDealRating, g as getAtomicProperties } from './filter-DMk7ik6e.mjs';
import { L as LocationService, s as sortCars, d as dealScore } from './location.service-DZ8QOD5f.mjs';
import { f as fmt, r as resolveCarImageUrl, m as marketBadge, n as nextUrgency } from './format-DYZ62BRQ.mjs';
import { G as GarageService } from './garage.service-BvdKfteh.mjs';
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

function ListingCardComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "img", 23);
    __listener("error", function ListingCardComponent_Conditional_2_Conditional_0_Template_img_error_0_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.imgError.set(true));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const src_r3 = __nextContext();
    const ctx_r1 = __nextContext();
    __property("alt", ctx_r1.car().make + " " + ctx_r1.car().model)("src", src_r3, __sanitizeUrl);
  }
}
function ListingCardComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function ListingCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, ListingCardComponent_Conditional_2_Conditional_0_Template, 1, 2, "img", 22)(1, ListingCardComponent_Conditional_2_Conditional_1_Template, 3, 1, "div", 2);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __conditional(!ctx_r1.imgError() ? 0 : 1);
  }
}
function ListingCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function ListingCardComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __text(0);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __textInterpolate1(" ", ctx_r1.car().trim, " \xB7 ");
  }
}
function ListingCardComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 16);
    __text(1, "\u2605 TIMELESS");
    __elementEnd();
  }
}
function ListingCardComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 17);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance();
    __textInterpolate1("", ctx_r1.car()._distance_km, " km");
  }
}
const _ListingCardComponent = class _ListingCardComponent {
  constructor() {
    this.location = inject(LocationService);
    this.car = input.required(...[]);
    this.rank = input.required(...[]);
    this.saved = input.required(...[]);
    this.toggle = input(null, ...[]);
    this.fmt = fmt;
    this.deal = computed(() => getDealRating(this.car()), ...[]);
    this.atomic = computed(() => getAtomicProperties(this.car()), ...[]);
    this.img = computed(() => resolveCarImageUrl(this.car()), ...[]);
    this.imgError = signal(false, ...[]);
    this.locActive = () => this.location.isEnabled();
    this.placeholder = computed(() => {
      var _a;
      return this.car().make[0] + ((_a = this.car().model[0]) != null ? _a : "");
    }, ...[]);
  }
  onToggle(e) {
    var _a;
    e.preventDefault();
    e.stopPropagation();
    (_a = this.toggle) == null ? void 0 : _a.call(this);
  }
};
_ListingCardComponent.\u0275fac = function ListingCardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ListingCardComponent)();
};
_ListingCardComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _ListingCardComponent, selectors: [["app-listing-card"]], inputs: { car: [1, "car"], rank: [1, "rank"], saved: [1, "saved"], toggle: [1, "toggle"] }, decls: 36, vars: 28, consts: [[1, "listing-card"], [1, "listing-card__media", 3, "href"], [1, "listing-card__placeholder"], [1, "listing-card__badge-row"], [1, "listing-card__rank"], [1, "listing-card__availability"], ["type", "button", 1, "listing-card__pick", 3, "click"], [1, "listing-card__body"], [1, "listing-card__top"], [1, "listing-card__title"], [1, "listing-card__specs"], [1, "listing-card__price-row"], [1, "listing-card__price"], [1, "listing-card__repair"], [1, "listing-card__summary"], [1, "listing-card__tags"], [1, "tag", "tag--timeless"], [1, "tag", "tag--neutral"], [1, "listing-card__foot"], ["size", "md", 3, "score"], [1, "listing-card__tco"], [1, "listing-card__buy", 3, "href"], ["loading", "lazy", 3, "alt", "src"], ["loading", "lazy", 3, "error", "alt", "src"]], template: function ListingCardComponent_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "div", 0)(1, "a", 1);
    __conditionalCreate(2, ListingCardComponent_Conditional_2_Template, 2, 1)(3, ListingCardComponent_Conditional_3_Template, 3, 1, "div", 2);
    __elementStart(4, "div", 3)(5, "span", 4);
    __text(6);
    __elementEnd();
    __elementStart(7, "span", 5);
    __text(8);
    __elementEnd()();
    __elementStart(9, "button", 6);
    __listener("click", function ListingCardComponent_Template_button_click_9_listener($event) {
      return ctx.onToggle($event);
    });
    __text(10);
    __elementEnd()();
    __elementStart(11, "div", 7)(12, "div", 8)(13, "h2", 9);
    __text(14);
    __elementEnd();
    __elementStart(15, "span", 10);
    __conditionalCreate(16, ListingCardComponent_Conditional_16_Template, 1, 1);
    __text(17);
    __elementEnd()();
    __elementStart(18, "div", 11)(19, "span", 12);
    __text(20);
    __elementEnd();
    __elementStart(21, "span", 13);
    __text(22);
    __elementEnd()();
    __elementStart(23, "p", 14);
    __text(24);
    __elementEnd();
    __elementStart(25, "div", 15)(26, "span");
    __text(27);
    __elementEnd();
    __conditionalCreate(28, ListingCardComponent_Conditional_28_Template, 2, 0, "span", 16);
    __conditionalCreate(29, ListingCardComponent_Conditional_29_Template, 2, 1, "span", 17);
    __elementEnd()();
    __elementStart(30, "div", 18);
    __element(31, "app-score-ring", 19);
    __elementStart(32, "span", 20);
    __text(33);
    __elementEnd()();
    __elementStart(34, "a", 21);
    __text(35, "Buy report \xB7 499 K\u010D");
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    __advance();
    __property("href", "/cars/" + ctx.car().id, __sanitizeUrl);
    __advance();
    __conditional((tmp_1_0 = ctx.img()) ? 2 : 3, tmp_1_0);
    __advance(4);
    __textInterpolate1("#", ctx.rank());
    __advance();
    __classProp("listing-card__availability--available", ctx.car().available_now)("listing-card__availability--catalog", !ctx.car().available_now);
    __advance();
    __textInterpolate1(" ", ctx.car().available_now ? "Available to buy" : "Catalog", " ");
    __advance();
    __classProp("listing-card__pick--active", ctx.saved());
    __attribute("aria-label", ctx.saved() ? "Remove from garage" : "Save to garage");
    __advance();
    __textInterpolate1(" ", ctx.saved() ? "\u2605" : "\u2606", " ");
    __advance(4);
    __textInterpolate2("", ctx.car().make, " ", ctx.car().model);
    __advance(2);
    __conditional(ctx.car().trim ? 16 : -1);
    __advance();
    __textInterpolate2(" ", ctx.car().year, " \xB7 ", ctx.fmt(ctx.car().mileage_km), " km ");
    __advance(3);
    __textInterpolate1("", ctx.fmt(ctx.car().price_czk), " K\u010D");
    __advance(2);
    __textInterpolate1("~", ctx.fmt(ctx.car().avg_annual_repair_czk), " K\u010D/yr");
    __advance(2);
    __textInterpolate((_a = ctx.car().timeless_note) != null ? _a : ctx.deal().summary);
    __advance(2);
    __classMap("tag " + ctx.deal().badge_class);
    __advance();
    __textInterpolate(ctx.deal().label);
    __advance();
    __conditional(ctx.car().timeless ? 28 : -1);
    __advance();
    __conditional(ctx.locActive() && ctx.car()._distance_km !== void 0 ? 29 : -1);
    __advance(2);
    __property("score", ctx.car().longevity_score);
    __advance(2);
    __textInterpolate1("~", ctx.fmt(ctx.car().price_czk + ctx.car().avg_annual_repair_czk * 5), " TCO to 200k");
    __advance();
    __property("href", "/database?buy=" + ctx.car().id, __sanitizeUrl);
  }
}, dependencies: [ScoreRingComponent], encapsulation: 2 });
let ListingCardComponent = _ListingCardComponent;
function MagazineCoverComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "img", 18);
    __listener("error", function MagazineCoverComponent_Conditional_2_Conditional_0_Template_img_error_0_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.imgError.set(true));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const s_r3 = __nextContext();
    const ctx_r1 = __nextContext();
    __property("alt", ctx_r1.car().make + " " + ctx_r1.car().model)("src", s_r3, __sanitizeUrl);
  }
}
function MagazineCoverComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function MagazineCoverComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, MagazineCoverComponent_Conditional_2_Conditional_0_Template, 1, 2, "img", 17)(1, MagazineCoverComponent_Conditional_2_Conditional_1_Template, 3, 1, "div", 2);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __conditional(!ctx_r1.imgError() ? 0 : 1);
  }
}
function MagazineCoverComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function MagazineCoverComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance();
    __textInterpolate1("\xB7 ", ctx_r1.car().location_name);
  }
}
function MagazineCoverComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const u_r4 = ctx;
    __classMap("tag " + u_r4.cls);
    __advance();
    __textInterpolate1("Next: ", u_r4.part);
  }
}
function MagazineCoverComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 13);
    __text(1, "\u2605 TIMELESS");
    __elementEnd();
  }
}
const _MagazineCoverComponent = class _MagazineCoverComponent {
  constructor() {
    this.car = input.required(...[]);
    this.fmt = fmt;
    this.imgError = signal(false, ...[]);
    this.deal = computed(() => getDealRating(this.car()), ...[]);
    this.badge = computed(() => {
      var _a, _b;
      return marketBadge((_b = (_a = this.car().market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0);
    }, ...[]);
    this.urgency = computed(() => {
      var _a;
      return nextUrgency(this.car().mileage_km, (_a = this.car().common_failures) != null ? _a : []);
    }, ...[]);
    this.pullquote = computed(() => {
      var _a;
      return (_a = this.car().timeless_note) != null ? _a : this.deal().summary;
    }, ...[]);
    this.src = computed(() => resolveCarImageUrl(this.car()), ...[]);
    this.placeholder = computed(() => {
      var _a, _b;
      return this.car().make[0] + ((_b = (_a = this.car().model.split(" ")[0]) == null ? void 0 : _a[0]) != null ? _b : "");
    }, ...[]);
  }
};
_MagazineCoverComponent.\u0275fac = function MagazineCoverComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MagazineCoverComponent)();
};
_MagazineCoverComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _MagazineCoverComponent, selectors: [["app-cover"]], inputs: { car: [1, "car"] }, decls: 35, vars: 23, consts: [[1, "magazine__cover", 3, "href"], [1, "magazine__cover-media"], [1, "listing-card__placeholder"], [1, "magazine__cover-gradient"], [1, "magazine__cover-rank"], [1, "magazine__cover-body"], [1, "magazine__cover-kicker"], [1, "magazine__cover-title"], [1, "magazine__cover-pullquote"], [1, "magazine__cover-meta"], [1, "magazine__cover-price"], [1, "magazine__cover-tags"], [3, "class"], [1, "tag", "tag--timeless"], [1, "magazine__cover-foot"], ["size", "lg", 3, "score"], [1, "listing-card__tco"], [3, "alt", "src"], [3, "error", "alt", "src"]], template: function MagazineCoverComponent_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "a", 0)(1, "div", 1);
    __conditionalCreate(2, MagazineCoverComponent_Conditional_2_Template, 2, 1)(3, MagazineCoverComponent_Conditional_3_Template, 3, 1, "div", 2);
    __element(4, "div", 3);
    __elementStart(5, "span", 4);
    __text(6, "\u2605 Cover \xB7 #1");
    __elementEnd();
    __elementStart(7, "div", 5)(8, "span", 6);
    __text(9);
    __elementEnd();
    __elementStart(10, "h2", 7);
    __text(11);
    __elementEnd();
    __elementStart(12, "p", 8);
    __text(13);
    __elementEnd();
    __elementStart(14, "div", 9)(15, "span", 10);
    __text(16);
    __elementEnd();
    __elementStart(17, "span");
    __text(18);
    __elementEnd();
    __elementStart(19, "span");
    __text(20);
    __elementEnd();
    __elementStart(21, "span");
    __text(22);
    __elementEnd();
    __conditionalCreate(23, MagazineCoverComponent_Conditional_23_Template, 2, 1, "span");
    __elementEnd();
    __elementStart(24, "div", 11)(25, "span");
    __text(26);
    __elementEnd();
    __elementStart(27, "span");
    __text(28);
    __elementEnd();
    __conditionalCreate(29, MagazineCoverComponent_Conditional_29_Template, 2, 3, "span", 12);
    __conditionalCreate(30, MagazineCoverComponent_Conditional_30_Template, 2, 0, "span", 13);
    __elementEnd()()();
    __elementStart(31, "div", 14);
    __element(32, "app-score-ring", 15);
    __elementStart(33, "span", 16);
    __text(34);
    __elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_14_0;
    __property("href", "/cars/" + ctx.car().id, __sanitizeUrl);
    __advance(2);
    __conditional((tmp_1_0 = ctx.src()) ? 2 : 3, tmp_1_0);
    __advance(7);
    __textInterpolate2("", ctx.car().make, " \xB7 ", ctx.car().year);
    __advance(2);
    __textInterpolate3("", ctx.car().make, " ", ctx.car().model, " ", (_a = ctx.car().trim) != null ? _a : "");
    __advance(2);
    __textInterpolate(ctx.pullquote());
    __advance(3);
    __textInterpolate1("", ctx.fmt(ctx.car().price_czk), " K\u010D");
    __advance(2);
    __textInterpolate1("", ctx.fmt(ctx.car().mileage_km), " km");
    __advance(2);
    __textInterpolate(ctx.car().fuel);
    __advance(2);
    __textInterpolate(ctx.car().transmission);
    __advance();
    __conditional(ctx.car().location_name ? 23 : -1);
    __advance(2);
    __classMap("tag " + ctx.deal().badge_class);
    __advance();
    __textInterpolate(ctx.deal().label);
    __advance();
    __classMap("badge " + ctx.badge().cls);
    __advance();
    __textInterpolate(ctx.badge().label);
    __advance();
    __conditional((tmp_14_0 = ctx.urgency()) ? 29 : -1, tmp_14_0);
    __advance();
    __conditional(ctx.car().timeless ? 30 : -1);
    __advance(2);
    __property("score", ctx.car().longevity_score);
    __advance(2);
    __textInterpolate1("~", ctx.fmt(ctx.car().price_czk + ctx.car().avg_annual_repair_czk * 5), " TCO to 200k");
  }
}, dependencies: [ScoreRingComponent], encapsulation: 2 });
let MagazineCoverComponent = _MagazineCoverComponent;
function MagazineEditorialCardComponent_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "img", 15);
    __listener("error", function MagazineEditorialCardComponent_Conditional_2_Conditional_0_Template_img_error_0_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.imgError.set(true));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const s_r3 = __nextContext();
    const ctx_r1 = __nextContext();
    __property("alt", ctx_r1.car().make + " " + ctx_r1.car().model)("src", s_r3, __sanitizeUrl);
  }
}
function MagazineEditorialCardComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function MagazineEditorialCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, MagazineEditorialCardComponent_Conditional_2_Conditional_0_Template, 1, 2, "img", 14)(1, MagazineEditorialCardComponent_Conditional_2_Conditional_1_Template, 3, 1, "div", 2);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __conditional(!ctx_r1.imgError() ? 0 : 1);
  }
}
function MagazineEditorialCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 2)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(2);
    __textInterpolate(ctx_r1.placeholder());
  }
}
function MagazineEditorialCardComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const u_r4 = ctx;
    __classMap("tag " + u_r4.cls);
    __advance();
    __textInterpolate1("Next: ", u_r4.part);
  }
}
const _MagazineEditorialCardComponent = class _MagazineEditorialCardComponent {
  constructor() {
    this.car = input.required(...[]);
    this.rank = input.required(...[]);
    this.fmt = fmt;
    this.imgError = signal(false, ...[]);
    this.deal = computed(() => getDealRating(this.car()), ...[]);
    this.badge = computed(() => {
      var _a, _b;
      return marketBadge((_b = (_a = this.car().market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0);
    }, ...[]);
    this.urgency = computed(() => {
      var _a;
      return nextUrgency(this.car().mileage_km, (_a = this.car().common_failures) != null ? _a : []);
    }, ...[]);
    this.pullquote = computed(() => {
      var _a;
      return (_a = this.car().timeless_note) != null ? _a : this.deal().summary;
    }, ...[]);
    this.src = computed(() => resolveCarImageUrl(this.car()), ...[]);
    this.placeholder = computed(() => {
      var _a, _b;
      return this.car().make[0] + ((_b = (_a = this.car().model.split(" ")[0]) == null ? void 0 : _a[0]) != null ? _b : "");
    }, ...[]);
  }
};
_MagazineEditorialCardComponent.\u0275fac = function MagazineEditorialCardComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MagazineEditorialCardComponent)();
};
_MagazineEditorialCardComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _MagazineEditorialCardComponent, selectors: [["app-editorial-card"]], inputs: { car: [1, "car"], rank: [1, "rank"] }, decls: 25, vars: 21, consts: [[1, "magazine__card", 3, "href"], [1, "magazine__card-media"], [1, "listing-card__placeholder"], [1, "magazine__card-rank"], [1, "magazine__card-body"], [1, "magazine__card-title"], [1, "magazine__card-pullquote"], [1, "magazine__card-specs"], [1, "magazine__card-price-row"], [1, "magazine__card-price"], [1, "magazine__card-repair"], [1, "magazine__card-tags"], [3, "class"], ["size", "sm", 3, "score"], ["loading", "lazy", 3, "alt", "src"], ["loading", "lazy", 3, "error", "alt", "src"]], template: function MagazineEditorialCardComponent_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "a", 0)(1, "div", 1);
    __conditionalCreate(2, MagazineEditorialCardComponent_Conditional_2_Template, 2, 1)(3, MagazineEditorialCardComponent_Conditional_3_Template, 3, 1, "div", 2);
    __elementStart(4, "span", 3);
    __text(5);
    __elementEnd()();
    __elementStart(6, "div", 4)(7, "h3", 5);
    __text(8);
    __elementEnd();
    __elementStart(9, "p", 6);
    __text(10);
    __elementEnd();
    __elementStart(11, "div", 7);
    __text(12);
    __elementEnd();
    __elementStart(13, "div", 8)(14, "span", 9);
    __text(15);
    __elementEnd();
    __elementStart(16, "span", 10);
    __text(17);
    __elementEnd()();
    __elementStart(18, "div", 11)(19, "span");
    __text(20);
    __elementEnd();
    __elementStart(21, "span");
    __text(22);
    __elementEnd();
    __conditionalCreate(23, MagazineEditorialCardComponent_Conditional_23_Template, 2, 3, "span", 12);
    __element(24, "app-score-ring", 13);
    __elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_12_0;
    __property("href", "/cars/" + ctx.car().id, __sanitizeUrl);
    __advance(2);
    __conditional((tmp_1_0 = ctx.src()) ? 2 : 3, tmp_1_0);
    __advance(3);
    __textInterpolate1("#", ctx.rank());
    __advance(3);
    __textInterpolate3("", ctx.car().make, " ", ctx.car().model, " ", (_a = ctx.car().trim) != null ? _a : "");
    __advance(2);
    __textInterpolate(ctx.pullquote());
    __advance(2);
    __textInterpolate4(" ", ctx.car().year, " \xB7 ", ctx.fmt(ctx.car().mileage_km), " km \xB7 ", ctx.car().fuel, " \xB7 ", ctx.car().transmission, " ");
    __advance(3);
    __textInterpolate1("", ctx.fmt(ctx.car().price_czk), " K\u010D");
    __advance(2);
    __textInterpolate1("", ctx.fmt(ctx.car().avg_annual_repair_czk), " K\u010D/yr");
    __advance(2);
    __classMap("tag " + ctx.deal().badge_class);
    __advance();
    __textInterpolate(ctx.deal().label);
    __advance();
    __classMap("badge " + ctx.badge().cls);
    __advance();
    __textInterpolate(ctx.badge().label);
    __advance();
    __conditional((tmp_12_0 = ctx.urgency()) ? 23 : -1, tmp_12_0);
    __advance();
    __property("score", ctx.car().longevity_score);
  }
}, dependencies: [ScoreRingComponent], encapsulation: 2 });
let MagazineEditorialCardComponent = _MagazineEditorialCardComponent;
const _forTrack0$2 = ($index, $item) => $item.id;
function MagazineViewComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "app-cover", 1);
  }
  if (rf & 2) {
    __property("car", ctx);
  }
}
function MagazineViewComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "app-editorial-card", 3);
  }
  if (rf & 2) {
    const car_r1 = ctx.$implicit;
    const \u0275$index_8_r2 = ctx.$index;
    __property("car", car_r1)("rank", \u0275$index_8_r2 + 2);
  }
}
const _MagazineViewComponent = class _MagazineViewComponent {
  constructor() {
    this.cars = input.required(...[]);
    this.topCar = computed(() => this.cars()[0], ...[]);
    this.restCars = computed(() => this.cars().slice(1), ...[]);
  }
};
_MagazineViewComponent.\u0275fac = function MagazineViewComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _MagazineViewComponent)();
};
_MagazineViewComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _MagazineViewComponent, selectors: [["app-magazine-view"]], inputs: { cars: [1, "cars"] }, decls: 5, vars: 1, consts: [["aria-label", "Magazine view", 1, "magazine"], [3, "car"], [1, "magazine__grid"], [3, "car", "rank"]], template: function MagazineViewComponent_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "section", 0);
    __conditionalCreate(1, MagazineViewComponent_Conditional_1_Template, 1, 1, "app-cover", 1);
    __elementStart(2, "div", 2);
    __repeaterCreate(3, MagazineViewComponent_For_4_Template, 1, 2, "app-editorial-card", 3, _forTrack0$2);
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_0_0;
    __advance();
    __conditional((tmp_0_0 = ctx.topCar()) ? 1 : -1, tmp_0_0);
    __advance(2);
    __repeater(ctx.restCars());
  }
}, dependencies: [MagazineCoverComponent, MagazineEditorialCardComponent], encapsulation: 2 });
let MagazineViewComponent = _MagazineViewComponent;
function PaginationComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __domElementStart(0, "button", 6);
    __domListener("click", function PaginationComponent_For_8_Template_button_click_0_listener() {
      const size_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.pageSizeChange.emit(size_r2));
    });
    __text(1);
    __domElementEnd();
  }
  if (rf & 2) {
    const size_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext();
    __classProp("pagination__size-btn--active", ctx_r2.pageSize() === size_r2);
    __advance();
    __textInterpolate1(" ", size_r2, " ");
  }
}
function PaginationComponent_Conditional_9_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "span", 8);
    __text(1, "\u2026");
    __domElementEnd();
  }
}
function PaginationComponent_Conditional_9_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __domElementStart(0, "button", 10);
    __domListener("click", function PaginationComponent_Conditional_9_For_4_Conditional_1_Template_button_click_0_listener() {
      __restoreView(_r5);
      const p_r6 = __nextContext().$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.pageChange.emit(p_r6));
    });
    __text(1);
    __domElementEnd();
  }
  if (rf & 2) {
    const p_r6 = __nextContext().$implicit;
    const ctx_r2 = __nextContext(2);
    __classProp("pagination__page--active", ctx_r2.page() === p_r6);
    __advance();
    __textInterpolate1(" ", p_r6, " ");
  }
}
function PaginationComponent_Conditional_9_For_4_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, PaginationComponent_Conditional_9_For_4_Conditional_0_Template, 2, 0, "span", 8)(1, PaginationComponent_Conditional_9_For_4_Conditional_1_Template, 2, 3, "button", 9);
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    __conditional(p_r6 === "\u2026" ? 0 : 1);
  }
}
function PaginationComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __domElementStart(0, "nav", 5)(1, "button", 7);
    __domListener("click", function PaginationComponent_Conditional_9_Template_button_click_1_listener() {
      __restoreView(_r4);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.pageChange.emit(ctx_r2.page() - 1));
    });
    __text(2, " \u2039 Prev ");
    __domElementEnd();
    __repeaterCreate(3, PaginationComponent_Conditional_9_For_4_Template, 2, 1, null, null, __repeaterTrackByIdentity);
    __domElementStart(5, "button", 7);
    __domListener("click", function PaginationComponent_Conditional_9_Template_button_click_5_listener() {
      __restoreView(_r4);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.pageChange.emit(ctx_r2.page() + 1));
    });
    __text(6, " Next \u203A ");
    __domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance();
    __domProperty("disabled", ctx_r2.page() <= 1);
    __advance(2);
    __repeater(ctx_r2.pages());
    __advance(2);
    __domProperty("disabled", ctx_r2.page() >= ctx_r2.totalPages());
  }
}
const PAGE_SIZES = [12, 24, 48, 96];
const _PaginationComponent = class _PaginationComponent {
  constructor() {
    this.total = input.required(...[]);
    this.page = input.required(...[]);
    this.pageSize = input.required(...[]);
    this.pageChange = output();
    this.pageSizeChange = output();
    this.pageSizes = PAGE_SIZES;
    this.totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())), ...[]);
    this.pages = computed(() => {
      const total = this.totalPages();
      const current = this.page();
      const out = [];
      if (total <= 7) {
        for (let i = 1; i <= total; i++)
          out.push(i);
        return out;
      }
      out.push(1);
      if (current > 3)
        out.push("\u2026");
      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);
      for (let i = start; i <= end; i++)
        out.push(i);
      if (current < total - 2)
        out.push("\u2026");
      out.push(total);
      return out;
    }, ...[]);
    this.from = computed(() => this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize() + 1, ...[]);
    this.to = computed(() => Math.min(this.page() * this.pageSize(), this.total()), ...[]);
  }
};
_PaginationComponent.\u0275fac = function PaginationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PaginationComponent)();
};
_PaginationComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _PaginationComponent, selectors: [["app-pagination"]], inputs: { total: [1, "total"], page: [1, "page"], pageSize: [1, "pageSize"] }, outputs: { pageChange: "pageChange", pageSizeChange: "pageSizeChange" }, decls: 10, vars: 4, consts: [[1, "pagination"], [1, "pagination__info"], [1, "pagination__size"], [1, "pagination__size-label"], ["type", "button", 1, "pagination__size-btn", 3, "pagination__size-btn--active"], ["aria-label", "Pagination", 1, "pagination__nav"], ["type", "button", 1, "pagination__size-btn", 3, "click"], ["type", "button", 1, "pagination__arrow", 3, "click", "disabled"], [1, "pagination__ellipsis"], ["type", "button", 1, "pagination__page", 3, "pagination__page--active"], ["type", "button", 1, "pagination__page", 3, "click"]], template: function PaginationComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 0)(1, "div", 1)(2, "span");
    __text(3);
    __domElementEnd();
    __domElementStart(4, "div", 2)(5, "span", 3);
    __text(6, "per page");
    __domElementEnd();
    __repeaterCreate(7, PaginationComponent_For_8_Template, 2, 3, "button", 4, __repeaterTrackByIdentity);
    __domElementEnd()();
    __conditionalCreate(9, PaginationComponent_Conditional_9_Template, 7, 2, "nav", 5);
    __domElementEnd();
  }
  if (rf & 2) {
    __advance(3);
    __textInterpolate3("", ctx.from(), "\u2013", ctx.to(), " of ", ctx.total());
    __advance(4);
    __repeater(ctx.pageSizes);
    __advance(2);
    __conditional(ctx.totalPages() > 1 ? 9 : -1);
  }
}, encapsulation: 2 });
let PaginationComponent = _PaginationComponent;
const _forTrack0$1 = ($index, $item) => $item.value;
function DropdownComponent_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __domElementStart(0, "button", 6);
    __domListener("click", function DropdownComponent_Conditional_6_For_2_Template_button_click_0_listener() {
      const item_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.select(item_r2));
    });
    __text(1);
    __domElementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __classProp("dropdown__item--active", item_r2.value === ctx_r2.value());
    __domProperty("id", "opt-" + item_r2.value);
    __attribute("aria-selected", item_r2.value === ctx_r2.value());
    __advance();
    __textInterpolate1(" ", item_r2.label, " ");
  }
}
function DropdownComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 4);
    __repeaterCreate(1, DropdownComponent_Conditional_6_For_2_Template, 2, 5, "button", 5, _forTrack0$1);
    __domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __attribute("aria-label", ctx_r2.ariaLabel());
    __advance();
    __repeater(ctx_r2.items());
  }
}
const _DropdownComponent = class _DropdownComponent {
  constructor() {
    this.items = input.required(...[]);
    this.value = input(null, ...[]);
    this.ariaLabel = input("", ...[]);
    this.placeholder = input("Select\u2026", ...[]);
    this.valueChange = output();
    this.open = signal(false, ...[]);
    this.display = computed(() => {
      var _a, _b;
      const v = this.value();
      if (v == null)
        return this.placeholder();
      return (_b = (_a = this.items().find((i) => i.value === v)) == null ? void 0 : _a.label) != null ? _b : this.placeholder();
    }, ...[]);
  }
  toggle() {
    this.open.update((v) => !v);
  }
  close() {
    this.open.set(false);
  }
  select(item) {
    this.valueChange.emit(item.value);
    this.open.set(false);
  }
};
_DropdownComponent.\u0275fac = function DropdownComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DropdownComponent)();
};
_DropdownComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _DropdownComponent, selectors: [["app-dropdown"]], inputs: { items: [1, "items"], value: [1, "value"], ariaLabel: [1, "ariaLabel"], placeholder: [1, "placeholder"] }, outputs: { valueChange: "valueChange" }, decls: 7, vars: 6, consts: [[1, "dropdown"], ["type", "button", 1, "dropdown__trigger", 3, "click"], [1, "dropdown__value"], [1, "dropdown__caret"], ["role", "listbox", 1, "dropdown__positioner"], ["role", "option", "type", "button", 1, "dropdown__item", 3, "dropdown__item--active", "id"], ["role", "option", "type", "button", 1, "dropdown__item", 3, "click", "id"]], template: function DropdownComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 0)(1, "button", 1);
    __domListener("click", function DropdownComponent_Template_button_click_1_listener() {
      return ctx.toggle();
    });
    __domElementStart(2, "span", 2);
    __text(3);
    __domElementEnd();
    __domElementStart(4, "span", 3);
    __text(5, "\u25BE");
    __domElementEnd()();
    __conditionalCreate(6, DropdownComponent_Conditional_6_Template, 3, 1, "div", 4);
    __domElementEnd();
  }
  if (rf & 2) {
    __classProp("dropdown--open", ctx.open());
    __advance();
    __attribute("aria-expanded", ctx.open())("aria-haspopup", "listbox");
    __advance(2);
    __textInterpolate(ctx.display());
    __advance(3);
    __conditional(ctx.open() ? 6 : -1);
  }
}, encapsulation: 2 });
let DropdownComponent = _DropdownComponent;
const STORAGE_KEY = "timeless-view";
function persist(mode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
  }
}
const _ViewService = class _ViewService {
  constructor() {
    this.mode = signal("grid", ...[]);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "magazine" || saved === "grid") {
        this.mode.set(saved);
      }
    } catch {
    }
  }
  getMode() {
    return this.mode();
  }
  setMode(next) {
    this.mode.set(next);
    persist(next);
  }
  toggle() {
    this.setMode(this.mode() === "grid" ? "magazine" : "grid");
  }
};
_ViewService.\u0275fac = function ViewService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ViewService)();
};
_ViewService.\u0275prov = /* @__PURE__ */ __defineInjectable({ token: _ViewService, factory: _ViewService.\u0275fac, providedIn: "root" });
let ViewService = _ViewService;
const PRESETS = [
  { id: "", label: "All", icon: "\u25EB" },
  { id: "snipe", label: "Snipe deals", icon: "\u{1F525}" },
  { id: "bulletproof", label: "Bulletproof", icon: "\u{1F6E1}" },
  { id: "fewest_parts", label: "Fewest parts", icon: "\u2699" },
  { id: "naturally_aspirated", label: "Naturally aspirated", icon: "\u25EF" },
  { id: "timing_chain", label: "Timing chain", icon: "\u26D3" },
  { id: "frugal", label: "Low upkeep", icon: "\u{1F4B0}" },
  { id: "low_mileage", label: "Low mileage", icon: "\u25CE" },
  { id: "timeless", label: "Timeless", icon: "\u2605" },
  { id: "suv", label: "SUV", icon: "\u25A3" }
];
const _forTrack0 = ($index, $item) => $item.id;
function Home_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = __getCurrentView();
    __elementStart(0, "button", 26);
    __listener("click", function Home_Conditional_0_Conditional_13_Template_button_click_0_listener() {
      __restoreView(_r3);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.clearSearch());
    });
    __text(1, "\xD7");
    __elementEnd();
  }
}
function Home_Conditional_0_Conditional_16_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 28);
    __text(1, "Start typing or pick a preset");
    __elementEnd();
  }
}
function Home_Conditional_0_Conditional_16_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "button", 30);
    __listener("click", function Home_Conditional_0_Conditional_16_For_4_Template_button_click_0_listener() {
      const p_r5 = __restoreView(_r4).$implicit;
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.selectPreset(p_r5.id));
    });
    __elementStart(1, "span", 31)(2, "span", 32);
    __text(3);
    __elementEnd();
    __text(4);
    __elementEnd()();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __classProp("combobox__item--active", ctx_r1.preset() === p_r5.id);
    __advance(3);
    __textInterpolate(p_r5.icon);
    __advance();
    __textInterpolate1(" ", p_r5.label, " ");
  }
}
function Home_Conditional_0_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 12)(1, "div", 27);
    __conditionalCreate(2, Home_Conditional_0_Conditional_16_Conditional_2_Template, 2, 0, "div", 28);
    __repeaterCreate(3, Home_Conditional_0_Conditional_16_For_4_Template, 5, 4, "button", 29, _forTrack0);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance(2);
    __conditional(ctx_r1.presetMatches().length === 0 && !ctx_r1.query() ? 2 : -1);
    __advance();
    __repeater(ctx_r1.presetMatches());
  }
}
function Home_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    __text(0);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __textInterpolate1(" \xB7 ", ctx_r1.location.getRadiusKm(), " km ");
  }
}
function Home_Conditional_0_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = __getCurrentView();
    __elementStart(0, "button", 20);
    __listener("click", function Home_Conditional_0_Conditional_30_For_2_Template_button_click_0_listener() {
      const km_r7 = __restoreView(_r6).$implicit;
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.location.setRadius(km_r7));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const km_r7 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __classProp("filter-chip--active", ctx_r1.location.getRadiusKm() === km_r7);
    __advance();
    __textInterpolate1(" ", km_r7, " ");
  }
}
function Home_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 21);
    __repeaterCreate(1, Home_Conditional_0_Conditional_30_For_2_Template, 2, 3, "button", 33, __repeaterTrackByIdentity);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance();
    __repeater(ctx_r1.radiusOptions);
  }
}
function Home_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "div", 22)(1, "input", 34);
    __listener("ngModelChange", function Home_Conditional_0_Conditional_31_Template_input_ngModelChange_1_listener($event) {
      __restoreView(_r8);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.manualLat.set($event));
    });
    __elementEnd();
    __elementStart(2, "input", 35);
    __listener("ngModelChange", function Home_Conditional_0_Conditional_31_Template_input_ngModelChange_2_listener($event) {
      __restoreView(_r8);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.manualLng.set($event));
    });
    __elementEnd();
    __elementStart(3, "button", 36);
    __listener("click", function Home_Conditional_0_Conditional_31_Template_button_click_3_listener() {
      __restoreView(_r8);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.applyManualLocation());
    });
    __text(4, "Set");
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance();
    __property("ngModel", ctx_r1.manualLat());
    __advance();
    __property("ngModel", ctx_r1.manualLng());
  }
}
function Home_Conditional_0_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 24)(1, "div", 37);
    __text(2, "\u2205");
    __elementEnd();
    __elementStart(3, "p");
    __text(4, "No cars match these criteria.");
    __elementEnd()();
  }
}
function Home_Conditional_0_Conditional_35_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "app-magazine-view", 38);
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("cars", ctx_r1.paginatedCars());
  }
}
function Home_Conditional_0_Conditional_35_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "app-listing-card", 41);
  }
  if (rf & 2) {
    const car_r10 = ctx.$implicit;
    const \u0275$index_108_r11 = ctx.$index;
    const ctx_r1 = __nextContext(4);
    __property("car", car_r10)("rank", (ctx_r1.page() - 1) * ctx_r1.pageSize() + \u0275$index_108_r11 + 1)("saved", ctx_r1.garage.has(car_r10.id))("toggle", ctx_r1.garageToggle(car_r10.id));
  }
}
function Home_Conditional_0_Conditional_35_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 39);
    __repeaterCreate(1, Home_Conditional_0_Conditional_35_Conditional_1_For_2_Template, 1, 4, "app-listing-card", 41, _forTrack0);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __advance();
    __repeater(ctx_r1.paginatedCars());
  }
}
function Home_Conditional_0_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = __getCurrentView();
    __conditionalCreate(0, Home_Conditional_0_Conditional_35_Conditional_0_Template, 1, 1, "app-magazine-view", 38)(1, Home_Conditional_0_Conditional_35_Conditional_1_Template, 3, 0, "div", 39);
    __elementStart(2, "app-pagination", 40);
    __listener("pageChange", function Home_Conditional_0_Conditional_35_Template_app_pagination_pageChange_2_listener($event) {
      __restoreView(_r9);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.page.set($event));
    })("pageSizeChange", function Home_Conditional_0_Conditional_35_Template_app_pagination_pageSizeChange_2_listener($event) {
      __restoreView(_r9);
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.onPageSizeChange($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __conditional(ctx_r1.view.getMode() === "magazine" ? 0 : 1);
    __advance(2);
    __property("total", ctx_r1.sorted().length)("page", ctx_r1.page())("pageSize", ctx_r1.pageSize());
  }
}
function Home_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
    __text(4, "Timeless");
    __elementEnd();
    __elementStart(5, "p", 4);
    __text(6, " Local used cars you can reach and buy \u2014 ranked by what they'll cost to keep alive to 200,000 km. ");
    __elementEnd()();
    __elementStart(7, "div", 5)(8, "div", 6)(9, "label", 7);
    __text(10, "Search");
    __elementEnd();
    __elementStart(11, "div", 8)(12, "input", 9);
    __listener("ngModelChange", function Home_Conditional_0_Template_input_ngModelChange_12_listener($event) {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.onQueryInput($event));
    })("focus", function Home_Conditional_0_Template_input_focus_12_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.comboboxOpen.set(true));
    });
    __elementEnd();
    __conditionalCreate(13, Home_Conditional_0_Conditional_13_Template, 2, 0, "button", 10);
    __elementStart(14, "button", 11);
    __listener("click", function Home_Conditional_0_Template_button_click_14_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.toggleCombobox());
    });
    __text(15, "\u25BE");
    __elementEnd()();
    __conditionalCreate(16, Home_Conditional_0_Conditional_16_Template, 5, 1, "div", 12);
    __elementEnd();
    __elementStart(17, "div", 13)(18, "app-dropdown", 14);
    __listener("valueChange", function Home_Conditional_0_Template_app_dropdown_valueChange_18_listener($event) {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.sortKey.set($event));
    });
    __elementEnd();
    __elementStart(19, "button", 15);
    __listener("click", function Home_Conditional_0_Template_button_click_19_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.toggleSortDir());
    });
    __text(20);
    __elementEnd()();
    __elementStart(21, "div", 16)(22, "button", 17);
    __listener("click", function Home_Conditional_0_Template_button_click_22_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.view.setMode("grid"));
    });
    __text(23, " \u25A6 Grid ");
    __elementEnd();
    __elementStart(24, "button", 18);
    __listener("click", function Home_Conditional_0_Template_button_click_24_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.view.setMode("magazine"));
    });
    __text(25, " \u25A4 Magazine ");
    __elementEnd()();
    __elementStart(26, "div", 19)(27, "button", 20);
    __listener("click", function Home_Conditional_0_Template_button_click_27_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.location.toggle());
    });
    __text(28, " \u25CE Near me ");
    __conditionalCreate(29, Home_Conditional_0_Conditional_29_Template, 1, 1);
    __elementEnd();
    __conditionalCreate(30, Home_Conditional_0_Conditional_30_Template, 3, 0, "div", 21);
    __conditionalCreate(31, Home_Conditional_0_Conditional_31_Template, 5, 2, "div", 22);
    __elementEnd()();
    __elementStart(32, "div", 23);
    __text(33);
    __elementEnd()();
    __conditionalCreate(34, Home_Conditional_0_Conditional_34_Template, 5, 0, "div", 24)(35, Home_Conditional_0_Conditional_35_Template, 3, 4);
    __elementStart(36, "p", 25)(37, "kbd");
    __text(38, "/");
    __elementEnd();
    __text(39, " search \xB7 ");
    __elementStart(40, "kbd");
    __text(41, "s");
    __elementEnd();
    __text(42, " sort \xB7 ");
    __elementStart(43, "kbd");
    __text(44, "c");
    __elementEnd();
    __text(45, " clear ");
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(12);
    __property("ngModel", ctx_r1.query());
    __advance();
    __conditional(ctx_r1.query() || ctx_r1.preset() ? 13 : -1);
    __advance(3);
    __conditional(ctx_r1.comboboxOpen() ? 16 : -1);
    __advance(2);
    __property("items", ctx_r1.sortOptions)("value", ctx_r1.sortKey());
    __advance(2);
    __textInterpolate1(" ", ctx_r1.sortDir() === "asc" ? "\u2191 asc" : "\u2193 desc", " ");
    __advance(2);
    __classProp("filter-chip--active", ctx_r1.view.getMode() === "grid");
    __advance(2);
    __classProp("filter-chip--active", ctx_r1.view.getMode() === "magazine");
    __advance(3);
    __classProp("filter-chip--active", ctx_r1.location.isEnabled());
    __advance(2);
    __conditional(ctx_r1.location.isEnabled() ? 29 : -1);
    __advance();
    __conditional(ctx_r1.location.isEnabled() ? 30 : -1);
    __advance();
    __conditional(!ctx_r1.location.isEnabled() ? 31 : -1);
    __advance(2);
    __textInterpolate2(" ", ctx_r1.sorted().length, " result", ctx_r1.sorted().length === 1 ? "" : "s", " ");
    __advance();
    __conditional(ctx_r1.sorted().length === 0 ? 34 : 35);
  }
}
function Home_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "section", 0)(1, "p", 23);
    __text(2, "Loading inventory\u2026");
    __elementEnd()();
  }
}
const SORT_OPTIONS = [
  { value: "deal", label: "Deal score" },
  { value: "longevity", label: "Longevity" },
  { value: "price", label: "Price" },
  { value: "value", label: "Value" },
  { value: "mileage", label: "Mileage" },
  { value: "year", label: "Year" },
  { value: "repair", label: "Repair cost" }
];
const RADIUS_OPTIONS = [25, 50, 100];
const _Home = class _Home {
  constructor() {
    this.garage = inject(GarageService);
    this.location = inject(LocationService);
    this.view = inject(ViewService);
    this.loadResult = toSignal(injectLoad());
    this.data = computed(() => {
      var _a;
      return (_a = this.loadResult()) != null ? _a : null;
    }, ...[]);
    this.query = signal("", ...[]);
    this.preset = signal("", ...[]);
    this.comboboxOpen = signal(false, ...[]);
    this.sortKey = signal("deal", ...[]);
    this.sortDir = signal("asc", ...[]);
    this.page = signal(1, ...[]);
    this.pageSize = signal(24, ...[]);
    this.manualLat = signal("50.0875", ...[]);
    this.manualLng = signal("14.4214", ...[]);
    this.sortOptions = SORT_OPTIONS;
    this.radiusOptions = RADIUS_OPTIONS;
    this.presetMatches = computed(() => {
      const q = this.query().trim().toLowerCase();
      if (!q)
        return PRESETS;
      return PRESETS.filter((p) => p.label.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    }, ...[]);
    this.filter = computed(() => {
      const coords = this.location.isEnabled() ? this.location.getCoords() : null;
      return {
        q: this.query(),
        preset: this.preset(),
        ...coords ? { lat: coords.lat, lng: coords.lng, max_dist_km: this.location.getRadiusKm() } : {}
      };
    }, ...[]);
    this.filtered = computed(() => {
      var _a, _b;
      const cars = (_b = (_a = this.data()) == null ? void 0 : _a.cars) != null ? _b : [];
      const f = { ...this.filter() };
      if (f.preset === "saved")
        f.saved_ids = [...this.garage.ids()];
      return filterCars(cars, f);
    }, ...[]);
    this.sorted = computed(() => sortCars(this.filtered(), this.sortKey(), this.sortDir()), ...[]);
    this.paginatedCars = computed(() => {
      const start = (this.page() - 1) * this.pageSize();
      return this.sorted().slice(start, start + this.pageSize());
    }, ...[]);
    this.topDeals = computed(() => {
      var _a, _b;
      const cars = (_b = (_a = this.data()) == null ? void 0 : _a.cars) != null ? _b : [];
      const f = { ...this.filter() };
      if (f.preset === "saved")
        f.saved_ids = [...this.garage.ids()];
      const base = filterCars(cars, f);
      return [...base].sort((a, b) => dealScore(a) - dealScore(b)).slice(0, 12);
    }, ...[]);
    this.onKeydown = (e) => {
      var _a, _b;
      const tag = (_a = e.target) == null ? void 0 : _a.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA")
        return;
      if (e.key === "/" && !(e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        (_b = document.getElementById("feed-search")) == null ? void 0 : _b.focus();
      } else if (e.key === "s") {
        this.toggleSortDir();
      } else if (e.key === "c") {
        this.clearSearch();
      }
    };
    let lastCount = 0;
    effect(() => {
      const count = this.sorted().length;
      if (count !== lastCount) {
        lastCount = count;
        this.page.set(1);
      }
    });
  }
  toggleCombobox() {
    this.comboboxOpen.update((open) => !open);
  }
  onQueryInput(value) {
    this.query.set(value);
    this.preset.set("");
    this.comboboxOpen.set(true);
  }
  selectPreset(id) {
    this.preset.set(id);
    this.query.set("");
    this.comboboxOpen.set(false);
  }
  clearSearch() {
    this.query.set("");
    this.preset.set("");
  }
  toggleSortDir() {
    this.sortDir.update((d) => d === "asc" ? "desc" : "asc");
  }
  onPageSizeChange(size) {
    this.pageSize.set(size);
    this.page.set(1);
  }
  applyManualLocation() {
    const lat = Number(this.manualLat());
    const lng = Number(this.manualLng());
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      this.location.setManual(lat, lng);
    }
  }
  garageToggle(id) {
    return () => this.garage.toggle(id);
  }
};
_Home.\u0275fac = function Home_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Home)();
};
_Home.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _Home, selectors: [["app-home"]], decls: 2, vars: 1, consts: [[1, "feed"], [1, "feed__header"], [1, "feed__title-block"], [1, "feed__title"], [1, "feed__lead"], [1, "feed__controls"], [1, "combobox"], ["for", "feed-search", 1, "sr-only"], [1, "combobox__control"], ["id", "feed-search", "placeholder", "Search make, model, or pick a preset\u2026", "type", "text", 1, "combobox__input", 3, "ngModelChange", "focus", "ngModel"], ["type", "button", 1, "combobox__clear"], ["type", "button", 1, "combobox__trigger", 3, "click"], [1, "combobox__positioner"], [1, "feed__sort"], ["ariaLabel", "Sort by", 1, "select", 3, "valueChange", "items", "value"], ["type", "button", 1, "feed__dir", 3, "click"], [1, "feed__view-toggle"], ["data-cy", "view-grid", "type", "button", 1, "filter-chip", 3, "click"], ["data-cy", "view-magazine", "type", "button", 1, "filter-chip", 3, "click"], [1, "feed__near"], ["type", "button", 1, "filter-chip", 3, "click"], [1, "feed__radius"], [1, "feed__location-manual"], [1, "feed__count"], [1, "empty-state"], [1, "feed__shortcuts"], ["type", "button", 1, "combobox__clear", 3, "click"], [1, "combobox__content"], [1, "combobox__empty"], ["type", "button", 1, "combobox__item", 3, "combobox__item--active"], ["type", "button", 1, "combobox__item", 3, "click"], [1, "combobox__item-label"], [1, "combobox__item-icon"], ["type", "button", 1, "filter-chip", 3, "filter-chip--active"], ["placeholder", "lat", "type", "text", 1, "feed__location-input", 3, "ngModelChange", "ngModel"], ["placeholder", "lng", "type", "text", 1, "feed__location-input", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-apply", "btn-apply--sm", 3, "click"], [1, "empty-state__icon"], [3, "cars"], [1, "feed__grid"], [3, "pageChange", "pageSizeChange", "total", "page", "pageSize"], [3, "car", "rank", "saved", "toggle"]], template: function Home_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, Home_Conditional_0_Template, 46, 18, "section", 0)(1, Home_Conditional_1_Template, 3, 0, "section", 0);
  }
  if (rf & 2) {
    let tmp_0_0;
    __conditional((tmp_0_0 = ctx.data()) ? 0 : 1, tmp_0_0);
  }
}, dependencies: [
  FormsModule,
  DefaultValueAccessor,
  NgControlStatus,
  NgModel,
  ListingCardComponent,
  MagazineViewComponent,
  PaginationComponent,
  DropdownComponent
], encapsulation: 2 });
let Home = _Home;

export { Home as default };
//# sourceMappingURL=index.page-BCFkkWxw.mjs.map

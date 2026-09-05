import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { a as injectLoad, c as computed, ɵ as __defineComponent, b as __domElementStart, d as __text, e as __domElementEnd, f as __conditionalCreate, h as __advance, j as __conditional, k as __repeaterCreate, l as __nextContext, r as __textInterpolate, x as __textInterpolate1, m as __repeater, n as __domElement, y as __styleProp, z as __repeaterTrackByIdentity } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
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

const _forTrack0 = ($index, $item) => $item.label;
const _forTrack1 = ($index, $item) => $item.make;
const _forTrack2 = ($index, $item) => $item.fuel;
const _forTrack3 = ($index, $item) => $item.transmission;
const _forTrack4 = ($index, $item) => $item.year;
function AnalyticsComponent_Conditional_8_For_31_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 13)(1, "span", 18);
    __text(2);
    __domElementEnd();
    __domElementStart(3, "span", 19);
    __text(4);
    __domElementEnd()();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    __advance(2);
    __textInterpolate(p_r1.label);
    __advance(2);
    __textInterpolate1("", p_r1.value.toLocaleString(), " K\u010D");
  }
}
function AnalyticsComponent_Conditional_8_For_37_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 15)(1, "span", 20);
    __text(2);
    __domElementEnd();
    __domElementStart(3, "div", 21);
    __domElement(4, "div", 22);
    __domElementEnd();
    __domElementStart(5, "span", 23);
    __text(6);
    __domElementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    __advance(2);
    __textInterpolate(item_r2.make);
    __advance(2);
    __styleProp("width", item_r2.avg_longevity, "%");
    __advance(2);
    __textInterpolate(item_r2.avg_longevity);
  }
}
function AnalyticsComponent_Conditional_8_For_43_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "span", 17);
    __text(1);
    __domElementStart(2, "strong");
    __text(3);
    __domElementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    __advance();
    __textInterpolate1("", item_r3.fuel, " ");
    __advance(2);
    __textInterpolate(item_r3.count);
  }
}
function AnalyticsComponent_Conditional_8_For_49_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "span", 17);
    __text(1);
    __domElementStart(2, "strong");
    __text(3);
    __domElementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    __advance();
    __textInterpolate1("", item_r4.transmission, " ");
    __advance(2);
    __textInterpolate(item_r4.count);
  }
}
function AnalyticsComponent_Conditional_8_For_55_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 15)(1, "span", 20);
    __text(2);
    __domElementEnd();
    __domElementStart(3, "div", 21);
    __domElement(4, "div", 24);
    __domElementEnd();
    __domElementStart(5, "span", 23);
    __text(6);
    __domElementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    __advance(2);
    __textInterpolate(item_r5.year);
    __advance(2);
    __styleProp("width", item_r5.count / 20 * 100, "%");
    __advance(2);
    __textInterpolate(item_r5.count);
  }
}
function AnalyticsComponent_Conditional_8_Conditional_56_For_12_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "th");
    __text(1);
    __domElementEnd();
  }
  if (rf & 2) {
    const col_r6 = ctx.$implicit;
    __advance();
    __textInterpolate(col_r6);
  }
}
function AnalyticsComponent_Conditional_8_Conditional_56_For_15_For_4_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __domElementStart(0, "td");
    __text(1);
    __domElementEnd();
  }
  if (rf & 2) {
    const col_r7 = ctx.$implicit;
    const row_r8 = __nextContext().$implicit;
    __advance();
    __textInterpolate((_a = row_r8[col_r7]) != null ? _a : "\u2014");
  }
}
function AnalyticsComponent_Conditional_8_Conditional_56_For_15_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "tr")(1, "td");
    __text(2);
    __domElementEnd();
    __repeaterCreate(3, AnalyticsComponent_Conditional_8_Conditional_56_For_15_For_4_Template, 2, 1, "td", null, __repeaterTrackByIdentity);
    __domElementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r8 = __nextContext(3);
    __advance(2);
    __textInterpolate(row_r8.make);
    __advance();
    __repeater(ctx_r8.pivotColumns());
  }
}
function AnalyticsComponent_Conditional_8_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 5)(1, "h2", 6);
    __text(2, "Fuel Type by Make (Pivot)");
    __domElementEnd();
    __domElementStart(3, "p", 11);
    __text(4, "Long-form data pivoted into a wide matrix.");
    __domElementEnd();
    __domElementStart(5, "div", 25)(6, "table", 26)(7, "thead")(8, "tr")(9, "th");
    __text(10, "Make");
    __domElementEnd();
    __repeaterCreate(11, AnalyticsComponent_Conditional_8_Conditional_56_For_12_Template, 2, 1, "th", null, __repeaterTrackByIdentity);
    __domElementEnd()();
    __domElementStart(13, "tbody");
    __repeaterCreate(14, AnalyticsComponent_Conditional_8_Conditional_56_For_15_Template, 5, 1, "tr", null, _forTrack1);
    __domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r8 = __nextContext(2);
    __advance(11);
    __repeater(ctx_r8.pivotColumns());
    __advance(3);
    __repeater(ctx_r8.pivot());
  }
}
function AnalyticsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 5)(1, "h2", 6);
    __text(2, "Overview");
    __domElementEnd();
    __domElementStart(3, "div", 7)(4, "div", 8)(5, "span", 9);
    __text(6);
    __domElementEnd();
    __domElementStart(7, "span", 10);
    __text(8, "Total listings");
    __domElementEnd()();
    __domElementStart(9, "div", 8)(10, "span", 9);
    __text(11);
    __domElementEnd();
    __domElementStart(12, "span", 10);
    __text(13, "Models documented");
    __domElementEnd()();
    __domElementStart(14, "div", 8)(15, "span", 9);
    __text(16);
    __domElementEnd();
    __domElementStart(17, "span", 10);
    __text(18, "Avg price");
    __domElementEnd()();
    __domElementStart(19, "div", 8)(20, "span", 9);
    __text(21);
    __domElementEnd();
    __domElementStart(22, "span", 10);
    __text(23, "Avg longevity");
    __domElementEnd()()()();
    __domElementStart(24, "div", 5)(25, "h2", 6);
    __text(26, "Price Percentiles");
    __domElementEnd();
    __domElementStart(27, "p", 11);
    __text(28, " Exact percentiles computed over the full price distribution. ");
    __domElementEnd();
    __domElementStart(29, "div", 12);
    __repeaterCreate(30, AnalyticsComponent_Conditional_8_For_31_Template, 5, 2, "div", 13, _forTrack0);
    __domElementEnd()();
    __domElementStart(32, "div", 5)(33, "h2", 6);
    __text(34, "Longevity by Make");
    __domElementEnd();
    __domElementStart(35, "div", 14);
    __repeaterCreate(36, AnalyticsComponent_Conditional_8_For_37_Template, 7, 4, "div", 15, _forTrack1);
    __domElementEnd()();
    __domElementStart(38, "div", 5)(39, "h2", 6);
    __text(40, "Fuel Distribution");
    __domElementEnd();
    __domElementStart(41, "div", 16);
    __repeaterCreate(42, AnalyticsComponent_Conditional_8_For_43_Template, 4, 2, "span", 17, _forTrack2);
    __domElementEnd()();
    __domElementStart(44, "div", 5)(45, "h2", 6);
    __text(46, "Transmission Distribution");
    __domElementEnd();
    __domElementStart(47, "div", 16);
    __repeaterCreate(48, AnalyticsComponent_Conditional_8_For_49_Template, 4, 2, "span", 17, _forTrack3);
    __domElementEnd()();
    __domElementStart(50, "div", 5)(51, "h2", 6);
    __text(52, "Listings by Year");
    __domElementEnd();
    __domElementStart(53, "div", 14);
    __repeaterCreate(54, AnalyticsComponent_Conditional_8_For_55_Template, 7, 4, "div", 15, _forTrack4);
    __domElementEnd()();
    __conditionalCreate(56, AnalyticsComponent_Conditional_8_Conditional_56_Template, 16, 0, "div", 5);
  }
  if (rf & 2) {
    const data_r10 = ctx;
    const ctx_r8 = __nextContext();
    __advance(6);
    __textInterpolate(data_r10.total_cars);
    __advance(5);
    __textInterpolate(data_r10.total_models);
    __advance(5);
    __textInterpolate1("", data_r10.avg_price_czk.toLocaleString(), " K\u010D");
    __advance(5);
    __textInterpolate(data_r10.avg_longevity);
    __advance(9);
    __repeater(ctx_r8.percentiles());
    __advance(6);
    __repeater(data_r10.longevity_by_make);
    __advance(6);
    __repeater(data_r10.fuel_distribution);
    __advance(6);
    __repeater(data_r10.transmission_distribution);
    __advance(6);
    __repeater(data_r10.yearly_distribution);
    __advance(2);
    __conditional(ctx_r8.pivot() && ctx_r8.pivot().length > 0 ? 56 : -1);
  }
}
const _AnalyticsComponent = class _AnalyticsComponent {
  constructor() {
    this.loadResult = toSignal(injectLoad());
    this.summary = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.summary) != null ? _b : null;
    }, ...[]);
    this.pivot = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.fuelPivot) != null ? _b : null;
    }, ...[]);
    this.pivotColumns = computed(() => {
      const p = this.pivot();
      if (!p || p.length === 0)
        return [];
      return Object.keys(p[0]).filter((k) => k !== "make");
    }, ...[]);
    this.percentiles = computed(() => {
      const s = this.summary();
      if (!s)
        return [];
      const p = s.price_percentiles;
      return [
        { label: "P25", value: p.p25 },
        { label: "P50 (median)", value: p.p50 },
        { label: "P75", value: p.p75 },
        { label: "P90", value: p.p90 }
      ];
    }, ...[]);
  }
};
_AnalyticsComponent.\u0275fac = function AnalyticsComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AnalyticsComponent)();
};
_AnalyticsComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _AnalyticsComponent, selectors: [["app-analytics"]], decls: 9, vars: 1, consts: [[1, "analytics"], [1, "analytics__header"], [1, "analytics__title"], [1, "database__title-dot"], [1, "analytics__lead"], [1, "analytics__section"], [1, "analytics__section-title"], [1, "analytics__grid"], [1, "analytics__stat"], [1, "analytics__stat-value"], [1, "analytics__stat-label"], [1, "analytics__section-desc"], [1, "analytics__percentiles"], [1, "analytics__percentile"], [1, "analytics__bar-grid"], [1, "analytics__bar-row"], [1, "analytics__chips"], [1, "analytics__chip"], [1, "analytics__percentile-label"], [1, "analytics__percentile-value"], [1, "analytics__bar-label"], [1, "analytics__bar-track"], [1, "analytics__bar-fill"], [1, "analytics__bar-value"], [1, "analytics__bar-fill", "analytics__bar-fill--alt"], [1, "analytics__table-wrapper"], [1, "analytics__table"]], template: function AnalyticsComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "section", 0)(1, "header", 1)(2, "h1", 2);
    __text(3, " Analytics");
    __domElementStart(4, "span", 3);
    __text(5, ".");
    __domElementEnd()();
    __domElementStart(6, "p", 4);
    __text(7, " Statistical analysis computed directly on the SQLite database \u2014 percentiles, distributions, and pivot tables. ");
    __domElementEnd()();
    __conditionalCreate(8, AnalyticsComponent_Conditional_8_Template, 57, 5);
    __domElementEnd();
  }
  if (rf & 2) {
    let tmp_0_0;
    __advance(8);
    __conditional((tmp_0_0 = ctx.summary()) ? 8 : -1, tmp_0_0);
  }
}, encapsulation: 2 });
let AnalyticsComponent = _AnalyticsComponent;

export { AnalyticsComponent as default };
//# sourceMappingURL=analytics.page-DqgmGatZ.mjs.map

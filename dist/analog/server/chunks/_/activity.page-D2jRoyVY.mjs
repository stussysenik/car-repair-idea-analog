import { i as inject, a as injectLoad, c as computed, s as signal, ɵ as __defineComponent, b as __domElementStart, d as __text, e as __domElementEnd, f as __conditionalCreate, h as __advance, j as __conditional, k as __repeaterCreate, l as __nextContext, m as __repeater, n as __domElement, o as __domProperty, p as __sanitizeUrl, q as __textInterpolate2, r as __textInterpolate, t as __getCurrentView, u as __domListener, v as __restoreView, w as __resetView } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { f as findCar } from './index-BKLFhgbW.mjs';
import { t as timeAgo, r as resolveCarImageUrl } from './format-DYZ62BRQ.mjs';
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

const _forTrack0 = ($index, $item) => $item.ev.carId + $item.ev.at;
function ActivityComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 5)(1, "div", 7);
    __text(2, "\u25F7");
    __domElementEnd();
    __domElementStart(3, "p");
    __text(4, "No activity yet.");
    __domElementEnd();
    __domElementStart(5, "p", 8);
    __text(6, "Add a car to your garage and log a verdict to start your diary.");
    __domElementEnd()();
  }
}
function ActivityComponent_Conditional_8_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __domElementStart(0, "img", 18);
    __domListener("error", function ActivityComponent_Conditional_8_For_2_Conditional_3_Template_img_error_0_listener() {
      __restoreView(_r1);
      const item_r2 = __nextContext().$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.imgErrorFor(item_r2.car.id).set(true));
    });
    __domElementEnd();
  }
  if (rf & 2) {
    const item_r2 = __nextContext().$implicit;
    __domProperty("alt", item_r2.car.make + " " + item_r2.car.model)("src", ctx, __sanitizeUrl);
  }
}
function ActivityComponent_Conditional_8_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 13)(1, "span");
    __text(2);
    __domElementEnd()();
  }
  if (rf & 2) {
    const item_r2 = __nextContext().$implicit;
    __advance(2);
    __textInterpolate2("", item_r2.car.make[0], "", item_r2.car.model[0]);
  }
}
function ActivityComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "li", 9);
    __domElement(1, "div", 10);
    __domElementStart(2, "a", 11);
    __conditionalCreate(3, ActivityComponent_Conditional_8_For_2_Conditional_3_Template, 1, 2, "img", 12)(4, ActivityComponent_Conditional_8_For_2_Conditional_4_Template, 3, 2, "div", 13);
    __domElementEnd();
    __domElementStart(5, "div", 14)(6, "a", 15);
    __text(7);
    __domElementEnd();
    __domElementStart(8, "span", 16);
    __text(9);
    __domElementEnd();
    __domElementStart(10, "span", 17);
    __text(11);
    __domElementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const item_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __advance(2);
    __domProperty("href", "/cars/" + item_r2.car.id, __sanitizeUrl);
    __advance();
    __conditional((tmp_12_0 = ctx_r2.imageSrc(item_r2.car)) ? 3 : 4, tmp_12_0);
    __advance(3);
    __domProperty("href", "/cars/" + item_r2.car.id, __sanitizeUrl);
    __advance();
    __textInterpolate2(" ", item_r2.car.make, " ", item_r2.car.model, " ");
    __advance(2);
    __textInterpolate(ctx_r2.message(item_r2.ev));
    __advance(2);
    __textInterpolate(ctx_r2.timeAgo(item_r2.ev.at));
  }
}
function ActivityComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "ol", 6);
    __repeaterCreate(1, ActivityComponent_Conditional_8_For_2_Template, 12, 7, "li", 9, _forTrack0);
    __domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance();
    __repeater(ctx_r2.withCars());
  }
}
function buildEvents(entries) {
  const events = [];
  for (const e of entries) {
    events.push({ kind: "added", carId: e.car_id, at: e.added_at, status: e.status });
    if (e.verdict) {
      events.push({
        kind: "verdict",
        carId: e.car_id,
        at: e.verdict.logged_at,
        recommended: e.verdict.would_recommend
      });
    }
  }
  return events.sort((a, b) => a.at < b.at ? 1 : -1);
}
const _ActivityComponent = class _ActivityComponent {
  constructor() {
    this.garage = inject(GarageService);
    this.loadResult = toSignal(injectLoad());
    this.timeAgo = timeAgo;
    this.imgErrors = /* @__PURE__ */ new Map();
    this.cars = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.cars) != null ? _b : [];
    }, ...[]);
    this.events = computed(() => buildEvents(this.garage.entries()), ...[]);
    this.withCars = computed(() => {
      const all = this.cars();
      return this.events().map((ev) => ({ ev, car: findCar(all, ev.carId) })).filter((x) => !!x.car);
    }, ...[]);
  }
  imgErrorFor(id) {
    let s = this.imgErrors.get(id);
    if (!s) {
      s = signal(false);
      this.imgErrors.set(id, s);
    }
    return s;
  }
  imageSrc(car) {
    const id = car.id;
    const err = this.imgErrors.get(id);
    if (err == null ? void 0 : err())
      return null;
    return resolveCarImageUrl(car);
  }
  message(ev) {
    if (ev.kind === "added") {
      const status = ev.status === "owned" ? "owned" : ev.status === "wanted" ? "wanted" : "sold";
      return `Added to garage \xB7 ${status}`;
    }
    return ev.recommended ? "Logged a verdict \xB7 would recommend" : "Logged a verdict \xB7 wouldn't recommend";
  }
};
_ActivityComponent.\u0275fac = function ActivityComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ActivityComponent)();
};
_ActivityComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _ActivityComponent, selectors: [["app-activity"]], decls: 9, vars: 1, consts: [[1, "activity"], [1, "activity__header"], [1, "activity__title-block"], [1, "activity__title"], [1, "activity__lead"], [1, "empty-state"], [1, "activity__timeline"], [1, "empty-state__icon"], [1, "empty-state__hint"], [1, "activity-item"], [1, "activity-item__marker"], [1, "activity-item__media", 3, "href"], ["loading", "lazy", 3, "alt", "src"], [1, "activity-item__placeholder"], [1, "activity-item__body"], [1, "activity-item__title", 3, "href"], [1, "activity-item__message"], [1, "activity-item__time"], ["loading", "lazy", 3, "error", "alt", "src"]], template: function ActivityComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
    __text(4, "Activity");
    __domElementEnd();
    __domElementStart(5, "p", 4);
    __text(6, "Your garage diary \u2014 what you tracked and what you learned.");
    __domElementEnd()()();
    __conditionalCreate(7, ActivityComponent_Conditional_7_Template, 7, 0, "div", 5)(8, ActivityComponent_Conditional_8_Template, 3, 0, "ol", 6);
    __domElementEnd();
  }
  if (rf & 2) {
    __advance(7);
    __conditional(ctx.withCars().length === 0 ? 7 : 8);
  }
}, encapsulation: 2 });
let ActivityComponent = _ActivityComponent;

export { ActivityComponent as default };
//# sourceMappingURL=activity.page-D2jRoyVY.mjs.map

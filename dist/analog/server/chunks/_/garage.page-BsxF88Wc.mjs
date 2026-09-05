import { I as input, J as output, i as inject, a as injectLoad, s as signal, c as computed, ɵ as __defineComponent, A as __elementStart, C as __listener, d as __text, B as __elementEnd, h as __advance, H as __classProp, F as __property, f as __conditionalCreate, q as __textInterpolate2, j as __conditional, k as __repeaterCreate, l as __nextContext, m as __repeater, t as __getCurrentView, G as __element, z as __repeaterTrackByIdentity, x as __textInterpolate1, D as __textInterpolate3, p as __sanitizeUrl, v as __restoreView, w as __resetView, r as __textInterpolate } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { F as FormsModule, ɵ as _NgNoValidate, D as DefaultValueAccessor, a as NgControlStatus, c as NgControlStatusGroup, b as NgModel, d as NgForm, S as ScoreRingComponent } from './score-ring.component-M1LofQE0.mjs';
import { f as findCar } from './index-BKLFhgbW.mjs';
import { f as fmt, r as resolveCarImageUrl } from './format-DYZ62BRQ.mjs';
import { G as GarageService } from './garage.service-BvdKfteh.mjs';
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

const _forTrack0 = ($index, $item) => $item.entry.car_id;
function GarageComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 6)(1, "div", 8);
    __text(2, "\u2302");
    __elementEnd();
    __elementStart(3, "p");
    __text(4, "Your garage is empty.");
    __elementEnd();
    __elementStart(5, "p", 9);
    __text(6, " Hit ");
    __elementStart(7, "span", 10);
    __text(8, "\u2606");
    __elementEnd();
    __text(9, " on any listing to start tracking it. ");
    __elementEnd()();
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = __getCurrentView();
    __elementStart(0, "img", 30);
    __listener("error", function GarageComponent_Conditional_10_For_2_Conditional_2_Template_img_error_0_listener() {
      __restoreView(_r2);
      const item_r3 = __nextContext().$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.imgErrorFor(item_r3.car.id).set(true));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const item_r3 = __nextContext().$implicit;
    __property("alt", item_r3.car.make + " " + item_r3.car.model)("src", ctx, __sanitizeUrl);
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 14)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = __nextContext().$implicit;
    __advance(2);
    __textInterpolate2("", item_r3.car.make[0], "", item_r3.car.model[0]);
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_16_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 32);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const v_r6 = __nextContext();
    const ctx_r3 = __nextContext(3);
    __advance();
    __textInterpolate1("", ctx_r3.fmt(v_r6.annual_cost_czk), " K\u010D/yr real");
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_16_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "p", 33);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const v_r6 = __nextContext();
    __advance();
    __textInterpolate(v_r6.note);
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __elementStart(0, "div", 23)(1, "span", 31);
    __text(2);
    __elementEnd();
    __conditionalCreate(3, GarageComponent_Conditional_10_For_2_Conditional_16_Conditional_3_Template, 2, 1, "span", 32);
    __conditionalCreate(4, GarageComponent_Conditional_10_For_2_Conditional_16_Conditional_4_Template, 2, 1, "p", 33);
    __elementStart(5, "button", 34);
    __listener("click", function GarageComponent_Conditional_10_For_2_Conditional_16_Template_button_click_5_listener() {
      __restoreView(_r5);
      const item_r3 = __nextContext().$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.startEdit(item_r3.entry));
    });
    __text(6, "Edit verdict");
    __elementEnd()();
  }
  if (rf & 2) {
    const v_r6 = ctx;
    __advance();
    __classProp("verdict__badge--yes", v_r6.would_recommend)("verdict__badge--no", !v_r6.would_recommend);
    __advance();
    __textInterpolate1(" ", v_r6.would_recommend ? "Would recommend" : "Wouldn't recommend", " ");
    __advance();
    __conditional(v_r6.annual_cost_czk ? 3 : -1);
    __advance();
    __conditional(v_r6.note ? 4 : -1);
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = __getCurrentView();
    __elementStart(0, "app-verdict-form", 35);
    __listener("recChange", function GarageComponent_Conditional_10_For_2_Conditional_17_Template_app_verdict_form_recChange_0_listener($event) {
      __restoreView(_r7);
      const ctx_r3 = __nextContext(3);
      return __resetView(ctx_r3.editRec.set($event));
    })("costChange", function GarageComponent_Conditional_10_For_2_Conditional_17_Template_app_verdict_form_costChange_0_listener($event) {
      __restoreView(_r7);
      const ctx_r3 = __nextContext(3);
      return __resetView(ctx_r3.editCost.set($event));
    })("noteChange", function GarageComponent_Conditional_10_For_2_Conditional_17_Template_app_verdict_form_noteChange_0_listener($event) {
      __restoreView(_r7);
      const ctx_r3 = __nextContext(3);
      return __resetView(ctx_r3.editNote.set($event));
    })("save", function GarageComponent_Conditional_10_For_2_Conditional_17_Template_app_verdict_form_save_0_listener() {
      __restoreView(_r7);
      const item_r3 = __nextContext().$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.saveVerdict(item_r3.car.id));
    })("cancel", function GarageComponent_Conditional_10_For_2_Conditional_17_Template_app_verdict_form_cancel_0_listener() {
      __restoreView(_r7);
      const ctx_r3 = __nextContext(3);
      return __resetView(ctx_r3.cancelEdit());
    });
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = __nextContext(3);
    __property("cost", ctx_r3.editCost())("note", ctx_r3.editNote())("rec", ctx_r3.editRec());
  }
}
function GarageComponent_Conditional_10_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "button", 34);
    __listener("click", function GarageComponent_Conditional_10_For_2_Conditional_18_Template_button_click_0_listener() {
      __restoreView(_r8);
      const item_r3 = __nextContext().$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.startEdit(item_r3.entry));
    });
    __text(1, "Log owner verdict");
    __elementEnd();
  }
}
function GarageComponent_Conditional_10_For_2_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = __getCurrentView();
    __elementStart(0, "button", 36);
    __listener("click", function GarageComponent_Conditional_10_For_2_For_22_Template_button_click_0_listener() {
      const s_r10 = __restoreView(_r9).$implicit;
      const item_r3 = __nextContext().$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.garage.setStatus(item_r3.car.id, s_r10));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r10 = ctx.$implicit;
    const item_r3 = __nextContext().$implicit;
    const ctx_r3 = __nextContext(2);
    __classProp("status-tab--active", item_r3.entry.status === s_r10);
    __advance();
    __textInterpolate1(" ", ctx_r3.STATUS_LABELS[s_r10], " ");
  }
}
function GarageComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "article", 11)(1, "a", 12);
    __conditionalCreate(2, GarageComponent_Conditional_10_For_2_Conditional_2_Template, 1, 2, "img", 13)(3, GarageComponent_Conditional_10_For_2_Conditional_3_Template, 3, 2, "div", 14);
    __elementStart(4, "span", 15);
    __text(5);
    __elementEnd();
    __elementStart(6, "div", 16)(7, "h3", 17);
    __text(8);
    __elementEnd();
    __elementStart(9, "div", 18);
    __text(10);
    __elementEnd();
    __elementStart(11, "div", 19)(12, "span", 20);
    __text(13);
    __elementEnd();
    __element(14, "app-score-ring", 21);
    __elementEnd()()();
    __elementStart(15, "div", 22);
    __conditionalCreate(16, GarageComponent_Conditional_10_For_2_Conditional_16_Template, 7, 7, "div", 23)(17, GarageComponent_Conditional_10_For_2_Conditional_17_Template, 1, 3, "app-verdict-form", 24)(18, GarageComponent_Conditional_10_For_2_Conditional_18_Template, 2, 0, "button", 25);
    __elementEnd();
    __elementStart(19, "div", 26)(20, "div", 27);
    __repeaterCreate(21, GarageComponent_Conditional_10_For_2_For_22_Template, 2, 3, "button", 28, __repeaterTrackByIdentity);
    __elementEnd();
    __elementStart(23, "button", 29);
    __listener("click", function GarageComponent_Conditional_10_For_2_Template_button_click_23_listener() {
      const item_r3 = __restoreView(_r1).$implicit;
      const ctx_r3 = __nextContext(2);
      return __resetView(ctx_r3.garage.remove(item_r3.car.id));
    });
    __text(24, " Remove ");
    __elementEnd()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_19_0;
    const item_r3 = ctx.$implicit;
    const ctx_r3 = __nextContext(2);
    __advance();
    __property("href", "/cars/" + item_r3.car.id, __sanitizeUrl);
    __advance();
    __conditional((tmp_12_0 = ctx_r3.imgSrc(item_r3.car)) ? 2 : 3, tmp_12_0);
    __advance(2);
    __property("ngClass", "garage-card__status--" + item_r3.entry.status);
    __advance();
    __textInterpolate1(" ", ctx_r3.STATUS_LABELS[item_r3.entry.status], " ");
    __advance(3);
    __textInterpolate2("", item_r3.car.make, " ", item_r3.car.model);
    __advance(2);
    __textInterpolate3(" ", item_r3.car.year, " \xB7 ", ctx_r3.fmt(item_r3.car.mileage_km), " km \xB7 ", item_r3.car.transmission, " ");
    __advance(3);
    __textInterpolate1("", ctx_r3.fmt(item_r3.car.price_czk), " K\u010D");
    __advance();
    __property("score", item_r3.car.longevity_score);
    __advance(2);
    __conditional((tmp_19_0 = item_r3.entry.verdict) ? 16 : ctx_r3.editingId() === item_r3.car.id ? 17 : 18, tmp_19_0);
    __advance(5);
    __repeater(ctx_r3.statuses);
  }
}
function GarageComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 7);
    __repeaterCreate(1, GarageComponent_Conditional_10_For_2_Template, 25, 12, "article", 11, _forTrack0);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = __nextContext();
    __advance();
    __repeater(ctx_r3.garageCars());
  }
}
const STATUS_LABELS = {
  wanted: "Wanted",
  owned: "Owned",
  sold: "Sold"
};
const _VerdictFormComponent = class _VerdictFormComponent {
  constructor() {
    this.rec = input.required(...[]);
    this.cost = input.required(...[]);
    this.note = input.required(...[]);
    this.recChange = output();
    this.costChange = output();
    this.noteChange = output();
    this.save = output();
    this.cancel = output();
  }
};
_VerdictFormComponent.\u0275fac = function VerdictFormComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _VerdictFormComponent)();
};
_VerdictFormComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _VerdictFormComponent, selectors: [["app-verdict-form"]], inputs: { rec: [1, "rec"], cost: [1, "cost"], note: [1, "note"] }, outputs: { recChange: "recChange", costChange: "costChange", noteChange: "noteChange", save: "save", cancel: "cancel" }, decls: 22, vars: 6, consts: [[1, "verdict-form", 3, "ngSubmit"], [1, "verdict-form__row"], [1, "verdict-form__label"], [1, "verdict-form__rec"], ["type", "button", 1, "rec-btn", 3, "click"], [1, "verdict-form__field"], ["inputmode", "numeric", "placeholder", "What it actually cost you per year\u2026", "type", "text", 1, "verdict-form__input", 3, "ngModelChange", "ngModel"], ["placeholder", "What broke, what surprised you, what you'd tell a buyer\u2026", 1, "verdict-form__input", "verdict-form__textarea", 3, "ngModelChange", "ngModel"], [1, "verdict-form__actions"], ["type", "button", 1, "btn-ghost", "btn-ghost--sm", 3, "click"], ["type", "submit", 1, "btn-apply", "btn-apply--sm"]], template: function VerdictFormComponent_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "form", 0);
    __listener("ngSubmit", function VerdictFormComponent_Template_form_ngSubmit_0_listener() {
      return ctx.save.emit();
    });
    __elementStart(1, "div", 1)(2, "span", 2);
    __text(3, "Would you recommend it?");
    __elementEnd();
    __elementStart(4, "div", 3)(5, "button", 4);
    __listener("click", function VerdictFormComponent_Template_button_click_5_listener() {
      return ctx.recChange.emit(true);
    });
    __text(6, "\u2713 Yes");
    __elementEnd();
    __elementStart(7, "button", 4);
    __listener("click", function VerdictFormComponent_Template_button_click_7_listener() {
      return ctx.recChange.emit(false);
    });
    __text(8, "\u2717 No");
    __elementEnd()()();
    __elementStart(9, "label", 5)(10, "span", 2);
    __text(11, "Real annual cost (K\u010D/yr)");
    __elementEnd();
    __elementStart(12, "input", 6);
    __listener("ngModelChange", function VerdictFormComponent_Template_input_ngModelChange_12_listener($event) {
      return ctx.costChange.emit($event);
    });
    __elementEnd()();
    __elementStart(13, "label", 5)(14, "span", 2);
    __text(15, "Note");
    __elementEnd();
    __elementStart(16, "textarea", 7);
    __listener("ngModelChange", function VerdictFormComponent_Template_textarea_ngModelChange_16_listener($event) {
      return ctx.noteChange.emit($event);
    });
    __elementEnd()();
    __elementStart(17, "div", 8)(18, "button", 9);
    __listener("click", function VerdictFormComponent_Template_button_click_18_listener() {
      return ctx.cancel.emit();
    });
    __text(19, "Cancel");
    __elementEnd();
    __elementStart(20, "button", 10);
    __text(21, "Save verdict");
    __elementEnd()()();
  }
  if (rf & 2) {
    __advance(5);
    __classProp("rec-btn--active", ctx.rec());
    __advance(2);
    __classProp("rec-btn--active", !ctx.rec());
    __advance(5);
    __property("ngModel", ctx.cost());
    __advance(4);
    __property("ngModel", ctx.note());
  }
}, dependencies: [FormsModule, _NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
let VerdictFormComponent = _VerdictFormComponent;
const _GarageComponent = class _GarageComponent {
  constructor() {
    this.garage = inject(GarageService);
    this.loadResult = toSignal(injectLoad());
    this.fmt = fmt;
    this.STATUS_LABELS = STATUS_LABELS;
    this.statuses = ["wanted", "owned", "sold"];
    this.imgErrors = /* @__PURE__ */ new Map();
    this.editingId = signal(null, ...[]);
    this.editRec = signal(true, ...[]);
    this.editCost = signal("", ...[]);
    this.editNote = signal("", ...[]);
    this.cars = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.cars) != null ? _b : [];
    }, ...[]);
    this.garageCars = computed(() => {
      const all = this.cars();
      return this.garage.entries().map((entry) => ({ entry, car: findCar(all, entry.car_id) })).filter((x) => !!x.car);
    }, ...[]);
  }
  imgSrc(car) {
    const err = this.imgErrors.get(car.id);
    if (err == null ? void 0 : err())
      return null;
    return resolveCarImageUrl(car);
  }
  imgErrorFor(id) {
    let s = this.imgErrors.get(id);
    if (!s) {
      s = signal(false);
      this.imgErrors.set(id, s);
    }
    return s;
  }
  startEdit(entry) {
    var _a, _b, _c, _d, _e, _f, _g;
    this.editingId.set(entry.car_id);
    this.editRec.set((_b = (_a = entry.verdict) == null ? void 0 : _a.would_recommend) != null ? _b : true);
    this.editCost.set((_e = (_d = (_c = entry.verdict) == null ? void 0 : _c.annual_cost_czk) == null ? void 0 : _d.toString()) != null ? _e : "");
    this.editNote.set((_g = (_f = entry.verdict) == null ? void 0 : _f.note) != null ? _g : "");
  }
  cancelEdit() {
    this.editingId.set(null);
  }
  saveVerdict(id) {
    this.garage.setVerdict(id, {
      would_recommend: this.editRec(),
      annual_cost_czk: this.editCost() ? Number(this.editCost()) : null,
      note: this.editNote().trim()
    });
    this.editingId.set(null);
  }
};
_GarageComponent.\u0275fac = function GarageComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _GarageComponent)();
};
_GarageComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _GarageComponent, selectors: [["app-garage"]], decls: 11, vars: 3, consts: [[1, "garage"], [1, "garage__header"], [1, "garage__title-block"], [1, "garage__title"], [1, "garage__lead"], [1, "garage__count"], [1, "empty-state"], [1, "garage__grid"], [1, "empty-state__icon"], [1, "empty-state__hint"], [1, "tag", "tag--neutral"], [1, "garage-card"], [1, "garage-card__media", 3, "href"], ["loading", "lazy", 3, "alt", "src"], [1, "listing-card__placeholder"], [1, "tag", "garage-card__status", 3, "ngClass"], [1, "garage-card__body"], [1, "garage-card__title"], [1, "garage-card__specs"], [1, "garage-card__price-row"], [1, "listing-card__price"], ["size", "sm", 3, "score"], [1, "garage-card__verdict"], [1, "verdict"], [3, "cost", "note", "rec"], ["type", "button", 1, "btn-ghost", "btn-ghost--sm"], [1, "garage-card__actions"], [1, "garage-card__status-tabs"], ["type", "button", 1, "status-tab", 3, "status-tab--active"], ["type", "button", 1, "btn-ghost", "btn-ghost--danger", "btn-ghost--sm", 3, "click"], ["loading", "lazy", 3, "error", "alt", "src"], [1, "verdict__badge"], [1, "verdict__cost"], [1, "verdict__note"], ["type", "button", 1, "btn-ghost", "btn-ghost--sm", 3, "click"], [3, "recChange", "costChange", "noteChange", "save", "cancel", "cost", "note", "rec"], ["type", "button", 1, "status-tab", 3, "click"]], template: function GarageComponent_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "section", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3);
    __text(4, "Garage");
    __elementEnd();
    __elementStart(5, "p", 4);
    __text(6, "The cars you've lived with \u2014 and the truth about keeping them alive.");
    __elementEnd()();
    __elementStart(7, "div", 5);
    __text(8);
    __elementEnd()();
    __conditionalCreate(9, GarageComponent_Conditional_9_Template, 10, 0, "div", 6)(10, GarageComponent_Conditional_10_Template, 3, 0, "div", 7);
    __elementEnd();
  }
  if (rf & 2) {
    __advance(8);
    __textInterpolate2("", ctx.garage.count(), " car", ctx.garage.count() === 1 ? "" : "s");
    __advance();
    __conditional(ctx.garageCars().length === 0 ? 9 : 10);
  }
}, dependencies: [FormsModule, NgClass, ScoreRingComponent, VerdictFormComponent], encapsulation: 2 });
let GarageComponent = _GarageComponent;

export { VerdictFormComponent, GarageComponent as default };
//# sourceMappingURL=garage.page-BsxF88Wc.mjs.map

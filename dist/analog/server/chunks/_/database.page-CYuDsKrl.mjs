import { i as inject, a as injectLoad, s as signal, c as computed, ɵ as __defineComponent, f as __conditionalCreate, j as __conditional, t as __getCurrentView, A as __elementStart, C as __listener, d as __text, B as __elementEnd, k as __repeaterCreate, l as __nextContext, h as __advance, m as __repeater, z as __repeaterTrackByIdentity, E as __textInterpolate4, x as __textInterpolate1, F as __property, r as __textInterpolate, D as __textInterpolate3, q as __textInterpolate2, H as __classProp, G as __element, p as __sanitizeUrl, v as __restoreView, w as __resetView } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { F as FormsModule, D as DefaultValueAccessor, a as NgControlStatus, b as NgModel, S as ScoreRingComponent } from './score-ring.component-M1LofQE0.mjs';
import { f as fmt } from './format-DYZ62BRQ.mjs';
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

const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.part;
function DatabaseComponent_Case_0_Conditional_6_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "span", 7);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const m_r3 = ctx;
    __advance();
    __textInterpolate3(" \u2014 ", m_r3.make, " ", m_r3.model, " ", (_a = m_r3.generation) != null ? _a : "");
  }
}
function DatabaseComponent_Case_0_For_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 14);
    __text(1, "Most popular");
    __elementEnd();
  }
}
function DatabaseComponent_Case_0_For_11_For_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "li", 21);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const f_r5 = ctx.$implicit;
    __advance();
    __textInterpolate1("\u2713 ", f_r5);
  }
}
function DatabaseComponent_Case_0_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "div", 13);
    __conditionalCreate(1, DatabaseComponent_Case_0_For_11_Conditional_1_Template, 2, 0, "span", 14);
    __elementStart(2, "h3", 15);
    __text(3);
    __elementEnd();
    __elementStart(4, "div", 16)(5, "span", 17);
    __text(6);
    __elementEnd();
    __elementStart(7, "span", 18);
    __text(8, "K\u010D");
    __elementEnd();
    __elementStart(9, "span", 19);
    __text(10);
    __elementEnd()();
    __elementStart(11, "ul", 20);
    __repeaterCreate(12, DatabaseComponent_Case_0_For_11_For_13_Template, 2, 1, "li", 21, __repeaterTrackByIdentity);
    __elementEnd();
    __elementStart(14, "button", 22);
    __listener("click", function DatabaseComponent_Case_0_For_11_Template_button_click_14_listener() {
      const tier_r6 = __restoreView(_r4).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.selectTier(tier_r6));
    });
    __text(15);
    __elementEnd()();
  }
  if (rf & 2) {
    const tier_r6 = ctx.$implicit;
    __classProp("tier-card--highlight", tier_r6.highlight);
    __advance();
    __conditional(tier_r6.highlight ? 1 : -1);
    __advance(2);
    __textInterpolate(tier_r6.name);
    __advance(3);
    __textInterpolate(tier_r6.price);
    __advance(4);
    __textInterpolate(tier_r6.priceNote);
    __advance(2);
    __repeater(tier_r6.features);
    __advance(2);
    __classProp("tier-card__cta--primary", tier_r6.highlight);
    __advance();
    __textInterpolate(tier_r6.cta);
  }
}
function DatabaseComponent_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "div", 0)(1, "button", 4);
    __listener("click", function DatabaseComponent_Case_0_Template_button_click_1_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.resetFlow());
    });
    __text(2, "\u2190 Back to database");
    __elementEnd();
    __elementStart(3, "div", 5)(4, "h2", 6);
    __text(5, " Choose your intel package ");
    __conditionalCreate(6, DatabaseComponent_Case_0_Conditional_6_Template, 2, 3, "span", 7);
    __elementEnd();
    __elementStart(7, "p", 8);
    __text(8, " Every car in our encyclopedia is backed by deterministic mechanical science. Pick the depth you need. ");
    __elementEnd()();
    __elementStart(9, "div", 9);
    __repeaterCreate(10, DatabaseComponent_Case_0_For_11_Template, 16, 9, "div", 10, _forTrack0);
    __elementEnd();
    __elementStart(12, "div", 11)(13, "span", 12);
    __text(14, "\u{1F6E1}\uFE0F");
    __elementEnd();
    __elementStart(15, "div")(16, "strong");
    __text(17, "Satisfaction guaranteed");
    __elementEnd();
    __elementStart(18, "p");
    __text(19, "If the report doesn't help you make a better decision, we'll refund you within 7 days. No questions asked.");
    __elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r1 = __nextContext();
    __advance(6);
    __conditional((tmp_1_0 = ctx_r1.selectedModel()) ? 6 : -1, tmp_1_0);
    __advance(4);
    __repeater(ctx_r1.TIERS);
  }
}
function DatabaseComponent_Case_1_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "button", 46);
    __listener("click", function DatabaseComponent_Case_1_For_21_Template_button_click_0_listener() {
      const m_r9 = __restoreView(_r8).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.paymentMethod.set(m_r9.id));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const m_r9 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __classProp("checkout__method--active", ctx_r1.paymentMethod() === m_r9.id);
    __advance();
    __textInterpolate(m_r9.label);
  }
}
function DatabaseComponent_Case_1_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 30)(1, "label", 31);
    __text(2, "Card number");
    __elementEnd();
    __element(3, "input", 47);
    __elementEnd();
    __elementStart(4, "div", 48)(5, "div", 30)(6, "label", 31);
    __text(7, "Expiry");
    __elementEnd();
    __element(8, "input", 49);
    __elementEnd();
    __elementStart(9, "div", 30)(10, "label", 31);
    __text(11, "CVC");
    __elementEnd();
    __element(12, "input", 50);
    __elementEnd()();
  }
}
function DatabaseComponent_Case_1_For_37_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 43)(1, "span", 51);
    __text(2, "\u2713");
    __elementEnd();
    __text(3);
    __elementEnd();
  }
  if (rf & 2) {
    const f_r10 = ctx.$implicit;
    __advance(3);
    __textInterpolate(f_r10);
  }
}
function DatabaseComponent_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = __getCurrentView();
    __elementStart(0, "div", 1)(1, "button", 23);
    __listener("click", function DatabaseComponent_Case_1_Template_button_click_1_listener() {
      __restoreView(_r7);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.step.set("tier"));
    });
    __text(2, "\u2190 Back");
    __elementEnd();
    __elementStart(3, "div", 24)(4, "div", 25)(5, "h2", 26);
    __text(6, "Checkout");
    __elementEnd();
    __elementStart(7, "div", 27)(8, "div", 28);
    __text(9);
    __elementEnd();
    __elementStart(10, "div", 29);
    __text(11);
    __elementEnd()();
    __elementStart(12, "div", 30)(13, "label", 31);
    __text(14, "Email");
    __elementEnd();
    __elementStart(15, "input", 32);
    __listener("ngModelChange", function DatabaseComponent_Case_1_Template_input_ngModelChange_15_listener($event) {
      __restoreView(_r7);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.email.set($event));
    });
    __elementEnd()();
    __elementStart(16, "div", 30)(17, "label", 31);
    __text(18, "Payment method");
    __elementEnd();
    __elementStart(19, "div", 33);
    __repeaterCreate(20, DatabaseComponent_Case_1_For_21_Template, 2, 3, "button", 34, _forTrack0);
    __elementEnd()();
    __conditionalCreate(22, DatabaseComponent_Case_1_Conditional_22_Template, 13, 0);
    __elementStart(23, "button", 35);
    __listener("click", function DatabaseComponent_Case_1_Template_button_click_23_listener() {
      __restoreView(_r7);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.submitOrder());
    });
    __text(24);
    __elementEnd();
    __elementStart(25, "p", 36);
    __text(26, "\u{1F512} Demo only \u2014 no real charge");
    __elementEnd()();
    __elementStart(27, "div", 37)(28, "h3", 38);
    __text(29, "Order summary");
    __elementEnd();
    __elementStart(30, "div", 39)(31, "div", 40);
    __text(32);
    __elementEnd();
    __elementStart(33, "div", 41);
    __text(34);
    __elementEnd()();
    __elementStart(35, "div", 42);
    __repeaterCreate(36, DatabaseComponent_Case_1_For_37_Template, 4, 1, "div", 43, __repeaterTrackByIdentity);
    __elementEnd();
    __elementStart(38, "div", 44)(39, "span");
    __text(40, "Total");
    __elementEnd();
    __elementStart(41, "span", 45);
    __text(42);
    __elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(9);
    __textInterpolate4(" ", ctx_r1.selTierName(), " \u2014 ", ctx_r1.selMake(), " ", ctx_r1.selName(), " ", ctx_r1.selGen(), " ");
    __advance(2);
    __textInterpolate1("", ctx_r1.selTierPrice(), " K\u010D");
    __advance(4);
    __property("ngModel", ctx_r1.email());
    __advance(5);
    __repeater(ctx_r1.PAYMENT_METHODS);
    __advance(2);
    __conditional(ctx_r1.paymentMethod() === "card" ? 22 : -1);
    __advance(2);
    __textInterpolate1("Pay ", ctx_r1.selTierPrice(), " K\u010D");
    __advance(8);
    __textInterpolate(ctx_r1.selTierName());
    __advance(2);
    __textInterpolate4("", ctx_r1.selMake(), " ", ctx_r1.selName(), " ", ctx_r1.selGen(), " (", ctx_r1.selYears(), ")");
    __advance(2);
    __repeater(ctx_r1.selTierFeatures());
    __advance(6);
    __textInterpolate1("", ctx_r1.selTierPrice(), " K\u010D");
  }
}
function DatabaseComponent_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = __getCurrentView();
    __elementStart(0, "div", 2)(1, "div", 52);
    __text(2, "\u2713");
    __elementEnd();
    __elementStart(3, "h2", 53);
    __text(4, "Order received");
    __elementEnd();
    __elementStart(5, "p", 54);
    __text(6);
    __elementStart(7, "strong");
    __text(8);
    __elementEnd();
    __text(9, " is being prepared. ");
    __elementEnd();
    __elementStart(10, "div", 55)(11, "div", 56)(12, "span");
    __text(13, "Product");
    __elementEnd();
    __elementStart(14, "span");
    __text(15);
    __elementEnd()();
    __elementStart(16, "div", 56)(17, "span");
    __text(18, "Vehicle");
    __elementEnd();
    __elementStart(19, "span");
    __text(20);
    __elementEnd()();
    __elementStart(21, "div", 56)(22, "span");
    __text(23, "Amount");
    __elementEnd();
    __elementStart(24, "span");
    __text(25);
    __elementEnd()();
    __elementStart(26, "div", 56)(27, "span");
    __text(28, "Email");
    __elementEnd();
    __elementStart(29, "span");
    __text(30);
    __elementEnd()()();
    __elementStart(31, "p", 57);
    __text(32, " This is a demo. In production, you'll receive the report via email within minutes of payment confirmation. ");
    __elementEnd();
    __elementStart(33, "button", 58);
    __listener("click", function DatabaseComponent_Case_2_Template_button_click_33_listener() {
      __restoreView(_r11);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.resetFlow());
    });
    __text(34, "Back to database");
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(6);
    __textInterpolate1(" Your ", ctx_r1.selTierNameLower(), " for ");
    __advance(2);
    __textInterpolate3("", ctx_r1.selMake(), " ", ctx_r1.selName(), " ", ctx_r1.selGen());
    __advance(7);
    __textInterpolate(ctx_r1.selTierName());
    __advance(5);
    __textInterpolate4("", ctx_r1.selMake(), " ", ctx_r1.selName(), " ", ctx_r1.selGen(), " (", ctx_r1.selYears(), ")");
    __advance(5);
    __textInterpolate1("", ctx_r1.selTierPrice(), " K\u010D");
    __advance(5);
    __textInterpolate(ctx_r1.email() || "you@example.com");
  }
}
function DatabaseComponent_Case_3_For_32_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 81);
    __text(1, "Most popular");
    __elementEnd();
  }
}
function DatabaseComponent_Case_3_For_32_For_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "li", 88);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const f_r14 = ctx.$implicit;
    __advance();
    __textInterpolate1("\u2713 ", f_r14);
  }
}
function DatabaseComponent_Case_3_For_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = __getCurrentView();
    __elementStart(0, "div", 80);
    __conditionalCreate(1, DatabaseComponent_Case_3_For_32_Conditional_1_Template, 2, 0, "span", 81);
    __elementStart(2, "h3", 82);
    __text(3);
    __elementEnd();
    __elementStart(4, "div", 83)(5, "span", 84);
    __text(6);
    __elementEnd();
    __elementStart(7, "span", 85);
    __text(8, "K\u010D");
    __elementEnd();
    __elementStart(9, "span", 86);
    __text(10);
    __elementEnd()();
    __elementStart(11, "ul", 87);
    __repeaterCreate(12, DatabaseComponent_Case_3_For_32_For_13_Template, 2, 1, "li", 88, __repeaterTrackByIdentity);
    __elementEnd();
    __elementStart(14, "button", 89);
    __listener("click", function DatabaseComponent_Case_3_For_32_Template_button_click_14_listener() {
      const tier_r15 = __restoreView(_r13).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.buyWithoutModel(tier_r15));
    });
    __text(15);
    __elementEnd()();
  }
  if (rf & 2) {
    const tier_r15 = ctx.$implicit;
    __classProp("pricing-card--highlight", tier_r15.highlight);
    __advance();
    __conditional(tier_r15.highlight ? 1 : -1);
    __advance(2);
    __textInterpolate(tier_r15.name);
    __advance(3);
    __textInterpolate(tier_r15.price);
    __advance(4);
    __textInterpolate(tier_r15.priceNote);
    __advance(2);
    __repeater(tier_r15.features);
    __advance(2);
    __classProp("pricing-card__cta--primary", tier_r15.highlight);
    __advance();
    __textInterpolate(tier_r15.cta);
  }
}
function DatabaseComponent_Case_3_For_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = __getCurrentView();
    __elementStart(0, "button", 76);
    __listener("click", function DatabaseComponent_Case_3_For_44_Template_button_click_0_listener() {
      const mk_r17 = __restoreView(_r16).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.makeFilter.set(mk_r17));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const mk_r17 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __classProp("filter-chip--active", ctx_r1.makeFilter() === mk_r17);
    __advance();
    __textInterpolate(mk_r17);
  }
}
function DatabaseComponent_Case_3_For_47_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 90);
    __element(1, "img", 105);
    __elementEnd();
  }
  if (rf & 2) {
    const model_r19 = __nextContext().$implicit;
    __advance();
    __property("alt", model_r19.make + " " + model_r19.model)("src", model_r19.image_url, __sanitizeUrl);
  }
}
function DatabaseComponent_Case_3_For_47_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 96);
    __text(1, "\u2713 Verified");
    __elementEnd();
  }
}
function DatabaseComponent_Case_3_For_47_For_19_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 99);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const issue_r20 = ctx.$implicit;
    __property("title", issue_r20.trigger_km + " km \xB7 " + issue_r20.cost_czk + " K\u010D");
    __advance();
    __textInterpolate1(" \u26A0 ", issue_r20.part, " ");
  }
}
function DatabaseComponent_Case_3_For_47_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 100);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const model_r19 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("+", model_r19.known_issues.length - 3, " more");
  }
}
function DatabaseComponent_Case_3_For_47_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 106);
    __element(1, "app-score-ring", 107);
    __elementEnd();
    __elementStart(2, "div", 108);
    __text(3, "Longevity baseline");
    __elementEnd();
  }
  if (rf & 2) {
    const model_r19 = __nextContext().$implicit;
    __advance();
    __property("score", model_r19.longevity_baseline);
  }
}
function DatabaseComponent_Case_3_For_47_Template(rf, ctx) {
  var _a, _b, _c, _d;
  if (rf & 1) {
    const _r18 = __getCurrentView();
    __elementStart(0, "article", 79);
    __conditionalCreate(1, DatabaseComponent_Case_3_For_47_Conditional_1_Template, 2, 2, "div", 90);
    __elementStart(2, "div", 91)(3, "div", 92);
    __text(4);
    __elementEnd();
    __elementStart(5, "div", 93);
    __text(6);
    __elementEnd();
    __elementStart(7, "div", 94)(8, "span", 95);
    __text(9);
    __elementEnd();
    __elementStart(10, "span", 95);
    __text(11);
    __elementEnd();
    __elementStart(12, "span", 95);
    __text(13);
    __elementEnd();
    __conditionalCreate(14, DatabaseComponent_Case_3_For_47_Conditional_14_Template, 2, 0, "span", 96);
    __elementEnd();
    __elementStart(15, "div", 97);
    __text(16);
    __elementEnd();
    __elementStart(17, "div", 98);
    __repeaterCreate(18, DatabaseComponent_Case_3_For_47_For_19_Template, 2, 2, "span", 99, _forTrack1);
    __conditionalCreate(20, DatabaseComponent_Case_3_For_47_Conditional_20_Template, 2, 1, "span", 100);
    __elementEnd()();
    __elementStart(21, "div", 101);
    __conditionalCreate(22, DatabaseComponent_Case_3_For_47_Conditional_22_Template, 4, 1);
    __elementStart(23, "div", 102)(24, "button", 103);
    __listener("click", function DatabaseComponent_Case_3_For_47_Template_button_click_24_listener() {
      const model_r19 = __restoreView(_r18).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.startPurchase(model_r19, "report"));
    });
    __text(25, " Buy report \xB7 499 K\u010D ");
    __elementEnd();
    __elementStart(26, "button", 104);
    __listener("click", function DatabaseComponent_Case_3_For_47_Template_button_click_26_listener() {
      const model_r19 = __restoreView(_r18).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.startPurchase(model_r19, "benchmark"));
    });
    __text(27, " Benchmark \xB7 2,490 K\u010D ");
    __elementEnd()()()();
  }
  if (rf & 2) {
    const model_r19 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __advance();
    __conditional(model_r19.image_url ? 1 : -1);
    __advance(3);
    __textInterpolate3("", model_r19.make, " ", model_r19.model, " ", (_a = model_r19.generation) != null ? _a : "");
    __advance(2);
    __textInterpolate4(" ", model_r19.year_start, "\u2013", (_b = model_r19.year_end) != null ? _b : "present", " \xB7 ", (_c = model_r19.body_type) != null ? _c : "", " \xB7 ", (_d = model_r19.country_of_origin) != null ? _d : "", " ");
    __advance(3);
    __textInterpolate1("", model_r19.timing_system, " timing");
    __advance(2);
    __textInterpolate(model_r19.drivetrain);
    __advance(2);
    __textInterpolate(model_r19.induction_type);
    __advance();
    __conditional(model_r19.data_confidence === "high" ? 14 : -1);
    __advance(2);
    __textInterpolate1(" ", model_r19.engines.map(ctx_r1.fmtEngine).join(" \xB7 "), " ");
    __advance(2);
    __repeater(model_r19.known_issues.slice(0, 3));
    __advance(2);
    __conditional(model_r19.known_issues.length > 3 ? 20 : -1);
    __advance(2);
    __conditional(model_r19.longevity_baseline != null ? 22 : -1);
  }
}
function DatabaseComponent_Case_3_Conditional_48_For_7_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 119);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const deal_r21 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("", deal_r21.market_pct, "%");
  }
}
function DatabaseComponent_Case_3_Conditional_48_For_7_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 110)(1, "div", 111)(2, "span", 112);
    __text(3);
    __elementEnd();
    __elementStart(4, "span", 113);
    __text(5);
    __elementEnd()();
    __elementStart(6, "div", 114);
    __text(7);
    __element(8, "app-score-ring", 115);
    __elementStart(9, "span", 116);
    __text(10);
    __elementEnd()();
    __elementStart(11, "div", 117)(12, "span", 118);
    __text(13);
    __elementEnd();
    __conditionalCreate(14, DatabaseComponent_Case_3_Conditional_48_For_7_Conditional_14_Template, 2, 1, "span", 119);
    __elementEnd()();
  }
  if (rf & 2) {
    const deal_r21 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __property("href", "/cars/" + deal_r21.id, __sanitizeUrl);
    __advance(3);
    __textInterpolate2("", deal_r21.make, " ", deal_r21.model);
    __advance(2);
    __textInterpolate1("\u{1F525} ", deal_r21.deal_type.toUpperCase());
    __advance(2);
    __textInterpolate1(" ", deal_r21.year, " \xB7 ");
    __advance();
    __property("score", deal_r21.longevity_score);
    __advance(2);
    __textInterpolate1("", deal_r21.longevity_score, "/100");
    __advance(3);
    __textInterpolate1("", ctx_r1.fmt(deal_r21.price_czk), " K\u010D");
    __advance();
    __conditional(deal_r21.market_pct < 0 ? 14 : -1);
  }
}
function DatabaseComponent_Case_3_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 68)(1, "h2", 69);
    __text(2, "Hot Deals \u2014 Active Listings");
    __elementEnd();
    __elementStart(3, "p", 70);
    __text(4, " The best bang-for-buck cars currently for sale: under market, high longevity, low upkeep. ");
    __elementEnd();
    __elementStart(5, "div", 109);
    __repeaterCreate(6, DatabaseComponent_Case_3_Conditional_48_For_7_Template, 15, 9, "a", 110, _forTrack0);
    __elementEnd()();
  }
  if (rf & 2) {
    __advance(6);
    __repeater(ctx.hot_deals);
  }
}
function DatabaseComponent_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = __getCurrentView();
    __elementStart(0, "section", 3)(1, "header", 59)(2, "div", 60)(3, "h1", 61);
    __text(4, "The Database");
    __elementStart(5, "span", 62);
    __text(6, ".");
    __elementEnd()();
    __elementStart(7, "p", 63);
    __text(8, " The complete knowledge encyclopedia of known cars \u2014 every failure, every cost, every engineering truth. Buy a single report, run a benchmark comparison, or unlock the entire catalog. ");
    __elementEnd()();
    __elementStart(9, "div", 64)(10, "div", 65)(11, "span", 66);
    __text(12);
    __elementEnd();
    __elementStart(13, "span", 67);
    __text(14, "Models indexed");
    __elementEnd()();
    __elementStart(15, "div", 65)(16, "span", 66);
    __text(17);
    __elementEnd();
    __elementStart(18, "span", 67);
    __text(19, "Makes");
    __elementEnd()();
    __elementStart(20, "div", 65)(21, "span", 66);
    __text(22);
    __elementEnd();
    __elementStart(23, "span", 67);
    __text(24, "Active listings");
    __elementEnd()()()();
    __elementStart(25, "div", 68)(26, "h2", 69);
    __text(27, "Pricing");
    __elementEnd();
    __elementStart(28, "p", 70);
    __text(29, " Three tiers of intelligence. All include our deterministic scoring \u2014 no black boxes, no ML drift. ");
    __elementEnd();
    __elementStart(30, "div", 71);
    __repeaterCreate(31, DatabaseComponent_Case_3_For_32_Template, 16, 9, "div", 72, _forTrack0);
    __elementEnd()();
    __elementStart(33, "div", 68)(34, "h2", 69);
    __text(35, "Browse the encyclopedia");
    __elementEnd();
    __elementStart(36, "p", 70);
    __text(37);
    __elementEnd();
    __elementStart(38, "div", 73)(39, "input", 74);
    __listener("ngModelChange", function DatabaseComponent_Case_3_Template_input_ngModelChange_39_listener($event) {
      __restoreView(_r12);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.query.set($event));
    });
    __elementEnd();
    __elementStart(40, "div", 75)(41, "button", 76);
    __listener("click", function DatabaseComponent_Case_3_Template_button_click_41_listener() {
      __restoreView(_r12);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.makeFilter.set(null));
    });
    __text(42, "All");
    __elementEnd();
    __repeaterCreate(43, DatabaseComponent_Case_3_For_44_Template, 2, 3, "button", 77, __repeaterTrackByIdentity);
    __elementEnd()();
    __elementStart(45, "div", 78);
    __repeaterCreate(46, DatabaseComponent_Case_3_For_47_Template, 28, 15, "article", 79, _forTrack0);
    __elementEnd()();
    __conditionalCreate(48, DatabaseComponent_Case_3_Conditional_48_Template, 8, 0, "div", 68);
    __elementEnd();
  }
  if (rf & 2) {
    let tmp_10_0;
    const ctx_r1 = __nextContext();
    __advance(12);
    __textInterpolate(ctx_r1.modelCount());
    __advance(5);
    __textInterpolate(ctx_r1.makes().length);
    __advance(5);
    __textInterpolate(ctx_r1.allCars().length);
    __advance(9);
    __repeater(ctx_r1.TIERS);
    __advance(6);
    __textInterpolate2(" ", ctx_r1.filteredModels().length, " model", ctx_r1.filteredModels().length === 1 ? "" : "s", " documented \u2014 click any to buy its report or run a benchmark. ");
    __advance(2);
    __property("ngModel", ctx_r1.query());
    __advance(2);
    __classProp("filter-chip--active", ctx_r1.makeFilter() === null);
    __advance(2);
    __repeater(ctx_r1.makes());
    __advance(3);
    __repeater(ctx_r1.filteredModels());
    __advance(2);
    __conditional((tmp_10_0 = ctx_r1.summary()) ? 48 : -1, tmp_10_0);
  }
}
const TIERS = [
  {
    id: "report",
    name: "Single Report",
    price: "499",
    priceNote: "per car",
    features: [
      "Full failure timeline to 200k km",
      "Year-by-year cost projection",
      "Atomic mechanical specs",
      "Market price vs. benchmark",
      "Deal rating & buyer leverage"
    ],
    cta: "Buy report"
  },
  {
    id: "benchmark",
    name: "Benchmark",
    price: "2,490",
    priceNote: "per comparison",
    features: [
      "Everything in Single Report",
      "Side-by-side comparison (up to 5 cars)",
      "Market positioning analysis",
      "TCO scenarios (annual km, fuel price)",
      "Longevity per K\u010D spent ranking",
      "Exportable PDF summary"
    ],
    cta: "Buy benchmark",
    highlight: true
  },
  {
    id: "full",
    name: "Full Access",
    price: "9,990",
    priceNote: "one-time \xB7 all cars",
    features: [
      "Unlimited single reports",
      "Unlimited benchmarks",
      "Full catalog: every car we track",
      "New additions included",
      "Priority support",
      "API access (coming soon)"
    ],
    cta: "Buy full access"
  }
];
function engineLabel(e) {
  return `${e.code} ${e.fuel}`;
}
const PAYMENT_METHODS = [
  { id: "card", label: "\u{1F4B3} Card" },
  { id: "bizum", label: "\u{1F4F1} Bizum" },
  { id: "bank", label: "\u{1F3E6} Bank transfer" }
];
const _DatabaseComponent = class _DatabaseComponent {
  constructor() {
    this.garage = inject(GarageService);
    this.loadResult = toSignal(injectLoad());
    this.fmt = fmt;
    this.fmtEngine = engineLabel;
    this.TIERS = TIERS;
    this.PAYMENT_METHODS = PAYMENT_METHODS;
    this.step = signal("browse", ...[]);
    this.selectedModel = signal(null, ...[]);
    this.selectedTier = signal(null, ...[]);
    this.email = signal("", ...[]);
    this.paymentMethod = signal("card", ...[]);
    this.query = signal("", ...[]);
    this.makeFilter = signal(null, ...[]);
    this.summary = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.summary) != null ? _b : null;
    }, ...[]);
    this.models = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.models) != null ? _b : [];
    }, ...[]);
    this.modelMakes = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.modelMakes) != null ? _b : [];
    }, ...[]);
    this.modelCount = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.modelCount) != null ? _b : this.models().length;
    }, ...[]);
    this.allCars = computed(() => {
      var _a, _b;
      return (_b = (_a = this.loadResult()) == null ? void 0 : _a.cars) != null ? _b : [];
    }, ...[]);
    this.makes = computed(() => {
      const fromModels = this.modelMakes();
      if (fromModels.length > 0)
        return fromModels;
      return Array.from(new Set(this.allCars().map((c) => c.make))).sort();
    }, ...[]);
    this.filteredModels = computed(() => {
      let list = this.models();
      const make = this.makeFilter();
      if (make)
        list = list.filter((m) => m.make === make);
      const q = this.query().trim().toLowerCase();
      if (q) {
        list = list.filter((m) => m.make.toLowerCase().includes(q) || m.model.toLowerCase().includes(q) || `${m.make} ${m.model}`.toLowerCase().includes(q));
      }
      return list;
    }, ...[]);
    this.selMake = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedModel()) == null ? void 0 : _a.make) != null ? _b : "";
    }, ...[]);
    this.selName = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedModel()) == null ? void 0 : _a.model) != null ? _b : "";
    }, ...[]);
    this.selGen = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedModel()) == null ? void 0 : _a.generation) != null ? _b : "";
    }, ...[]);
    this.selYears = computed(() => {
      const m = this.selectedModel();
      if (!m)
        return "";
      return m.year_end ? `${m.year_start}\u2013${m.year_end}` : `${m.year_start}\u2013present`;
    }, ...[]);
    this.selTierName = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedTier()) == null ? void 0 : _a.name) != null ? _b : "";
    }, ...[]);
    this.selTierNameLower = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedTier()) == null ? void 0 : _a.name.toLowerCase()) != null ? _b : "";
    }, ...[]);
    this.selTierPrice = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedTier()) == null ? void 0 : _a.price) != null ? _b : "";
    }, ...[]);
    this.selTierFeatures = computed(() => {
      var _a, _b;
      return (_b = (_a = this.selectedTier()) == null ? void 0 : _a.features) != null ? _b : [];
    }, ...[]);
  }
  startPurchase(model, tierId) {
    this.selectedModel.set(model);
    if (tierId) {
      const tier = TIERS.find((t) => t.id === tierId);
      if (tier)
        this.selectedTier.set(tier);
    }
    this.step.set("tier");
  }
  selectTier(tier) {
    this.selectedTier.set(tier);
    this.step.set("checkout");
  }
  submitOrder() {
    this.step.set("confirmation");
  }
  resetFlow() {
    this.selectedModel.set(null);
    this.selectedTier.set(null);
    this.step.set("browse");
    this.email.set("");
    this.paymentMethod.set("card");
  }
  buyWithoutModel(tier) {
    this.selectedModel.set(null);
    this.selectedTier.set(tier);
    this.step.set("checkout");
  }
};
_DatabaseComponent.\u0275fac = function DatabaseComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _DatabaseComponent)();
};
_DatabaseComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _DatabaseComponent, selectors: [["app-database"]], decls: 4, vars: 1, consts: [[1, "tier-select"], [1, "checkout"], [1, "purchase-confirmation"], [1, "database"], ["type", "button", 1, "tier-select__back", 3, "click"], [1, "tier-select__header"], [1, "tier-select__title"], [1, "tier-select__car"], [1, "tier-select__desc"], [1, "tier-select__grid"], [1, "tier-card", 3, "tier-card--highlight"], [1, "tier-select__guarantee"], [1, "tier-select__guarantee-icon"], [1, "tier-card"], [1, "tier-card__badge"], [1, "tier-card__name"], [1, "tier-card__price"], [1, "tier-card__amount"], [1, "tier-card__currency"], [1, "tier-card__note"], [1, "tier-card__features"], [1, "tier-card__feature"], ["type", "button", 1, "tier-card__cta", 3, "click"], ["type", "button", 1, "checkout__back", 3, "click"], [1, "checkout__grid"], [1, "checkout__form"], [1, "checkout__title"], [1, "checkout__product"], [1, "checkout__product-name"], [1, "checkout__product-price"], [1, "checkout__field"], [1, "checkout__label"], ["placeholder", "you@example.com", "type", "email", 1, "checkout__input", 3, "ngModelChange", "ngModel"], [1, "checkout__methods"], ["type", "button", 1, "checkout__method", 3, "checkout__method--active"], ["type", "button", 1, "checkout__submit", 3, "click"], [1, "checkout__secure"], [1, "checkout__summary"], [1, "checkout__summary-title"], [1, "checkout__summary-product"], [1, "checkout__summary-name"], [1, "checkout__summary-desc"], [1, "checkout__summary-features"], [1, "checkout__summary-feature"], [1, "checkout__summary-total"], [1, "checkout__summary-amount"], ["type", "button", 1, "checkout__method", 3, "click"], ["placeholder", "4242 4242 4242 4242", "type", "text", 1, "checkout__input"], [1, "checkout__row"], ["placeholder", "MM/YY", "type", "text", 1, "checkout__input"], ["placeholder", "123", "type", "text", 1, "checkout__input"], [1, "checkout__summary-check"], [1, "purchase-confirmation__icon"], [1, "purchase-confirmation__title"], [1, "purchase-confirmation__desc"], [1, "purchase-confirmation__details"], [1, "purchase-confirmation__row"], [1, "purchase-confirmation__note"], ["type", "button", 1, "btn-apply", 3, "click"], [1, "database__hero"], [1, "database__hero-text"], [1, "database__title"], [1, "database__title-dot"], [1, "database__lead"], [1, "database__hero-stats"], [1, "database__stat"], [1, "database__stat-value"], [1, "database__stat-label"], [1, "database__section"], [1, "database__section-title"], [1, "database__section-desc"], [1, "pricing-grid"], [1, "pricing-card", 3, "pricing-card--highlight"], [1, "db-filters"], ["placeholder", "Search make or model\u2026", "type", "text", 1, "db-filters__search", 3, "ngModelChange", "ngModel"], [1, "db-filters__makes"], ["type", "button", 1, "filter-chip", 3, "click"], ["type", "button", 1, "filter-chip", 3, "filter-chip--active"], [1, "db-catalog-grid"], [1, "db-catalog-card"], [1, "pricing-card"], [1, "pricing-card__badge"], [1, "pricing-card__name"], [1, "pricing-card__price"], [1, "pricing-card__amount"], [1, "pricing-card__currency"], [1, "pricing-card__note"], [1, "pricing-card__features"], [1, "pricing-card__feature"], ["type", "button", 1, "pricing-card__cta", 3, "click"], [1, "db-catalog-card__image"], [1, "db-catalog-card__main"], [1, "db-catalog-card__name"], [1, "db-catalog-card__specs"], [1, "db-catalog-card__meta"], [1, "tag", "tag--neutral"], [1, "tag", "tag--success"], [1, "db-catalog-card__specs", "db-catalog-card__specs--atomic"], [1, "db-catalog-card__issues"], [1, "db-catalog-card__issue-tag", 3, "title"], [1, "db-catalog-card__issue-more"], [1, "db-catalog-card__side"], [1, "db-catalog-card__actions"], ["type", "button", 1, "btn-buy", "btn-buy--sm", 3, "click"], ["type", "button", 1, "btn-buy", "btn-buy--sm", "btn-buy--secondary", 3, "click"], ["loading", "lazy", 3, "alt", "src"], [1, "db-catalog-card__price"], ["size", "md", 3, "score"], [1, "db-catalog-card__longevity-label"], [1, "database__deal-grid"], [1, "database__deal-card", 3, "href"], [1, "database__deal-header"], [1, "database__deal-title"], [1, "tag", "tag--snipe"], [1, "database__deal-meta"], ["size", "sm", 3, "score"], [1, "database__deal-longevity"], [1, "database__deal-price"], [1, "database__deal-amount"], [1, "database__deal-discount"]], template: function DatabaseComponent_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, DatabaseComponent_Case_0_Template, 20, 1, "div", 0)(1, DatabaseComponent_Case_1_Template, 43, 14, "div", 1)(2, DatabaseComponent_Case_2_Template, 35, 11, "div", 2)(3, DatabaseComponent_Case_3_Template, 49, 9, "section", 3);
  }
  if (rf & 2) {
    let tmp_0_0;
    __conditional((tmp_0_0 = ctx.step()) === "tier" ? 0 : tmp_0_0 === "checkout" ? 1 : tmp_0_0 === "confirmation" ? 2 : 3);
  }
}, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ScoreRingComponent], encapsulation: 2 });
let DatabaseComponent = _DatabaseComponent;

export { DatabaseComponent as default };
//# sourceMappingURL=database.page-CYuDsKrl.mjs.map

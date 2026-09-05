import { i as inject, a as injectLoad, s as signal, c as computed, ɵ as __defineComponent, f as __conditionalCreate, j as __conditional, A as __elementStart, d as __text, B as __elementEnd, t as __getCurrentView, C as __listener, v as __restoreView, l as __nextContext, w as __resetView, k as __repeaterCreate, h as __advance, r as __textInterpolate, x as __textInterpolate1, D as __textInterpolate3, E as __textInterpolate4, F as __property, y as __styleProp, q as __textInterpolate2, p as __sanitizeUrl, m as __repeater, G as __element, z as __repeaterTrackByIdentity, H as __classProp } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { t as toSignal } from './rxjs-interop-CqB-yevg.mjs';
import { F as FormsModule, D as DefaultValueAccessor, N as NumberValueAccessor, a as NgControlStatus, b as NgModel, S as ScoreRingComponent } from './score-ring.component-M1LofQE0.mjs';
import { g as getAtomicProperties, a as getDealRating, h as haversineKm } from './filter-DMk7ik6e.mjs';
import { f as fmt, s as scoreColor, t as timeAgo, r as resolveCarImageUrl, n as nextUrgency, m as marketBadge } from './format-DYZ62BRQ.mjs';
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

function projectToTarget(car, annualKm = 15e3, targetKm = 2e5) {
  var _a, _b, _c, _d, _e, _f, _g;
  const current = car.mileage_km;
  const schedule = [];
  let total = 0;
  for (const f of car.common_failures) {
    const trigger = f.trigger_km;
    if (trigger <= current)
      continue;
    if (trigger > targetKm)
      continue;
    const yearsUntil = Math.round((trigger - current) / annualKm * 10) / 10;
    const yearNum = Math.ceil(yearsUntil);
    schedule.push({
      part: f.part,
      category: (_a = f.category) != null ? _a : "other",
      trigger_km: trigger,
      cost_czk: f.cost_czk,
      labor_hours: (_b = f.labor_hours) != null ? _b : null,
      difficulty: (_c = f.difficulty) != null ? _c : "shop",
      source_urls: (_d = f.source_urls) != null ? _d : [],
      cost_trend: (_e = f.cost_trend) != null ? _e : null,
      aftermarket_cost_czk: (_f = f.aftermarket_cost_czk) != null ? _f : null,
      used_cost_czk: (_g = f.used_cost_czk) != null ? _g : null,
      in_years: yearsUntil,
      year: yearNum
    });
    total += f.cost_czk;
  }
  const totalYears = Math.max(1, Math.ceil(Math.max(0, targetKm - current) / annualKm));
  const byYearMap = {};
  for (let y = 1; y <= totalYears; y++) {
    byYearMap[y] = { year: y, items: [], year_total_czk: 0 };
  }
  for (const s of schedule) {
    if (!byYearMap[s.year]) {
      byYearMap[s.year] = { year: s.year, items: [], year_total_czk: 0 };
    }
    byYearMap[s.year].items.push(s);
    byYearMap[s.year].year_total_czk += s.cost_czk;
  }
  const byYear = Object.keys(byYearMap).map(Number).sort((a, b) => a - b).map((k) => byYearMap[k]);
  return {
    annual_km: annualKm,
    target_km: targetKm,
    current_km: current,
    km_remaining: Math.max(0, targetKm - current),
    years_to_target: Math.round(Math.max(0, targetKm - current) / annualKm * 10) / 10,
    total_remaining_czk: total,
    schedule,
    by_year: byYear
  };
}
function similarCars(cars, id, limit = 4) {
  var _a, _b, _c, _d;
  const origin = cars.find((c) => c.id === id);
  if (!origin)
    return [];
  const originAtomic = getAtomicProperties(origin);
  const scored = [];
  for (const c of cars) {
    if (c.id === id)
      continue;
    const cAtomic = getAtomicProperties(c);
    const costDiff = Math.abs(((_a = c.avg_annual_repair_czk) != null ? _a : 0) - ((_b = origin.avg_annual_repair_czk) != null ? _b : 0));
    const longDiff = Math.abs(((_c = c.longevity_score) != null ? _c : 0) - ((_d = origin.longevity_score) != null ? _d : 0));
    const transMatch = c.transmission === origin.transmission ? 0 : 15;
    const fuelMatch = c.fuel === origin.fuel ? 0 : 10;
    const chainMatch = cAtomic.is_chain === originAtomic.is_chain ? 0 : 10;
    const priceRatio = origin.price_czk > 0 ? Math.abs(c.price_czk - origin.price_czk) / origin.price_czk : 1;
    const pricePenalty = Math.round(Math.min(50, priceRatio * 40));
    let distancePenalty = 0;
    if (origin.lat != null && origin.lng != null && c.lat != null && c.lng != null) {
      const distKm = haversineKm(origin.lat, origin.lng, c.lat, c.lng);
      distancePenalty = Math.round(Math.min(20, distKm / 10));
    }
    const score = Math.round(costDiff / 500 + longDiff * 1.2 + transMatch + fuelMatch + chainMatch + pricePenalty + distancePenalty);
    const matchPct = Math.max(50, Math.min(99, Math.round(100 - score / 2)));
    scored.push({
      car: c,
      score,
      match_pct: matchPct,
      price_diff: c.price_czk - origin.price_czk,
      longevity_diff: c.longevity_score - origin.longevity_score,
      breakdown: {
        cost_diff: Math.round(costDiff / 500),
        longevity: Math.round(longDiff * 1.2),
        transmission: transMatch,
        fuel: fuelMatch,
        timing_chain: chainMatch,
        price_tier: pricePenalty
      }
    });
  }
  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, limit);
}
const _forTrack0 = ($index, $item) => $item.part;
const _forTrack1 = ($index, $item) => $item.car.id;
const _forTrack2 = ($index, $item) => $item.year;
const _forTrack3 = ($index, $item) => $item.part + $item.year;
const _forTrack4 = ($index, $item) => $item.id;
function CarDetailComponent_Conditional_0_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "img", 6);
  }
  if (rf & 2) {
    const c_r2 = __nextContext();
    const ctx_r2 = __nextContext();
    __property("alt", c_r2.make + " " + c_r2.model)("src", ctx_r2.imgs()[ctx_r2.activeImg()], __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 7);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const c_r2 = __nextContext();
    __advance();
    __textInterpolate2("", c_r2.make[0], "", c_r2.model[0]);
  }
}
function CarDetailComponent_Conditional_0_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "button", 57);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_17_For_2_Template_button_click_0_listener() {
      const \u0275$index_36_r5 = __restoreView(_r4).$index;
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.activeImg.set(\u0275$index_36_r5));
    });
    __element(1, "img", 58);
    __elementEnd();
  }
  if (rf & 2) {
    const src_r6 = ctx.$implicit;
    const \u0275$index_36_r5 = ctx.$index;
    const ctx_r2 = __nextContext(3);
    __classProp("detail-media__thumb--active", ctx_r2.activeImg() === \u0275$index_36_r5);
    __advance();
    __property("src", src_r6, __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 9);
    __repeaterCreate(1, CarDetailComponent_Conditional_0_Conditional_17_For_2_Template, 2, 3, "button", 56, __repeaterTrackByIdentity);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(2);
    __advance();
    __repeater(ctx_r2.imgs());
  }
}
function CarDetailComponent_Conditional_0_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    __text(0);
  }
  if (rf & 2) {
    const c_r2 = __nextContext();
    __textInterpolate1(" \xB7 ", c_r2.location_name, " ");
  }
}
function CarDetailComponent_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 15);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const u_r7 = ctx;
    const ctx_r2 = __nextContext(2);
    __property("ngClass", u_r7.cls);
    __advance();
    __textInterpolate2("Next: ", u_r7.part, " @ ", ctx_r2.fmt(u_r7.trigger_km));
  }
}
function CarDetailComponent_Conditional_0_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 17);
    __text(1, "\u2605 TIMELESS");
    __elementEnd();
  }
}
function CarDetailComponent_Conditional_0_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 18);
    __text(1, "\u25CF fresh");
    __elementEnd();
  }
}
function CarDetailComponent_Conditional_0_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 30);
    __text(1, "Open source \u2197");
    __elementEnd();
  }
  if (rf & 2) {
    const c_r2 = __nextContext();
    __property("href", c_r2.source_url, __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "li");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const m_r8 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance();
    __textInterpolate2("\xB7 ", ctx_r2.Math.abs(m_r8.price_vs_market_pct), "% ", m_r8.price_vs_market_pct < 0 ? "below" : "above", " market");
  }
}
function CarDetailComponent_Conditional_0_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "li");
    __text(1, "\xB7 Market data unavailable");
    __elementEnd();
  }
}
function CarDetailComponent_Conditional_0_Conditional_145_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 45);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const p_r9 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance();
    __textInterpolate2(" ", ctx_r2.fmt(p_r9.total_remaining_czk), " K\u010D remaining \xB7 ", p_r9.years_to_target, " yrs ");
  }
}
function CarDetailComponent_Conditional_0_Conditional_146_For_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "li", 62)(1, "span", 63);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 64);
    __text(4);
    __elementEnd()();
  }
  if (rf & 2) {
    const it_r10 = ctx.$implicit;
    const ctx_r2 = __nextContext(4);
    __advance(2);
    __textInterpolate(it_r10.part);
    __advance(2);
    __textInterpolate1("", ctx_r2.fmt(it_r10.cost_czk), " K\u010D");
  }
}
function CarDetailComponent_Conditional_0_Conditional_146_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 59)(1, "div", 60);
    __text(2);
    __elementEnd();
    __elementStart(3, "ul", 61);
    __repeaterCreate(4, CarDetailComponent_Conditional_0_Conditional_146_For_2_For_5_Template, 5, 2, "li", 62, _forTrack3);
    __elementEnd()();
  }
  if (rf & 2) {
    const yr_r11 = ctx.$implicit;
    const ctx_r2 = __nextContext(3);
    __property("ngClass", ctx_r2.yearClass(yr_r11.year_total_czk));
    __advance(2);
    __textInterpolate2("Year ", yr_r11.year, " \xB7 ", ctx_r2.fmt(yr_r11.year_total_czk), " K\u010D");
    __advance(2);
    __repeater(yr_r11.items);
  }
}
function CarDetailComponent_Conditional_0_Conditional_146_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 46);
    __repeaterCreate(1, CarDetailComponent_Conditional_0_Conditional_146_For_2_Template, 6, 3, "div", 59, _forTrack2);
    __elementEnd();
  }
  if (rf & 2) {
    __advance();
    __repeater(ctx.by_year);
  }
}
function CarDetailComponent_Conditional_0_For_170_Template(rf, ctx) {
  var _a, _b, _c;
  if (rf & 1) {
    __elementStart(0, "tr")(1, "td", 65);
    __text(2);
    __elementEnd();
    __elementStart(3, "td", 66);
    __text(4);
    __elementEnd();
    __elementStart(5, "td", 67);
    __text(6);
    __elementEnd();
    __elementStart(7, "td", 68);
    __text(8);
    __elementEnd();
    __elementStart(9, "td", 69);
    __text(10);
    __elementEnd();
    __elementStart(11, "td")(12, "span", 70);
    __text(13);
    __elementEnd()();
    __elementStart(14, "td", 66);
    __text(15);
    __elementEnd()();
  }
  if (rf & 2) {
    const f_r12 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __advance(2);
    __textInterpolate(f_r12.part);
    __advance(2);
    __textInterpolate(f_r12.category);
    __advance(2);
    __textInterpolate1("", ctx_r2.fmt(f_r12.trigger_km), " km");
    __advance(2);
    __textInterpolate1("", ctx_r2.fmt(f_r12.cost_czk), " K\u010D");
    __advance(2);
    __textInterpolate1("", (_a = f_r12.labor_hours) != null ? _a : "\u2014", " h");
    __advance(3);
    __textInterpolate((_b = f_r12.difficulty) != null ? _b : "shop");
    __advance(2);
    __textInterpolate((_c = f_r12.cost_trend) != null ? _c : "\u2014");
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 0)(1, "p");
    __text(2, "No shops found matching the selected filter.");
    __elementEnd();
    __elementStart(3, "p", 75);
    __text(4, 'Try selecting "All" or toggling off the make specialist filter.');
    __elementEnd()();
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 80);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const c_r2 = __nextContext(4);
    __advance();
    __textInterpolate1("\u2605 ", c_r2.make, " Specialist");
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 93);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext(2).$implicit;
    __advance();
    __textInterpolate1("(", s_r14.rating_count, ")");
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 84);
    __text(1);
    __conditionalCreate(2, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_11_Conditional_2_Template, 2, 1, "span", 93);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __advance();
    __textInterpolate1(" \u2605 ", s_r14.rating.toFixed(1), " ");
    __advance();
    __conditional(s_r14.rating_count ? 2 : -1);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 18);
    __text(1, "\u25CF Open now");
    __elementEnd();
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 70);
    __text(1, "Closed");
    __elementEnd();
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __advance();
    __textInterpolate1("\xB7 ", s_r14._distance_km.toFixed(1), " km away");
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 86)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __advance(2);
    __textInterpolate1("\u{1F4CD} ", s_r14.address);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 87);
    __text(1);
    __elementStart(2, "span", 94);
    __text(3);
    __elementEnd()();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __advance();
    __textInterpolate2(' "', s_r14.reviews[0].text.slice(0, 140), "", s_r14.reviews[0].text.length > 140 ? "\u2026" : "", '" ');
    __advance(2);
    __textInterpolate2("\u2014 ", s_r14.reviews[0].author_name, " (", s_r14.reviews[0].relative_time_description, ")");
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 95);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const srv_r15 = ctx.$implicit;
    __advance();
    __textInterpolate(srv_r15);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 88);
    __repeaterCreate(1, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_18_For_2_Template, 2, 1, "span", 95, __repeaterTrackByIdentity);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __advance();
    __repeater(s_r14.services.slice(0, 3));
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 90);
    __text(1, "\u{1F4DE} Call");
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    const ctx_r2 = __nextContext(4);
    __property("href", ctx_r2.phoneHref(s_r14.phone), __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 91);
    __text(1, "Website \u2197");
    __elementEnd();
  }
  if (rf & 2) {
    const s_r14 = __nextContext().$implicit;
    __property("href", s_r14.website, __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "article", 76)(1, "div", 77);
    __element(2, "img", 78);
    __elementStart(3, "div", 79)(4, "span", 70);
    __text(5);
    __elementEnd();
    __conditionalCreate(6, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_6_Template, 2, 1, "span", 80);
    __elementEnd()();
    __elementStart(7, "div", 81)(8, "div", 82)(9, "h4", 83);
    __text(10);
    __elementEnd();
    __conditionalCreate(11, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_11_Template, 3, 2, "span", 84);
    __elementEnd();
    __elementStart(12, "div", 85);
    __conditionalCreate(13, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_13_Template, 2, 0, "span", 18);
    __conditionalCreate(14, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_14_Template, 2, 0, "span", 70);
    __conditionalCreate(15, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_15_Template, 2, 1, "span");
    __elementEnd();
    __conditionalCreate(16, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_16_Template, 3, 1, "div", 86);
    __conditionalCreate(17, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_17_Template, 4, 4, "div", 87);
    __conditionalCreate(18, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_18_Template, 3, 0, "div", 88);
    __elementStart(19, "div", 89);
    __conditionalCreate(20, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_20_Template, 2, 1, "a", 90);
    __conditionalCreate(21, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Conditional_21_Template, 2, 1, "a", 91);
    __elementStart(22, "a", 92);
    __text(23, "Directions \u2197");
    __elementEnd()()()();
  }
  if (rf & 2) {
    const s_r14 = ctx.$implicit;
    const ctx_r2 = __nextContext(4);
    __advance(2);
    __property("alt", s_r14.name)("src", ctx_r2.shopPhoto(s_r14), __sanitizeUrl);
    __advance(3);
    __textInterpolate(ctx_r2.shopTypeLabel(s_r14.type));
    __advance();
    __conditional(ctx_r2.isBrandSpecialist(s_r14) ? 6 : -1);
    __advance(4);
    __textInterpolate(s_r14.name);
    __advance();
    __conditional(s_r14.rating != null ? 11 : -1);
    __advance(2);
    __conditional(s_r14.open_now === true ? 13 : -1);
    __advance();
    __conditional(s_r14.open_now === false ? 14 : -1);
    __advance();
    __conditional(s_r14._distance_km < ctx_r2.posInf ? 15 : -1);
    __advance();
    __conditional(s_r14.address ? 16 : -1);
    __advance();
    __conditional((s_r14.reviews == null ? null : s_r14.reviews.length) ? 17 : -1);
    __advance();
    __conditional((s_r14.services == null ? null : s_r14.services.length) ? 18 : -1);
    __advance(2);
    __conditional(s_r14.phone ? 20 : -1);
    __advance();
    __conditional(s_r14.website ? 21 : -1);
    __advance();
    __property("href", s_r14.directions_url || s_r14.maps_url || "#", __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 74);
    __repeaterCreate(1, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_For_2_Template, 24, 15, "article", 76, _forTrack4);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance();
    __repeater(ctx_r2.filteredShops());
  }
}
function CarDetailComponent_Conditional_0_Conditional_171_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = __getCurrentView();
    __elementStart(0, "section", 47)(1, "h3", 37);
    __text(2, "Nearby Repair & Dealer Intelligence");
    __elementEnd();
    __elementStart(3, "p", 71);
    __text(4, "Google Places network within 30 km with verified reviews, live hours, and 1-click navigation.");
    __elementEnd();
    __elementStart(5, "div", 72)(6, "button", 73);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_171_Template_button_click_6_listener() {
      __restoreView(_r13);
      const ctx_r2 = __nextContext(2);
      ctx_r2.setShopType("all");
      return __resetView(ctx_r2.brandOnly.set(false));
    });
    __text(7);
    __elementEnd();
    __elementStart(8, "button", 73);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_171_Template_button_click_8_listener() {
      __restoreView(_r13);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.toggleBrandOnly());
    });
    __text(9);
    __elementEnd();
    __elementStart(10, "button", 73);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_171_Template_button_click_10_listener() {
      __restoreView(_r13);
      const ctx_r2 = __nextContext(2);
      ctx_r2.setShopType("repair");
      return __resetView(ctx_r2.brandOnly.set(false));
    });
    __text(11, "Mechanics & Diagnostics");
    __elementEnd();
    __elementStart(12, "button", 73);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_171_Template_button_click_12_listener() {
      __restoreView(_r13);
      const ctx_r2 = __nextContext(2);
      ctx_r2.setShopType("dealer");
      return __resetView(ctx_r2.brandOnly.set(false));
    });
    __text(13, "Certified Dealers");
    __elementEnd();
    __elementStart(14, "button", 73);
    __listener("click", function CarDetailComponent_Conditional_0_Conditional_171_Template_button_click_14_listener() {
      __restoreView(_r13);
      const ctx_r2 = __nextContext(2);
      ctx_r2.setShopType("parts");
      return __resetView(ctx_r2.brandOnly.set(false));
    });
    __text(15, "Auto Parts & Supplies");
    __elementEnd()();
    __conditionalCreate(16, CarDetailComponent_Conditional_0_Conditional_171_Conditional_16_Template, 5, 0, "div", 0)(17, CarDetailComponent_Conditional_0_Conditional_171_Conditional_17_Template, 3, 0, "div", 74);
    __elementEnd();
  }
  if (rf & 2) {
    const c_r2 = __nextContext();
    const ctx_r2 = __nextContext();
    __advance(6);
    __classProp("filter-chip--active", ctx_r2.shopType() === "all" && !ctx_r2.brandOnly());
    __advance();
    __textInterpolate1("All (", ctx_r2.shops().length, ")");
    __advance();
    __classProp("filter-chip--active", ctx_r2.brandOnly());
    __advance();
    __textInterpolate1("\u2605 ", c_r2.make, " Specialists");
    __advance();
    __classProp("filter-chip--active", ctx_r2.shopType() === "repair");
    __advance(2);
    __classProp("filter-chip--active", ctx_r2.shopType() === "dealer");
    __advance(2);
    __classProp("filter-chip--active", ctx_r2.shopType() === "parts");
    __advance(2);
    __conditional(ctx_r2.filteredShops().length === 0 ? 16 : 17);
  }
}
function CarDetailComponent_Conditional_0_For_177_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __element(0, "img", 97);
  }
  if (rf & 2) {
    __property("src", ctx, __sanitizeUrl);
  }
}
function CarDetailComponent_Conditional_0_For_177_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 98);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r16 = __nextContext().$implicit;
    __advance();
    __textInterpolate2("", s_r16.car.make[0], "", s_r16.car.model[0]);
  }
}
function CarDetailComponent_Conditional_0_For_177_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 51)(1, "div", 96);
    __conditionalCreate(2, CarDetailComponent_Conditional_0_For_177_Conditional_2_Template, 1, 1, "img", 97)(3, CarDetailComponent_Conditional_0_For_177_Conditional_3_Template, 2, 2, "div", 98);
    __elementStart(4, "span", 99);
    __element(5, "app-score-ring", 100);
    __elementEnd()();
    __elementStart(6, "div", 101)(7, "div", 102);
    __text(8);
    __elementEnd();
    __elementStart(9, "div", 103);
    __text(10);
    __elementEnd();
    __elementStart(11, "div", 104)(12, "span", 15);
    __text(13);
    __elementEnd();
    __elementStart(14, "span", 95);
    __text(15);
    __elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    const s_r16 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __property("href", "/cars/" + s_r16.car.id, __sanitizeUrl);
    __advance(2);
    __conditional((tmp_13_0 = ctx_r2.sImg(s_r16.car)) ? 2 : 3, tmp_13_0);
    __advance(3);
    __property("score", s_r16.car.longevity_score);
    __advance(3);
    __textInterpolate2("", s_r16.car.make, " ", s_r16.car.model);
    __advance(2);
    __textInterpolate3("", s_r16.car.year, " \xB7 ", ctx_r2.fmt(s_r16.car.mileage_km), " km \xB7 ", s_r16.match_pct, "% match");
    __advance(2);
    __property("ngClass", ctx_r2.similarBadge(s_r16.car));
    __advance();
    __textInterpolate(ctx_r2.similarLabel(s_r16.car));
    __advance(2);
    __textInterpolate2("", s_r16.price_diff > 0 ? "+" : "", "", ctx_r2.fmt(s_r16.price_diff));
  }
}
function CarDetailComponent_Conditional_0_Conditional_182_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 55)(1, "span", 105);
    __text(2, "\u2190");
    __elementEnd();
    __elementStart(3, "span", 106);
    __text(4);
    __elementEnd()();
  }
  if (rf & 2) {
    const prev_r17 = ctx;
    __property("href", "/cars/" + prev_r17.id, __sanitizeUrl);
    __advance(4);
    __textInterpolate2("", prev_r17.make, " ", prev_r17.model);
  }
}
function CarDetailComponent_Conditional_0_Conditional_183_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 55)(1, "span", 106);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 105);
    __text(4, "\u2192");
    __elementEnd()();
  }
  if (rf & 2) {
    const next_r18 = ctx;
    __property("href", "/cars/" + next_r18.id, __sanitizeUrl);
    __advance(2);
    __textInterpolate2("", next_r18.make, " ", next_r18.model);
  }
}
function CarDetailComponent_Conditional_0_Template(rf, ctx) {
  var _a, _b;
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "div", 1)(1, "a", 2);
    __text(2, "\u2190 Feed");
    __elementEnd();
    __elementStart(3, "span");
    __text(4, "/");
    __elementEnd();
    __elementStart(5, "span");
    __text(6);
    __elementEnd();
    __elementStart(7, "span");
    __text(8, "/");
    __elementEnd();
    __elementStart(9, "span", 3);
    __text(10);
    __elementEnd()();
    __elementStart(11, "div", 4)(12, "div", 5);
    __conditionalCreate(13, CarDetailComponent_Conditional_0_Conditional_13_Template, 1, 2, "img", 6)(14, CarDetailComponent_Conditional_0_Conditional_14_Template, 2, 2, "div", 7);
    __elementStart(15, "span", 8);
    __text(16);
    __elementEnd()();
    __conditionalCreate(17, CarDetailComponent_Conditional_0_Conditional_17_Template, 3, 0, "div", 9);
    __elementEnd();
    __elementStart(18, "div", 10)(19, "div", 11)(20, "div")(21, "h1", 12);
    __text(22);
    __elementEnd();
    __elementStart(23, "p", 13);
    __text(24);
    __conditionalCreate(25, CarDetailComponent_Conditional_0_Conditional_25_Template, 1, 1);
    __elementEnd();
    __elementStart(26, "div", 14)(27, "span", 15);
    __text(28);
    __elementEnd();
    __elementStart(29, "span", 16);
    __text(30);
    __elementEnd();
    __conditionalCreate(31, CarDetailComponent_Conditional_0_Conditional_31_Template, 2, 3, "span", 15);
    __conditionalCreate(32, CarDetailComponent_Conditional_0_Conditional_32_Template, 2, 0, "span", 17);
    __conditionalCreate(33, CarDetailComponent_Conditional_0_Conditional_33_Template, 2, 0, "span", 18);
    __elementEnd();
    __elementStart(34, "p", 19);
    __text(35);
    __elementEnd()();
    __elementStart(36, "div", 20)(37, "div", 21)(38, "div", 22);
    __text(39, "Price");
    __elementEnd();
    __elementStart(40, "div", 23);
    __text(41);
    __elementEnd()();
    __elementStart(42, "div", 21)(43, "div", 22);
    __text(44, "Longevity");
    __elementEnd();
    __elementStart(45, "div", 23);
    __text(46);
    __elementEnd()();
    __elementStart(47, "div", 21)(48, "div", 22);
    __text(49, "Repair/yr");
    __elementEnd();
    __elementStart(50, "div", 23);
    __text(51);
    __elementEnd()();
    __elementStart(52, "div", 21)(53, "div", 22);
    __text(54, "TCO to 200k");
    __elementEnd();
    __elementStart(55, "div", 23);
    __text(56);
    __elementEnd()();
    __elementStart(57, "div", 21)(58, "div", 22);
    __text(59, "Market avg");
    __elementEnd();
    __elementStart(60, "div", 23);
    __text(61);
    __elementEnd()();
    __elementStart(62, "div", 21)(63, "div", 22);
    __text(64, "Listings");
    __elementEnd();
    __elementStart(65, "div", 23);
    __text(66);
    __elementEnd()()();
    __elementStart(67, "div", 24)(68, "div", 25)(69, "div", 26)(70, "div", 27);
    __text(71, "Source");
    __elementEnd();
    __elementStart(72, "p", 28);
    __text(73);
    __elementEnd();
    __elementStart(74, "p", 29);
    __text(75);
    __elementEnd();
    __conditionalCreate(76, CarDetailComponent_Conditional_0_Conditional_76_Template, 2, 1, "a", 30);
    __elementEnd();
    __elementStart(77, "div", 31)(78, "div", 27);
    __text(79, "Buyer leverage");
    __elementEnd();
    __elementStart(80, "ul", 32);
    __conditionalCreate(81, CarDetailComponent_Conditional_0_Conditional_81_Template, 2, 2, "li")(82, CarDetailComponent_Conditional_0_Conditional_82_Template, 2, 0, "li");
    __elementStart(83, "li");
    __text(84);
    __elementEnd();
    __elementStart(85, "li");
    __text(86);
    __elementEnd();
    __elementStart(87, "li");
    __text(88);
    __elementEnd()();
    __elementStart(89, "button", 33);
    __listener("click", function CarDetailComponent_Conditional_0_Template_button_click_89_listener() {
      const c_r2 = __restoreView(_r1);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.garage.toggle(c_r2.id));
    });
    __text(90);
    __elementEnd();
    __elementStart(91, "a", 34);
    __text(92, "Buy full report \xB7 499 K\u010D");
    __elementEnd()()()()();
    __elementStart(93, "div", 35)(94, "div", 36)(95, "h3", 37);
    __text(96, "Atomic specs");
    __elementEnd();
    __elementStart(97, "div", 38)(98, "div", 39)(99, "span", 40);
    __text(100, "Engine");
    __elementEnd();
    __elementStart(101, "span", 41);
    __text(102);
    __elementEnd()();
    __elementStart(103, "div", 39)(104, "span", 40);
    __text(105, "Valvetrain");
    __elementEnd();
    __elementStart(106, "span", 41);
    __text(107);
    __elementEnd()();
    __elementStart(108, "div", 39)(109, "span", 40);
    __text(110, "Induction");
    __elementEnd();
    __elementStart(111, "span", 41);
    __text(112);
    __elementEnd()();
    __elementStart(113, "div", 39)(114, "span", 40);
    __text(115, "Drivetrain");
    __elementEnd();
    __elementStart(116, "span", 41);
    __text(117);
    __elementEnd()();
    __elementStart(118, "div", 39)(119, "span", 40);
    __text(120, "Transmission");
    __elementEnd();
    __elementStart(121, "span", 41);
    __text(122);
    __elementEnd()();
    __elementStart(123, "div", 39)(124, "span", 40);
    __text(125, "DIY score");
    __elementEnd();
    __elementStart(126, "span", 41);
    __text(127);
    __elementEnd()();
    __elementStart(128, "div", 39)(129, "span", 40);
    __text(130, "Simplicity");
    __elementEnd();
    __elementStart(131, "span", 41);
    __text(132);
    __elementEnd()();
    __elementStart(133, "div", 39)(134, "span", 40);
    __text(135, "Fewest parts");
    __elementEnd();
    __elementStart(136, "span", 41);
    __text(137);
    __elementEnd()()()();
    __elementStart(138, "div", 36)(139, "h3", 37);
    __text(140, "Cost projection to 200,000 km");
    __elementEnd();
    __elementStart(141, "div", 42)(142, "label", 43);
    __text(143, "Annual km");
    __elementEnd();
    __elementStart(144, "input", 44);
    __listener("ngModelChange", function CarDetailComponent_Conditional_0_Template_input_ngModelChange_144_listener($event) {
      __restoreView(_r1);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.onAnnualKm($event));
    });
    __elementEnd();
    __conditionalCreate(145, CarDetailComponent_Conditional_0_Conditional_145_Template, 2, 2, "span", 45);
    __elementEnd();
    __conditionalCreate(146, CarDetailComponent_Conditional_0_Conditional_146_Template, 3, 0, "div", 46);
    __elementEnd()()();
    __elementStart(147, "section", 47)(148, "h3", 37);
    __text(149, "Common failures");
    __elementEnd();
    __elementStart(150, "div", 48)(151, "table", 49)(152, "thead")(153, "tr")(154, "th");
    __text(155, "Part");
    __elementEnd();
    __elementStart(156, "th");
    __text(157, "Category");
    __elementEnd();
    __elementStart(158, "th");
    __text(159, "Trigger");
    __elementEnd();
    __elementStart(160, "th");
    __text(161, "Cost");
    __elementEnd();
    __elementStart(162, "th");
    __text(163, "Labor");
    __elementEnd();
    __elementStart(164, "th");
    __text(165, "Difficulty");
    __elementEnd();
    __elementStart(166, "th");
    __text(167, "Trend");
    __elementEnd()()();
    __elementStart(168, "tbody");
    __repeaterCreate(169, CarDetailComponent_Conditional_0_For_170_Template, 16, 7, "tr", null, _forTrack0);
    __elementEnd()()()();
    __conditionalCreate(171, CarDetailComponent_Conditional_0_Conditional_171_Template, 18, 13, "section", 47);
    __elementStart(172, "section", 47)(173, "h3", 37);
    __text(174, "Similar cars");
    __elementEnd();
    __elementStart(175, "div", 50);
    __repeaterCreate(176, CarDetailComponent_Conditional_0_For_177_Template, 16, 12, "a", 51, _forTrack1);
    __elementEnd()();
    __elementStart(178, "section", 52)(179, "h3", 53);
    __text(180, "Keep browsing");
    __elementEnd();
    __elementStart(181, "div", 54);
    __conditionalCreate(182, CarDetailComponent_Conditional_0_Conditional_182_Template, 5, 3, "a", 55);
    __conditionalCreate(183, CarDetailComponent_Conditional_0_Conditional_183_Template, 5, 3, "a", 55);
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_28_0;
    let tmp_43_0;
    let tmp_44_0;
    let tmp_48_0;
    let tmp_49_0;
    const c_r2 = ctx;
    const ctx_r2 = __nextContext();
    __advance(6);
    __textInterpolate(c_r2.make);
    __advance(4);
    __textInterpolate(c_r2.model);
    __advance(3);
    __conditional(ctx_r2.imgs().length > 0 ? 13 : 14);
    __advance(3);
    __textInterpolate1("\u2665 ", c_r2.longevity_score);
    __advance();
    __conditional(ctx_r2.imgs().length > 1 ? 17 : -1);
    __advance(5);
    __textInterpolate3("", c_r2.make, " ", c_r2.model, " ", (_a = c_r2.trim) != null ? _a : "");
    __advance(2);
    __textInterpolate4(" ", c_r2.year, " \xB7 ", ctx_r2.fmt(c_r2.mileage_km), " km \xB7 ", c_r2.fuel, " \xB7 ", c_r2.transmission, " ");
    __advance();
    __conditional(c_r2.location_name ? 25 : -1);
    __advance(2);
    __property("ngClass", ctx_r2.dealBadge());
    __advance();
    __textInterpolate(ctx_r2.dealLabel());
    __advance();
    __property("ngClass", ctx_r2.marketBadgeCls());
    __advance();
    __textInterpolate(ctx_r2.marketBadgeLabel());
    __advance();
    __conditional((tmp_14_0 = ctx_r2.urgency()) ? 31 : -1, tmp_14_0);
    __advance();
    __conditional(c_r2.timeless ? 32 : -1);
    __advance();
    __conditional(c_r2.freshness_status === "fresh" ? 33 : -1);
    __advance(2);
    __textInterpolate(ctx_r2.dealSummary());
    __advance(6);
    __textInterpolate1("", ctx_r2.fmt(c_r2.price_czk), " K\u010D");
    __advance(4);
    __styleProp("color", ctx_r2.scoreColor(c_r2.longevity_score));
    __advance();
    __textInterpolate1("", c_r2.longevity_score, "/100");
    __advance(5);
    __textInterpolate1("", ctx_r2.fmt(c_r2.avg_annual_repair_czk), " K\u010D");
    __advance(5);
    __textInterpolate1("", ctx_r2.fmt(ctx_r2.tco()), " K\u010D");
    __advance(5);
    __textInterpolate(c_r2.market ? ctx_r2.fmt(c_r2.market.avg_price_czk) + " K\u010D" : "\u2014");
    __advance(5);
    __textInterpolate(c_r2.market ? c_r2.market.total_listings : "\u2014");
    __advance(7);
    __textInterpolate((_b = c_r2.source_name) != null ? _b : "Curated listing");
    __advance(2);
    __textInterpolate1("Seen ", ctx_r2.timeAgo(c_r2.last_seen_at));
    __advance();
    __conditional(c_r2.source_url ? 76 : -1);
    __advance(5);
    __conditional((tmp_28_0 = c_r2.market) ? 81 : 82, tmp_28_0);
    __advance(3);
    __textInterpolate2("\xB7 ", ctx_r2.atomic().timing, " \xB7 ", ctx_r2.atomic().induction);
    __advance(2);
    __textInterpolate2("\xB7 DIY accessibility ", ctx_r2.atomic().diy_score, "/10 \xB7 simplicity ", ctx_r2.atomic().simplicity_score, "/10");
    __advance(2);
    __textInterpolate2("\xB7 ", c_r2.common_failures.length, " common failure", c_r2.common_failures.length === 1 ? "" : "s", " documented");
    __advance(2);
    __textInterpolate1(" ", ctx_r2.isSaved() ? "\u2605 Saved" : "\u2606 Save pick", " ");
    __advance();
    __property("href", "/database?buy=" + c_r2.id, __sanitizeUrl);
    __advance(11);
    __textInterpolate(ctx_r2.atomic().engine);
    __advance(5);
    __textInterpolate(ctx_r2.atomic().timing);
    __advance(5);
    __textInterpolate(ctx_r2.atomic().induction);
    __advance(5);
    __textInterpolate(ctx_r2.atomic().drivetrain);
    __advance(5);
    __textInterpolate(ctx_r2.atomic().transmission);
    __advance(5);
    __textInterpolate1("", ctx_r2.atomic().diy_score, "/10");
    __advance(5);
    __textInterpolate1("", ctx_r2.atomic().simplicity_score, "/10");
    __advance(5);
    __textInterpolate(ctx_r2.atomic().is_fewest_parts ? "Yes" : "No");
    __advance(7);
    __property("ngModel", ctx_r2.annualKm());
    __advance();
    __conditional((tmp_43_0 = ctx_r2.proj()) ? 145 : -1, tmp_43_0);
    __advance();
    __conditional((tmp_44_0 = ctx_r2.proj()) ? 146 : -1, tmp_44_0);
    __advance(23);
    __repeater(c_r2.common_failures);
    __advance(2);
    __conditional(c_r2.lat != null && c_r2.lng != null ? 171 : -1);
    __advance(5);
    __repeater(ctx_r2.similar());
    __advance(6);
    __conditional((tmp_48_0 = ctx_r2.related().prev) ? 182 : -1, tmp_48_0);
    __advance();
    __conditional((tmp_49_0 = ctx_r2.related().next) ? 183 : -1, tmp_49_0);
  }
}
function CarDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 0)(1, "div", 107);
    __text(2, "\u2205");
    __elementEnd();
    __elementStart(3, "p");
    __text(4, "Car not found.");
    __elementEnd();
    __elementStart(5, "a", 108);
    __text(6, "Back to feed");
    __elementEnd()();
  }
}
const _CarDetailComponent = class _CarDetailComponent {
  constructor() {
    this.garage = inject(GarageService);
    this.loadResult = toSignal(injectLoad());
    this.fmt = fmt;
    this.Math = Math;
    this.scoreColor = scoreColor;
    this.timeAgo = timeAgo;
    this.annualKm = signal(15e3, ...[]);
    this.activeImg = signal(0, ...[]);
    this.shopType = signal("all", ...[]);
    this.brandOnly = signal(false, ...[]);
    this.data = computed(() => {
      var _a;
      return (_a = this.loadResult()) != null ? _a : null;
    }, ...[]);
    this.car = computed(() => {
      var _a;
      return (_a = this.data()) == null ? void 0 : _a.car;
    }, ...[]);
    this.catalog = computed(() => {
      var _a, _b;
      return (_b = (_a = this.data()) == null ? void 0 : _a.catalog) != null ? _b : [];
    }, ...[]);
    this.shops = computed(() => {
      var _a, _b;
      return (_b = (_a = this.data()) == null ? void 0 : _a.shops) != null ? _b : [];
    }, ...[]);
    this.imgs = computed(() => {
      var _a;
      const c = this.car();
      if (!c)
        return [];
      const list = [];
      if ((_a = c.media) == null ? void 0 : _a.length) {
        for (const m of c.media) {
          if (m.status === "blocked")
            continue;
          list.push(m.media_url.startsWith("/assets/cars/") && m.media_url.endsWith(".jpg") ? m.media_url.replace(/\.jpg$/, ".svg") : m.media_url);
        }
      }
      if (list.length === 0) {
        const fallback = resolveCarImageUrl(c);
        if (fallback)
          list.push(fallback);
      }
      return list;
    }, ...[]);
    this.proj = computed(() => {
      const c = this.car();
      if (!c)
        return null;
      return projectToTarget(c, this.annualKm(), 2e5);
    }, ...[]);
    this.tco = computed(() => {
      var _a, _b;
      const c = this.car();
      if (!c)
        return 0;
      return c.price_czk + ((_b = (_a = this.proj()) == null ? void 0 : _a.total_remaining_czk) != null ? _b : 0);
    }, ...[]);
    this.similar = computed(() => {
      const c = this.car();
      if (!c)
        return [];
      return similarCars(this.catalog(), c.id, 4);
    }, ...[]);
    this.related = computed(() => {
      var _a, _b;
      const all = this.catalog();
      const c = this.car();
      if (!c)
        return { prev: null, next: null };
      const idx = all.findIndex((x) => x.id === c.id);
      if (idx < 0)
        return { prev: null, next: null };
      return { prev: (_a = all[idx - 1]) != null ? _a : null, next: (_b = all[idx + 1]) != null ? _b : null };
    }, ...[]);
    this.atomic = computed(() => getAtomicProperties(this.car()), ...[]);
    this.urgency = computed(() => {
      const c = this.car();
      if (!c)
        return null;
      return nextUrgency(c.mileage_km, c.common_failures);
    }, ...[]);
    this.filteredShops = computed(() => {
      const type = this.shopType();
      const brand = this.brandOnly();
      const c = this.car();
      let list = this.shops();
      if (type !== "all")
        list = list.filter((s) => s.type === type);
      if (brand && c)
        list = list.filter((s) => {
          var _a;
          return (_a = s.brand_specialties) == null ? void 0 : _a.some((b) => b.toLowerCase() === c.make.toLowerCase());
        });
      return list;
    }, ...[]);
    this.posInf = Infinity;
  }
  isSaved() {
    const c = this.car();
    return !!c && this.garage.has(c.id);
  }
  onAnnualKm(value) {
    const n = Number(value);
    this.annualKm.set(Number.isFinite(n) && n > 0 ? n : 15e3);
  }
  setShopType(t) {
    this.shopType.set(t);
  }
  /** Arrow functions break the Angular template parser — extract to a method. */
  toggleBrandOnly() {
    this.brandOnly.update((b) => !b);
  }
  yearClass(total) {
    if (total > 3e4)
      return "timeline__item--danger";
    if (total > 15e3)
      return "timeline__item--warning";
    return "timeline__item--success";
  }
  dealLabel() {
    return getDealRating(this.car()).label;
  }
  dealBadge() {
    return getDealRating(this.car()).badge_class;
  }
  dealSummary() {
    return getDealRating(this.car()).summary;
  }
  marketBadgeCls() {
    var _a, _b;
    return marketBadge((_b = (_a = this.car().market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0).cls;
  }
  marketBadgeLabel() {
    var _a, _b;
    return marketBadge((_b = (_a = this.car().market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0).label;
  }
  similarLabel(car) {
    return getDealRating(car).label;
  }
  similarBadge(car) {
    return getDealRating(car).badge_class;
  }
  sImg(car) {
    return resolveCarImageUrl(car);
  }
  shopTypeLabel(type) {
    return type === "dealer" ? "Dealer" : type === "parts" ? "Parts" : "Repair";
  }
  isBrandSpecialist(s) {
    var _a;
    const c = this.car();
    if (!c)
      return false;
    return !!((_a = s.brand_specialties) == null ? void 0 : _a.some((b) => b.toLowerCase() === c.make.toLowerCase()));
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
_CarDetailComponent.\u0275fac = function CarDetailComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CarDetailComponent)();
};
_CarDetailComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _CarDetailComponent, selectors: [["app-car-detail"]], decls: 2, vars: 1, consts: [[1, "empty-state"], [1, "detail-breadcrumb"], ["href", "/", 1, "detail-breadcrumb__link"], [1, "detail-breadcrumb__current"], [1, "detail-hero", "surface", "mb-6"], [1, "detail-hero__media"], [3, "alt", "src"], [1, "detail-hero__placeholder"], [1, "detail-hero__rank-badge"], [1, "detail-media__rail"], [1, "detail-grid"], [1, "detail-col", "detail-col--main"], [1, "detail__title"], [1, "detail__specs"], [1, "detail__badges"], [1, "tag", 3, "ngClass"], [1, "badge", 3, "ngClass"], [1, "tag", "tag--timeless"], [1, "tag", "tag--success"], [1, "detail__summary"], [1, "detail-stats"], [1, "detail-stat"], [1, "detail-stat__label"], [1, "detail-stat__value"], [1, "deal-action-panel"], [1, "deal-action-panel__grid"], [1, "deal-action-card"], [1, "deal-action-card__title", "mb-2"], [1, "deal-action-card__text"], [1, "deal-action-card__meta"], ["target", "_blank", "rel", "noreferrer", 1, "btn-source", "mt-3", 3, "href"], [1, "deal-action-card", "deal-action-card--leverage"], [1, "leverage-list"], ["type", "button", 1, "btn-apply", "mt-3", 3, "click"], [1, "btn-buy", "mt-2", 3, "href"], [1, "detail-col", "detail-col--side"], [1, "surface", "p-5"], [1, "chapter__title"], [1, "atomic-grid", "mt-4"], [1, "atomic-item"], [1, "atomic-item__label"], [1, "atomic-item__value"], [1, "projection-controls"], ["for", "annual-km", 1, "projection-controls__label"], ["id", "annual-km", "type", "number", "step", "1000", 1, "annual-km-input", 3, "ngModelChange", "ngModel"], [1, "projection-controls__summary"], [1, "timeline"], [1, "chapter"], [1, "db-table-container"], [1, "repair-table"], [1, "feed-grid"], [1, "feed-card", 3, "href"], [1, "detail-browse-nav"], [1, "chapter__title", "mb-3"], [1, "browse-jump-grid"], [1, "btn-browse-nav", 3, "href"], ["type", "button", 1, "detail-media__thumb", 3, "detail-media__thumb--active"], ["type", "button", 1, "detail-media__thumb", 3, "click"], ["alt", "", 3, "src"], [1, "timeline__item", 3, "ngClass"], [1, "timeline__year"], [1, "timeline__list"], [1, "timeline__list-item"], [1, "timeline__list-item-part"], [1, "timeline__list-item-cost"], [1, "repair-table__part"], [1, "repair-table__muted"], [1, "repair-table__trigger"], [1, "repair-table__cost"], [1, "repair-table__labor"], [1, "tag", "tag--neutral"], [1, "chapter__desc"], [1, "shop-filter-bar"], ["type", "button", 1, "filter-chip", 3, "click"], [1, "shop-grid"], [1, "empty-state__hint"], [1, "shop-card"], [1, "shop-card__media"], ["loading", "lazy", 3, "alt", "src"], [1, "shop-card__badge-bar"], [1, "tag", "tag--specialist"], [1, "shop-card__body"], [1, "shop-card__title-row"], [1, "shop-card__name"], [1, "shop-card__rating"], [1, "shop-card__meta"], [1, "shop-card__address"], [1, "shop-card__review"], [1, "shop-card__services"], [1, "shop-card__actions"], [1, "btn-shop", 3, "href"], ["target", "_blank", "rel", "noreferrer", 1, "btn-shop", 3, "href"], ["target", "_blank", "rel", "noreferrer", 1, "btn-shop", "btn-shop--primary", 3, "href"], [1, "shop-card__rating-count"], [1, "shop-card__review-author"], [1, "tag", "tag--sm", "tag--neutral"], [1, "feed-card__image"], ["alt", "", "loading", "lazy", 3, "src"], [1, "feed-card__img-placeholder"], [1, "feed-card__score-ring"], ["size", "sm", 3, "score"], [1, "feed-card__body"], [1, "similar-card__title"], [1, "feed-card__meta"], [1, "feed-card__tags", "mt-1"], [1, "btn-browse-nav__arrow"], [1, "btn-browse-nav__label"], [1, "empty-state__icon"], ["href", "/", 1, "btn-apply"]], template: function CarDetailComponent_Template(rf, ctx) {
  if (rf & 1) {
    __conditionalCreate(0, CarDetailComponent_Conditional_0_Template, 184, 55)(1, CarDetailComponent_Conditional_1_Template, 7, 0, "div", 0);
  }
  if (rf & 2) {
    let tmp_0_0;
    __conditional((tmp_0_0 = ctx.car()) ? 0 : 1, tmp_0_0);
  }
}, dependencies: [FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgModel, NgClass, ScoreRingComponent], encapsulation: 2 });
let CarDetailComponent = _CarDetailComponent;

export { CarDetailComponent as default };
//# sourceMappingURL=_id_.page-BnFP8k2w.mjs.map

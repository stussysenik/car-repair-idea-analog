import { ɵ as __defineComponent, b as __domElementStart, d as __text, e as __domElementEnd, k as __repeaterCreate, h as __advance, m as __repeater, r as __textInterpolate } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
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

const _forTrack0 = ($index, $item) => $item.q;
function FaqComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 4)(1, "h3", 7);
    __text(2);
    __domElementEnd();
    __domElementStart(3, "p", 8);
    __text(4);
    __domElementEnd()();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    __advance(2);
    __textInterpolate(f_r1.q);
    __advance(2);
    __textInterpolate(f_r1.a);
  }
}
const FAQS = [
  {
    q: "Where does the data come from?",
    a: "A curated inventory of Prague-area used-car listings, enriched with documented common failures for each vehicle. Sources and freshness are shown on every listing."
  },
  {
    q: "How is the longevity score calculated?",
    a: "It is a deterministic index (0\u2013100) over the powertrain family's reliability, the cost and frequency of common failures, and the engineering simplicity of the car. It is reproducible \u2014 the same car always yields the same score."
  },
  {
    q: "What does TCO mean?",
    a: "Total cost of ownership to 200,000 km: the purchase price plus the sum of all documented common failures expected before that mileage. The projection is year-by-year and respects your annual kilometre setting."
  },
  {
    q: "Is the market price live?",
    a: "No. The market benchmark is a deterministic value derived from each listing (\xB112% CRC32 variance) to give stable price-vs-market context without live scraping."
  },
  {
    q: "What is a 'snipe' deal?",
    a: "A car priced at least 5% below its market benchmark with a longevity score of 80 or above \u2014 the intersection of underpriced and long-lived."
  },
  {
    q: "Why 'fewest parts'?",
    a: "Naturally aspirated engines with a lifetime timing chain have the fewest high-cost failure modes \u2014 no turbo, no belt-driven timing. They tend to be the cheapest to keep alive."
  },
  {
    q: "Can I save cars to compare?",
    a: "Yes. Click the \u2606 pick button on any listing. Picks are stored locally in your browser and power the Saved preset on the feed."
  }
];
const _FaqComponent = class _FaqComponent {
  constructor() {
    this.faqs = FAQS;
  }
};
_FaqComponent.\u0275fac = function FaqComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _FaqComponent)();
};
_FaqComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _FaqComponent, selectors: [["app-faq"]], decls: 13, vars: 0, consts: [[1, "chapter", 2, "max-width", "75ch"], [2, "font-size", "var(--font-size-3xl)"], [1, "lead", "mt-3", "text-lg"], [1, "flex", "flex-col", "gap-4", "mt-6"], [1, "surface", "p-5", "surface--callout"], [1, "text-sm", "font-mono", "text-[var(--text-tertiary)]", "mt-6"], ["href", "/methodology", 1, "font-semibold"], [1, "font-bold", "text-lg", "mb-2"], [1, "text-base", "text-[var(--text-secondary)]", "leading-relaxed"]], template: function FaqComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "section", 0)(1, "h1", 1);
    __text(2, "FAQ");
    __domElementEnd();
    __domElementStart(3, "p", 2);
    __text(4, "Frequently asked questions about how Timeless values a car.");
    __domElementEnd();
    __domElementStart(5, "div", 3);
    __repeaterCreate(6, FaqComponent_For_7_Template, 5, 2, "div", 4, _forTrack0);
    __domElementEnd();
    __domElementStart(8, "p", 5);
    __text(9, " Looking for the full methodology? ");
    __domElementStart(10, "a", 6);
    __text(11, "Read it here");
    __domElementEnd();
    __text(12, ". ");
    __domElementEnd()();
  }
  if (rf & 2) {
    __advance(6);
    __repeater(ctx.faqs);
  }
}, encapsulation: 2 });
let FaqComponent = _FaqComponent;

export { FaqComponent as default };
//# sourceMappingURL=faq.page-B_9bolXE.mjs.map

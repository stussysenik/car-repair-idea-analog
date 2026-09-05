import { ɵ as __defineComponent, b as __domElementStart, d as __text, e as __domElementEnd } from "../main.server.js";
import "rxjs";
import "rxjs/operators";
import "node:async_hooks";
class MethodologyComponent {
  static {
    this.ɵfac = function MethodologyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || MethodologyComponent)();
    };
  }
  static {
    this.ɵcmp = /* @__PURE__ */ __defineComponent({ type: MethodologyComponent, selectors: [["app-methodology"]], decls: 45, vars: 0, consts: [[1, "chapter", 2, "max-width", "75ch"], [2, "font-size", "var(--font-size-3xl)"], [1, "lead", "mt-3", "text-lg", "leading-relaxed"], [1, "chapter__title", "mt-8"], [1, "text-base", "text-[var(--text-secondary)]", "leading-relaxed"], [1, "text-sm", "font-mono", "text-[var(--text-tertiary)]", "mt-8"], ["href", "/faq", 1, "font-semibold"]], template: function MethodologyComponent_Template(rf, ctx) {
      if (rf & 1) {
        __domElementStart(0, "section", 0)(1, "h1", 1);
        __text(2, "Methodology");
        __domElementEnd();
        __domElementStart(3, "p", 2);
        __text(4, " Timeless ranks used cars by what they will cost to keep alive to 200,000 km. Every number is a deterministic function of the data — no black boxes, no machine-learning drift. ");
        __domElementEnd();
        __domElementStart(5, "h2", 3);
        __text(6, "Total cost of ownership");
        __domElementEnd();
        __domElementStart(7, "p", 4);
        __text(8, " TCO = purchase price + the sum of every documented common failure whose trigger mileage falls between the car's current mileage and 200,000 km. Failures are projected year-by-year from the owner's configurable annual kilometre default (15,000 km/yr). ");
        __domElementEnd();
        __domElementStart(9, "h2", 3);
        __text(10, "Longevity score");
        __domElementEnd();
        __domElementStart(11, "p", 4);
        __text(12, " A 0–100 index combining the reliability of the powertrain family, the cost and frequency of its common failures, and the engineering simplicity of the vehicle. Higher is longer-lived. ");
        __domElementEnd();
        __domElementStart(13, "h2", 3);
        __text(14, "Deal rating");
        __domElementEnd();
        __domElementStart(15, "p", 4);
        __text(16, " Each car is classified by a deterministic rule chain: a ");
        __domElementStart(17, "strong");
        __text(18, "snipe");
        __domElementEnd();
        __text(19, " is ≥5% under market with ≥80 longevity; ");
        __domElementStart(20, "strong");
        __text(21, "bulletproof");
        __domElementEnd();
        __text(22, " is ≥88 longevity; ");
        __domElementStart(23, "strong");
        __text(24, "fewest parts");
        __domElementEnd();
        __text(25, " is naturally aspirated with a lifetime timing chain; ");
        __domElementStart(26, "strong");
        __text(27, "low upkeep");
        __domElementEnd();
        __text(28, " is under 9,500 Kč/yr running cost; ");
        __domElementStart(29, "strong");
        __text(30, "under market");
        __domElementEnd();
        __text(31, " is pricing below its benchmark. ");
        __domElementEnd();
        __domElementStart(32, "h2", 3);
        __text(33, "Market benchmark");
        __domElementEnd();
        __domElementStart(34, "p", 4);
        __text(35, " A deterministic per-listing benchmark is derived from the listing price with a stable ±12% variance (CRC32-based, matching the original data pipeline). It represents a plausible market average, not a live scrape. ");
        __domElementEnd();
        __domElementStart(36, "h2", 3);
        __text(37, "Atomic properties");
        __domElementEnd();
        __domElementStart(38, "p", 4);
        __text(39, " Engine family, timing mechanism, induction, drivetrain and transmission are each derived deterministically from the make, model, trim and timeless notes — the mechanical facts that decide how a car ages. ");
        __domElementEnd();
        __domElementStart(40, "p", 5);
        __text(41, " Questions? ");
        __domElementStart(42, "a", 6);
        __text(43, "Read the FAQ");
        __domElementEnd();
        __text(44, ". ");
        __domElementEnd()();
      }
    }, encapsulation: 2 });
  }
}
export {
  MethodologyComponent as default
};

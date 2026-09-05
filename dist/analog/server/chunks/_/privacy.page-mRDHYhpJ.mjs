import { ɵ as __defineComponent, b as __domElementStart, d as __text, e as __domElementEnd } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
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

const _PrivacyComponent = class _PrivacyComponent {
};
_PrivacyComponent.\u0275fac = function PrivacyComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PrivacyComponent)();
};
_PrivacyComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({ type: _PrivacyComponent, selectors: [["app-privacy"]], decls: 20, vars: 0, consts: [[1, "chapter", 2, "max-width", "75ch"], [2, "font-size", "var(--font-size-3xl)"], [1, "lead", "mt-3", "text-lg", "leading-relaxed"], [1, "chapter__title", "mt-8"], [1, "text-base", "text-[var(--text-secondary)]", "leading-relaxed"]], template: function PrivacyComponent_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "section", 0)(1, "h1", 1);
    __text(2, "Privacy");
    __domElementEnd();
    __domElementStart(3, "p", 2);
    __text(4, "Timeless collects almost nothing about you.");
    __domElementEnd();
    __domElementStart(5, "h2", 3);
    __text(6, "What we store");
    __domElementEnd();
    __domElementStart(7, "p", 4);
    __text(8, " Your saved car picks are stored ");
    __domElementStart(9, "em");
    __text(10, "only");
    __domElementEnd();
    __text(11, " in your browser's local storage. We do not create accounts, and we do not server-side store your picks or browsing history. ");
    __domElementEnd();
    __domElementStart(12, "h2", 3);
    __text(13, "Analytics & tracking");
    __domElementEnd();
    __domElementStart(14, "p", 4);
    __text(15, " There are no third-party trackers, no advertising cookies, and no fingerprinting scripts. Page rendering is handled by Analog; the stylesheet is atomic CSS with no external font or script CDNs required. ");
    __domElementEnd();
    __domElementStart(16, "h2", 3);
    __text(17, "Data processed");
    __domElementEnd();
    __domElementStart(18, "p", 4);
    __text(19, " The only personal data processed is the optional search/filter state in your current session. The JSON API serves only public listing intelligence. ");
    __domElementEnd()();
  }
}, encapsulation: 2 });
let PrivacyComponent = _PrivacyComponent;

export { PrivacyComponent as default };
//# sourceMappingURL=privacy.page-mRDHYhpJ.mjs.map

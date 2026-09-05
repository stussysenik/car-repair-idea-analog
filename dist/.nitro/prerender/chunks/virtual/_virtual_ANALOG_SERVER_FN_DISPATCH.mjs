import 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+compiler@20.3.30/node_modules/@angular/compiler/fesm2022/compiler.mjs';
import { createServerFnEventHandler, createServerFnAppInjector } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@analogjs+router@2.7.1_@analogjs+content@2.7.1_b8d3ad34c9103d9a9135ae33cb95ffb5__@angul_107ba16e25c354a893a1b4dcd8ef80f9/node_modules/@analogjs/router/fesm2022/analogjs-router-server.mjs';
import '../routes/api/_analog/pages/activity.server.mjs';
import '../routes/api/_analog/pages/analytics.server.mjs';
import '../routes/api/_analog/pages/cars/_id_.server.mjs';
import '../routes/api/_analog/pages/database.server.mjs';
import '../routes/api/_analog/pages/garage.server.mjs';
import '../routes/api/_analog/pages/index.server.mjs';
import '../routes/api/_analog/pages/marketplace.server.mjs';
import { provideBrowserGlobalErrorListeners, provideZoneChangeDetection, mergeApplicationConfig } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+core@20.3.30_@angular+compiler@20.3.30_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/core.mjs';
import { provideServerRendering } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+platform-server@20.3.30_@angular+common@20.3.30_@angular+core@20.3.30_@angular_82a49c787313a21d5b4b6134b081320c/node_modules/@angular/platform-server/fesm2022/platform-server.mjs';
import { provideHttpClient, withFetch, withInterceptors } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+common@20.3.30_@angular+core@20.3.30_@angular+compiler@20.3.30_rxjs@7.8.2_zone.js@0.15.1__rxjs@7.8.2/node_modules/@angular/common/fesm2022/http.mjs';
import { provideClientHydration, withEventReplay } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+platform-browser@20.3.30_@angular+animations@20.3.30_@angular+core@20.3.30_@an_ace7df18fc3a27f68fa68f370aac94c9/node_modules/@angular/platform-browser/fesm2022/platform-browser.mjs';
import { provideFileRouter, requestContextInterceptor } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@analogjs+router@2.7.1_@analogjs+content@2.7.1_b8d3ad34c9103d9a9135ae33cb95ffb5__@angul_107ba16e25c354a893a1b4dcd8ef80f9/node_modules/@analogjs/router/fesm2022/analogjs-router.mjs';
import 'file:///data/car-repair-idea-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import '../_/database.mjs';
import 'node:fs';
import 'node:module';
import 'node:path';
import '../_/db-path.mjs';
import 'node:url';
import '../_/shops.mjs';

const appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideFileRouter(),
    provideHttpClient(
      withFetch(),
      withInterceptors([requestContextInterceptor])
    ),
    provideClientHydration(withEventReplay())
  ]
};

const serverConfig = {
  providers: [provideServerRendering()]
};
const config = mergeApplicationConfig(appConfig, serverConfig);

// Bootstrapped once from the app's own server config, so a handler resolves the
// same DI as an SSR render (`providedIn: 'root'` and listed providers alike).
// No component is bootstrapped, so nothing renders and the router never
// navigates. Only REQUEST/RESPONSE are rebuilt per call.
const _virtual__ANALOG_SERVER_FN_DISPATCH = createServerFnEventHandler(
  createServerFnAppInjector(config),
);

export { _virtual__ANALOG_SERVER_FN_DISPATCH as default };
//# sourceMappingURL=_virtual_ANALOG_SERVER_FN_DISPATCH.mjs.map

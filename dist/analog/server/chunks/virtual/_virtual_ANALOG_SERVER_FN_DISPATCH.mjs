import '@angular/compiler';
import { createServerFnEventHandler, createServerFnAppInjector } from '@analogjs/router/server';
import '../routes/api/_analog/pages/activity.server.mjs';
import '../routes/api/_analog/pages/analytics.server.mjs';
import '../routes/api/_analog/pages/cars/_id_.server.mjs';
import '../routes/api/_analog/pages/database.server.mjs';
import '../routes/api/_analog/pages/garage.server.mjs';
import '../routes/api/_analog/pages/index.server.mjs';
import '../routes/api/_analog/pages/marketplace.server.mjs';
import { provideBrowserGlobalErrorListeners, provideZoneChangeDetection, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../_/database.mjs';
import 'node:module';
import '../_/db-path.mjs';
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

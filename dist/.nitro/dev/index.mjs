import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import destr from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/destr@2.0.5/node_modules/destr/dist/index.mjs';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, createError, sendRedirect, proxyRequest, getRequestURL, getRequestHeader, getResponseHeader, getRequestHeaders, setResponseHeaders, setResponseStatus, send, removeResponseHeader, appendResponseHeader, setResponseHeader, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getRouterParam, readBody, getQuery as getQuery$1, setHeader, sendStream } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { createHooks } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/node-mock-http@1.0.5/node_modules/node-mock-http/dist/index.mjs';
import { parseURL, withoutBase, joinURL, getQuery, withQuery, decodePath, withLeadingSlash, withoutTrailingSlash } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/ufo@1.6.4/node_modules/ufo/dist/index.mjs';
import { createStorage, prefixStorage } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_better-sqlite3@13.0.3__ioredis@5.11.1/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_better-sqlite3@13.0.3__ioredis@5.11.1/node_modules/unstorage/drivers/fs.mjs';
import { digest } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/ohash@2.0.12/node_modules/ohash/dist/index.mjs';
import { klona } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs';
import defu, { defuFn } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/scule@1.3.0/node_modules/scule/dist/index.mjs';
import { getContext } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/unctx@2.5.0/node_modules/unctx/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/radix3@1.1.2/node_modules/radix3/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import consola from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/consola@3.4.2/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/youch-core@0.3.3/node_modules/youch-core/build/index.js';
import { Youch } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/youch@4.1.1/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/source-map@0.7.6/node_modules/source-map/source-map.js';
import { promises, existsSync, mkdirSync, readFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$1 } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/pathe@2.0.3/node_modules/pathe/dist/index.mjs';
import { Server } from 'node:http';
import nodeCrypto from 'node:crypto';
import { parentPort, threadId } from 'node:worker_threads';
import 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+compiler@20.3.30/node_modules/@angular/compiler/fesm2022/compiler.mjs';
import { createServerFnEventHandler, createServerFnAppInjector } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@analogjs+router@2.7.1_@analogjs+content@2.7.1_b8d3ad34c9103d9a9135ae33cb95ffb5__@angul_107ba16e25c354a893a1b4dcd8ef80f9/node_modules/@analogjs/router/fesm2022/analogjs-router-server.mjs';
import { createRequire } from 'node:module';
import { provideBrowserGlobalErrorListeners, provideZoneChangeDetection, mergeApplicationConfig } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+core@20.3.30_@angular+compiler@20.3.30_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/core.mjs';
import { provideServerRendering } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+platform-server@20.3.30_@angular+common@20.3.30_@angular+core@20.3.30_@angular_82a49c787313a21d5b4b6134b081320c/node_modules/@angular/platform-server/fesm2022/platform-server.mjs';
import { provideHttpClient, withFetch, withInterceptors } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+common@20.3.30_@angular+core@20.3.30_@angular+compiler@20.3.30_rxjs@7.8.2_zone.js@0.15.1__rxjs@7.8.2/node_modules/@angular/common/fesm2022/http.mjs';
import { provideClientHydration, withEventReplay } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@angular+platform-browser@20.3.30_@angular+animations@20.3.30_@angular+core@20.3.30_@an_ace7df18fc3a27f68fa68f370aac94c9/node_modules/@angular/platform-browser/fesm2022/platform-browser.mjs';
import { provideFileRouter, requestContextInterceptor } from 'file:///data/car-repair-idea-analog/node_modules/.pnpm/@analogjs+router@2.7.1_@analogjs+content@2.7.1_b8d3ad34c9103d9a9135ae33cb95ffb5__@angul_107ba16e25c354a893a1b4dcd8ef80f9/node_modules/@analogjs/router/fesm2022/analogjs-router.mjs';

const serverAssets = [{"baseName":"server","dir":"/data/car-repair-idea-analog/src/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/car-repair-idea-analog"}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/car-repair-idea-analog/src/server"}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/car-repair-idea-analog/dist/.nitro"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/car-repair-idea-analog/dist/.nitro/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"/data/car-repair-idea-analog/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.waitUntil = incomingEvent.waitUntil;
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {};



const appConfig$1 = defuFn(inlineAppConfig);

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/"
  },
  "nitro": {
    "routeRules": {}
  },
  "apiPrefix": "api",
  "prefix": ""
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  {
    return _sharedRuntimeConfig;
  }
}
_deepFreeze(klona(appConfig$1));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

getContext("nitro-app", {
  asyncContext: undefined,
  AsyncLocalStorage: void 0
});

function isPathInScope(pathname, base) {
  let canonical;
  try {
    const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
    canonical = new URL(pre, "http://_").pathname;
  } catch {
    return false;
  }
  return !base || canonical === base || canonical.startsWith(base + "/");
}

const config$1 = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config$1.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$0 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const parsed = await new ErrorParser().defineSourceLoader(sourceLoader).parse(error);
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
async function sourceLoader(frame) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const rawSourceMap = await readFile(`${frame.fileName}.map`, "utf8").catch(() => {
    });
    if (rawSourceMap) {
      const consumer = await new SourceMapConsumer(rawSourceMap);
      const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: frame.columnNumber });
      if (originalPosition.source && originalPosition.line) {
        frame.fileName = resolve(dirname(frame.fileName), originalPosition.source);
        frame.lineNumber = originalPosition.line;
        frame.columnNumber = originalPosition.column || 0;
      }
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [errorHandler$0];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const plugins = [
  
];

const assets = {
  "/favicon.svg": {
    "type": "image/svg+xml",
    "etag": "\"1d9-IalIMBXMaT50X+F2qPi6smGFGTc\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 473,
    "path": "../../analog/public/favicon.svg"
  },
  "/assets/_id_.page-CaXNH1fo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"549b-2HJ0m1utb2PfiwnTaVlh/+Dz0FI\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 21659,
    "path": "../../analog/public/assets/_id_.page-CaXNH1fo.js"
  },
  "/assets/activity.page-Bz9lpvk-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d35-H5fQ1t1jhUpalvOGdXdQ1VYikr4\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 3381,
    "path": "../../analog/public/assets/activity.page-Bz9lpvk-.js"
  },
  "/assets/_id_.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 37,
    "path": "../../analog/public/assets/_id_.server-Higt3U9E.js"
  },
  "/assets/activity.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 37,
    "path": "../../analog/public/assets/activity.server-Higt3U9E.js"
  },
  "/assets/analytics.page-QFM_Lwbd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"133f-nKgrbL8sMwxsPBPLtc77KlB0MLk\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 4927,
    "path": "../../analog/public/assets/analytics.page-QFM_Lwbd.js"
  },
  "/assets/analytics.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 37,
    "path": "../../analog/public/assets/analytics.server-Higt3U9E.js"
  },
  "/assets/common_module-C4Kjfzjq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"546-AFny2ZPGJT0Ns1BnBfOGvjO8lMw\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 1350,
    "path": "../../analog/public/assets/common_module-C4Kjfzjq.js"
  },
  "/assets/database.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 37,
    "path": "../../analog/public/assets/database.server-Higt3U9E.js"
  },
  "/assets/database.page-CLk-DXJ8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"452d-7Rgaj9QWHXjeNWrErew4E6N/wg4\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 17709,
    "path": "../../analog/public/assets/database.page-CLk-DXJ8.js"
  },
  "/assets/faq.page-cVxwFaaX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a41-xDMm/uRBGQvWhVYwvV4M4BQFqJ4\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 2625,
    "path": "../../analog/public/assets/faq.page-cVxwFaaX.js"
  },
  "/assets/filter-RTTiqQl6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"19ac-leLuMMyXFkoUAvH90wROZvJVxwk\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6572,
    "path": "../../analog/public/assets/filter-RTTiqQl6.js"
  },
  "/assets/format-_s9-IoWt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ffa-D7yIdu5hLF27U8bchGOIrbMiFz0\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 4090,
    "path": "../../analog/public/assets/format-_s9-IoWt.js"
  },
  "/assets/garage.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 37,
    "path": "../../analog/public/assets/garage.server-Higt3U9E.js"
  },
  "/assets/garage.page-BmoijOh8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"224c-RtDqGLL9i7KFrxyGpadpjl+ECiE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 8780,
    "path": "../../analog/public/assets/garage.page-BmoijOh8.js"
  },
  "/assets/garage.service-CkE8uHB1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"559-bwm88d4/iVd1D2sb+L6wqDxR/nU\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 1369,
    "path": "../../analog/public/assets/garage.service-CkE8uHB1.js"
  },
  "/assets/index-trLgGAYe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b-ghVYTh3Ucgd2Al4fMsWaVBwWIHQ\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 59,
    "path": "../../analog/public/assets/index-trLgGAYe.js"
  },
  "/assets/index.page-ihNpBHxu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6460-N3xBW4qxBtwZk+HWOCeuscXOYOg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 25696,
    "path": "../../analog/public/assets/index.page-ihNpBHxu.js"
  },
  "/assets/index.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 37,
    "path": "../../analog/public/assets/index.server-Higt3U9E.js"
  },
  "/assets/location.service-CZN0AMg3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9fe-glMHmdkbbEFbGnK/rbonBUZ7Eb8\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 2558,
    "path": "../../analog/public/assets/location.service-CZN0AMg3.js"
  },
  "/assets/marketplace.page-BJzpHbnJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"335b-gr+dJm5XPv5BCFzWGtLFVJjP6kw\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 13147,
    "path": "../../analog/public/assets/marketplace.page-BJzpHbnJ.js"
  },
  "/assets/index-y21B2ZLY.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1172e-CTBknR5vwAkhzw20qxLYTD0XP3Y\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 71470,
    "path": "../../analog/public/assets/index-y21B2ZLY.css"
  },
  "/assets/marketplace.server-Higt3U9E.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25-QwhWBNle5KWG1S/ndnfe9ZqOKPg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 37,
    "path": "../../analog/public/assets/marketplace.server-Higt3U9E.js"
  },
  "/assets/index-gBTVWkJI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"51c9d-DB/WNDM7lH1TK9gJ7I/hBx8bRqM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 335005,
    "path": "../../analog/public/assets/index-gBTVWkJI.js"
  },
  "/index.html": {
    "type": "text/html; charset=utf-8",
    "etag": "\"ad378-ZTlWJJolLaWNFOophIUrqodec0Y\"",
    "mtime": "2026-09-05T04:35:48.363Z",
    "size": 709496,
    "path": "../../analog/public/index.html"
  },
  "/assets/methodology.page-wB0HVsXm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a26-RBDGZzGmc9nFsVlMlRYZFWdNkNw\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 2598,
    "path": "../../analog/public/assets/methodology.page-wB0HVsXm.js"
  },
  "/assets/privacy.page-C4u8z1jt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"53d-JlSIqciQKcgZVkJEiZ99hgPXrCg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 1341,
    "path": "../../analog/public/assets/privacy.page-C4u8z1jt.js"
  },
  "/assets/rxjs-interop-3z58cZzo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"229-hsU8hRqe2x+dvpJAHZXzCb6t3gs\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 553,
    "path": "../../analog/public/assets/rxjs-interop-3z58cZzo.js"
  },
  "/assets/score-ring.component-CF2sctY7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"af76-Sa8wS/uxAjSIdSX6Q2Ive7jIK4o\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 44918,
    "path": "../../analog/public/assets/score-ring.component-CF2sctY7.js"
  },
  "/assets/terms.page-DgDlk8SK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"56e-k3f8h2MC3DV7YEbx3wJEi/oVE0g\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 1390,
    "path": "../../analog/public/assets/terms.page-DgDlk8SK.js"
  },
  "/assets/cars/acura-tl-2007-manual.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a70-IJf1BD5wY+ZVIDIYG25IdOfYKrU\"",
    "mtime": "2026-09-05T04:35:47.333Z",
    "size": 6768,
    "path": "../../analog/public/assets/cars/acura-tl-2007-manual.svg"
  },
  "/assets/cars/alfa-romeo-giulia-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a70-z5/OKjyh/T23e4RU0RcdPCcX4AE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6768,
    "path": "../../analog/public/assets/cars/alfa-romeo-giulia-2017.svg"
  },
  "/assets/cars/audi-a3-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a78-JI5Imovy/cEFIuYgZofB1F9zNVM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6776,
    "path": "../../analog/public/assets/cars/audi-a3-2015.svg"
  },
  "/assets/cars/audi-a4-2012.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a9f-TbkaBHFhHXsSHB8ueURtjV95XaY\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6815,
    "path": "../../analog/public/assets/cars/audi-a4-2012.svg"
  },
  "/assets/cars/audi-a6-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a9d-zmwJSe4fOW2Hhf+Gi2F0On6kEoM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6813,
    "path": "../../analog/public/assets/cars/audi-a6-2016.svg"
  },
  "/assets/cars/bmw-320d-2014.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a70-IJf1BD5wY+ZVIDIYG25IdOfYKrU\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6768,
    "path": "../../analog/public/assets/cars/bmw-320d-2014.svg"
  },
  "/assets/cars/bmw-335i-2010-n54.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a8e-gOE/+CW9A9DFugbmER+9QUrxFtc\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6798,
    "path": "../../analog/public/assets/cars/bmw-335i-2010-n54.svg"
  },
  "/assets/cars/citroen-c5-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-VruWYyPM+mKdlly1hrhJggu3xKE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/citroen-c5-2016.svg"
  },
  "/assets/cars/dacia-duster-2019.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/dacia-duster-2019.svg"
  },
  "/assets/cars/bmw-520d-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-VruWYyPM+mKdlly1hrhJggu3xKE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/bmw-520d-2017.svg"
  },
  "/assets/cars/fiat-500-2014.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7e-hbLeko1hRnfPRpoT6lplzSYyEbU\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6782,
    "path": "../../analog/public/assets/cars/fiat-500-2014.svg"
  },
  "/assets/cars/ford-focus-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7a-Qp/Yw0sj1/ZwFpast2/eFFVtNUM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6778,
    "path": "../../analog/public/assets/cars/ford-focus-2015.svg"
  },
  "/assets/cars/ford-kuga-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/ford-kuga-2017.svg"
  },
  "/assets/cars/genesis-g70-2019.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6e-8yRyJeUTkbXuXUe9PQL+DMe5kcU\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6766,
    "path": "../../analog/public/assets/cars/genesis-g70-2019.svg"
  },
  "/assets/cars/honda-accord-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a70-z5/OKjyh/T23e4RU0RcdPCcX4AE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6768,
    "path": "../../analog/public/assets/cars/honda-accord-2015.svg"
  },
  "/assets/cars/honda-civic-2014-manual.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7c-h2vcfuE7xsI80jcbgVbxu7LRXSM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6780,
    "path": "../../analog/public/assets/cars/honda-civic-2014-manual.svg"
  },
  "/assets/cars/honda-crv-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-6ej2FhzHKqBgR09N8hA2VU/rBWo\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/honda-crv-2016.svg"
  },
  "/assets/cars/hyundai-i30-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa3-xvWMPEDX3/F0wWf1l0DOwySph3s\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6819,
    "path": "../../analog/public/assets/cars/hyundai-i30-2015.svg"
  },
  "/assets/cars/infiniti-fx35-2005.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b27-2BrcSqwTcD9EvW3SyAtv89rxdhg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6951,
    "path": "../../analog/public/assets/cars/infiniti-fx35-2005.svg"
  },
  "/assets/cars/jaguar-xf-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6a-m0T5MEBXZFhC7j21wMQt2j+a5fc\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6762,
    "path": "../../analog/public/assets/cars/jaguar-xf-2016.svg"
  },
  "/assets/cars/kia-ceed-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-bjqsjcRn/pe8atYL9nnAnDmVZ+A\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/kia-ceed-2016.svg"
  },
  "/assets/cars/kia-sportage-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b29-QFu/HgkHRaa+ObT5AwIPX/Q0qrg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6953,
    "path": "../../analog/public/assets/cars/kia-sportage-2017.svg"
  },
  "/assets/cars/landrover-discovery-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/landrover-discovery-2017.svg"
  },
  "/assets/cars/lexus-nx-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-/HCDTpUbPicLyB4rsEOs7Nlv7h4\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/lexus-nx-2017.svg"
  },
  "/assets/cars/lexus-rx350-2012-manual.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/lexus-rx350-2012-manual.svg"
  },
  "/assets/cars/mazda-3-2015-manual.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7c-B42HZsppk7ybBViN8rKeufdNV/Y\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6780,
    "path": "../../analog/public/assets/cars/mazda-3-2015-manual.svg"
  },
  "/assets/cars/mazda-6-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-6soJZJpSEIUjO8FK0O9YwZzeRuc\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/mazda-6-2016.svg"
  },
  "/assets/cars/mercedes-c205-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6e-Cy7akf0f7M1SQ26hYYj/efdBVk4\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6766,
    "path": "../../analog/public/assets/cars/mercedes-c205-2016.svg"
  },
  "/assets/cars/mercedes-e220-2012.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6c-E9c7styu9F7ztlA6jnWY3hY3XFM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6764,
    "path": "../../analog/public/assets/cars/mercedes-e220-2012.svg"
  },
  "/assets/cars/mercedes-glc-2018.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-/udVeViKNEbqBjZsLKs6/p9Fp+Y\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/mercedes-glc-2018.svg"
  },
  "/assets/cars/mitsubishi-outlander-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b27-2BrcSqwTcD9EvW3SyAtv89rxdhg\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6951,
    "path": "../../analog/public/assets/cars/mitsubishi-outlander-2016.svg"
  },
  "/assets/cars/nissan-qashqai-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-/udVeViKNEbqBjZsLKs6/p9Fp+Y\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/nissan-qashqai-2017.svg"
  },
  "/assets/cars/nissan-x-trail-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/nissan-x-trail-2017.svg"
  },
  "/assets/cars/peugeot-308-2018.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-VruWYyPM+mKdlly1hrhJggu3xKE\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/peugeot-308-2018.svg"
  },
  "/assets/cars/peugeot-508-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6e-UiUzlBKTsK++Lga/SC0Fi6D4BN4\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6766,
    "path": "../../analog/public/assets/cars/peugeot-508-2017.svg"
  },
  "/assets/cars/porsche-911-2012.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a8e-gOE/+CW9A9DFugbmER+9QUrxFtc\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6798,
    "path": "../../analog/public/assets/cars/porsche-911-2012.svg"
  },
  "/assets/cars/renault-clio-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7c-h2vcfuE7xsI80jcbgVbxu7LRXSM\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6780,
    "path": "../../analog/public/assets/cars/renault-clio-2016.svg"
  },
  "/assets/cars/seat-leon-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa3-xvWMPEDX3/F0wWf1l0DOwySph3s\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6819,
    "path": "../../analog/public/assets/cars/seat-leon-2015.svg"
  },
  "/assets/cars/skoda-kodiaq-2018.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-6ej2FhzHKqBgR09N8hA2VU/rBWo\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/skoda-kodiaq-2018.svg"
  },
  "/assets/cars/skoda-octavia-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-CSkP8k6h9zMqbk8pa76X+UhwAII\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/skoda-octavia-2016.svg"
  },
  "/assets/cars/skoda-superb-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa3-xvWMPEDX3/F0wWf1l0DOwySph3s\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6819,
    "path": "../../analog/public/assets/cars/skoda-superb-2016.svg"
  },
  "/assets/cars/opel-corsa-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7c-B42HZsppk7ybBViN8rKeufdNV/Y\"",
    "mtime": "2026-09-05T04:35:47.334Z",
    "size": 6780,
    "path": "../../analog/public/assets/cars/opel-corsa-2017.svg"
  },
  "/assets/cars/subaru-outback-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa3-8cd2rD6qcalk0pui1832I02G3eE\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6819,
    "path": "../../analog/public/assets/cars/subaru-outback-2016.svg"
  },
  "/assets/cars/toyota-camry-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6e-8yRyJeUTkbXuXUe9PQL+DMe5kcU\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6766,
    "path": "../../analog/public/assets/cars/toyota-camry-2015.svg"
  },
  "/assets/cars/toyota-landcruiser-2005.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-K0UOnqX+baD1muRjt6qTJXjpFRg\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/toyota-landcruiser-2005.svg"
  },
  "/assets/cars/toyota-rav4-2016.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b29-QFu/HgkHRaa+ObT5AwIPX/Q0qrg\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6953,
    "path": "../../analog/public/assets/cars/toyota-rav4-2016.svg"
  },
  "/assets/cars/vauxhall-astra-2017.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7e-hbLeko1hRnfPRpoT6lplzSYyEbU\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6782,
    "path": "../../analog/public/assets/cars/vauxhall-astra-2017.svg"
  },
  "/assets/cars/volvo-s60-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a6e-YdwWHI6w8JC12FGdEzYQmzndt/I\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6766,
    "path": "../../analog/public/assets/cars/volvo-s60-2015.svg"
  },
  "/assets/cars/volvo-xc60-2018.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-Q/i57l3Fv8PMm9/6MLz0RG8mMxE\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/volvo-xc60-2018.svg"
  },
  "/assets/cars/vw-golf-7-2015.svg": {
    "type": "image/svg+xml",
    "etag": "\"1a7c-h2vcfuE7xsI80jcbgVbxu7LRXSM\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6780,
    "path": "../../analog/public/assets/cars/vw-golf-7-2015.svg"
  },
  "/assets/cars/vw-passat-2015-dsg.svg": {
    "type": "image/svg+xml",
    "etag": "\"1aa1-bjqsjcRn/pe8atYL9nnAnDmVZ+A\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6817,
    "path": "../../analog/public/assets/cars/vw-passat-2015-dsg.svg"
  },
  "/assets/cars/vw-tiguan-2018.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b2b-K0UOnqX+baD1muRjt6qTJXjpFRg\"",
    "mtime": "2026-09-05T04:35:47.335Z",
    "size": 6955,
    "path": "../../analog/public/assets/cars/vw-tiguan-2018.svg"
  }
};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  return promises.readFile(resolve$1(serverDir, assets[id].path))
}

const publicAssetBases = {};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _aE9ZFA = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  return readAsset(id);
});

const _lazy_NXKCxk = () => Promise.resolve().then(function () { return index$3; });
const _lazy_m9eDzw = () => Promise.resolve().then(function () { return index$1; });
const _lazy_N8x7fS = () => Promise.resolve().then(function () { return photo$1; });
const _lazy_gS2aze = () => Promise.resolve().then(function () { return activity_server$1; });
const _lazy_sh1W4a = () => Promise.resolve().then(function () { return analytics_server$1; });
const _lazy_9NmGRW = () => Promise.resolve().then(function () { return _id__server$1; });
const _lazy_mJ4B2n = () => Promise.resolve().then(function () { return database_server$1; });
const _lazy_QkVnlh = () => Promise.resolve().then(function () { return garage_server$1; });
const _lazy_zIfaSi = () => Promise.resolve().then(function () { return index_server$1; });
const _lazy_G_iQay = () => Promise.resolve().then(function () { return marketplace_server$1; });
const _lazy_ZPRqtZ = () => Promise.resolve().then(function () { return _virtual__ANALOG_SERVER_FN_DISPATCH$1; });

const handlers = [
  { route: '', handler: _aE9ZFA, lazy: false, middleware: true, method: undefined },
  { route: '/api/cars', handler: _lazy_NXKCxk, lazy: true, middleware: false, method: undefined },
  { route: '/api/shops', handler: _lazy_m9eDzw, lazy: true, middleware: false, method: undefined },
  { route: '/api/shops/photo', handler: _lazy_N8x7fS, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/activity', handler: _lazy_gS2aze, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/analytics', handler: _lazy_sh1W4a, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/cars/:id', handler: _lazy_9NmGRW, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/database', handler: _lazy_mJ4B2n, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/garage', handler: _lazy_QkVnlh, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/index', handler: _lazy_zIfaSi, lazy: true, middleware: false, method: undefined },
  { route: '/api/_analog/pages/marketplace', handler: _lazy_G_iQay, lazy: true, middleware: false, method: undefined },
  { route: '/_analog/fn/:id', handler: _lazy_ZPRqtZ, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

if (!globalThis.crypto) {
  globalThis.crypto = nodeCrypto.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeListener(nitroApp.h3App));
let listener;
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      listener = server.listen(useRandomPort ? 0 : getSocketAddress(), () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "localhost", port: address?.port }
        });
        resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server.closeAllConnections?.();
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

function getAtomicProperties(car) {
  var _a, _b, _c, _d, _e, _f;
  const note = ((_a = car.timeless_note) != null ? _a : "").toLowerCase();
  const trim = ((_b = car.trim) != null ? _b : "").toLowerCase();
  const make = (_c = car.make) != null ? _c : "";
  const fuel = ((_d = car.fuel) != null ? _d : "").toLowerCase();
  const model = ((_e = car.model) != null ? _e : "").toLowerCase();
  let engine;
  if (note.includes("2gr-fe") || trim.includes("350") && make === "Lexus") {
    engine = "Toyota 2GR-FE 3.5L V6";
  } else if (note.includes("vk45de") || model.includes("fx") && make === "Infiniti") {
    engine = "Nissan VK45DE 4.5L V8";
  } else if (note.includes("k24") || trim.includes("2.4") && make === "Honda") {
    engine = "Honda K24 2.4L i-VTEC";
  } else if (note.includes("n54") || trim.includes("n54")) {
    engine = "BMW N54 3.0L Twin-Turbo Inline-6";
  } else if (note.includes("skyactiv") || trim.includes("skyactiv") && make === "Mazda") {
    engine = "Mazda Skyactiv-G 2.0L";
  } else if (note.includes("2ar") || trim.includes("300h") && make === "Lexus") {
    engine = "Toyota 2AR-FXE 2.5L Hybrid";
  } else if (trim.includes("1.4 tsi") || trim.includes("1.4 tfsi")) {
    engine = "VW EA211 1.4 TSI Turbo";
  } else if (trim.includes("2.0 tdi")) {
    engine = "VW EA288 2.0 TDI Turbo Diesel";
  } else if (trim.includes("b47") || trim.includes("520d")) {
    engine = "BMW B47 2.0L Turbo Diesel";
  } else if (trim.includes("d4") && make === "Volvo") {
    engine = "Volvo D4 Drive-E 2.0L Diesel";
  } else if (trim.includes("puretech")) {
    engine = "PSA PureTech 1.2/1.6 Turbo";
  } else if (trim.includes("ecoboost")) {
    engine = "Ford EcoBoost 1.0/1.5 Turbo";
  } else if (trim.includes("1.6 gdi")) {
    engine = "Hyundai/Kia Gamma 1.6 GDI";
  } else if (trim.includes("1.4 mpi")) {
    engine = "Hyundai/Kia Kappa 1.4 MPI";
  } else if (trim.includes("1.2 dig-t") || trim.includes("1.6 dci")) {
    engine = "Renault-Nissan Energy Engine";
  } else if (trim.includes("1.6 i-dtec")) {
    engine = "Honda EarthDreams 1.6 i-DTEC";
  } else if (trim.includes("3.0 td6")) {
    engine = "Jaguar-Land Rover AJD-V6 3.0D";
  } else if (trim.includes("flat-6") || model.includes("911") && make === "Porsche") {
    engine = "Porsche MA1 Flat-6 3.8L";
  } else {
    engine = car.trim ? car.trim : `${car.make} ${car.fuel}`;
  }
  const isChain = note.includes("timing chain") || note.includes("chain") || ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) || ["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006;
  const timing = isChain ? "Lifetime Timing Chain" : "Belt-Driven (Service Interval)";
  const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
  const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tfsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
  const induction = isHybrid ? "Atkinson Hybrid + eCVT" : isTurbo ? "Exhaust Turbocharged" : "Naturally Aspirated (NA)";
  const isAwd = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes((_f = car.body_type) != null ? _f : "");
  const drivetrain = isAwd ? "All-Wheel Drive (AWD)" : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make) ? "Rear-Wheel Drive (RWD)" : "Front-Wheel Drive (FWD)";
  let trans;
  const carTransLower = car.transmission.toLowerCase();
  if (isHybrid) {
    trans = "eCVT Planetary Split";
  } else if (carTransLower.includes("dsg") || trim.includes("s tronic") || trim.includes("dsg")) {
    trans = "Dual-Clutch (DSG/DCT)";
  } else if (carTransLower.includes("manual")) {
    trans = "Manual Transmission";
  } else if (trim.includes("cvt")) {
    trans = "Continuously Variable (CVT)";
  } else {
    trans = "Torque-Converter Automatic";
  }
  let diyScore = 8;
  if (isTurbo) diyScore -= 2;
  if (isHybrid) diyScore -= 1;
  if (["Porsche", "Land Rover", "Jaguar"].includes(make)) diyScore -= 3;
  if (isChain && !isTurbo) diyScore += 2;
  if (trans.includes("Dual-Clutch")) diyScore -= 1;
  diyScore = Math.max(3, Math.min(10, diyScore));
  const isNa = !isTurbo && !isHybrid;
  let simplicityScore = 5;
  if (isNa) simplicityScore += 3;
  if (isChain) simplicityScore += 2;
  if (trans.includes("Manual")) simplicityScore += 1;
  if (isTurbo) simplicityScore -= 2;
  simplicityScore = Math.max(1, Math.min(10, simplicityScore));
  const isFewestParts = isNa && isChain;
  return {
    engine,
    timing,
    is_chain: isChain,
    induction,
    is_na: isNa,
    is_turbo: isTurbo,
    is_hybrid: isHybrid,
    is_fewest_parts: isFewestParts,
    simplicity_score: simplicityScore,
    drivetrain,
    transmission: trans,
    diy_score: diyScore
  };
}

function fuzzyMatch(query, text) {
  var _a, _b;
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (q === "") return 1;
  if (q.length > t.length) return 0;
  const idx = t.indexOf(q);
  if (idx !== -1) {
    const atBoundary = idx === 0 || isBoundary((_a = t[idx - 1]) != null ? _a : "");
    const posBonus = 1 - idx / (t.length + 1);
    return 0.9 + (atBoundary ? 0.1 : 0) * 0.5 + posBonus * 0.05;
  }
  let qi = 0;
  let score = 0;
  let prevMatchIdx = -2;
  const matches = [];
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      matches.push(ti);
      if (ti === prevMatchIdx + 1) {
        score += 0.15;
      }
      if (ti === 0 || isBoundary((_b = t[ti - 1]) != null ? _b : "")) score += 0.1;
      prevMatchIdx = ti;
      qi++;
    }
  }
  if (qi < q.length) return 0;
  const span = matches[matches.length - 1] - matches[0] + 1;
  const compactness = q.length / span;
  const positionPenalty = matches[0] / (t.length + 1);
  const raw = 0.45 + score * 0.5 + compactness * 0.2 - positionPenalty * 0.1;
  return Math.min(0.89, Math.max(0.05, raw));
}
function isBoundary(ch) {
  return ch === " " || ch === "-" || ch === "/" || ch === "(" || ch === ",";
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function filterCars(cars, f) {
  var _a, _b, _c, _e, _f, _g, _h, _i, _j;
  const minLongevity = (_a = f.min_longevity) != null ? _a : 0;
  const maxPrice = (_b = f.max_price) != null ? _b : Number.MAX_SAFE_INTEGER;
  const maxMileage = (_c = f.max_mileage) != null ? _c : Number.MAX_SAFE_INTEGER;
  const makes = f.make ? f.make.split(",").map((s) => s.trim()) : [];
  const transmissions = f.transmission ? f.transmission.split(",").map((s) => s.trim()) : [];
  const fuels = f.fuel ? f.fuel.split(",").map((s) => s.trim()) : [];
  const bodyTypes = f.body_type ? f.body_type.split(",").map((s) => s.trim()) : [];
  const timelessOnly = f.timeless === true;
  const preset = (_e = f.preset) != null ? _e : "";
  const query = ((_f = f.q) != null ? _f : "").toLowerCase().trim();
  const userLat = (_g = f.lat) != null ? _g : null;
  const userLng = (_h = f.lng) != null ? _h : null;
  const maxDistKm = (_i = f.max_dist_km) != null ? _i : null;
  const savedIds = (_j = f.saved_ids) != null ? _j : [];
  const enriched = cars.map((c) => {
    if (userLat !== null && userLng !== null && c.lat !== null && c.lng !== null) {
      return { ...c, _distance_km: Math.round(haversineKm(userLat, userLng, c.lat, c.lng) * 10) / 10 };
    }
    return c;
  });
  return enriched.filter((c) => {
    var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h2, _i2, _j2, _k, _l, _m, _n, _o, _p;
    if (((_a2 = c.longevity_score) != null ? _a2 : 0) < minLongevity) return false;
    if (((_b2 = c.price_czk) != null ? _b2 : 0) > maxPrice) return false;
    if (((_c2 = c.mileage_km) != null ? _c2 : 0) > maxMileage) return false;
    const atomic = getAtomicProperties(c);
    if (preset === "saved") {
      if (savedIds.length === 0 || !savedIds.includes(c.id)) return false;
    }
    if (preset === "fewest_parts") {
      if (!atomic.is_fewest_parts) return false;
    } else if (preset === "naturally_aspirated") {
      if (!atomic.is_na) return false;
    } else if (preset === "timing_chain") {
      if (!atomic.is_chain) return false;
    } else if (preset === "snipe") {
      const m = (_e2 = (_d2 = c.market) == null ? void 0 : _d2.price_vs_market_pct) != null ? _e2 : 0;
      const s = (_f2 = c.longevity_score) != null ? _f2 : 0;
      if (!(m <= -4 && s >= 75)) return false;
    } else if (preset === "bulletproof") {
      if (((_g2 = c.longevity_score) != null ? _g2 : 0) < 88) return false;
    } else if (preset === "frugal") {
      if (((_h2 = c.avg_annual_repair_czk) != null ? _h2 : 0) > 1e4) return false;
    } else if (preset === "suv") {
      if (((_i2 = c.body_type) != null ? _i2 : "").toLowerCase() !== "suv") return false;
    } else if (preset === "timeless") {
      if (!c.timeless) return false;
    } else if (preset === "low_mileage") {
      if (((_j2 = c.mileage_km) != null ? _j2 : 0) > 11e4) return false;
    }
    if (query !== "") {
      const haystack = [
        c.make,
        c.model,
        (_k = c.trim) != null ? _k : "",
        (_l = c.timeless_note) != null ? _l : "",
        (_m = c.body_type) != null ? _m : "",
        atomic.engine,
        (_n = c.location_name) != null ? _n : ""
      ].join(" ");
      if (fuzzyMatch(query, haystack) === 0) return false;
    }
    if (makes.length && !makes.includes(c.make)) return false;
    if (transmissions.length && !transmissions.includes(c.transmission)) return false;
    if (fuels.length && !fuels.includes(c.fuel)) return false;
    if (bodyTypes.length && !bodyTypes.includes((_o = c.body_type) != null ? _o : "")) return false;
    if (timelessOnly && !c.timeless) return false;
    if (maxDistKm !== null && ((_p = c._distance_km) != null ? _p : Number.MAX_SAFE_INTEGER) > maxDistKm) return false;
    return true;
  });
}
function carFacets(cars) {
  const makes = Array.from(new Set(cars.map((c) => c.make))).sort();
  const transmissions = Array.from(new Set(cars.map((c) => c.transmission)));
  const fuels = Array.from(new Set(cars.map((c) => c.fuel)));
  const bodyTypes = Array.from(new Set(cars.map((c) => c.body_type).filter((b) => !!b)));
  return {
    makes,
    transmissions,
    fuels,
    body_types: bodyTypes,
    max_price: Math.max(...cars.map((c) => c.price_czk)),
    min_longevity: Math.min(...cars.map((c) => c.longevity_score)),
    max_longevity: Math.max(...cars.map((c) => c.longevity_score))
  };
}

function dealScore(c) {
  var _a, _b, _c, _d, _e;
  const market = (_b = (_a = c.market) == null ? void 0 : _a.price_vs_market_pct) != null ? _b : 0;
  const longevity = (_c = c.longevity_score) != null ? _c : 50;
  const repair = (_d = c.avg_annual_repair_czk) != null ? _d : 0;
  const dist = (_e = c._distance_km) != null ? _e : null;
  let score = market - longevity / 10 + repair / 5e3;
  if (dist !== null) {
    score += dist / 10;
  }
  return Math.round(score * 100) / 100;
}
function sortCars(cars, by, dir = "asc") {
  const cmp = dir === "desc" ? -1 : 1;
  const out = [...cars];
  if (by === "deal") {
    out.sort((a, b) => (dealScore(a) - dealScore(b)) * cmp);
    return out;
  }
  if (by === "simplicity") {
    out.sort((a, b) => {
      const sa = getAtomicProperties(a).simplicity_score;
      const sb = getAtomicProperties(b).simplicity_score;
      return (sa - sb) * cmp;
    });
    return out;
  }
  let key;
  switch (by) {
    case "price":
      key = "price_czk";
      break;
    case "longevity":
      key = "longevity_score";
      break;
    case "repair":
      key = "avg_annual_repair_czk";
      break;
    case "mileage":
      key = "mileage_km";
      break;
    case "year":
      key = "year";
      break;
    case "value":
      key = "_value_score";
      break;
    case "newest":
      key = "scraped_at";
      break;
    case "distance":
      key = "_distance_km";
      break;
    default:
      key = "longevity_score";
  }
  if (key === "_value_score") {
    for (const c of out) {
      c._value_score = c.price_czk > 0 ? c.longevity_score / (c.price_czk / 1e5) : 0;
    }
  }
  out.sort((a, b) => {
    var _a, _b;
    const av = (_a = a[key]) != null ? _a : Number.MAX_SAFE_INTEGER;
    const bv = (_b = b[key]) != null ? _b : Number.MAX_SAFE_INTEGER;
    return (av - bv) * cmp;
  });
  return out;
}

const __filename$1 = fileURLToPath(globalThis._importMeta_.url);
const __dirname$1 = dirname(__filename$1);
const require$3 = createRequire(globalThis._importMeta_.url);
const IS_VERCEL = process.env.VERCEL === "1";
const TMP_DB_PATH = "/tmp/timeless.db";
let _resolvedDbPath = null;
let _debugInfo = {};
function resolveDataFile(name) {
  const candidates = [
    resolve(__dirname$1, "data", name),
    resolve(__dirname$1, "..", "data", name),
    resolve(__dirname$1, "..", "..", "data", name),
    resolve(__dirname$1, "..", "..", "..", "data", name),
    resolve(process.cwd(), "src", "data", name),
    resolve(process.cwd(), "data", name),
    resolve("/var/task", "src", "data", name),
    resolve("/var/task", "data", name),
    resolve("/var/task/functions/__server.func/data", name),
    resolve("/var/task/.vercel/output/functions/__server.func/data", name)
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return resolve(process.cwd(), "src", "data", name);
}
function resolveDbPath() {
  if (_resolvedDbPath) return _resolvedDbPath;
  if (IS_VERCEL) {
    const candidates = [
      resolve(__dirname$1, "data", "timeless.db"),
      resolve(__dirname$1, "..", "data", "timeless.db"),
      resolve(__dirname$1, "..", "..", "data", "timeless.db"),
      resolve(__dirname$1, "..", "..", "..", "data", "timeless.db"),
      resolve(process.cwd(), ".vercel", "output", "functions", "__server.func", "data", "timeless.db"),
      resolve(process.cwd(), "public", "data", "timeless.db"),
      resolve("/var/task/functions/__server.func/data/timeless.db"),
      resolve("/var/task/.vercel/output/functions/__server.func/data/timeless.db")
    ];
    _debugInfo = {
      __dirname: __dirname$1,
      cwd: process.cwd(),
      candidates,
      found: null
    };
    let sourcePath = null;
    for (const p of candidates) {
      if (existsSync(p)) {
        sourcePath = p;
        break;
      }
    }
    _debugInfo.found = sourcePath;
    if (!sourcePath) {
      const DatabaseClass = require$3("better-sqlite3");
      mkdirSync("/tmp", { recursive: true });
      const freshDb = new DatabaseClass(TMP_DB_PATH);
      const schemaPath = resolveDataFile("schema.sql");
      if (existsSync(schemaPath)) {
        freshDb.exec(readFileSync(schemaPath, "utf-8"));
      }
      freshDb.close();
      _resolvedDbPath = TMP_DB_PATH;
      _debugInfo.used = "fresh-db";
      return _resolvedDbPath;
    }
    try {
      mkdirSync("/tmp", { recursive: true });
      copyFileSync(sourcePath, TMP_DB_PATH);
      _debugInfo.used = "copied";
    } catch (e) {
      if (!existsSync(TMP_DB_PATH)) {
        throw new Error(`Failed to copy database to /tmp: ${e}`);
      }
      _debugInfo.used = "existing-tmp";
    }
    _resolvedDbPath = TMP_DB_PATH;
  } else {
    _resolvedDbPath = resolve(process.cwd(), "data", "timeless.db");
  }
  return _resolvedDbPath;
}

function insertModel(db, model) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(`
    INSERT INTO models (
      id, make, model, generation, generation_code, year_start, year_end,
      country_of_origin, body_type, platform, wheelbase_mm, weight_kg,
      engines_json, transmissions_json, timing_system, drivetrain, induction_type,
      known_issues_json, image_url, longevity_baseline, data_source, data_confidence, notes,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    model.id,
    model.make,
    model.model,
    (_a = model.generation) != null ? _a : null,
    (_b = model.generation_code) != null ? _b : null,
    model.year_start,
    (_c = model.year_end) != null ? _c : null,
    (_d = model.country_of_origin) != null ? _d : null,
    (_e = model.body_type) != null ? _e : null,
    (_f = model.platform) != null ? _f : null,
    (_g = model.wheelbase_mm) != null ? _g : null,
    (_h = model.weight_kg) != null ? _h : null,
    JSON.stringify(model.engines),
    JSON.stringify(model.transmissions),
    (_i = model.timing_system) != null ? _i : null,
    (_j = model.drivetrain) != null ? _j : null,
    (_k = model.induction_type) != null ? _k : null,
    JSON.stringify(model.known_issues),
    (_l = model.image_url) != null ? _l : null,
    (_m = model.longevity_baseline) != null ? _m : null,
    model.data_source,
    (_n = model.data_confidence) != null ? _n : "medium",
    (_o = model.notes) != null ? _o : null,
    now,
    now
  );
  const repairStmt = db.prepare(`
    INSERT INTO model_repairs (model_id, part, category, trigger_km, cost_czk, difficulty, frequency, notes, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const issue of model.known_issues) {
    repairStmt.run(
      model.id,
      issue.part,
      issue.category,
      issue.trigger_km,
      issue.cost_czk,
      null,
      issue.frequency,
      null,
      model.data_source
    );
  }
}
function rowToModel(r) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  return {
    id: r.id,
    make: r.make,
    model: r.model,
    generation: (_a = r.generation) != null ? _a : null,
    generation_code: (_b = r.generation_code) != null ? _b : null,
    year_start: r.year_start,
    year_end: (_c = r.year_end) != null ? _c : null,
    country_of_origin: (_d = r.country_of_origin) != null ? _d : null,
    body_type: (_e = r.body_type) != null ? _e : null,
    platform: (_f = r.platform) != null ? _f : null,
    wheelbase_mm: (_g = r.wheelbase_mm) != null ? _g : null,
    weight_kg: (_h = r.weight_kg) != null ? _h : null,
    engines: r.engines_json ? JSON.parse(r.engines_json) : [],
    transmissions: r.transmissions_json ? JSON.parse(r.transmissions_json) : [],
    timing_system: (_i = r.timing_system) != null ? _i : null,
    drivetrain: (_j = r.drivetrain) != null ? _j : null,
    induction_type: (_k = r.induction_type) != null ? _k : null,
    known_issues: r.known_issues_json ? JSON.parse(r.known_issues_json) : [],
    image_url: (_l = r.image_url) != null ? _l : null,
    longevity_baseline: (_m = r.longevity_baseline) != null ? _m : null,
    data_source: r.data_source,
    data_confidence: (_n = r.data_confidence) != null ? _n : "medium",
    notes: (_o = r.notes) != null ? _o : null,
    created_at: r.created_at,
    updated_at: r.updated_at
  };
}
function listModels(db, filter = {}) {
  var _a;
  const where = [];
  const args = {};
  if (filter.make) {
    where.push("make = @make");
    args.make = filter.make;
  }
  if (filter.q) {
    where.push("(make LIKE @q OR model LIKE @q OR generation LIKE @q)");
    args.q = `%${filter.q}%`;
  }
  if (filter.year) {
    where.push("year_start <= @year AND (year_end >= @year OR year_end IS NULL)");
    args.year = filter.year;
  }
  const limit = (_a = filter.limit) != null ? _a : 100;
  const rows = db.prepare(`SELECT * FROM models ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY make, model, year_start LIMIT ${limit}`).all(args);
  return rows.map(rowToModel);
}
function listModelMakes(db) {
  const rows = db.prepare("SELECT DISTINCT make FROM models ORDER BY make").all();
  return rows.map((r) => r.make);
}
function countModels(db) {
  const row = db.prepare("SELECT COUNT(*) AS c FROM models").get();
  return row.c;
}
const seedModelsData = [
  {
    id: "skoda-octavia-iii",
    make: "Skoda",
    model: "Octavia",
    generation: "III (5E)",
    generation_code: "5E",
    year_start: 2012,
    year_end: 2020,
    country_of_origin: "Czech Republic",
    body_type: "liftback",
    platform: "MQB",
    wheelbase_mm: 2686,
    weight_kg: 1320,
    image_url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1395, fuel: "petrol", power_kw: 110, torque_nm: 250, code: "EA211" },
      { type: "inline-4", displacement_cc: 1984, fuel: "petrol", power_kw: 140, torque_nm: 300, code: "EA888 Gen3" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 110, torque_nm: 320, code: "EA288" }
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 12e4, cost_czk: 45e3, frequency: "occasional" },
      { part: "Water pump + timing belt", category: "engine", trigger_km: 15e4, cost_czk: 12e3, frequency: "common" },
      { part: "Turbocharger actuator", category: "engine", trigger_km: 13e4, cost_czk: 8e3, frequency: "occasional" }
    ],
    longevity_baseline: 78,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Czech national car. MQB platform shares parts with Golf VII. Very common in CZ market.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "vw-golf-vii",
    make: "Volkswagen",
    model: "Golf",
    generation: "VII (5G)",
    generation_code: "5G",
    year_start: 2012,
    year_end: 2019,
    country_of_origin: "Germany",
    body_type: "hatchback",
    platform: "MQB",
    wheelbase_mm: 2637,
    weight_kg: 1290,
    image_url: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1395, fuel: "petrol", power_kw: 110, torque_nm: 250, code: "EA211" },
      { type: "inline-4", displacement_cc: 1984, fuel: "petrol", power_kw: 180, torque_nm: 370, code: "EA888 Gen3" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 110, torque_nm: 320, code: "EA288" },
      { type: "inline-4", displacement_cc: 1968, fuel: "diesel", power_kw: 135, torque_nm: 380, code: "EA288" }
    ],
    transmissions: ["manual", "dsg"],
    timing_system: "belt",
    drivetrain: "FWD",
    induction_type: "turbo",
    known_issues: [
      { part: "DSG mechatronic unit", category: "drivetrain", trigger_km: 12e4, cost_czk: 48e3, frequency: "occasional" },
      { part: "Timing belt + water pump", category: "engine", trigger_km: 15e4, cost_czk: 11e3, frequency: "common" },
      { part: "Window regulators", category: "body", trigger_km: 1e5, cost_czk: 4e3, frequency: "occasional" },
      { part: "EGR valve", category: "exhaust", trigger_km: 12e4, cost_czk: 7e3, frequency: "common" }
    ],
    longevity_baseline: 76,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "MQB platform flagship. Shares engineering with Octavia III, Audi A3. Extremely common CZ.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "toyota-corolla-e21",
    make: "Toyota",
    model: "Corolla",
    generation: "E21",
    generation_code: "E21",
    year_start: 2018,
    year_end: null,
    country_of_origin: "Japan",
    body_type: "hatchback",
    platform: "TNGA-C",
    wheelbase_mm: 2640,
    weight_kg: 1370,
    image_url: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1798, fuel: "hybrid", power_kw: 90, torque_nm: 142, code: "2ZR-FXE" },
      { type: "inline-4", displacement_cc: 1987, fuel: "hybrid", power_kw: 135, torque_nm: 185, code: "M20A-FXS" }
    ],
    transmissions: ["ecvt"],
    timing_system: "chain",
    drivetrain: "FWD",
    induction_type: "NA",
    known_issues: [
      { part: "Hybrid battery degradation", category: "electrical", trigger_km: 2e5, cost_czk: 35e3, frequency: "rare" }
    ],
    longevity_baseline: 92,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Benchmark longevity. Chain-driven hybrid system, no turbo. Very low running costs.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "bmw-3-f30",
    make: "BMW",
    model: "3 Series",
    generation: "F30",
    generation_code: "F30",
    year_start: 2011,
    year_end: 2019,
    country_of_origin: "Germany",
    body_type: "sedan",
    platform: "F30",
    wheelbase_mm: 2810,
    weight_kg: 1495,
    image_url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1995, fuel: "petrol", power_kw: 135, torque_nm: 270, code: "N20B20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "petrol", power_kw: 180, torque_nm: 350, code: "B48A20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "diesel", power_kw: 140, torque_nm: 380, code: "N47D20" },
      { type: "inline-4", displacement_cc: 1995, fuel: "diesel", power_kw: 160, torque_nm: 400, code: "B47D20" },
      { type: "inline-6", displacement_cc: 2993, fuel: "petrol", power_kw: 240, torque_nm: 450, code: "N55B30" }
    ],
    transmissions: ["manual", "automatic"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Timing chain stretch", category: "engine", trigger_km: 15e4, cost_czk: 25e3, frequency: "occasional" },
      { part: "High-pressure fuel pump (HPFP)", category: "engine", trigger_km: 12e4, cost_czk: 12e3, frequency: "common" },
      { part: "Oil filter housing gasket leak", category: "engine", trigger_km: 8e4, cost_czk: 6e3, frequency: "common" },
      { part: "Turbo wastegate rattle", category: "engine", trigger_km: 13e4, cost_czk: 1e4, frequency: "occasional" }
    ],
    longevity_baseline: 68,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "RWD driver's car. N20 early engines had chain issues \u2014 B48 fixed this. Common CZ executive car.",
    created_at: "",
    updated_at: ""
  },
  {
    id: "mercedes-c-w205",
    make: "Mercedes-Benz",
    model: "C-Class",
    generation: "W205",
    generation_code: "W205",
    year_start: 2014,
    year_end: 2021,
    country_of_origin: "Germany",
    body_type: "sedan",
    platform: "MRA",
    wheelbase_mm: 2840,
    weight_kg: 1540,
    image_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80",
    engines: [
      { type: "inline-4", displacement_cc: 1595, fuel: "petrol", power_kw: 135, torque_nm: 250, code: "M274" },
      { type: "inline-4", displacement_cc: 1991, fuel: "petrol", power_kw: 180, torque_nm: 370, code: "M264" },
      { type: "inline-4", displacement_cc: 2143, fuel: "diesel", power_kw: 143, torque_nm: 400, code: "OM654" },
      { type: "V6", displacement_cc: 2996, fuel: "petrol", power_kw: 270, torque_nm: 500, code: "M276" }
    ],
    transmissions: ["automatic", "manual"],
    timing_system: "chain",
    drivetrain: "RWD",
    induction_type: "turbo",
    known_issues: [
      { part: "Air suspension strut (Airmatic)", category: "suspension", trigger_km: 12e4, cost_czk: 35e3, frequency: "common" },
      { part: "7G-Tronic conductor plate", category: "drivetrain", trigger_km: 1e5, cost_czk: 28e3, frequency: "occasional" },
      { part: "EGR valve + cooler", category: "exhaust", trigger_km: 13e4, cost_czk: 15e3, frequency: "occasional" }
    ],
    longevity_baseline: 64,
    data_source: "manual_research",
    data_confidence: "high",
    notes: "Air suspension is the expensive failure. OM654 diesel is solid. Premium CZ market presence.",
    created_at: "",
    updated_at: ""
  }
];
function seedModels(db) {
  const count = countModels(db);
  if (count > 0) return;
  (/* @__PURE__ */ new Date()).toISOString();
  const tx = db.transaction(() => {
    for (const model of seedModelsData) {
      insertModel(db, { ...model});
    }
  });
  tx();
}

const require$2 = createRequire(globalThis._importMeta_.url);
resolve(process.cwd());
const DB_PATH$1 = resolveDbPath();
const SCHEMA_PATH$1 = resolveDataFile("schema.sql");
const SEED_PATH = resolveDataFile("cars.json");
const CATEGORY_MAP = {
  "Water pump": "engine",
  "Water pump (electric)": "engine",
  "Timing belt + water pump": "engine",
  "Timing chain": "engine",
  "Oil filter housing gasket leak": "engine",
  "High-pressure fuel pump (HPFP)": "engine",
  "Injectors (N54)": "engine",
  Turbocharger: "engine",
  "Turbocharger (rebuild)": "engine",
  "Turbocharger (carbon/actuator)": "engine",
  "Turbo wastegate rattle / replacement": "engine",
  "EGR valve": "exhaust",
  "EGR valve + cooler clean/replace": "exhaust",
  "DPF (diesel particulate filter)": "exhaust",
  DPF: "exhaust",
  "Diesel particulate filter": "exhaust",
  "Catalytic converter": "exhaust",
  "Catalytic converter (wear)": "exhaust",
  "Oxygen sensor": "exhaust",
  "Brake pads + rotors (full set)": "brakes",
  "Brake pads + rotors (full)": "brakes",
  "Brakes (pads+rotors all)": "brakes",
  "Front suspension bushings": "suspension",
  "Struts (front pair)": "suspension",
  "Air suspension strut (if equipped)": "suspension",
  "Air suspension strut (Airmatic, rear)": "suspension",
  "Fuel pump": "drivetrain",
  "Camshaft position sensor": "electrical",
  "Transmission service (full)": "drivetrain",
  "Clutch kit": "drivetrain",
  "Clutch kit (heavy duty)": "drivetrain",
  "Dual-mass flywheel + clutch": "drivetrain",
  "DSG mechatronic unit": "drivetrain",
  "DSG service (if auto) / Clutch (if manual)": "drivetrain",
  "Injection pump service": "engine",
  "Front axle seals + wheel bearings": "suspension",
  "Leaf spring bushings": "suspension",
  "Motor mounts (set of 3)": "engine",
  "Window regulators (rear)": "body",
  "Coil pack + spark plugs": "electrical",
  "7G-Tronic conductor plate": "drivetrain",
  "CV axle boots": "drivetrain"
};
function laborForCategory(cat) {
  switch (cat) {
    case "brakes":
      return 2;
    case "engine":
      return 4;
    case "drivetrain":
      return 6;
    case "suspension":
      return 3.5;
    case "electrical":
      return 2.5;
    case "exhaust":
      return 3;
    default:
      return 2;
  }
}
let _db$1 = null;
function getDb$1() {
  if (_db$1) return _db$1;
  const Database = require$2("better-sqlite3");
  _db$1 = new Database(DB_PATH$1);
  _db$1.pragma("journal_mode = WAL");
  _db$1.pragma("synchronous = NORMAL");
  _db$1.pragma("foreign_keys = ON");
  const schema = readFileSync(SCHEMA_PATH$1, "utf-8");
  _db$1.exec(schema);
  _db$1.exec("UPDATE cars SET image_url = REPLACE(image_url, '.jpg', '.svg') WHERE image_url LIKE '/assets/cars/%.jpg'");
  _db$1.exec(
    "UPDATE listing_media SET media_url = REPLACE(media_url, '.jpg', '.svg') WHERE media_url LIKE '/assets/cars/%.jpg'"
  );
  seedFromJSON(_db$1);
  migrateInventoryMetadata(_db$1);
  seedModels(_db$1);
  return _db$1;
}
function sourceKey(name) {
  const key = (name != null ? name : "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") || "unknown";
  return key.replace(/^-+|-+$/g, "");
}
function migrateInventoryMetadata(db) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.exec("UPDATE sources SET access_mode = 'manual', enabled = 0 WHERE source_key IN ('unknown-source', 'unknown')");
  const cars = db.prepare("SELECT id, image_url, source_name, scraped_at FROM cars").all();
  const sourceStmt = db.prepare(
    "INSERT OR IGNORE INTO sources (source_key, name, access_mode, countries, enabled, configured_at) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const observationStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_observations (car_id, source_key, observed_at, last_seen_at, availability) VALUES (?, ?, ?, ?, ?)"
  );
  const mediaStmt = db.prepare(
    "INSERT OR IGNORE INTO listing_media (car_id, source_key, media_url, provenance, status, fetched_at) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const tx = db.transaction(() => {
    for (const car of cars) {
      const name = car.source_name || "Unknown source";
      const key = sourceKey(name);
      const isUnknown = name.toLowerCase() === "unknown source";
      const mode = name.toLowerCase().includes("curated") || isUnknown ? "manual" : "open";
      sourceStmt.run(key, name, mode, "[]", isUnknown ? 0 : 1, now);
      const observed = car.scraped_at || now;
      observationStmt.run(car.id, key, observed, observed, "available");
      if (car.image_url) {
        const isReference = car.image_url.includes("/assets/") || mode === "manual";
        mediaStmt.run(
          car.id,
          key,
          car.image_url,
          isReference ? "reference" : "advert",
          isReference ? "verified" : "unverified",
          now
        );
      }
    }
  });
  tx();
}
function seedFromJSON(db) {
  const count = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  if (count > 0) return;
  let json;
  try {
    json = JSON.parse(readFileSync(SEED_PATH, "utf-8"));
  } catch {
    return;
  }
  if (!Array.isArray(json)) return;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const carStmt = db.prepare(
    `INSERT INTO cars (id, make, model, trim, year, mileage_km, price_czk, fuel, transmission, body_type, exterior_color, image_url, longevity_score, avg_annual_repair_czk, timeless, timeless_note, scraped_at, source_url, source_name, lat, lng)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const repairStmt = db.prepare(
    `INSERT INTO repair_items (car_id, part, category, trigger_km, cost_czk, labor_hours, difficulty, source_urls, cost_trend, aftermarket_cost_czk, used_cost_czk)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const tx = db.transaction(() => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    for (const c of json) {
      carStmt.run(
        c.id,
        c.make,
        c.model,
        (_a = c.trim) != null ? _a : null,
        c.year,
        c.mileage_km,
        c.price_czk,
        c.fuel,
        c.transmission,
        (_b = c.body_type) != null ? _b : null,
        (_c = c.exterior_color) != null ? _c : null,
        (_d = c.image_url) != null ? _d : null,
        c.longevity_score,
        c.avg_annual_repair_czk,
        c.timeless ? 1 : 0,
        (_e = c.timeless_note) != null ? _e : null,
        now,
        (_f = c.source_url) != null ? _f : null,
        (_g = c.source_name) != null ? _g : null,
        (_h = c.lat) != null ? _h : null,
        (_i = c.lng) != null ? _i : null
      );
      const failures = (_j = c.common_failures) != null ? _j : [];
      for (const f of failures) {
        const cat = (_k = CATEGORY_MAP[f.part]) != null ? _k : "other";
        const labor = laborForCategory(cat);
        repairStmt.run(
          c.id,
          f.part,
          cat,
          f.trigger_km,
          f.cost_czk,
          labor,
          "shop",
          f.source_urls ? JSON.stringify(f.source_urls) : null,
          (_l = f.cost_trend) != null ? _l : null,
          (_m = f.aftermarket_cost_czk) != null ? _m : null,
          (_n = f.used_cost_czk) != null ? _n : null
        );
      }
    }
  });
  tx();
  recomputeMarketStats(db);
}
function recomputeMarketStats(db) {
  db.exec("DELETE FROM market_stats");
  const cars = db.prepare("SELECT * FROM cars").all();
  if (cars.length === 0) return;
  const stmt = db.prepare(
    `INSERT OR REPLACE INTO market_stats (make, model, year, avg_price_czk, min_price_czk, max_price_czk, total_listings, computed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const tx = db.transaction(() => {
    for (const c of cars) {
      const hash = Math.abs(crc32(c.id));
      const variancePct = (hash % 25 - 12) / 100;
      let benchmarkAvg = Math.round(c.price_czk * (1 + variancePct));
      benchmarkAvg = Math.max(4e4, Math.round(benchmarkAvg / 5e3) * 5e3);
      const minP = Math.round(benchmarkAvg * 0.85);
      const maxP = Math.round(benchmarkAvg * 1.22);
      const listingsCount = hash % 38 + 12;
      stmt.run(c.make, c.model, c.year, benchmarkAvg, minP, maxP, listingsCount, now);
    }
  });
  tx();
}
function crc32(str) {
  let crc = -1;
  for (let i = 0; i < str.length; i++) {
    let byte = str.charCodeAt(i);
    if (byte > 127) byte = byte - 256;
    crc ^= byte;
    for (let k = 0; k < 8; k++) {
      crc = crc & 1 ? crc >>> 1 ^ 3988292384 : crc >>> 1;
    }
  }
  return ~crc >>> 0;
}
function freshnessStatus(observedAt) {
  if (!observedAt) return "unknown";
  const observed = new Date(observedAt).getTime();
  if (Number.isNaN(observed)) return "unknown";
  const age = Math.max(0, Date.now() - observed);
  if (age <= 24 * 3600 * 1e3) return "fresh";
  if (age <= 72 * 3600 * 1e3) return "stale";
  return "expired";
}
function loadCars() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const db = getDb$1();
  const rows = db.prepare("SELECT * FROM cars").all();
  const cars = [];
  for (const r of rows) {
    const car = {
      id: r.id,
      make: r.make,
      model: r.model,
      trim: (_a = r.trim) != null ? _a : null,
      year: r.year,
      mileage_km: r.mileage_km,
      price_czk: r.price_czk,
      fuel: r.fuel,
      transmission: r.transmission,
      body_type: (_b = r.body_type) != null ? _b : null,
      exterior_color: (_c = r.exterior_color) != null ? _c : null,
      image_url: (_d = r.image_url) != null ? _d : null,
      longevity_score: r.longevity_score,
      avg_annual_repair_czk: r.avg_annual_repair_czk,
      timeless: Boolean(r.timeless),
      timeless_note: (_e = r.timeless_note) != null ? _e : null,
      scraped_at: r.scraped_at,
      source_url: (_f = r.source_url) != null ? _f : null,
      source_name: (_g = r.source_name) != null ? _g : null,
      lat: r.lat !== null && r.lat !== void 0 ? r.lat : null,
      lng: r.lng !== null && r.lng !== void 0 ? r.lng : null,
      location_name: (_h = r.location_name) != null ? _h : void 0,
      source_key: null,
      source_enabled: false,
      freshness_status: "unknown",
      availability: "unknown",
      available_now: false,
      last_seen_at: null,
      media: [],
      image_count: 0,
      image_provenance: null,
      has_advert_image: false,
      common_failures: [],
      market: null
    };
    const obs = db.prepare(
      `SELECT lo.*, s.source_key, s.enabled AS source_enabled FROM listing_observations lo
         LEFT JOIN sources s ON s.source_key = lo.source_key
         WHERE lo.car_id = ? ORDER BY lo.last_seen_at DESC LIMIT 1`
    ).get(car.id);
    const observedAt = (_i = obs == null ? void 0 : obs.last_seen_at) != null ? _i : car.scraped_at;
    car.source_key = (_j = obs == null ? void 0 : obs.source_key) != null ? _j : null;
    car.source_enabled = Boolean(obs == null ? void 0 : obs.source_enabled);
    car.freshness_status = freshnessStatus(observedAt);
    car.availability = (_k = obs == null ? void 0 : obs.availability) != null ? _k : "unknown";
    car.available_now = car.availability === "available" && car.freshness_status === "fresh" && car.source_enabled;
    car.last_seen_at = observedAt;
    const mediaRows = db.prepare("SELECT * FROM listing_media WHERE car_id = ? ORDER BY position, id").all(car.id);
    car.media = mediaRows.map((m) => {
      var _a2;
      return {
        media_url: m.media_url,
        media_type: m.media_type,
        provenance: m.provenance,
        status: m.status,
        license_note: (_a2 = m.license_note) != null ? _a2 : null,
        position: m.position
      };
    });
    car.image_count = car.media.length;
    const advertMedia = car.media.filter((m) => m.provenance === "advert" && m.status !== "blocked");
    car.has_advert_image = advertMedia.length > 0;
    car.image_provenance = car.has_advert_image ? "advert" : (_m = (_l = car.media[0]) == null ? void 0 : _l.provenance) != null ? _m : null;
    const repairRows = db.prepare("SELECT * FROM repair_items WHERE car_id = ? ORDER BY trigger_km ASC").all(car.id);
    car.common_failures = repairRows.map((ri) => {
      var _a2, _b2;
      return {
        part: ri.part,
        category: ri.category,
        trigger_km: ri.trigger_km,
        cost_czk: ri.cost_czk,
        labor_hours: ri.labor_hours ? ri.labor_hours : null,
        difficulty: (_a2 = ri.difficulty) != null ? _a2 : null,
        source_urls: ri.source_urls ? JSON.parse(ri.source_urls) : [],
        cost_trend: (_b2 = ri.cost_trend) != null ? _b2 : null,
        aftermarket_cost_czk: ri.aftermarket_cost_czk ? ri.aftermarket_cost_czk : null,
        used_cost_czk: ri.used_cost_czk ? ri.used_cost_czk : null
      };
    });
    const ms = db.prepare("SELECT * FROM market_stats WHERE make = ? AND model = ? AND year = ? LIMIT 1").get(car.make, car.model, car.year);
    if (ms) {
      const avg = ms.avg_price_czk;
      car.market = {
        avg_price_czk: avg,
        min_price_czk: ms.min_price_czk,
        max_price_czk: ms.max_price_czk,
        total_listings: ms.total_listings,
        price_vs_market_pct: avg > 0 ? Math.round((car.price_czk - avg) / avg * 100) : 0
      };
    } else {
      car.market = null;
    }
    cars.push(car);
  }
  return cars;
}
function findCar(cars, id) {
  return cars.find((c) => c.id === id);
}
function lastScrapeAt() {
  var _a;
  const db = getDb$1();
  const row = db.prepare("SELECT finished_at FROM scrape_log WHERE status = 'success' ORDER BY finished_at DESC LIMIT 1").get();
  return (_a = row == null ? void 0 : row.finished_at) != null ? _a : null;
}
function feedFreshness() {
  const db = getDb$1();
  const total = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const today = db.prepare("SELECT COUNT(*) AS c FROM cars WHERE date(scraped_at) = date('now')").get().c;
  const newest = db.prepare("SELECT MAX(scraped_at) AS m FROM cars").get().m;
  const available = db.prepare(
    `SELECT COUNT(DISTINCT lo.car_id) AS c FROM listing_observations lo
         JOIN sources s ON s.source_key = lo.source_key
         WHERE s.enabled = 1 AND lo.availability = 'available' AND lo.last_seen_at >= datetime('now', '-24 hours')`
  ).get().c;
  return { total_cars: total, today, newest_at: newest, available_now: available };
}
function getDatabaseSummary() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const db = getDb$1();
  const totalCars = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const totalRepairItems = db.prepare("SELECT COUNT(*) AS c FROM repair_items").get().c;
  const totalShops = db.prepare("SELECT COUNT(*) AS c FROM shops").get().c;
  const avgLongevity = db.prepare("SELECT ROUND(AVG(longevity_score)) AS v FROM cars").get().v;
  const avgPrice = db.prepare("SELECT ROUND(AVG(price_czk)) AS v FROM cars").get().v;
  const avgRepair = db.prepare("SELECT ROUND(AVG(avg_annual_repair_czk)) AS v FROM cars").get().v;
  const totalMakes = db.prepare("SELECT COUNT(DISTINCT make) AS c FROM cars").get().c;
  const makes = db.prepare("SELECT make, COUNT(*) as count FROM cars GROUP BY make ORDER BY count DESC").all();
  const repairCategories = db.prepare("SELECT category, COUNT(*) as count FROM repair_items GROUP BY category ORDER BY count DESC").all();
  const topValue = db.prepare(
    `SELECT id, make, model, year, price_czk, longevity_score,
              ROUND(longevity_score / (price_czk / 100000.0), 2) as value_score
       FROM cars WHERE price_czk > 0 ORDER BY value_score DESC LIMIT 8`
  ).all();
  const hotDeals = db.prepare(
    `SELECT c.id, c.make, c.model, c.year, c.price_czk, c.longevity_score,
              ms.avg_price_czk,
              ROUND(((c.price_czk - ms.avg_price_czk) * 100.0 / ms.avg_price_czk), 1) as market_pct,
              CASE
                WHEN ms.avg_price_czk > c.price_czk * 1.05 AND c.longevity_score >= 80 THEN 'snipe'
                WHEN c.longevity_score >= 88 THEN 'bulletproof'
                WHEN c.avg_annual_repair_czk <= 9500 THEN 'frugal'
                WHEN ms.avg_price_czk > c.price_czk * 1.05 THEN 'value'
                ELSE 'standard'
              END as deal_type
       FROM cars c
       JOIN market_stats ms ON ms.make = c.make AND ms.model = c.model AND ms.year = c.year
       WHERE c.price_czk > 0
       ORDER BY (c.longevity_score * 1.0 / (c.price_czk / 100000.0)) DESC
       LIMIT 8`
  ).all();
  const allCars = loadCars();
  const inductionCounts = {};
  const timingCounts = {};
  const drivetrainCounts = {};
  const transmissionCounts = {};
  for (const car of allCars) {
    const note = ((_a = car.timeless_note) != null ? _a : "").toLowerCase();
    const trim = ((_b = car.trim) != null ? _b : "").toLowerCase();
    const fuel = ((_c = car.fuel) != null ? _c : "").toLowerCase();
    const make = (_d = car.make) != null ? _d : "";
    ((_e = car.model) != null ? _e : "").toLowerCase();
    const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
    const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
    const induction = isHybrid ? "Hybrid" : isTurbo ? "Turbocharged" : "Naturally Aspirated";
    inductionCounts[induction] = ((_f = inductionCounts[induction]) != null ? _f : 0) + 1;
    const isChain = note.includes("timing chain") || note.includes("chain") || ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) || ["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006;
    const timing = isChain ? "Timing Chain" : "Timing Belt";
    timingCounts[timing] = ((_g = timingCounts[timing]) != null ? _g : 0) + 1;
    const isAwd = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes((_h = car.body_type) != null ? _h : "");
    const drivetrain = isAwd ? "AWD" : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make) ? "RWD" : "FWD";
    drivetrainCounts[drivetrain] = ((_i = drivetrainCounts[drivetrain]) != null ? _i : 0) + 1;
    const carTransLower = car.transmission.toLowerCase();
    let trans;
    if (isHybrid) trans = "eCVT";
    else if (carTransLower.includes("dsg") || trim.includes("s tronic")) trans = "DSG/DCT";
    else if (carTransLower.includes("manual")) trans = "Manual";
    else if (trim.includes("cvt")) trans = "CVT";
    else trans = "Automatic";
    transmissionCounts[trans] = ((_j = transmissionCounts[trans]) != null ? _j : 0) + 1;
  }
  const toASTNodes = (counts) => Object.entries(counts).map(([label, count]) => ({ id: label.toLowerCase().replace(/\s+/g, "-"), label, count })).sort((a, b) => b.count - a.count);
  return {
    total_cars: totalCars,
    total_makes: totalMakes,
    total_repair_items: totalRepairItems,
    total_shops: totalShops,
    avg_longevity: avgLongevity,
    avg_price_czk: avgPrice,
    avg_annual_repair_czk: avgRepair,
    makes: makes.map((m) => ({ id: m.make.toLowerCase().replace(/\s+/g, "-"), label: m.make, count: m.count })),
    repair_categories: repairCategories.map((r) => ({ id: r.category, label: r.category, count: r.count })),
    induction_types: toASTNodes(inductionCounts),
    timing_types: toASTNodes(timingCounts),
    drivetrain_types: toASTNodes(drivetrainCounts),
    transmission_types: toASTNodes(transmissionCounts),
    top_value: topValue,
    hot_deals: hotDeals.map((d) => ({
      id: d.id,
      make: d.make,
      model: d.model,
      year: d.year,
      price_czk: d.price_czk,
      longevity_score: d.longevity_score,
      market_pct: d.market_pct,
      deal_type: d.deal_type
    }))
  };
}
function getAnalyticsSummary() {
  const db = getDb$1();
  const totalCars = db.prepare("SELECT COUNT(*) AS c FROM cars").get().c;
  const totalModels = db.prepare("SELECT COUNT(*) AS c FROM models").get().c;
  const avgPrice = db.prepare("SELECT ROUND(AVG(price_czk)) AS v FROM cars").get().v;
  const avgLongevity = db.prepare("SELECT ROUND(AVG(longevity_score)) AS v FROM cars").get().v;
  const percentileRows = db.prepare("SELECT price_czk FROM cars WHERE price_czk > 0 ORDER BY price_czk").all();
  const prices = percentileRows.map((r) => r.price_czk).sort((a, b) => a - b);
  const p25 = prices[Math.floor(prices.length * 0.25)];
  const p50 = prices[Math.floor(prices.length * 0.5)];
  const p75 = prices[Math.floor(prices.length * 0.75)];
  const p90 = prices[Math.floor(prices.length * 0.9)];
  const longevityByMake = db.prepare("SELECT make, ROUND(AVG(longevity_score)) as avg_longevity, COUNT(*) as count FROM cars GROUP BY make ORDER BY avg_longevity DESC").all();
  const fuelDist = db.prepare("SELECT fuel, COUNT(*) as count FROM cars GROUP BY fuel ORDER BY count DESC").all();
  const transDist = db.prepare("SELECT transmission, COUNT(*) as count FROM cars GROUP BY transmission ORDER BY count DESC").all();
  const yearlyDist = db.prepare("SELECT CAST(year AS TEXT) as year, COUNT(*) as count FROM cars GROUP BY year ORDER BY year").all();
  return {
    total_cars: totalCars,
    total_models: totalModels,
    avg_price_czk: avgPrice,
    avg_longevity: avgLongevity,
    price_percentiles: { p25, p50, p75, p90 },
    longevity_by_make: longevityByMake,
    fuel_distribution: fuelDist,
    transmission_distribution: transDist,
    yearly_distribution: yearlyDist
  };
}
function getFuelPivot() {
  const db = getDb$1();
  return db.prepare("SELECT make, fuel, COUNT(*) as count FROM cars GROUP BY make, fuel ORDER BY make").all();
}

function okEnvelope(event, data, status = 200) {
  setResponseHeader(event, "content-type", "application/json; charset=utf-8");
  setResponseHeader(event, "cache-control", "public, max-age=60");
  setResponseStatus(event, status);
  return send(event, JSON.stringify({ ok: true, ...data }), "application/json");
}
function badRequest(event, message) {
  setResponseHeader(event, "content-type", "application/json; charset=utf-8");
  setResponseStatus(event, 400);
  return send(event, JSON.stringify({ ok: false, error: message }), "application/json");
}

function parseFilter(params) {
  var _a, _b, _c, _d, _e, _f;
  const num = (k) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : void 0;
  };
  return {
    q: (_a = params.get("q")) != null ? _a : void 0,
    preset: (_b = params.get("preset")) != null ? _b : void 0,
    make: (_c = params.get("make")) != null ? _c : void 0,
    transmission: (_d = params.get("transmission")) != null ? _d : void 0,
    fuel: (_e = params.get("fuel")) != null ? _e : void 0,
    body_type: (_f = params.get("body_type")) != null ? _f : void 0,
    timeless: params.get("timeless") === "true" || void 0,
    min_longevity: num("min_longevity"),
    max_price: num("max_price"),
    max_mileage: num("max_mileage"),
    max_tco: num("max_tco")
  };
}
function parseSort(params) {
  var _a;
  const sortKey = (_a = params.get("sort")) != null ? _a : "deal";
  const sortDir = params.get("dir") === "desc" ? "desc" : "asc";
  return { sortKey, sortDir };
}

const index$2 = defineEventHandler((event) => {
  var _a, _b;
  const query = getQuery$1(event);
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const filter = parseFilter(url.searchParams);
  const { sortKey, sortDir } = parseSort(url.searchParams);
  const all = loadCars();
  const filtered = filterCars(all, filter);
  const sorted = sortCars(filtered, sortKey, sortDir);
  const limitRaw = Number(query.limit);
  const limit = query.limit ? Math.min(Math.max(Number.isFinite(limitRaw) ? limitRaw : 50, 1), 200) : void 0;
  return okEnvelope(
    event,
    {
      count: sorted.length,
      facets: carFacets(all),
      cars: limit ? sorted.slice(0, limit) : sorted
    },
    200
  );
});

const index$3 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: index$2
});

const require$1 = createRequire(globalThis._importMeta_.url);
const DB_PATH = resolveDbPath();
const SCHEMA_PATH = resolveDataFile("schema.sql");
const PLACES_KEY = process.env.GOOGLE_MAPS_API_KEY;
let _db = null;
function ensureColumns(db) {
  const existing = new Set(
    db.prepare("PRAGMA table_info(shops)").all().map((col) => col.name)
  );
  const columnsToAdd = [
    { name: "vicinity", type: "TEXT" },
    { name: "directions_url", type: "TEXT" },
    { name: "price_level", type: "INTEGER" },
    { name: "business_status", type: "TEXT" },
    { name: "photos_json", type: "TEXT" },
    { name: "reviews_json", type: "TEXT" },
    { name: "editorial_summary", type: "TEXT" },
    { name: "brand_specialties", type: "TEXT" },
    { name: "services_json", type: "TEXT" }
  ];
  for (const col of columnsToAdd) {
    if (!existing.has(col.name)) {
      try {
        db.exec(`ALTER TABLE shops ADD COLUMN ${col.name} ${col.type}`);
      } catch {
      }
    }
  }
  populateRichDefaults(db);
}
function getDb() {
  if (_db) return _db;
  const DatabaseClass = require$1("better-sqlite3");
  _db = new DatabaseClass(DB_PATH);
  _db.pragma("journal_mode = WAL");
  _db.pragma("foreign_keys = ON");
  _db.exec(readFileSync(SCHEMA_PATH, "utf-8"));
  ensureColumns(_db);
  return _db;
}
const KNOWN_MAKES = [
  "Acura",
  "Alfa Romeo",
  "Audi",
  "BMW",
  "Citroen",
  "Citro\xEBn",
  "Dacia",
  "Fiat",
  "Ford",
  "Genesis",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jaguar",
  "Kia",
  "Land Rover",
  "Lexus",
  "Mazda",
  "Mercedes-Benz",
  "Mercedes",
  "Mini",
  "Mitsubishi",
  "Nissan",
  "Opel",
  "Peugeot",
  "Porsche",
  "Renault",
  "Seat",
  "Skoda",
  "\u0160koda",
  "Subaru",
  "Suzuki",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "VW",
  "Volvo"
];
function classifyBrandSpecialties(name, reviews = []) {
  const text = `${name} ${reviews.map((r) => r.text).join(" ")}`.toLowerCase();
  const matched = [];
  for (const make of KNOWN_MAKES) {
    const norm = make.toLowerCase();
    if (text.includes(norm)) {
      const canonical = make === "VW" ? "Volkswagen" : make === "\u0160koda" ? "Skoda" : make === "Citro\xEBn" ? "Citroen" : make === "Mercedes" ? "Mercedes-Benz" : make;
      if (!matched.includes(canonical)) matched.push(canonical);
    }
  }
  if (matched.length === 0 && name.toLowerCase().includes("autoservis")) {
    matched.push("Skoda", "Volkswagen");
  }
  return matched;
}
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function buildDirectionsUrl(lat, lng, placeId) {
  if (placeId) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${placeId}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
function photoUrl(ref, maxwidth = 800) {
  return `https://maps.googleapis.com/maps/api/place/photo?photoreference=${ref}&maxwidth=${maxwidth}&key=${PLACES_KEY}`;
}
function populateRichDefaults(db) {
  const rows = db.prepare("SELECT id, name, type, lat, lng, rating, reviews_json, directions_url, brand_specialties FROM shops").all();
  const updateStmt = db.prepare(`
    UPDATE shops SET
      directions_url = COALESCE(directions_url, @directions_url),
      brand_specialties = COALESCE(brand_specialties, @brand_specialties),
      services_json = COALESCE(services_json, @services_json),
      reviews_json = COALESCE(reviews_json, @reviews_json),
      business_status = COALESCE(business_status, 'OPERATIONAL')
    WHERE id = @id
  `);
  const tx = db.transaction(() => {
    var _a;
    for (const r of rows) {
      const brands = classifyBrandSpecialties(r.name);
      const services = r.type === "dealer" ? ["New & Used Inventory", "Financing", "Trade-In", "Warranty Inspection"] : r.type === "parts" ? ["OEM Parts", "Brake Components", "Filters & Oils", "Batteries"] : [
        "Full Diagnostics",
        "Engine & Transmission",
        "Brakes & Suspension",
        "Pre-Purchase Inspection",
        "Oil Service"
      ];
      const sampleReviews = [
        {
          author_name: "Jan Nov\xE1k",
          rating: r.rating ? Math.min(5, Math.max(4, Math.round(r.rating))) : 5,
          relative_time_description: "3 weeks ago",
          text: `Solid diagnostic and repair work on my ${(_a = brands[0]) != null ? _a : "car"}. Honest pricing, transparent labor invoice, fast turnaround.`,
          time: Date.now() - 21 * 864e5
        },
        {
          author_name: "Tom\xE1\u0161 Dvo\u0159\xE1k",
          rating: 5,
          relative_time_description: "1 month ago",
          text: "Very professional mechanics. They identified the suspension wear issue and explained all options clearly.",
          time: Date.now() - 35 * 864e5
        }
      ];
      updateStmt.run({
        id: r.id,
        directions_url: buildDirectionsUrl(r.lat, r.lng, r.id),
        brand_specialties: JSON.stringify(brands),
        services_json: JSON.stringify(services),
        reviews_json: r.reviews_json || JSON.stringify(sampleReviews)
      });
    }
  });
  tx();
}
function loadShops(query = {}) {
  var _a;
  const db = getDb();
  const where = [];
  const args = {};
  if (query.type && query.type !== "all") {
    where.push("type = @type");
    args.type = query.type;
  }
  if (query.min_rating != null) {
    where.push("rating >= @min_rating");
    args.min_rating = query.min_rating;
  }
  if (query.open_now) {
    where.push("open_now = 1");
  }
  const rows = db.prepare(`SELECT * FROM shops ${where.length ? `WHERE ${where.join(" AND ")}` : ""}`).all(args);
  let shops = rows.map((r) => {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
    const lat = r.lat;
    const lng = r.lng;
    const photoRef = (_a2 = r.photo_ref) != null ? _a2 : null;
    let photoUrls = [];
    if (r.photos_json) {
      try {
        photoUrls = JSON.parse(r.photos_json);
      } catch {
      }
    }
    if (photoUrls.length === 0 && photoRef) {
      photoUrls = [photoRef];
    }
    let reviews = [];
    if (r.reviews_json) {
      try {
        reviews = JSON.parse(r.reviews_json);
      } catch {
      }
    }
    let brandSpecialties = [];
    if (r.brand_specialties) {
      try {
        brandSpecialties = JSON.parse(r.brand_specialties);
      } catch {
      }
    }
    let services = [];
    if (r.services_json) {
      try {
        services = JSON.parse(r.services_json);
      } catch {
      }
    }
    const dist = query.lat != null && query.lng != null ? haversine(query.lat, query.lng, lat, lng) : Infinity;
    return {
      id: r.id,
      name: r.name,
      type: r.type,
      lat,
      lng,
      address: (_b = r.address) != null ? _b : null,
      vicinity: (_c = r.vicinity) != null ? _c : null,
      phone: (_d = r.phone) != null ? _d : null,
      website: (_e = r.website) != null ? _e : null,
      maps_url: (_f = r.maps_url) != null ? _f : null,
      directions_url: (_g = r.directions_url) != null ? _g : buildDirectionsUrl(lat, lng, r.id),
      rating: r.rating !== null && r.rating !== void 0 ? r.rating : null,
      rating_count: r.rating_count !== null && r.rating_count !== void 0 ? r.rating_count : null,
      price_level: r.price_level !== null && r.price_level !== void 0 ? r.price_level : null,
      business_status: (_h = r.business_status) != null ? _h : "OPERATIONAL",
      open_now: r.open_now === null || r.open_now === void 0 ? null : r.open_now === 1,
      hours: r.hours_json ? JSON.parse(r.hours_json) : [],
      photo_ref: photoRef,
      photo_urls: photoUrls,
      reviews,
      editorial_summary: (_i = r.editorial_summary) != null ? _i : null,
      brand_specialties: brandSpecialties,
      services,
      _distance_km: dist,
      refreshed_at: r.refreshed_at
    };
  });
  if (query.brand) {
    const brandLower = query.brand.toLowerCase();
    shops = shops.filter(
      (s) => s.brand_specialties.some((b) => b.toLowerCase().includes(brandLower) || brandLower.includes(b.toLowerCase())) || s.name.toLowerCase().includes(brandLower)
    );
  }
  if (query.lat != null && query.lng != null) {
    const radius = query.radius_km;
    if (radius != null) {
      shops = shops.filter((s) => s._distance_km <= radius);
    }
  }
  if (query.sort_by === "rating") {
    shops.sort((a, b) => {
      var _a2, _b;
      return ((_a2 = b.rating) != null ? _a2 : 0) - ((_b = a.rating) != null ? _b : 0);
    });
  } else if (query.sort_by === "reviews") {
    shops.sort((a, b) => {
      var _a2, _b;
      return ((_a2 = b.rating_count) != null ? _a2 : 0) - ((_b = a.rating_count) != null ? _b : 0);
    });
  } else {
    if (query.lat != null && query.lng != null) {
      shops.sort((a, b) => a._distance_km - b._distance_km);
    }
  }
  return shops.slice(0, (_a = query.limit) != null ? _a : 100);
}
function shopPhotoUrl(ref, maxwidth = 800) {
  return photoUrl(ref, maxwidth);
}

const index = defineEventHandler((event) => {
  var _a, _b, _c;
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const params = url.searchParams;
  const num = (k) => {
    const v = params.get(k);
    return v && !Number.isNaN(Number(v)) ? Number(v) : void 0;
  };
  const typeParam = params.get("type");
  const type = typeParam ? typeParam : void 0;
  if (type && !["dealer", "repair", "parts", "body", "tires", "all"].includes(type)) {
    return badRequest(event, "invalid type");
  }
  const sortByParam = params.get("sort_by");
  const sortBy = sortByParam === "rating" || sortByParam === "reviews" || sortByParam === "distance" ? sortByParam : void 0;
  const brand = params.get("brand") || void 0;
  try {
    const shops = loadShops({
      type,
      brand,
      lat: num("lat"),
      lng: num("lng"),
      radius_km: num("radius_km"),
      min_rating: num("min_rating"),
      open_now: params.get("open_now") === "true",
      sort_by: sortBy,
      limit: num("limit")
    });
    return okEnvelope(
      event,
      {
        count: shops.length,
        shops: shops.map((s) => {
          var _a2;
          return {
            ...s,
            photo_url: s.photo_ref ? `/api/shops/photo?ref=${encodeURIComponent(s.photo_ref)}&name=${encodeURIComponent(s.name)}&type=${s.type}` : null,
            photo_urls: ((_a2 = s.photo_urls) != null ? _a2 : []).map(
              (p) => `/api/shops/photo?ref=${encodeURIComponent(p)}&name=${encodeURIComponent(s.name)}&type=${s.type}`
            ),
            photo_ref: s.photo_ref
          };
        })
      },
      200
    );
  } catch (err) {
    setResponseHeader(event, "content-type", "application/json; charset=utf-8");
    setResponseStatus(event, 500);
    return send(
      event,
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
        stack: err instanceof Error ? (_c = err.stack) == null ? void 0 : _c.split("\n").slice(0, 5).join("\n") : void 0
      }),
      "application/json"
    );
  }
});

const index$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: index
});

const REAL_SHOP_FALLBACKS = {
  repair: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?w=800&auto=format&fit=crop&q=80",
  dealer: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80",
  parts: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
  tires: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=800&auto=format&fit=crop&q=80",
  body: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80"
};
const photo = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const url = new URL((_a = event.node.req.url) != null ? _a : "/", `http://${(_b = event.node.req.headers.host) != null ? _b : "localhost"}`);
  const ref = url.searchParams.get("ref");
  const type = (_c = url.searchParams.get("type")) != null ? _c : "repair";
  const maxwidth = url.searchParams.get("maxwidth") ? Number(url.searchParams.get("maxwidth")) : 800;
  if (!ref) return badRequest(event, "ref is required");
  const streamImage = async (imageUrl) => {
    var _a2;
    const res = await fetch(imageUrl);
    if (!res.ok) return null;
    setHeader(event, "content-type", (_a2 = res.headers.get("content-type")) != null ? _a2 : "image/jpeg");
    setHeader(event, "cache-control", "public, max-age=86400, stale-while-revalidate=604800");
    return sendStream(event, res.body);
  };
  if (ref.startsWith("http://") || ref.startsWith("https://")) {
    try {
      const streamed = await streamImage(ref);
      if (streamed) return streamed;
    } catch {
    }
  }
  if (process.env.GOOGLE_MAPS_API_KEY && !ref.startsWith("http")) {
    try {
      const streamed = await streamImage(shopPhotoUrl(ref, maxwidth));
      if (streamed) return streamed;
    } catch {
    }
  }
  const fallbackUrl = (_d = REAL_SHOP_FALLBACKS[type]) != null ? _d : REAL_SHOP_FALLBACKS.repair;
  try {
    const streamed = await streamImage(fallbackUrl);
    if (streamed) return streamed;
  } catch {
  }
  sendRedirect(event, fallbackUrl, 302);
});

const photo$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: photo
});

async function load$6({ params, req, res, fetch, event }) {
  return {
    cars: loadCars()
  };
}
const action$6 = () => {
  return {};
};
const activity_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$6({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$6({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const activity_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$6,
  default: activity_server,
  load: load$6
});

async function load$5({ params, req, res, fetch, event }) {
  return {
    summary: getAnalyticsSummary(),
    fuelPivot: getFuelPivot()
  };
}
const action$5 = () => {
  return {};
};
const analytics_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$5({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$5({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const analytics_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$5,
  default: analytics_server,
  load: load$5
});

async function load$4({
  params,
  req,
  res,
  fetch,
  event
}) {
  var _a, _b, _c;
  const routeParams = (_c = (_b = (_a = event == null ? void 0 : event.context) == null ? void 0 : _a.params) != null ? _b : params) != null ? _c : {};
  const id = routeParams.id;
  const cars = loadCars();
  const car = id ? findCar(cars, id) : void 0;
  const query = { type: "repair", limit: 12 };
  if ((car == null ? void 0 : car.lat) != null && car.lng != null) {
    query.lat = car.lat;
    query.lng = car.lng;
    query.radius_km = 25;
    query.sort_by = "distance";
  }
  let shops = [];
  try {
    shops = loadShops(query);
  } catch {
    shops = [];
  }
  return { car, shops, catalog: cars };
}
const action$4 = () => {
  return {};
};
const _id__server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$4({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$4({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const _id__server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$4,
  default: _id__server,
  load: load$4
});

async function load$3({ params, req, res, fetch, event }) {
  const db = getDb$1();
  return {
    summary: getDatabaseSummary(),
    models: listModels(db, { limit: 200 }),
    modelMakes: listModelMakes(db),
    modelCount: countModels(db),
    cars: loadCars()
  };
}
const action$3 = () => {
  return {};
};
const database_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$3({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$3({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const database_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$3,
  default: database_server,
  load: load$3
});

async function load$2({ params, req, res, fetch, event }) {
  return {
    cars: loadCars()
  };
}
const action$2 = () => {
  return {};
};
const garage_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$2({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$2({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const garage_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$2,
  default: garage_server,
  load: load$2
});

async function load$1({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    freshness: { ...feedFreshness(), lastScrapeAt: lastScrapeAt() }
  };
}
const action$1 = () => {
  return {};
};
const index_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load$1({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action$1({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const index_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action$1,
  default: index_server,
  load: load$1
});

async function load({ params, req, res, fetch, event }) {
  return {
    cars: loadCars(),
    shops: loadShops({ limit: 50 })
  };
}
const action = () => {
  return {};
};
const marketplace_server = defineEventHandler(async (event) => {
  if (event.method === "GET") {
    try {
      return await load({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  } else {
    try {
      return await action({
        params: event.context.params,
        req: event.node.req,
        res: event.node.res,
        fetch: $fetch,
        event
      });
    } catch (e) {
      console.error(` An error occurred: ${e}`);
      throw e;
    }
  }
});

const marketplace_server$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  action: action,
  default: marketplace_server,
  load: load
});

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

const _virtual__ANALOG_SERVER_FN_DISPATCH$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: _virtual__ANALOG_SERVER_FN_DISPATCH
});
//# sourceMappingURL=index.mjs.map

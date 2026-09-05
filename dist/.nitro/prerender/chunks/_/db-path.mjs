import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { existsSync, mkdirSync, readFileSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename$1 = fileURLToPath(globalThis._importMeta_.url);
const __dirname$1 = dirname(__filename$1);
const require$1 = createRequire(globalThis._importMeta_.url);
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
      const DatabaseClass = require$1("better-sqlite3");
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

export { resolveDataFile as a, resolveDbPath as r };
//# sourceMappingURL=db-path.mjs.map

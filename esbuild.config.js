import { build } from "esbuild";

const isWatch = process.argv.includes("--watch");

const ctx = await build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "node",
  target: "node18",
  format: "esm",
  outfile: "dist/index.js",
  sourcemap: true,
  minify: false,
  banner: {
    js: "#!/usr/bin/env node",
  },
  external: [],
  logLevel: "info",
});

if (!isWatch) {
  process.exit(0);
}

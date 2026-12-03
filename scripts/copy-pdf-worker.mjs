// Copies the pdf.js worker into public/ so the resume viewer can load it.
// Runs before dev and build, so the worker always matches the installed pdfjs-dist.
import { copyFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const src = require.resolve("pdfjs-dist/build/pdf.worker.min.mjs");
copyFileSync(src, new URL("../public/pdf.worker.min.mjs", import.meta.url));

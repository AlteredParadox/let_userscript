#!/usr/bin/env node
// Generates lowendtalk-lite.user.js from lowendtalk-modern.user.js.
//
// The two scripts share one source. This copies it with the LETM_LITE flag
// turned on and the userscript metadata swapped, so every fix made to the
// main script lands in lite on the next build. Run after any change:
//
//     node build-lite.js
//
// `node build-lite.js --check` exits non-zero if the committed lite file is
// out of date, without writing anything.
"use strict";
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "lowendtalk-modern.user.js");
const OUT = path.join(__dirname, "lowendtalk-lite.user.js");
const RAW = "https://raw.githubusercontent.com/AlteredParadox/let_userscript/main/";

let text = fs.readFileSync(SRC, "utf8");

// Each replacement must hit exactly once, so a reworded source line fails
// the build loudly instead of silently shipping a half-converted file.
function swap(from, to) {
  const parts = text.split(from);
  if (parts.length !== 2) {
    throw new Error(
      `build-lite: expected exactly one match for ${JSON.stringify(from)}, found ${parts.length - 1}`,
    );
  }
  text = parts.join(to);
}
function swapLine(key, value) {
  const re = new RegExp(`^// @${key}\\s+.*$`, "m");
  if (!re.test(text)) throw new Error(`build-lite: no @${key} line`);
  text = text.replace(re, `// @${key.padEnd(12)} ${value}`);
}

swapLine("name", "LowEndTalk Lite — Full Width + Tools");
swapLine(
  "description",
  "LowEndTalk at full width in its stock look (no re-theming), with optional dense rows and condensed header — plus user monitoring, Pushover alerts, category watching, per-user ignore, quote collapsing and image limits",
);
swapLine("downloadURL", RAW + "lowendtalk-lite.user.js");
swapLine("updateURL", RAW + "lowendtalk-lite.user.js");
swap(
  " * LowEndTalk Compact — Modern (Graphite)\n",
  " * LowEndTalk Lite — Full Width + Tools\n" +
    " *\n" +
    " * GENERATED FILE — do not edit. Built from lowendtalk-modern.user.js by\n" +
    " * build-lite.js; make changes there and re-run the build.\n",
);
swap("  var LETM_LITE = false;\n", "  var LETM_LITE = true;\n");

if (process.argv.includes("--check")) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (current !== text) {
    console.error("lowendtalk-lite.user.js is out of date — run: node build-lite.js");
    process.exit(1);
  }
  console.log("lowendtalk-lite.user.js is up to date");
} else {
  fs.writeFileSync(OUT, text);
  console.log("wrote " + path.basename(OUT));
}

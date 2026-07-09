// BUILD THE AWESOME LIST README (B1) from the researched entries.json.
// Emits an awesome-lint-friendly README.md. Re-run whenever entries change.
//
// Run: node oss/awesome-security-questionnaires/build-list.mjs

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(__dirname, "entries.json"), "utf8"));

// Match GitHub's heading-anchor algorithm exactly (lowercase, strip anything that
// isn't a word char / whitespace / hyphen, then each whitespace → hyphen, no
// collapsing). "Frameworks & question banks" → "frameworks--question-banks".
const slug = (s) => s.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s/g, "-");

const lines = [];
lines.push("# Awesome Security Questionnaires [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)");
lines.push("");
lines.push("> A curated list of resources for the **answerer's side** of security questionnaires — the vendor or seller who has to fill one out.");
lines.push("");
lines.push(
  "Most security-questionnaire tooling on GitHub is built for the *buyer / reviewer* (third-party risk management). This list is the opposite: frameworks, response tools, trust-center tooling, templates, guides, and communities for the team that receives a SIG, CAIQ, or bespoke questionnaire and has to answer it — accurately, traceably, and fast.",
);
lines.push("");

// Contents
lines.push("## Contents");
lines.push("");
// awesome-lint forbids "Contributing" in the ToC (the section itself still ships).
for (const cat of data.categories) lines.push(`- [${cat.name}](#${slug(cat.name)})`);
lines.push("");

// Sections
for (const cat of data.categories) {
  lines.push(`## ${cat.name}`);
  lines.push("");
  if (cat.description) {
    lines.push(cat.description.replace(/\.?$/, "."));
    lines.push("");
  }
  for (const e of cat.entries) {
    const desc = (e.description || "").trim().replace(/\.?$/, ".");
    lines.push(`- [${e.name}](${e.url}) - ${desc}`);
  }
  lines.push("");
}

lines.push("## Contributing");
lines.push("");
lines.push("Contributions are welcome! Read the [contribution guidelines](contributing.md) first. Add resources for the *answerer's* side, with a real link and a neutral one-line description.");
lines.push("");
// NOTE: awesome-lint forbids a "## License" section in the readme — the CC0 waiver
// lives in the separate `license` file only.

writeFileSync(join(__dirname, "readme.md"), lines.join("\n"));

const total = data.categories.reduce((n, c) => n + c.entries.length, 0);
console.log(`readme.md built: ${data.categories.length} categories, ${total} entries`);

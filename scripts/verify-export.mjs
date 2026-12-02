import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

if (!fs.existsSync(outDir)) {
  console.error("ERROR: out/ directory not found. Run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walk(outDir).filter((file) => file.endsWith(".html"));
const issues = [];

const PLACEHOLDER_ALTS = new Set([
  "image",
  "logo",
  "photo",
  "some alternative text",
  "placeholder",
]);

for (const file of htmlFiles) {
  const rel = path.relative(outDir, file);
  const html = fs.readFileSync(file, "utf8");

  // 1. Check <html lang="...">
  const langMatch = html.match(/<html[^>]*\blang="([^"]*)"/i);
  if (!langMatch || !langMatch[1].trim()) {
    issues.push({ file: rel, check: "html_lang", detail: "Missing or empty html[lang]" });
  }

  // 2. Check <title> exists and has no duplicate brand suffix
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    issues.push({ file: rel, check: "title", detail: "Missing <title>" });
  } else if ((titleMatch[1].match(/NormTürk/g) || []).length > 1) {
    issues.push({
      file: rel,
      check: "duplicate_title_brand",
      detail: titleMatch[1],
    });
  }

  // 3. Check exactly 1 <h1> on real content pages (excluding Next.js internal _not-found)
  if (!rel.startsWith("_not-found")) {
    const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
    if (h1Matches.length !== 1) {
      issues.push({
        file: rel,
        check: "h1_count",
        detail: `Expected 1 <h1>, found ${h1Matches.length}`,
      });
    }
  }

  // 4. Check internal href/src basePath prefix (/st/) and target existence
  const attrRegex = /\b(?:href|src)="(\/[^"]*)"/g;
  let attrMatch;
  while ((attrMatch = attrRegex.exec(html)) !== null) {
    const raw = attrMatch[1];
    if (raw.startsWith("//")) continue;
    if (!raw.startsWith("/st/") && raw !== "/st") {
      issues.push({ file: rel, check: "missing_basePath", detail: raw });
      continue;
    }
    if (raw.startsWith("/st/st/")) {
      issues.push({ file: rel, check: "double_basePath", detail: raw });
      continue;
    }
    const clean = raw.split("#")[0].split("?")[0];
    if (clean === "/st" || clean === "/st/") continue;
    const sub = clean.slice("/st/".length);
    const asFile = path.join(outDir, sub);
    const asIndex = path.join(outDir, sub, "index.html");
    if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
      issues.push({ file: rel, check: "broken_internal_target", detail: raw });
    }
  }

  // 5. Check placeholder alt text on <img>
  const imgAltRegex = /<img\b[^>]*\balt="([^"]*)"/gi;
  let imgMatch;
  while ((imgMatch = imgAltRegex.exec(html)) !== null) {
    const normalized = imgMatch[1].trim().toLowerCase();
    if (PLACEHOLDER_ALTS.has(normalized)) {
      issues.push({
        file: rel,
        check: "placeholder_alt",
        detail: imgMatch[1],
      });
    }
  }

  // 6. Check forbidden technical jargon ("statik" / "SSG") in visible Turkish copy
  if (!rel.startsWith("en/") && !rel.startsWith("_not-found")) {
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
    if (bodyMatch) {
      const visibleText = bodyMatch[1]
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      const forbidden = visibleText.match(/\b(statik\w*|ssg)\b/gi);
      if (forbidden) {
        issues.push({
          file: rel,
          check: "forbidden_tr_term",
          detail: [...new Set(forbidden)].join(", "),
        });
      }
    }
  }
}

// 7. Required root export artifacts
const requiredArtifacts = [
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
  "icon.svg",
  "og-normturk.png",
  "og-normturk-en.png",
];
for (const artifact of requiredArtifacts) {
  if (!fs.existsSync(path.join(outDir, artifact))) {
    issues.push({ file: artifact, check: "missing_root_artifact", detail: artifact });
  }
}

console.log(
  `Verified ${htmlFiles.length} HTML files and ${requiredArtifacts.length} root artifacts in out/.`
);

if (issues.length > 0) {
  console.error(`FAIL: Found ${issues.length} issue(s):`);
  console.error(JSON.stringify(issues, null, 2));
  process.exit(1);
}

console.log("PASS: Zero static export, SEO, or accessibility QA issues found.");


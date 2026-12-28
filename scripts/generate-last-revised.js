// Public edit date is independent of medical and legal review dates.
const {execFileSync} = require("node:child_process");
const fs = require("fs");
const path = require("path");

const REPO_ROOT = path.join(__dirname, "..");
// Bruger dagens dato i København-tid frem for UTC — Vercels build-servere kører
// i UTC, så en ren "toISOString()" kunne i et par timer omkring midnat vise
// gårsdagens dato for danske læsere.
const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Copenhagen" }).format(new Date());

function editDate() {
  try {
    const stamp = execFileSync("git", ["show","-s","--format=%cI","HEAD"], {cwd:REPO_ROOT,encoding:"utf8"}).trim();
    return new Intl.DateTimeFormat("en-CA", { timeZone:"Europe/Copenhagen" }).format(new Date(stamp));
  } catch {
    console.warn("Commit date unavailable, using Copenhagen build date");
    return TODAY;
  }
}
const EDITED = editDate();

// ── Medicinsk indhold (bruges i JSON-LD "lastReviewed" på lægemiddelsider) ──
fs.writeFileSync(
  path.join(REPO_ROOT, "src", "data", "last-revised.generated.js"),
  `// Auto-genereret af scripts/generate-last-revised.js — rediger ikke manuelt.\nexport const LAST_REVISED_ISO = ${JSON.stringify(TODAY)};\nexport const SITE_EDITED_ISO = ${JSON.stringify(EDITED)};\n`
);

// ── Juridiske sider (Cookiepolitik + Persondatapolitik) ─────────────────────
fs.writeFileSync(
  path.join(REPO_ROOT, "src", "data", "legal-revised.generated.js"),
  `// Auto-genereret af scripts/generate-last-revised.js — rediger ikke manuelt.\nexport const COOKIE_REVISED_ISO = ${JSON.stringify(TODAY)};\nexport const PRIVACY_REVISED_ISO = ${JSON.stringify(TODAY)};\n`
);

console.log(`Sidst revideret-dato genereret: ${TODAY}`);

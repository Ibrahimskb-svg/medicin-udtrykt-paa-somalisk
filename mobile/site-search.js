// Kopieret af build-content.cjs fra src/lib/medicine-search.js. Ret den dér.
import source from "./site-index.json";
import { MEDICINE_ALIASES } from "./medicine-photo-match";
// Fælles søgning efter lægemidler (forsiden og "Min medicinliste").
// Finder på navn, mærkenavn (Panodil, Ipren …) og hvad medicinen bruges til,
// på alle fire sprog uanset hvilket sprog siden vises på.

const indexData = source.index, SLUG_DISPLAY_NAMES = source.names;

// Arabiske skrivemåder af de mest brugte mærkenavne.
const ARABIC_NAMES = {
  atorvastatin: ["أتورفاستاتين", "ليبيتور"],
  diclofenac: ["ديكلوفيناك", "فولتارين"],
  eliquis: ["إليكويس", "أبيكسابان"],
  enalapril: ["إنالابريل"],
  hjertemagnyl: ["أسبرين", "هيارتماغنيل"],
  ibuprofen: ["إيبوبروفين", "بروفين"],
  insulin: ["إنسولين", "أنسولين"],
  losartan: ["لوسارتان"],
  marevan: ["ماريفان", "وارفارين"],
  melatonin: ["ميلاتونين"],
  metformin: ["ميتفورمين", "جلوكوفاج"],
  metoprolol: ["ميتوبرولول"],
  naproxen: ["نابروكسين"],
  paracetamol: ["باراسيتامول", "بنادول"],
  symbicort: ["سيمبيكورت"],
  xarelto: ["زاريلتو", "ريفاروكسابان"],
};

// Hvad medicinen bruges til. Kun ord for det, der allerede står under
// "Anvendelse" på medicinens egen side, plus almindelige hverdagsord for det samme.
const BLOOD_PRESSURE = ["blodtryk", "hypertension", "high blood pressure", "dhiigkar", "dhiig-kar", "ضغط الدم"];
const DIABETES = ["diabetes", "sukkersyge", "blodsukker", "blood sugar", "sonkor", "sonkorow", "macaan", "السكري", "سكر"];
const BLOOD_CLOTS = ["blodprop", "blodpropper", "blodfortyndende", "blood clot", "blood thinner", "xinjir", "dhiig-khafiifiye", "جلطة", "الجلطات", "مميع"];
const ASTHMA = ["astma", "asthma", "kol", "copd", "åndenød", "inhalator", "inhaler", "neef", "neefta", "xiiq", "buufin", "الربو", "ضيق النفس", "بخاخ"];
const JOINT_PAIN = ["smerter", "betændelse", "gigt", "ledsmerter", "muskelsmerter", "pain", "joint pain", "muscle pain", "inflammation", "xanuun", "murqo", "kala-goys", "barar", "ألم", "التهاب", "المفاصل"];
const BACK_PAIN = ["rygsmerter", "ondt i ryggen", "back pain", "dhabar", "الظهر"];
const PERIOD_PAIN = ["menstruationssmerter", "menstruation", "period pain", "caado", "caadada", "الدورة الشهرية"];
const HEADACHE_FEVER = ["hovedpine", "ondt i hovedet", "feber", "tandpine", "headache", "fever", "toothache", "madax-xanuun", "madax xanuun", "qandho", "ilko-xanuun", "ilko xanuun", "صداع", "حمى", "حرارة", "الأسنان"];
const STRONG_PAIN = ["smerter", "stærke smerter", "smertestillende", "opioid", "severe pain", "painkiller", "xanuun", "ألم", "مسكن"];
const HEART_FAILURE = ["hjertesvigt", "heart failure", "wadne-daciifnimo", "wadne daciifnimo", "قصور القلب"];
const SLEEP = ["søvn", "sove", "sovemedicin", "sovepille", "søvnløshed", "søvnbesvær", "sleep", "insomnia", "sleeping pill", "hurdo", "النوم", "الأرق"];

const USE_TERMS = {
  amlodipin: BLOOD_PRESSURE,
  atorvastatin: ["kolesterol", "cholesterol", "kolestarool", "الكوليسترول"],
  diclofenac: [...JOINT_PAIN, ...BACK_PAIN],
  eliquis: [...BLOOD_CLOTS, "atrieflimren", "atrial fibrillation", "الرجفان الأذيني"],
  enalapril: [...BLOOD_PRESSURE, ...HEART_FAILURE],
  hjertemagnyl: BLOOD_CLOTS,
  ibuprofen: [...JOINT_PAIN, ...PERIOD_PAIN, ...HEADACHE_FEVER],
  insulin: DIABETES,
  lamotrigin: ["epilepsi", "epilepsy", "kramper", "krampeanfald", "seizures", "suuxdin", "suuxdinta", "bipolar", "laba-cirifood", "الصرع", "ثنائي القطب"],
  losartan: BLOOD_PRESSURE,
  marevan: [...BLOOD_CLOTS, "atrieflimren", "atrial fibrillation", "الرجفان الأذيني"],
  melatonin: SLEEP,
  metformin: DIABETES,
  metoprolol: [...BLOOD_PRESSURE, ...HEART_FAILURE, "hjertebanken", "palpitations", "wadne garaac", "خفقان"],
  morfin_injektion: STRONG_PAIN,
  morfin_tablet: STRONG_PAIN,
  naproxen: [...JOINT_PAIN, ...BACK_PAIN, ...PERIOD_PAIN],
  pantoprazol: ["mavesyre", "sure opstød", "halsbrand", "refluks", "mavesår", "heartburn", "reflux", "ulcer", "laab-jeex", "gaastrig", "boog caloosha", "حرقة المعدة", "حموضة", "قرحة"],
  paracetamol: ["smerter", "muskelsmerter", "pain", "muscle pain", "xanuun", "murqo", "ألم", "forkølelse", "common cold", "hargab", "زكام", ...HEADACHE_FEVER],
  quetiapin: ["skizofreni", "schizophrenia", "psykose", "psychosis", "bipolar", "laba-cirifood", "dhimir", "الفصام", "الذهان", "ثنائي القطب"],
  sertralin: ["depression", "angst", "anxiety", "niyad-jab", "niyadjab", "welwel", "الاكتئاب", "القلق"],
  symbicort: ASTHMA,
  ventoline: ASTHMA,
  xarelto: BLOOD_CLOTS,
  zopiclon: SLEEP,
};

// Ens skrivemåde: små bogstaver, uden accenter, bindestreger og apostroffer.
// Arabisk: uden vokaltegn, og de forskellige alif/ya/ta marbuta skrives ens.
export function normalizeSearch(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/['’‘`´®]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(" ")
    .map((word) => (/^ال[\u0621-\u064A]{3,}$/.test(word) ? word.slice(2) : word))
    .join(" ")
    .trim();
}

const SEARCH_INDEX = indexData.items.map((item) => {
  const names = [
    item.name,
    ...(item.slug.startsWith("morfin_") ? ["morfin","morfiin","morphine","مورفين"] : []),
    ...(item.slug === "ventoline" ? ["فنتولين"] : []),
    ...Object.values(SLUG_DISPLAY_NAMES[item.slug] ?? {}),
    ...(MEDICINE_ALIASES[item.slug] ?? []),
    ...(ARABIC_NAMES[item.slug] ?? []),
  ].map(normalizeSearch);
  const uses = [
    ...Object.values(indexData.subtitles[item.slug] ?? {}),
    ...(USE_TERMS[item.slug] ?? []),
  ].map(normalizeSearch);
  return { slug: item.slug, names: [...new Set(names)], uses: [...new Set(uses)] };
});

const UNITS = new Set(["tablet", "tabletter", "kapsler", "piller", "medicin", "medicine", "tablets", "kiniin", "kiniinno", "daawo", "daawada", "دواء", "حبوب"]);

const compact = (text) => text.replace(/ /g, "");
// Match fra starten af et ord, så "kol" (KOL) ikke rammer midt inde i andre ord.
const startsAtWord = (term, query) =>
  ` ${term}`.includes(` ${query}`) || compact(term).startsWith(compact(query));

// Antal tastefejl mellem to ord (ombyttede nabobogstaver tæller som én).
function typos(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let older = [];
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    older = previous;
    previous = row;
  }
  return previous[b.length];
}

// Somalisk og arabisk har ikke p, og v skrives ofte f ("barasetamol", "fentolin").
const byEar = (word) => word.replace(/p/g, "b").replace(/v/g, "f");

// Returnerer { slugs, approximate }. approximate = intet passede præcist, og
// det viste er kun forslag til en stavefejl. slugs er null, når feltet er tomt.
export function searchMedicines(text) {
  const query = normalizeSearch(text);
  if (!query) return { slugs: null, approximate: false };

  const byName = SEARCH_INDEX.filter((m) => m.names.some((n) => startsAtWord(n, query)));
  if (byName.length) return { slugs: byName.map((m) => m.slug), approximate: false };
  // Match whole medicine names before individual words like "acid".
  const phrase = " " + query + " ";
  const matches = SEARCH_INDEX.map(m => ({slug:m.slug, terms:m.names.filter(n => n.length >= 4 && phrase.includes(" " + n + " "))}));
  const terms = matches.flatMap(m => m.terms);
  const named = matches.filter(m => m.terms.some(n => !terms.some(t => t.startsWith(n + " "))));
  if (named.length) return {slugs: named.map(m => m.slug), approximate: false};
  const byUse = SEARCH_INDEX.filter((m) => m.uses.some((u) => startsAtWord(u, query)));
  if (byUse.length) return { slugs: byUse.map((m) => m.slug), approximate: false };

  // Ondt i maven: foreslå ikke smertestillende (NSAID og morfin kan gøre det værre).
  if (/(mave|calool|stomach|belly|tummy|بطن|معده)/.test(query) && /(ondt|pine|smerte|xanuun|pain|ache|الم|وجع)/.test(query)) {
    return { slugs: [], approximate: false };
  }

  // "panodil 500 mg", "jeg har hovedpine": prøv ordene hver for sig.
  const words = query.split(" ").filter((w) => w.length >= 4 && !UNITS.has(w));
  // Do not turn an unknown medicine followed by an indication into a list of substitutes.
  if (/(?:^| )(?:tager|take|taking|use|qaataa|اتناول|استخدم) +\p{L}+ +(mod|for|til|لداء|لعلاج) /u.test(query)
      || /^\p{L}{4,} (mod|for|til|لعلاج) /u.test(query) && !UNITS.has(query.split(" ")[0])) {
    return {slugs: [], approximate:false};
  }
  if (query.includes(" ")) {
    const hits = SEARCH_INDEX.filter(m => m.uses.some(t => t.length >= 4 && phrase.includes(" " + t + " ")));
    if (hits.length) return { slugs: hits.map(m => m.slug), approximate: false };
  }

  for (const key of ["names", "uses"]) {
    let best = 3;
    let slugs = [];
    for (const m of SEARCH_INDEX) {
      const terms = (key === "names" ? m.names : m.uses.flatMap(t => t.split(" "))).filter((t) => t.length >= 5);
      for (const w of words) {
        const max = w.length >= 8 ? 2 : 1;
        // To fejl kræver samme første bogstav, ellers foreslås fx pantoprazol for lansoprazol.
        const distance = Math.min(9, ...terms.map((t) => {
          const [a, b] = [byEar(w), byEar(t)];
          const d = typos(a, b, max);
          return d > 1 && a[0] !== b[0] ? 9 : d;
        }));
        if (distance > max) continue;
        if (distance < best) { best = distance; slugs = [m.slug]; }
        else if (distance === best && !slugs.includes(m.slug)) slugs.push(m.slug);
      }
    }
    if (slugs.length) return { slugs, approximate: true };
  }
  return { slugs: [], approximate: false };
}

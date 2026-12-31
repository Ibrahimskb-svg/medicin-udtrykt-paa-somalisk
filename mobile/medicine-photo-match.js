// Kopieret af build-content.cjs fra src/lib/medicine-photo-match.js. Ret den dér.
// Matcher OCR-tekst fra et foto af en medicinæske mod sitets kendte 25
// lægemidler. Bevidst kun mod en lille, kendt liste (ikke fri tekstgenkendelse)
// — det gør matchingen både sikrere (aldrig et gæt på noget forkert) og meget
// mere robust end generel OCR-tolkning ville være.
//
// Hvert opslag har det danske generiske navn (fra slug'en) plus kendte
// handelsnavne, der faktisk står trykt på danske medicinpakninger — fx
// "Imozop" for zopiclon, eller det latinske navn i parentes for Eliquis/Xarelto.
// Både danske OG internationale handelsnavne — mange brugere har medicin
// købt eller sendt fra udlandet (fx Panadol i stedet for det danske Panodil),
// ikke kun fra et dansk apotek. Kun navne vi er helt sikre på reelt refererer
// til netop dette virkestof er med — en forkert alias er værre end en manglende,
// fordi den ville sende nogen hen til information om det forkerte lægemiddel.
export const MEDICINE_ALIASES = {
  amlodipin: ["amlodipin", "norvasc", "istin", "amlodac", "amlor"],
  atorvastatin: ["atorvastatin", "lipitor", "torvast", "zarator", "lipistad"],
  diclofenac: ["diclofenac", "voltaren", "cataflam", "diclomax", "motifene", "diclon", "diclodan", "diclopar", "dicloren", "diklofenak"],
  eliquis: ["eliquis", "apixaban"],
  enalapril: ["enalapril", "renitec", "vasotec", "corodil", "enacodan", "enacecor"],
  hjertemagnyl: ["hjertemagnyl", "magnyl", "hjerdyl", "hjertealbyl", "acetylsalicylsyre", "aspirin"],
  ibuprofen: ["ibuprofen", "ipren", "nurofen", "advil", "brufen", "motrin", "ibumetin", "ibumax", "ibutop"],
  insulin: ["insulin", "actrapid", "insulatard", "novorapid", "fiasp", "humalog", "lantus", "toujeo", "abasaglar", "levemir", "tresiba"],
  lamotrigin: ["lamotrigin", "lamictal", "lamotab", "lamoprim", "lamonor"],
  losartan: ["losartan", "cozaar"],
  marevan: ["marevan", "warfarin", "coumadin"],
  melatonin: ["melatonin", "circadin", "slenyto", "melatal", "mellozzan"],
  metformin: ["metformin", "glucophage"],
  metoprolol: ["metoprolol", "selo-zok", "seloken", "lopressor", "toprol", "bloxazoc", "betaloc zok", "metocar", "succinor"],
  morfin_tablet: ["morfin", "dolcontin", "malfin", "ms contin", "oramorph", "contalgin", "doltard"],
  morfin_injektion: ["morfin injektion", "morfin inj"],
  naproxen: ["naproxen", "naprosyn", "aleve", "bonyl"],
  pantoprazol: ["pantoprazol", "pantoloc", "protonix", "somac", "controloc"],
  paracetamol: ["paracetamol", "pinex", "panodil", "panadol", "tylenol", "acetaminophen", "calpol", "pamol"],
  quetiapin: ["quetiapin", "seroquel", "biquetan"],
  sertralin: ["sertralin", "zoloft", "sertramyl", "sertrone"],
  symbicort: ["symbicort"],
  ventoline: ["ventoline", "salbutamol", "albuterol", "ventolin"],
  xarelto: ["xarelto", "rivaroxaban", "rivaxa"],
  zopiclon: ["zopiclon", "imozop", "zopiclone", "zimovane", "imoclone", "zopinox", "somnols"],
};

// Fjerner accenter/diakritiske tegn og alt andet end bogstaver/tal/mellemrum,
// så "Diclofénac" og "DICLOFENAC®" begge normaliserer til samme streng — OCR
// på et foto giver ofte variation i store/små bogstaver og støj fra logoer.
function normalize(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Kun ét ord-grænse-match tæller (ikke en delstreng midt i et andet ord) —
// ellers ville fx "insulin" fejlagtigt matche inde i et helt andet OCR-ord.
function containsWholeWord(haystack, needle) {
  if (!needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`).test(haystack);
}

// Lad brugeren søge manuelt ved flere mulige fund eller uklar form.
export function matchMedicineFromText(ocrText) {
  const raw=ocrText || "";
  const variants=[raw,raw.replace(/(^|[^\p{L}])[l1|](?=\p{L})/gu,"$1I")].map(normalize);
  const hits=new Map();
  for(const [slug,aliases] of Object.entries(MEDICINE_ALIASES)){
    const alias=aliases.find(a=>variants.some(t=>containsWholeWord(t,normalize(a))));
    if(alias)hits.set(slug,alias);
  }
  if(hits.has("morfin_tablet")||hits.has("morfin_injektion")){
    const text=variants[0];
    const inj=/\b(?:injektion\w*|inj|injection\w*)\b/.test(text);
    const tablet=/\b(?:depot)?tablet(?:ter|s)?\b/.test(text);
    if(inj===tablet)return null;
    hits.delete("morfin_tablet");
    hits.delete("morfin_injektion");
    hits.set(inj?"morfin_injektion":"morfin_tablet","morfin");
  }
  if(hits.size!==1)return null;
  const [slug,alias]=hits.entries().next().value;
  return {slug,alias};
}

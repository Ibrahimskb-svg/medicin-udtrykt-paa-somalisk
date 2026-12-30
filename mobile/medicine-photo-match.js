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

// Returnerer { slug, alias } for det første kendte lægemiddel, hvis navn eller
// handelsnavn findes i den OCR'ede tekst — eller null hvis intet sikkert match.
// Morfin tablet/injektion deler samme generiske navn ("morfin"); et OCR-fund af
// blot "morfin" antages at være tabletformen, da det er langt den almindeligste
// form en patient selv håndterer derhjemme (injektion gives typisk klinisk).
export function matchMedicineFromText(ocrText) {
  const text = ocrText || "";
  // Stort I og lille l ser ens ud i mange skrifttyper, så "Ipren" kan blive læst
  // som "lpren". Findes intet i teksten, som den står, prøves ordene med I forrest.
  return matchText(text) || matchText(text.replace(/(^|[^\p{L}])[l1|](?=\p{L})/gu, "$1I"));
}

function matchText(text) {
  const normalized = normalize(text);
  if (!normalized) return null;

  for (const [slug, aliases] of Object.entries(MEDICINE_ALIASES)) {
    for (const alias of aliases) {
      if (containsWholeWord(normalized, normalize(alias))) {
        return { slug, alias };
      }
    }
  }
  return null;
}

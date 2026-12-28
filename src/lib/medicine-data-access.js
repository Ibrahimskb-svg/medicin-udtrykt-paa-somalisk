// Alt herinde rører siteMedicines (494KB, alle 25 medicin × 4 sprog) — holdt
// i en SEPARAT fil fra site-data-access.js (som kun har det lette
// getIndexData/siteIndex), fordi en delt fil med BÅDE et let og et tungt
// eksport gør det umuligt for bundleren at holde det tunge ude af klient-
// komponenter, der kun har brug for det lette (se site-data-access.js'
// egen kommentar). Importér herfra kun i de komponenter, der rent faktisk
// slår en enkelt medicin op (fx "min liste", alvorligheds-tjekket,
// doseringsskemaet, skranke-kortene) — alle i dag lazy-loadet via
// next/dynamic, så denne fil aldrig havner i et sides første indlæsning.
import { siteMedicines } from "../data/site-data";

export function getMedicine(slug) {
  return siteMedicines.find((item) => item.slug === slug) ?? null;
}

export function getMedicineSlugs() {
  return siteMedicines.map((item) => item.slug);
}

// Genbruger doseringspiktogrammet, der allerede vises på medicinsiden (fx
// "Hal jeer maalintii — Subax ama fiid" for Amlodipin) — samme kilde bruges
// i doseringsskemaet og skranke-kortene, så det aldrig kan afvige.
export function getUsualDosingHint(slug, language) {
  const medicine = getMedicine(slug);
  const pictogram = medicine?.dosagePictogram?.[language] || medicine?.dosagePictogram?.so;
  if (!pictogram || pictogram.length === 0) return null;
  return pictogram.map((p) => p.text).join(" — ");
}

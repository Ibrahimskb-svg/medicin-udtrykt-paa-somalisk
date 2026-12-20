// Kun siteIndex (6,8 KB) — udskilt fra site.js, som ellers trak hele
// medicin-databasen ind i HVER sides klient-bundle, bare fordi fx
// AppNavbar importerede en helt anden, sprog-tema-relateret funktion fra
// samme fil. Opslag på en ENKELT medicin (getMedicine, getUsualDosingHint
// m.fl., som alle rører siteMedicines på 494KB) ligger bevidst i den
// separate medicine-data-access.js — IKKE her — så en klient-komponent,
// der kun har brug for index-data (fx forsiden), aldrig får hele
// medicin-databasen med i sin bundle, heller ikke selvom andre dele af
// appen (lazy-loadede modaler) importerer den tunge fil et andet sted fra.
import { siteIndex } from "../data/site-data";

export function getIndexData() {
  return siteIndex;
}

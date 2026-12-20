// Udskilt fra site-data-access.js: den fil importeres også af klient-
// komponenter (fx site-index.jsx, via getIndexData), og et modul-niveau
// Object.fromEntries(siteMedicines.map(...)) kører ALTID ved import af
// modulet — uanset om nogen rent faktisk bruger eksporten. Det betød, at
// hele 494KB-medicindatabasen blev taget med i klient-bundlen, bare fordi
// den delte fil blev importeret for noget helt andet (getIndexData).
// Denne fil importeres kun fra server-komponenter (app/page.jsx), så
// beregningen aldrig rammer klient-bundlen.
import { siteMedicines } from "../data/site-data";

// Korte, allerede-oversatte "hvad er det"-sætninger pr. medicin (samme tekst
// som toppen af selve medicinsiden) — genbruges som forhåndsvisning i
// medicinlisten, så man kan se lidt info før man åbner hele siden.
export const MEDICINE_INTRO_BOX = Object.fromEntries(
  siteMedicines.map((medicine) => [
    medicine.slug,
    {
      so: medicine.translations?.so?.introBox ?? "",
      da: medicine.translations?.da?.introBox ?? "",
      en: medicine.translations?.en?.introBox ?? "",
      ar: medicine.translations?.ar?.introBox ?? "",
    },
  ]),
);

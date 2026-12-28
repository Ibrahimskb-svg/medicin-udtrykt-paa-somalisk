// Faresignaler til "Er dette alvorligt?". Hver tekst er begyndelsen på en dansk
// linje i bivirknings- eller advarselslisten i site-data.js. Linjen vises rødt
// med 112 og lægevagt på alle fire sprog. Ændres den danske linje, skal
// begyndelsen også rettes her. "npm run check-translations" fanger det.
export const URGENT_LINES = {
  diclofenac: ["Sjældne men alvorlige", "Stop behandlingen, og søg akut"],
  naproxen: ["Sjældnere men alvorlige", "Stop behandlingen og søg akut"],
  ibuprofen: ["Sjældent kan ibuprofen", "Søg lægehjælp ved sort"],
  eliquis: ["Den vigtigste bivirkning er blødning", "Kontakt læge, hvis du bemærker tegn", "Søg hurtigt hjælp", "Hvis du slår hovedet"],
  marevan: ["Den vigtigste bivirkning er blødning", "Kontakt læge, hvis du får tegn", "Søg hurtigt hjælp ved blod"],
  xarelto: ["Den vigtigste bivirkning er blødning", "Kontakt lægen, hvis blødning", "Kontakt læge straks ved tegn"],
  hjertemagnyl: ["Sjældent kan der opstå mavesår", "Kontakt læge ved sort afføring"],
  enalapril: ["Hævelse i ansigt", "Hæver dit ansigt"],
  paracetamol: ["Den vigtigste risiko er overdosering", "Ved mistanke om overdosis"],
  atorvastatin: ["Kontakt læge hurtigt"],
  morfin_tablet: ["Den vigtigste alvorlige bivirkning", "Ring 112", "Er du gravid, eller ammer du?"],
  morfin_injektion: ["Den vigtigste alvorlige bivirkning", "Ring 112", "Er du gravid, eller ammer du?"],
  lamotrigin: ["Udslæt kan forekomme", "Hvis du får udslæt"],
  metoprolol: ["Kontakt lægen ved meget langsom puls"],
  pantoprazol: ["Kontakt lægen ved kraftigt udslæt", "Søg læge ved blod"],
  quetiapin: ["Ved hjertebanken, besvimelse"],
  sertralin: ["Kontakt straks læge ved selvmordstanker", "Får du feber, rysten", "Søg lægehjælp ved alvorlige"],
  ventoline: ["Hvis Ventoline ikke hjælper"],
  metformin: ["Kontakt læge ved dehydrering"],
  insulin: ["Den vigtigste bivirkning er lavt blodsukker", "Tegn på lavt blodsukker", "Er personen forvirret", "Kaster du op"],
};

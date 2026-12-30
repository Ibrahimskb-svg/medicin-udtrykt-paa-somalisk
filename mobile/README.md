# SomaliMed 1.0
Tekster og data hentes fra hjemmesidens kode med `node build-content.cjs` (skriver site.json). Kør den igen, når hjemmesiden er rettet.

Fra mappen med package.json køres med Node 24 og npm:
```
npm ci
node test.js
npx expo start
```
Brug en Expo Go-version, der understøtter SDK 58, eller en kompatibel udviklingsbuild. Telefon og computer skal være på samme netværk. På iPhone scannes QR-koden med Kamera. På Android bruges Expo Go.
Indholdet er en lokal kopi fra SomaliMeds GitHub. Opdateringer synkroniseres ikke automatisk. Søgning på navne, udvalgte handelsnavne og emner. Somalisk og arabisk lyd streames i appen. Kilder åbner eksternt. Test uden patientdata. Afventer klinisk gennemgang. Ingen receptintegration eller individuelle anbefalinger.

Valgfri Mac-startfil køres med node SomaliMed-start.cjs og henter en separat kopi i ~/SomaliMed-Expo-GitHub. Den følger app/somalimed-expo i mobile/ hvert 90. sekund mens Expo kører. Kun til brug med betroede bidragydere. Stop med Ctrl+C. Kør igen ved nye afhængigheder. Lokale ændringer skal håndteres manuelt.

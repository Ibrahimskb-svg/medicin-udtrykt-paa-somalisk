# SomaliMed Dialog
Samtale mellem kunde og apotek på somalisk, arabisk, dansk og engelsk. Testversion. Brug kun opdigtede eksempler, ingen patientdata.

Dialog vises i stedet for appen, når `EXPO_PUBLIC_DIALOG_DEMO=1`. Den almindelige app er uændret.

| Fil | Gør |
| --- | --- |
| Dialog.js | Skærmen |
| turn.js | En replik fra start til slut |
| names.js | Finder medicinnavne, også efter udtale. Ændrer aldrig teksten selv |
| check.js | Tjekker tal, nej/ikke og medicinnavne i oversættelsen |
| engine-source.js | Tale og oversættelse på telefonen |
| Engine.js | Kører motoren i en skjult WebView |
| build.cjs | Kør efter rettelser i engine-source.js eller medicinlisten |

Rækkefølge ved oversættelse: godkendte sætninger fra hjemmesidens skrankekort, faste sætninger i core.js, og først derefter maskinoversættelse.

Modeller: Omnilingual ASR 300M CTC (Apache 2.0), Opus-MT (Apache 2.0) til dansk, engelsk og arabisk, TranslatePsy-AfriSLM 0.8B (Apache 2.0) til somalisk, altid via engelsk. M2M100 og Hy-MT3 1.8B blev afprøvet på somalisk 1. januar 2027 og fravalgt på grund af forkerte oversættelser. NLLB og MMS er fravalgt, fordi licensen ikke tillader kommerciel brug.


voice.cjs, service.cjs, short-speech.cjs og speech-check.cjs er de tidligere forsøg med Mac og Azure. Skærmen bruger dem ikke længere.

## Webapp med Microsoft
`npm run web:dialog` bygger Dialog som webapp, der bruger `api/dialog.js`. Den åbnes med et link og kræver hverken Expo, Mac eller Terminal. Læg den i sit eget Vercel-projekt med **Root Directory: mobile** og **Production Branch: app/somalimed-dialog**, aldrig i hjemmesidens projekt.

Hemmelige værdier sættes kun i Vercel, aldrig i koden eller i en chat:

| Navn | Værdi |
| --- | --- |
| DIALOG_CODE | Selvvalgt adgangskode til testen, mindst 8 tegn |
| SPEECH_KEY | Nøgle fra Azure Speech, gratis niveau F0 |
| TRANSLATOR_KEY | Nøgle fra Azure Translator, gratis niveau F0 |
| AZURE_REGION | northeurope, westeurope, swedencentral, francecentral, germanywestcentral eller norwayeast. Begge tjenester skal ligge i samme region |

Testen `dialog/server-test.cjs` bruger simulerede svar. Kvaliteten på rigtig somalisk tale er ikke målt.

## Målt i praksis 1. januar 2027
Kørt med de rigtige modeller i Chrome i skyen, ikke på en iPhone.
- Tale: 12 sekunder fra fire offentlige SomaliMed-optagelser (Atorvastatin, Amlodipin og Metformin på somalisk, Atorvastatin på arabisk). Næsten ordret gengivet. Medicinnavne skrives efter udtale (amlodibin, medformin) og fanges af names.js. Det er tydelige oplæsninger af én stemme, ikke samtaler ved en skranke.
- Somalisk og engelsk: 10 apotekssætninger med TranslatePsy. Meningen var rigtig i de fleste. En sætning om en udløbet recept blev uklar.
- Opus-MT sprang en sætning over. Derfor oversættes én sætning ad gangen, og check.js advarer, hvis en mangler.

## Måling 2. januar 2027: hurtig tale og kendte sætninger
Målt på Ibrahims egne optagelser med kendt tekst. Tempoet er sat op kunstigt, så rigtig samtale kan være sværere.
- Bogstavfejl (median, 12 optagelser på 8 sek., somalisk): tempo 1: 3 %. Tempo 1,5: 12 % før, 7 % efter. Tempo 2: 65 % før, 11 % efter. Tempo 2 med kraftig støj: 47 % efter, altså ikke godt nok.
- Kendt sætning fundet som nr. 1 blandt 175: 90 af 92. Arabisk med appens egen kode: 18 af 18.
- Ingen af 130 apoteksvarianter kom over grænsen, når der blev sagt noget andet.
- Hele appen i browser med optagelse som mikrofon: virker ved tempo 1 til 1,9.
Ikke målt: rigtig skrankesamtale, flere talere, iPhone.

## Somalisk stemme
Ibrahims egen stemme. Han indtaler sætningerne på dialog.somalimed.dk/?optag og henter filen somalimed-stemme.zip.
`node dialog/voice-import.cjs somalimed-stemme.zip` klipper, gør lydene lige høje og opdaterer voice.json. "Lyt" vises kun, når hele svaret er optaget.

## Sætninger med medicin og tal (frames.js)
11 sætninger med medicinnavn og 9 med tal på fire sprog. Halve tabletter og kommatal for tabletter går aldrig gennem skabelonen. Navne og tal, der er hørt, skal altid bekræftes.
Måling 2. januar: 70 prøver med anden tale (somalisk og arabisk, tempo 1 og 1,8), 0 falske sætninger.

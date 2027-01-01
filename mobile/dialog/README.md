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
| lab.html | Måler de rigtige modeller i en browser |

Rækkefølge ved oversættelse: godkendte sætninger fra hjemmesidens skrankekort, faste sætninger i core.js, og først derefter maskinoversættelse.

Modeller: Omnilingual ASR 300M CTC (Apache 2.0), Opus-MT (Apache 2.0) til dansk, engelsk og arabisk, M2M100 418M (MIT) til somalisk. NLLB og MMS er fravalgt, fordi licensen ikke tillader kommerciel brug.

Test: `npm run test:dialog`. Testen af medicinnavne bruger skrevne udtaleformer, ikke lyd. Kvaliteten af tale og oversættelse er ikke målt endnu og skal måles med lab.html og på en rigtig telefon før brug på et apotek.

voice.cjs, service.cjs, short-speech.cjs og speech-check.cjs er de tidligere forsøg med Mac og Azure. Skærmen bruger dem ikke længere.

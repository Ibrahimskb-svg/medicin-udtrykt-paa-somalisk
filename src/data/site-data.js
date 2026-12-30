// Opdelt i to separate exports (siteIndex/siteMedicines) i stedet for ét
// kombineret siteData-objekt, så en fil der kun bruger det lille index
// (6,8KB) ikke tvinges til også at bundle de tunge medicines (494KB) —
// de var før to felter på SAMME objekt, hvilket umuliggjorde tree-shaking
// mellem dem. siteData nedenfor er kun til bagudkompatibilitet.
export const siteIndex = {
    "title": "Lægemiddelinformation på somalisk",
    "translations": {
      "so": {
        "pageTitle": "Lægemiddelinformation på somalisk",
        "hdrTitle": "Macluumaadka daawooyinka oo af-Soomaali ku qoran",
        "hdrSubtitle": "Liis kooban oo loogu talagalay waalidiinta iyo bukaannada Soomaaliyeed",
        "langLabel": "Dooro luqadda:",
        "pickTitle": "Dooro daawada aad rabto oo hoos ka muuqata",
        "pickSmall": "",
        "footer1": "Qoraalladan waa hagitaan guud oo fudud. Ma beddelayso talada tooska ah ee farmashiyaha ama dhakhtarka.",
        "footer2": "Xuquuqda oo dhan way xafidan tahay.",
        "footerStrong": "Waxaa diyaariyay Ibraahim Dahir Xanaf.",
        "footer3": "Boggan wuxuu bixiyaa macluumaad guud oo ku saabsan daawooyinka mana beddelayo talada dhakhtarka ama farmashiyaha."
      },
      "da": {
        "pageTitle": "Lægemiddelinformation på somalisk",
        "hdrTitle": "Lægemiddelinformation på Dansk",
        "hdrSubtitle": "En kort liste til patienter og pårørende.",
        "langLabel": "Vælg sprog:",
        "pickTitle": "Vælg den ønskede medicin nedenfor",
        "pickSmall": "",
        "footer1": "Indholdet på denne hjemmeside er generel information om medicin og erstatter ikke rådgivning fra læge eller apotek.",
        "footer2": "Alle rettigheder forbeholdes.",
        "footerStrong": "Udarbejdet af Ibrahim Dahir Hanaf.",
        "footer3": "Siden er lavet for at gøre lægemiddelinformation lettere at forstå på flere sprog."
      },
      "en": {
        "pageTitle": "Medicine information in Somali",
        "hdrTitle": "Medicine information in English",
        "hdrSubtitle": "A short list for patients and relatives.",
        "langLabel": "Choose language:",
        "pickTitle": "Choose the medicine below",
        "pickSmall": "",
        "footer1": "This website provides general information about medicines and does not replace advice from a doctor or pharmacy.",
        "footer2": "All rights reserved.",
        "footerStrong": "Prepared by Ibrahim Dahir Hanaf.",
        "footer3": "The site is created to make medicine information easier to understand across languages."
      },
      "ar": {
        "pageTitle": "معلومات الأدوية باللغة الصومالية",
        "hdrTitle": "معلومات الأدوية باللغة العربية",
        "hdrSubtitle": "قائمة مختصرة للمرضى وأفراد الأسرة",
        "langLabel": "اختر اللغة:",
        "pickTitle": "اختر الدواء المطلوب أدناه",
        "pickSmall": "",
        "footer1": "يوفر هذا الموقع معلومات عامة عن الأدوية ولا يغني عن نصيحة الطبيب أو الصيدلي.",
        "footer2": "جميع الحقوق محفوظة.",
        "footerStrong": "أعد هذا المحتوى بواسطة إبراهيم ظاهر حنف.",
        "footer3": "تم إنشاء هذا الموقع لتسهيل فهم معلومات الأدوية عبر عدة لغات."
      }
    },
    "subtitles": {
      "amlodipin": {
        "so": "dhiig-karka",
        "da": "forhøjet blodtryk",
        "en": "high blood pressure",
        "ar": "ارتفاع ضغط الدم"
      },
      "atorvastatin": {
        "so": "kolestarool",
        "da": "kolesterol",
        "en": "cholesterol",
        "ar": "الكوليسترول"
      },
      "diclofenac": {
        "so": "xanuun & barar",
        "da": "smerter og betændelse",
        "en": "pain and inflammation",
        "ar": "ألم والتهاب"
      },
      "eliquis": {
        "so": "dhiig-khafiifiye",
        "da": "blodfortyndende",
        "en": "blood thinner",
        "ar": "مميع للدم"
      },
      "enalapril": {
        "so": "dhiig-karka",
        "da": "forhøjet blodtryk",
        "en": "high blood pressure",
        "ar": "ارتفاع ضغط الدم"
      },
      "hjertemagnyl": {
        "so": "dhiig-xinjir ka hortag",
        "da": "blodfortyndende",
        "en": "blood clot prevention",
        "ar": "الوقاية من الجلطات"
      },
      "ibuprofen": {
        "so": "xanuun & barar",
        "da": "smerter og betændelse",
        "en": "pain and inflammation",
        "ar": "ألم والتهاب"
      },
      "zopiclon": {
        "so": "hurdo la’aan",
        "da": "søvnløshed",
        "en": "insomnia",
        "ar": "الأرق"
      },
      "insulin": {
        "so": "sonkoroow",
        "da": "diabetes",
        "en": "diabetes",
        "ar": "السكري"
      },
      "lamotrigin": {
        "so": "suuxdin & laba-cirifood",
        "da": "epilepsi & bipolar",
        "en": "epilepsy & bipolar",
        "ar": "الصرع وثنائي القطب"
      },
      "losartan": {
        "so": "dhiig-karka",
        "da": "forhøjet blodtryk",
        "en": "high blood pressure",
        "ar": "ارتفاع ضغط الدم"
      },
      "marevan": {
        "so": "dhiig-khafiifiye",
        "da": "blodfortyndende",
        "en": "blood thinner",
        "ar": "مميع للدم"
      },
      "melatonin": {
        "so": "hurdo",
        "da": "søvn",
        "en": "sleep",
        "ar": "النوم"
      },
      "metformin": {
        "so": "sonkoroow",
        "da": "diabetes",
        "en": "diabetes",
        "ar": "السكري"
      },
      "metoprolol": {
        "so": "dhiig-karka & wadne garaac",
        "da": "blodtryk & hjertebanken",
        "en": "blood pressure & palpitations",
        "ar": "ضغط الدم وخفقان القلب"
      },
      "morfin_injektion": {
        "so": "xanuun baabi'iye",
        "da": "smertestillende",
        "en": "pain relief",
        "ar": "مسكن ألم"
      },
      "morfin_tablet": {
        "so": "xanuun baabi'iye",
        "da": "smertestillende",
        "en": "pain relief",
        "ar": "مسكن ألم"
      },
      "naproxen": {
        "so": "xanuun & barar",
        "da": "smerter og betændelse",
        "en": "pain and inflammation",
        "ar": "ألم والتهاب"
      },
      "pantoprazol": {
        "so": "gaastriga iyo laab-jeexa",
        "da": "mavesyre og halsbrand",
        "en": "stomach acid and heartburn",
        "ar": "حموضة المعدة وحرقة المعدة"
      },
      "paracetamol": {
        "so": "xanuun & qandho",
        "da": "smerter og feber",
        "en": "pain and fever",
        "ar": "ألم وحمى"
      },
      "quetiapin": {
        "so": "cilad dhimirka & laba-cirifood",
        "da": "psykose & bipolar",
        "en": "psychosis & bipolar",
        "ar": "الذهان وثنائي القطب"
      },
      "sertralin": {
        "so": "niyad-jab & welwel",
        "da": "depression & angst",
        "en": "depression & anxiety",
        "ar": "الاكتئاب والقلق"
      },
      "symbicort": {
        "so": "neef-mareenka",
        "da": "astma",
        "en": "asthma",
        "ar": "الربو"
      },
      "ventoline": {
        "so": "neef-mareenka",
        "da": "astma",
        "en": "asthma",
        "ar": "الربو"
      },
      "xarelto": {
        "so": "dhiig-khafiifiye",
        "da": "blodfortyndende",
        "en": "blood thinner",
        "ar": "مميع للدم"
      }
    },
    "items": [
      {
        "slug": "amlodipin",
        "href": "amlodipin",
        "name": "Amlodipin",
        "icon": "➜"
      },
      {
        "slug": "atorvastatin",
        "href": "atorvastatin",
        "name": "Atorvastatin",
        "icon": "➜"
      },
      {
        "slug": "diclofenac",
        "href": "diclofenac",
        "name": "Diclofenac",
        "icon": "➜"
      },
      {
        "slug": "eliquis",
        "href": "eliquis",
        "name": "Eliquis (Apixaban)",
        "icon": "➜"
      },
      {
        "slug": "enalapril",
        "href": "enalapril",
        "name": "Enalapril",
        "icon": "➜"
      },
      {
        "slug": "hjertemagnyl",
        "href": "hjertemagnyl",
        "name": "Hjertemagnyl (Acetylsalicylsyre, ASA)",
        "icon": "➜"
      },
      {
        "slug": "ibuprofen",
        "href": "ibuprofen",
        "name": "Ibuprofen",
        "icon": "➜"
      },
      {
        "slug": "insulin",
        "href": "insulin",
        "name": "Insulin",
        "icon": "➜"
      },
      {
        "slug": "lamotrigin",
        "href": "lamotrigin",
        "name": "Lamotrigin",
        "icon": "➜"
      },
      {
        "slug": "losartan",
        "href": "losartan",
        "name": "Losartan",
        "icon": "➜"
      },
      {
        "slug": "marevan",
        "href": "marevan",
        "name": "Marevan (Warfarin)",
        "icon": "➜"
      },
      {
        "slug": "melatonin",
        "href": "melatonin",
        "name": "Melatonin",
        "icon": "➜"
      },
      {
        "slug": "metformin",
        "href": "metformin",
        "name": "Metformin",
        "icon": "➜"
      },
      {
        "slug": "metoprolol",
        "href": "metoprolol",
        "name": "Metoprolol",
        "icon": "➜"
      },
      {
        "slug": "morfin_injektion",
        "href": "morfin_injektion",
        "name": "Morfin (irbad)",
        "icon": "➜"
      },
      {
        "slug": "morfin_tablet",
        "href": "morfin_tablet",
        "name": "Morfin (kiniin)",
        "icon": "➜"
      },
      {
        "slug": "naproxen",
        "href": "naproxen",
        "name": "Naproxen",
        "icon": "➜"
      },
      {
        "slug": "pantoprazol",
        "href": "pantoprazol",
        "name": "Pantoprazol",
        "icon": "➜"
      },
      {
        "slug": "paracetamol",
        "href": "paracetamol",
        "name": "Paracetamol",
        "icon": "➜"
      },
      {
        "slug": "quetiapin",
        "href": "quetiapin",
        "name": "Quetiapin",
        "icon": "➜"
      },
      {
        "slug": "sertralin",
        "href": "sertralin",
        "name": "Sertralin",
        "icon": "➜"
      },
      {
        "slug": "symbicort",
        "href": "symbicort",
        "name": "Symbicort (Budesonid/Formoterol)",
        "icon": "➜"
      },
      {
        "slug": "ventoline",
        "href": "ventoline",
        "name": "Ventoline (Salbutamol)",
        "icon": "➜"
      },
      {
        "slug": "xarelto",
        "href": "xarelto",
        "name": "Xarelto (Rivaroxaban)",
        "icon": "➜"
      },
      {
        "slug": "zopiclon",
        "href": "zopiclon",
        "name": "Zopiclon",
        "icon": "➜"
      }
    ]
};

export const siteMedicines = [
    {
      "slug": "amlodipin",
      "title": "Amlodipin: dhiig-karka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Amlodipin.mp3",
        "ar": "audio/Amlodipin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "1 gang dagligt" },
          { "type": "evening", "text": "Morgen eller aften" },
          { "type": "repeat", "text": "Samme tidspunkt hver dag" }
        ],
        "en": [
          { "type": "amount", "text": "Once daily" },
          { "type": "evening", "text": "Morning or evening" },
          { "type": "repeat", "text": "Same time each day" }
        ],
        "so": [
          { "type": "amount", "text": "Hal jeer maalintii" },
          { "type": "evening", "text": "Subax ama fiid" },
          { "type": "repeat", "text": "Isla wakhtiga maalin kasta" }
        ],
        "ar": [
          { "type": "amount", "text": "مرة واحدة يوميًا" },
          { "type": "evening", "text": "صباحًا أو مساءً" },
          { "type": "repeat", "text": "في نفس الوقت كل يوم" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Amlodipin: dhiig-karka",
          "hdrTitle": "Amlodipin: dhiig-karka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Amlodipin: dhiig-karka",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Dhiig-karka marar badan lama dareemo, laakiin si tartiib ah ayuu jirka u daaliyaa. Amlodipin waxay ka caawisaa xididdada dhiigga inay nastaan, si dhiiggu ugu socdo si deggan oo aan cadaadis badan u saarnayn.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: marka xididdada dhiiggu cidhiidhi noqdaan, dhiiggu wuxuu u riixmaa sidii biyo lagu qasbayo tuubo dhuuban. Amlodipin waxay ka dhigtaa marinka mid dabacsan, si culayskaasi u yaraado. Sidaas darteed daawadan waa in si joogto ah loo qaataa, xataa maalmaha aad is leedahay \"waan fiicanahay\".",
          "useTitle": "Isticmaalka",
          "useList": [
            "Amlodipin waxaa loo isticmaalaa in lagu dejiyo dhiig-karka.",
            "Waxay ka shaqaysaa nasinta iyo furfuridda xididdada dhiigga, si dhiiggu u maro waddo ka ballaaran.",
            "Dhiig-karku waa cadaw aamusan; marar badan calaamad ma leh, laakiin waqti ka dib wuxuu dhaawici karaa wadnaha, maskaxda iyo kelyaha."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar maalintii, isla saacad u dhow maalin kasta.",
            "Dadka waaweyn badankood waxay ka bilaabaan 5 mg maalintii, dhakhtarkuna mararka qaar wuu kordhin karaa ilaa 10 mg haddii loo baahdo.",
            "Waxaad qaadan kartaa subax ama fiid, laakiin joogteyntu waa waxa ugu muhiimsan.",
            "Ha joojin daawada adigoon la tashan dhakhtarkaaga, sababtoo ah cadaadiska dhiiggu si tartiib ah ayuu mar kale kor ugu kici karaa."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxaa dhici karta biyo ama dareere inay ku soo ururaan anqawyada ama cagaha, taas oo keeni karta barar.",
            "Madax-xanuun ama wejiga oo kululaada mararka qaar way dhici karaan bilowga.",
            "Wareer yar ayaa iman kara, gaar ahaan marka si degdeg ah loo istaago.",
            "Dadka qaar waxay dareemaan daal ama garaaca wadnaha oo si ka duwan sidii hore loo dareemo."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "U sheeg dhakhtarka ama farmashiyaha haddii aad qaadanayso dawooyin kale, xataa kuwa aan warqad dhakhtareed lahayn.",
            "Daawooyinka qaar waxay beddeli karaan sida amlodipin u shaqayso gudaha jirka.",
            "Gaar ahaan waa muhiim in la sheego haddii aad qaadato dawooyinka wadnaha, dawooyinka fangaska, antibiyootiga, dawooyinka HIV-ga ama geedka la yiraahdo St John's Wort (perikon)."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha cabin liin bambeelmo ama casiir liin bambeelmo badan, sababtoo ah waxay kordhin karaan saamaynta daawada.",
            "Haddii aad qabto xanuunka beerka, dhakhtarku wuxuu rabaa inuu si gaar ah kuu la socdo.",
            "Haddii bararka lugaha, wareerka ama daalkaagu aad u bato, la xiriir dhakhtarkaaga."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Maadaama daawadan badanaa la qaato hal mar maalintii, waxaad qaadan kartaa marka aad afurto ama xilliga suxuurta.",
            "Dooro wakhti kuu fudud oo aad maalin walba ku celin karto.",
            "Haddii aad leedahay dhiig-kar aan xasilloonayn ama aad isticmaasho daawooyin kale oo badan, la tasho dhakhtarkaaga soonka ka hor."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Biyaha caadiga ah ayaa ku filan marka aad qaadanayso kaniinka.",
            "Cabitaan khamri ah wuxuu kordhin karaa wareerka dadka qaarkood."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel qalalan oo ka fog carruurta.",
            "Ha ku ridin meel aad u kulul ama qoyaan badan leh.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Amlodipin",
              "href": "https://pro.medicin.dk/medicin/praeparater/5314"
            },
            {
              "text": "sundhed.dk: Dhiig-karka, daaweynta",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: Dhiig-karka, guudmarka",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Amlodipin: mod forhøjet blodtryk",
          "hdrTitle": "Amlodipin: mod forhøjet blodtryk",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Amlodipin",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Forhøjet blodtryk kan være usynligt i hverdagen, men det slider stille på kroppen. Amlodipin hjælper blodkarrene med at slappe af, så blodet kan løbe roligere og med mindre pres.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: når blodkarrene er stramme, skal blodet presses igennem som vand i en for smal slange. Amlodipin gør passagen mere åben og rolig. Derfor skal medicinen tages fast, også på de dage hvor man føler sig helt fin.",
          "useTitle": "Anvendelse",
          "useList": [
            "Amlodipin bruges til at sænke forhøjet blodtryk.",
            "Medicinen hjælper blodkarrene med at slappe af, så blodet får bedre plads.",
            "Forhøjet blodtryk kaldes ofte en stille dræber, fordi man ikke altid kan mærke det, men over tid kan det skade hjerte, hjerne og nyrer."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Den tages som regel én gang dagligt, gerne på samme tidspunkt hver dag.",
            "Mange voksne starter på 5 mg dagligt, og lægen kan ved behov øge til 10 mg dagligt.",
            "Du kan tage den morgen eller aften, men det vigtigste er faste vaner.",
            "Stop ikke behandlingen uden at tale med din læge."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Nogle får væske i ankler eller fødder, så de hæver.",
            "Der kan komme hovedpine eller varme i ansigtet, især i starten.",
            "Nogle oplever svimmelhed, især når de rejser sig hurtigt.",
            "Nogle kan også føle træthed eller mærke hjertet slå anderledes."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Fortæl altid lægen eller apoteket om anden medicin, du tager.",
            "Nogle lægemidler kan ændre den måde, amlodipin virker på.",
            "Det er især vigtigt at nævne hjertemedicin, svampemidler, visse antibiotika, HIV-lægemidler og perikon."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Undgå store mængder grapefrugt eller grapefrugtjuice.",
            "Ved leversygdom kan der være behov for ekstra opmærksomhed.",
            "Kontakt læge, hvis hævede ben, svimmelhed eller træthed bliver tydeligere."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Da medicinen ofte tages én gang dagligt, kan den som regel tages ved Iftar eller Suhoor.",
            "Vælg et tidspunkt du realistisk kan holde fast i hver dag.",
            "Tal med lægen før fasten, hvis du også tager anden blodtryksmedicin."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Et glas vand er som regel nok til at tage tabletten.",
            "Alkohol kan gøre svimmelhed mere mærkbar hos nogle."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen tørt og utilgængeligt for børn.",
            "Undgå meget varme og fugtige steder.",
            "Brug ikke medicinen efter udløbsdato."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Amlodipin",
              "href": "https://pro.medicin.dk/medicin/praeparater/5314"
            },
            {
              "text": "sundhed.dk: Forhøjet blodtryk, behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: Forhøjet blodtryk, oversigt",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Amlodipine: for high blood pressure",
          "hdrTitle": "Amlodipine: for high blood pressure",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Amlodipine",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "High blood pressure often causes no clear symptoms, but over time it can put strain on the body. Amlodipine helps the blood vessels relax, so the blood can flow with less pressure.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: when blood vessels are too tight, the blood has to push through like water forced through a narrow hose. Amlodipine helps open that path, so the pressure becomes calmer. That is why it should be taken regularly, even on days when you feel completely well.",
          "useTitle": "Use",
          "useList": [
            "Amlodipine is used to treat high blood pressure.",
            "It works by relaxing and widening the blood vessels.",
            "High blood pressure often gives no warning signs, but over time it can damage the heart, brain, and kidneys."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is usually taken once daily, preferably at about the same time each day.",
            "Many adults start with 5 mg daily, and the doctor may increase the dose to 10 mg if needed.",
            "It can be taken in the morning or in the evening; the most important thing is regular use.",
            "Do not stop the medicine without medical advice."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Some people develop swelling in the ankles or feet.",
            "Headache or a feeling of warmth in the face may happen, especially at the beginning.",
            "Dizziness can occur, particularly when standing up quickly.",
            "Some people may also feel tired or notice their heartbeat more than usual."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Tell your doctor or pharmacist about all other medicines you take.",
            "Some medicines can change the way amlodipine works in the body.",
            "This is especially important with heart medicines, antifungals, certain antibiotics, HIV medicines, and St John's wort."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Avoid large amounts of grapefruit or grapefruit juice.",
            "Extra caution may be needed if you have liver disease.",
            "Seek medical advice if swelling, dizziness, or tiredness becomes more noticeable."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Because this medicine is often taken once daily, it can usually be taken at Iftar or Suhoor.",
            "Choose a time you can realistically keep every day.",
            "Speak with your doctor before fasting if you also take other blood pressure medicines."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "A glass of water is usually enough when taking the tablet.",
            "Alcohol may make dizziness more noticeable in some people."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep in a dry place and out of reach of children.",
            "Avoid very hot or humid places.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Amlodipin",
              "href": "https://pro.medicin.dk/medicin/praeparater/5314"
            },
            {
              "text": "sundhed.dk: High blood pressure, treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: High blood pressure, overview",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "أملوديبين: لارتفاع ضغط الدم",
          "hdrTitle": "أملوديبين: لارتفاع ضغط الدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "أملوديبين",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "ارتفاع ضغط الدم قد لا يسبب أعراضا واضحة، لكنه يرهق الجسم مع الوقت. يساعد أملوديبين الأوعية الدموية على الاسترخاء حتى يتحرك الدم بضغط أقل.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: عندما تكون الأوعية الدموية ضيقة، يمر الدم كأنه ماء يدفع في خرطوم ضيق. أملوديبين يجعل الطريق أوسع وأكثر هدوءا. لذلك يجب تناوله بانتظام حتى في الأيام التي تشعر فيها أنك بخير.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم أملوديبين لعلاج ارتفاع ضغط الدم.",
            "يساعد الأوعية الدموية على الاسترخاء حتى يمر الدم بسهولة أكبر.",
            "ارتفاع ضغط الدم قد لا يشعر به المريض دائما، لكنه قد يسبب أضرارا للقلب والدماغ والكلى مع الوقت."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا ما يؤخذ مرة واحدة يوميا وفي وقت متقارب كل يوم.",
            "كثير من البالغين يبدأون بجرعة 5 ملغ يوميا، وقد يرفعها الطبيب إلى 10 ملغ عند الحاجة.",
            "يمكن تناوله صباحا أو مساء، والأهم هو الانتظام.",
            "لا توقف الدواء من نفسك دون استشارة طبية."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يحدث تورم في الكاحلين أو القدمين عند بعض الناس.",
            "قد يحدث صداع أو شعور بسخونة في الوجه، خاصة في البداية.",
            "قد يشعر بعض المرضى بدوخة، خصوصا عند الوقوف بسرعة.",
            "وقد يشعر بعض الناس أيضا بالتعب أو يلاحظون خفقان القلب أكثر من المعتاد."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "أخبر الطبيب أو الصيدلي عن كل الأدوية الأخرى التي تستعملها.",
            "بعض الأدوية قد تغير طريقة عمل أملوديبين في الجسم.",
            "من المهم بشكل خاص ذكر أدوية القلب وبعض أدوية الفطريات وبعض المضادات الحيوية وبعض أدوية HIV ونبتة سانت جون."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "تجنب الكميات الكبيرة من جريب فروت أو عصيره.",
            "قد يلزم حذر إضافي إذا كان لديك مرض في الكبد.",
            "راجع الطبيب إذا أصبح التورم أو الدوخة أو التعب أكثر وضوحا."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "لأن الدواء يؤخذ غالبا مرة واحدة يوميا، فيمكن أخذه عند الإفطار أو السحور.",
            "اختر وقتا تستطيع الالتزام به كل يوم.",
            "استشر الطبيب قبل الصيام إذا كنت تستعمل أدوية أخرى للضغط."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "يكفي عادة كوب ماء عند تناول القرص.",
            "قد يزيد الكحول من الدوخة عند بعض الناس."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف وبعيدا عن متناول الأطفال.",
            "تجنب الأماكن شديدة الحرارة أو الرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Amlodipin",
              "href": "https://pro.medicin.dk/medicin/praeparater/5314"
            },
            {
              "text": "sundhed.dk: علاج ارتفاع ضغط الدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: نظرة عامة على ارتفاع ضغط الدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "atorvastatin",
      "title": "Atorvastatin: kolestarool",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Atorvastatin.mp3",
        "ar": "audio/Atorvastatin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "1 gang dagligt" },
          { "type": "evening", "text": "Morgen eller aften" },
          { "type": "food", "text": "Med eller uden mad" },
          { "type": "repeat", "text": "Samme tidspunkt hver dag" }
        ],
        "en": [
          { "type": "amount", "text": "Once daily" },
          { "type": "evening", "text": "Morning or evening" },
          { "type": "food", "text": "With or without food" },
          { "type": "repeat", "text": "Same time each day" }
        ],
        "so": [
          { "type": "amount", "text": "Hal jeer maalintii" },
          { "type": "evening", "text": "Subax ama fiid" },
          { "type": "food", "text": "Waxaa lagu qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya" },
          { "type": "repeat", "text": "Isla wakhtiga maalin kasta" }
        ],
        "ar": [
          { "type": "amount", "text": "مرة واحدة يوميًا" },
          { "type": "evening", "text": "صباحًا أو مساءً" },
          { "type": "food", "text": "مع الطعام أو بدونه" },
          { "type": "repeat", "text": "في نفس الوقت كل يوم" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Atorvastatin: kolestarool",
          "hdrTitle": "Atorvastatin: kolestarool",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Atorvastatin: kolestarool",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Kolestaroolka badan badanaa xanuun ma keeno, mana aha wax si degdeg ah loo dareemo. Laakiin marba in yar ayuu dufan ugu reebi karaa gudaha xididdada dhiigga. Atorvastatin waxay ka shaqaysaa in culayskaas la yareeyo, si wadnaha iyo dhiiggu u helaan marin ka nabdoon oo deggan mustaqbalka.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: daawadan ma aha nooca aad qaadato oo isla markiiba aad dareento. Waxay u shaqaysaa sidii qof maalin kasta si aamusnaan ah u sifaynaya waddo muhiim ah. Haddii aad joojiso mar walba ama aad iska ilowdo, ilaalintaas way daciifaysaa. Sidaa darteed atorvastatin waxaa ugu fiican in lala saaxiibo si joogto ah, ee aan loo qaadan sidii wax kumeelgaar ah oo keliya.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Atorvastatin waxaa loo isticmaalaa marka kolestaroolka xun dhiigga ku bato.",
            "Waxay jirka ka caawinaysaa inuu sameeyo kolestarool ka yar sidii hore.",
            "Waxaa sidoo kale loo isticmaalaa in lagu yareeyo halista dhibaatooyinka wadnaha iyo xididdada dhiigga, gaar ahaan dadka halistaas ku badan."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar maalintii, isla saacad u dhow maalin kasta.",
            "Waxaad qaadan kartaa subax ama fiid, laakiin waxa ugu muhiimsan waa inaad joogto ka dhigto.",
            "Kiniinka waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Ha joojin daawada adigoon la tashan dhakhtarkaaga, xataa haddii aad is leedahay wax dhibaato ah ma qabo."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Dadka qaar waxay dareemi karaan murqo xanuun, murqaha oo daala ama tabardarri.",
            "Qaar kale waxay dareemi karaan lalabo, calool-xanuun ama madax-xanuun.",
            "Haddii murqahaagu si daran kuu xanuunaan, aad tabardarri badan dareento ama kaadidu madow noqoto, si degdeg ah ula xiriir dhakhtarkaaga."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin kale qaarkood waxay beddeli karaan sida atorvastatin u shaqayso.",
            "Qaarkood waxay kordhin karaan halista dhibaatooyinka murqaha.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad isticmaalayso, xataa kuwa aan u baahnayn warqad dhakhtareed."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii aad qabto xanuun beerka ah ama aad cabto khamri badan, waxaa jiri karta baahi kormeer dheeraad ah.",
            "Haddii murqo xanuun ama daciifnimo ay si aad ah kuu saameeyaan, ha iska aamusin ee la xiriir dhakhtarkaaga.",
            "Dhakhtarku mararka qaar wuxuu samayn karaa baaritaanno dhiig haddii loo baahdo, si loo hubiyo saameynta daawada."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Maadaama daawadan badanaa la qaato hal mar maalintii, waxaad qaadan kartaa marka aad afurto ama xilliga suxuurta.",
            "Dooro wakhti kuu sahlan oo aad maalin kasta ku celin karto.",
            "Waxa ugu muhiimsan waa joogtaynta, ee ma aha saacadda saxda ah oo keliya."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Ka taxaddar liin bambeelmo badan ama casiirkeeda, sababtoo ah waxay beddeli kartaa saamaynta daawada.",
            "Cunto caafimaad leh iyo dhaqdhaqaaq jirka ah ayaa weli qayb muhiim ah ka ah daryeelkaaga."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel qalalan oo ka fog carruurta.",
            "Ha ku ridin meel aad u kulul ama qoyaan badan leh.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Atorvastatin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2257"
            },
            {
              "text": "sundhed.dk: Kolestarool sare (dyslipidemia)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/kolesterolforstyrrelser/hoejt-kolesterol-hyperlipidaemi/"
            },
            {
              "text": "sundhed.dk: Cudurka wadnaha, ka hortagga xaddibaanka xididdada wadnaha",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Atorvastatin: kolesterol",
          "hdrTitle": "Atorvastatin: kolesterol",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Atorvastatin",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Forhøjet kolesterol kan ikke mærkes på samme måde som smerter eller feber. Men stille og roligt kan det sætte sig som fedt inde i blodkarrene. Atorvastatin hjælper med at mindske den belastning, så blodet får en tryggere vej frem, og risikoen på længere sigt bliver mindre.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: det her er ikke nødvendigvis en medicin, man kan mærke med det samme. Den arbejder mere i baggrunden, lidt som nogen der holder en vigtig vej ren, så trafikken kan glide bedre i fremtiden. Hvis man stopper for tit eller glemmer den ofte, mister man noget af den beskyttelse. Derfor er atorvastatin bedst, når den bliver en fast del af hverdagen.",
          "useTitle": "Anvendelse",
          "useList": [
            "Atorvastatin bruges, når det dårlige kolesterol er for højt.",
            "Medicinen hjælper kroppen med at danne mindre kolesterol end før.",
            "Den bruges også til at mindske risikoen for problemer med hjerte og blodkar hos personer med øget risiko."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Den tages som regel én gang dagligt, gerne omkring samme tidspunkt hver dag.",
            "Du kan tage den morgen eller aften, men det vigtigste er, at du gør det fast.",
            "Tabletten kan tages med eller uden mad.",
            "Stop ikke behandlingen uden at tale med din læge, også selv om du føler dig helt okay."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Nogle kan mærke muskelsmerter, ømme muskler eller usædvanlig svaghed.",
            "Der kan også komme kvalme, maveuro eller hovedpine.",
            "Kontakt læge hurtigt, hvis musklerne gør meget ondt, du føler tydelig svaghed, eller urinen bliver mørk."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle andre lægemidler kan ændre den måde, atorvastatin virker på.",
            "Nogle kan også gøre risikoen for muskelproblemer større.",
            "Fortæl derfor altid lægen eller apoteket om al den medicin, du bruger, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hvis du har leversygdom eller drikker meget alkohol, kan der være behov for ekstra opmærksomhed.",
            "Hvis muskelsmerter eller svaghed bliver tydelige, skal du ikke bare gå med det, men kontakte læge.",
            "Lægen kan i nogle tilfælde tage blodprøver ved behov for at se, om behandlingen passer godt til dig."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Da medicinen ofte tages én gang dagligt, kan den som regel tages ved Iftar eller Suhoor.",
            "Vælg et tidspunkt, som passer naturligt ind i din hverdag under fasten.",
            "Det vigtigste er, at du holder fast i en rolig og stabil rutine."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Vær forsigtig med store mængder grapefrugt eller grapefrugtjuice.",
            "Sund mad og bevægelse er stadig en vigtig del af behandlingen, også når du tager medicinen."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen tørt og utilgængeligt for børn.",
            "Undgå meget varme og fugtige steder.",
            "Brug ikke medicinen efter udløbsdato."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Atorvastatin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2257"
            },
            {
              "text": "sundhed.dk: Højt kolesterol (dyslipidæmi)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/kolesterolforstyrrelser/hoejt-kolesterol-hyperlipidaemi/"
            },
            {
              "text": "sundhed.dk: Hjertesygdom, forebyg åreforkalkning i hjertets kranspulsårer",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Atorvastatin: cholesterol",
          "hdrTitle": "Atorvastatin: cholesterol",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Atorvastatin",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "High cholesterol usually causes no symptoms, but over time it can lead to fatty build-up inside the blood vessels. Atorvastatin helps reduce that burden and lower the long-term risk of heart and circulation problems.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: this is not the kind of medicine you usually feel working right away. It works quietly in the background, helping protect the blood vessels over time. If you stop it often or forget it regularly, that protection becomes weaker. That is why atorvastatin works best when it becomes a steady part of daily life.",
          "useTitle": "Use",
          "useList": [
            "Atorvastatin is used when harmful cholesterol is too high.",
            "It helps the body make less cholesterol.",
            "It is also used to reduce the risk of heart and blood vessel problems in people at increased risk."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is usually taken once daily, preferably at about the same time each day.",
            "It can be taken in the morning or in the evening; the most important thing is regular use.",
            "The tablet can be taken with or without food.",
            "Do not stop the medicine without speaking to your doctor, even if you feel completely well."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Some people may notice muscle pain, muscle soreness, or unusual weakness.",
            "Nausea, stomach discomfort, or headache can also occur.",
            "Seek medical advice quickly if your muscles become very painful, you feel marked weakness, or your urine turns dark."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some medicines can change the way atorvastatin works.",
            "Some can also increase the risk of muscle-related side effects.",
            "Always tell your doctor or pharmacist about all medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "If you have liver problems or drink a lot of alcohol, extra caution may be needed.",
            "Do not ignore significant muscle pain or weakness. Contact your doctor.",
            "Blood tests may sometimes be needed to check that the treatment is still suitable for you."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Because this medicine is often taken once daily, it can usually be taken at Iftar or Suhoor.",
            "Choose a time that fits naturally into your routine during fasting.",
            "The most important thing is to keep a steady daily habit."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "Be careful with large amounts of grapefruit or grapefruit juice.",
            "Healthy food and regular physical activity are still important parts of your care."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep in a dry place and out of reach of children.",
            "Avoid very hot or humid places.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Atorvastatin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2257"
            },
            {
              "text": "sundhed.dk: High cholesterol (dyslipidaemia)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/kolesterolforstyrrelser/hoejt-kolesterol-hyperlipidaemi/"
            },
            {
              "text": "sundhed.dk: Heart disease, preventing atherosclerosis in the coronary arteries",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "أتورفاستاتين: الكوليسترول",
          "hdrTitle": "أتورفاستاتين: الكوليسترول",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "أتورفاستاتين",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "ارتفاع الكوليسترول عادة لا يسبب أعراضا واضحة، لكنه مع الوقت قد يؤدي إلى ترسبات دهنية داخل الأوعية الدموية. يساعد أتورفاستاتين على تقليل هذا العبء وخفض خطر مشكلات القلب والدورة الدموية على المدى الطويل.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: هذا ليس دواء تشعر بمفعوله مباشرة في العادة. إنه يعمل بهدوء في الخلفية ويساعد على حماية الأوعية الدموية مع الوقت. وإذا أوقفته كثيرا أو نسيته بشكل متكرر، تضعف هذه الحماية. لذلك يكون أتورفاستاتين أفضل عندما يصبح جزءا ثابتا من الحياة اليومية.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم أتورفاستاتين عندما يكون الكوليسترول الضار مرتفعا.",
            "يساعد الجسم على صنع كمية أقل من الكوليسترول.",
            "كما يستخدم لتقليل خطر مشكلات القلب والأوعية الدموية عند الأشخاص الأكثر عرضة لذلك."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا يؤخذ مرة واحدة يوميا وفي وقت متقارب كل يوم.",
            "يمكن تناوله صباحا أو مساء، والأهم هو الانتظام.",
            "يمكن تناول القرص مع الطعام أو بدونه.",
            "لا توقف الدواء من نفسك دون التحدث مع الطبيب، حتى لو كنت تشعر أنك بخير تماما."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يشعر بعض الناس بألم في العضلات أو إجهاد أو ضعف غير معتاد.",
            "وقد يحدث أيضا غثيان أو انزعاج في المعدة أو صداع.",
            "راجع الطبيب بسرعة إذا أصبح ألم العضلات شديدا، أو شعرت بضعف واضح، أو أصبح البول داكنا."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض الأدوية الأخرى قد تغير طريقة عمل أتورفاستاتين.",
            "وبعضها قد يزيد احتمال حدوث مشكلات في العضلات.",
            "لذلك أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "إذا كان لديك مرض في الكبد أو كنت تشرب الكحول بكثرة، فقد تحتاج إلى متابعة إضافية.",
            "إذا أصبح ألم العضلات أو الضعف أكثر وضوحا، فلا تتجاهله وتواصل مع الطبيب.",
            "قد تستخدم تحاليل الدم أحيانا عند الحاجة للتأكد من أن العلاج ما زال مناسبا لك."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "لأن الدواء يؤخذ غالبا مرة واحدة يوميا، فيمكن أخذه عند الإفطار أو السحور.",
            "اختر وقتا ينسجم مع روتينك اليومي أثناء الصيام.",
            "الأهم هو الثبات على عادة يومية منتظمة."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "انتبه من الكميات الكبيرة من جريب فروت أو عصيره.",
            "يبقى الطعام الصحي والحركة المنتظمة جزءا مهما من العناية بك حتى مع استعمال الدواء."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف وبعيدا عن متناول الأطفال.",
            "تجنب الأماكن شديدة الحرارة أو الرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Atorvastatin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2257"
            },
            {
              "text": "sundhed.dk: ارتفاع الكوليسترول",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/kolesterolforstyrrelser/hoejt-kolesterol-hyperlipidaemi/"
            },
            {
              "text": "sundhed.dk: الوقاية من تصلب الشرايين في الشرايين التاجية",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "diclofenac",
      "title": "Diclofenac: xanuun & barar",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Diclofenac.mp3",
        "ar": "audio/Diclofenac-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "Som aftalt med lægen" },
          { "type": "warn", "text": "Ikke mere end aftalt" },
          { "type": "warn", "text": "Lavest mulige dosis, kortest mulig tid" }
        ],
        "en": [
          { "type": "frequency", "text": "As agreed with your doctor" },
          { "type": "warn", "text": "Not more than agreed" },
          { "type": "warn", "text": "Lowest dose, shortest time" }
        ],
        "so": [
          { "type": "frequency", "text": "Sida uu dhakhtarku kuugu faray" },
          { "type": "warn", "text": "Ha dhaafin waxa la isku raacay" },
          { "type": "warn", "text": "Qiyaasta ugu yar, muddada ugu gaaban" }
        ],
        "ar": [
          { "type": "frequency", "text": "حسب اتفاقك مع الطبيب" },
          { "type": "warn", "text": "لا تتجاوز المتفق عليه" },
          { "type": "warn", "text": "أقل جرعة لأقصر مدة ممكنة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Diclofenac: xanuun & barar",
          "hdrTitle": "Diclofenac: xanuun & barar",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Diclofenac: xanuun & barar",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Diclofenac waa daawo xanuunka iyo bararka dejisa, laakiin sidoo kale waxay culays saari kartaa caloosha, wadnaha ama kelyaha dadka qaarkood. Sidaas darteed waa daawo faa'iido leh marka si sax ah loo isticmaalo, laakiin aan ahayn mid lagu qaato si iska caadi ah muddo dheer.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan dadka ugu sharxaa sidan: diclofenac waxay dabka ka demisaa meesha xanuunku ka kacsan yahay, laakiin haddii si khaldan loo isticmaalo waxay ka dhigi kartaa caloosha mid aad u nugul, isla markaana jirka culays dheeraad ah saari karta. Sidaas darteed qaado qiyaasta ugu yar ee kuu shaqaysa, wakhtiga ugu gaaban, hana ku darin dawooyin kale oo la mid ah adigoon talo helin.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Diclofenac waxaa loo isticmaalaa xanuun iyo barar, gaar ahaan xanuunka kala-goysyada, dhabarka ama murqaha.",
            "Waxay ka tirsan tahay koox la yiraahdo NSAID, kuwaas oo dejin kara xanuunka iyo bararka.",
            "Waxaa mararka qaar loo isticmaalaa muddo gaaban ka dib qalliin ama dhaawac."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qaado sida dhakhtarkaagu kuu qoray, sababtoo ah qiyaastu waxay ku xiran tahay nooca kiniinka iyo sababta loo qaadanayo.",
            "Ha dhaafin qiyaasta, hana qaadan muddo dheer adigoon dib ula tashan dhakhtarkaaga.",
            "Haddii aad hal qiyaas hilmaanto, ha qaadan laba qiyaas si aad u buuxiso qiyaasta la hilmaamay.",
            "Badanaa waxaa fiican in la qaato qiyaasta ugu yar ee kuu shaqaysa muddada ugu gaaban ee suurtogalka ah."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Calool-xanuun, lalabo, calool-gubasho ama madax-xanuun ayaa dhici kara.",
            "Qaar ka mid ah dadka ayaa dareemi kara dawakhaad ama raaxo-darro caloosha ah.",
            "Waxyeellooyinka daran laakiin dhifka ah waxaa ka mid ah boogaha caloosha, dhiig-bax, neef-qabasho ama dhibaatooyin ku dhaca wadnaha iyo xididdada dhiigga."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ha ku darin diclofenac dawooyin kale oo NSAID ah sida ibuprofen ama naproxen adigoon dhakhtarkaaga talo ka helin.",
            "Daawooyinka dhiig-khafiifiya, steroid-yada iyo dawooyin qaar oo la xiriira dhiig-karka ama kelyaha waxay kordhin karaan khatarta waxyeellooyinka.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadanayso, xataa kuwa aan warqad dhakhtareed lagu qorin."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha qaadan diclofenac haddii aad qabto boog caloosha ah ama aad caloosha ka dhiig baxayso. Sidoo kale ha qaadan haddii daawooyinka xanuunka sida ibuprofen ay hore kuugu keeneen xiiq, finan cuncun leh ama barar. Haddii aad hore u lahayd boog caloosha ah, ama aad qabto cudur kelyaha ama beerka ah, marka hore la hadal dhakhtarka.",
            "Jooji daawada oo raadi gargaar degdeg ah haddii aad aragto saxaro madow, dhiig ku jira mataggaaga, neef-qabasho ama xanuun laabta ah.",
            "Weligaa ma kugu dhacay wadne-qabad ama istaroog? Haddii ay sidaas tahay, ha qaadan kiniinnada diclofenac. Sidoo kale ha qaadan haddii ay ciriiri yihiin halbowlayaasha dhiigga geeya wadnaha ama lugaha, haddii aad qabto cudur ku dhaca xididdada dhiigga ee maskaxda ama haddii aad qabto heerar gaar ah oo ah wadne-daciifnimo. Haddii aad ka shakisan tahay, weydii dhakhtarka ka hor inta aadan qaadan kiniinnada.",
            "Ma uur baad leedahay, mise waxaad qorshaynaysaa inaad uur qaaddo? Ha qaadan diclofenac haddii uusan dhakhtarku kuu oggolaan. Saddexda bilood ee uurka ugu dambeeya gebi ahaanba ha qaadan."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebiyaa soonka.",
            "Haddii daawadu muhiim kuu tahay inta lagu jiro bisha Ramadaanka ama soonka, dhakhtarkaagu wuxuu kaa caawin karaa hagaajinta waqtiga aad qaadanayso.",
            "Mararka qaarkood waxaa fiican in daawada la qaato afurka kadib si caloosha loo ilaaliyo."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Ku qaado cunto ama caano si caloosha loo ilaaliyo.",
            "Ka fogow khamriga, sababtoo ah wuxuu kordhin karaa khatarta dhiig-baxa caloosha.",
            "Cab biyo ku filan, gaar ahaan haddii aad xanuun dareemayso ama aad qabto qandho ama fuuqbax."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah si looga ilaaliyo iftiinka iyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Diclofenac",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/368"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: Boog calool ah oo ay keento NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Diclofenac: smerter og betændelse",
          "hdrTitle": "Diclofenac: smerter og betændelse",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Diclofenac",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Diclofenac kan dæmpe smerter og betændelse, men det er også en medicin, der kan belaste maven, hjertet eller nyrerne hos nogle. Derfor virker den bedst som en målrettet hjælp i den rigtige periode, ikke som noget man bare tager uden omtanke.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: diclofenac slukker lidt af den ild, der er i smerte og betændelse. Men hvis man bruger den forkert eller for længe, kan den samtidig gøre maven mere sårbar og give kroppen en ekstra pris at betale. Derfor er den bedste regel ofte den laveste effektive dosis i kortest mulig tid.",
          "useTitle": "Anvendelse",
          "useList": [
            "Diclofenac bruges mod smerter og betændelse, især ved ledsmerter, rygsmerter og muskelsmerter.",
            "Det er et NSAID, som dæmper både smerte og inflammation.",
            "Det kan også bruges i en kort periode efter operation eller skade."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Tag medicinen som aftalt med lægen, fordi dosis afhænger af præparatet og årsagen til behandlingen.",
            "Overskrid ikke dosis, og brug den ikke længere end nødvendigt uden at tale med lægen.",
            "Ved glemt dosis skal du ikke tage dobbeltdosis.",
            "Den bedste tommelfingerregel er ofte lavest mulige dosis i kortest mulig tid."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Mavesmerter, kvalme, halsbrand eller hovedpine kan forekomme.",
            "Nogle kan også føle sig utilpasse i maven eller blive svimle.",
            "Sjældne men alvorlige bivirkninger er mavesår, blødning, åndenød og øget risiko for hjerte-kar-problemer."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Undgå at kombinere diclofenac med andre NSAID'er som ibuprofen eller naproxen uden lægens råd.",
            "Blodfortyndende medicin, binyrebarkhormon og visse blodtryks- eller nyremidler kan øge risikoen for bivirkninger.",
            "Fortæl altid lægen eller apoteket om al den medicin, du bruger, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Tag ikke diclofenac, hvis du har mavesår eller bløder fra maven. Tag det heller ikke, hvis du har fået astma, nældefeber eller hævelse af smertestillende medicin som ibuprofen. Har du haft mavesår før, eller har du dårlige nyrer eller dårlig lever, så tal med lægen først.",
            "Stop behandlingen, og søg akut hjælp ved sort afføring, blodigt opkast, åndenød eller brystsmerter.",
            "Har du haft en blodprop i hjertet eller et slagtilfælde? Så må du ikke tage diclofenac-tabletter. Det gælder også ved iskæmisk hjertesygdom, sygdom i hjernens blodkar, forsnævrede pulsårer i fx benene og visse grader af hjertesvigt. Er du i tvivl, så spørg lægen, før du tager tabletterne.",
            "Er du gravid, eller prøver du at blive det? Tag ikke diclofenac, uden at lægen har sagt ja. De sidste 3 måneder må du slet ikke tage det."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tablet gennem munden bryder fasten.",
            "Hvis medicinen er nødvendig under Ramadan, kan lægen hjælpe med at tilpasse tidspunktet.",
            "Det kan ofte være bedst at tage den efter Iftar for at skåne maven."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Tag gerne medicinen sammen med mad eller mælk for at beskytte maven.",
            "Undgå alkohol, da det kan øge risikoen for maveblødning.",
            "Drik gerne nok væske, især hvis du er syg, varm eller dehydreret."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn.",
            "Opbevar den i original emballage for at beskytte mod lys og fugt.",
            "Brug ikke medicinen efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Diclofenac",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/368"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: Mavesår forårsaget af NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Diclofenac: pain and inflammation",
          "hdrTitle": "Diclofenac: pain and inflammation",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Diclofenac",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "Diclofenac can reduce pain and inflammation, but it may also irritate the stomach and, in some people, affect the heart or kidneys. It is most useful when used carefully, at the lowest effective dose, for the shortest possible time.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: diclofenac helps put out some of the fire in pain and inflammation. But if it is used the wrong way or for too long, it can make the stomach more vulnerable and place extra strain on the rest of the body. That is why the usual goal is the lowest effective dose for the shortest possible time.",
          "useTitle": "Use",
          "useList": [
            "Diclofenac is used for pain and inflammation, especially for joint pain, back pain, and muscle pain.",
            "It belongs to the NSAID group, which helps reduce both pain and inflammation.",
            "It may also be used for a short time after surgery or injury."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Take it as prescribed, because the dose depends on the product and the reason for treatment.",
            "Do not exceed the dose and do not use it longer than needed without medical advice.",
            "If you forget a dose, do not take a double dose to make up for it.",
            "The usual principle is the lowest effective dose for the shortest possible time."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Stomach pain, nausea, heartburn, or headache may occur.",
            "Some people may also feel dizzy or have stomach discomfort.",
            "Rare but serious side effects include ulcers, bleeding, shortness of breath, and increased cardiovascular risk."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Avoid combining diclofenac with other NSAIDs such as ibuprofen or naproxen unless advised by a doctor.",
            "Blood thinners, steroids, and some blood pressure or kidney medicines can increase the risks.",
            "Always tell your doctor or pharmacist about all the medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not take diclofenac if you have a stomach ulcer or stomach bleeding. Do not take it either if painkillers such as ibuprofen have given you asthma, hives or swelling. If you have had an ulcer before, or have kidney or liver problems, talk to your doctor first.",
            "Stop the medicine and seek urgent help for black stools, vomiting blood, shortness of breath, or chest pain.",
            "Have you had a heart attack or stroke? Do not take diclofenac tablets. This also applies if you have ischaemic heart disease, cerebrovascular disease, peripheral arterial disease or certain degrees of heart failure. If in doubt, ask your doctor before taking the tablets.",
            "Are you pregnant or trying to become pregnant? Do not take diclofenac unless your doctor has said yes. In the last 3 months of pregnancy you must not take it at all."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast.",
            "If the medicine is needed during Ramadan, your doctor may help adjust the timing.",
            "It is often better taken after Iftar to be gentler on the stomach."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Take with food or milk to protect the stomach.",
            "Avoid alcohol because it can increase the risk of stomach bleeding.",
            "Try to drink enough fluids, especially if you are unwell, hot, or dehydrated."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging to protect from light and moisture.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Diclofenac",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/368"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: NSAID-induced ulcer",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "ديكلوفيناك: الألم والالتهاب",
          "hdrTitle": "ديكلوفيناك: الألم والالتهاب",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "ديكلوفيناك",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "يساعد ديكلوفيناك على تخفيف الألم والالتهاب، لكنه قد يرهق المعدة أو القلب أو الكلى عند بعض الناس. لذلك يكون أكثر فائدة عندما يستخدم بالطريقة الصحيحة ولأقصر مدة ممكنة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: ديكلوفيناك يطفئ جزءا من النار الموجودة في الألم والالتهاب. لكن إذا استعمل بشكل خاطئ أو لفترة طويلة، فقد يجعل المعدة أكثر حساسية ويضع عبئا إضافيا على الجسم. لذلك يكون الهدف عادة هو أقل جرعة فعالة لأقصر مدة ممكنة.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم ديكلوفيناك لعلاج الألم والالتهاب، خاصة في آلام المفاصل والظهر والعضلات.",
            "وهو من مجموعة NSAID التي تخفف الألم والالتهاب معا.",
            "وقد يستخدم أيضا لفترة قصيرة بعد الجراحة أو الإصابة."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يؤخذ حسب وصف الطبيب، لأن الجرعة تختلف حسب النوع وسبب الاستعمال.",
            "لا تتجاوز الجرعة ولا تستخدمه مدة أطول من اللازم دون استشارة طبية.",
            "إذا نسيت جرعة، فلا تضاعف الجرعة التالية.",
            "القاعدة العامة غالبا هي أقل جرعة فعالة لأقصر مدة ممكنة."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يسبب ألم المعدة أو الغثيان أو الحموضة أو الصداع.",
            "وقد يشعر بعض الناس بدوخة أو انزعاج في المعدة.",
            "الآثار الخطيرة لكنها نادرة تشمل القرحة أو النزيف أو ضيق النفس أو زيادة خطر مشكلات القلب والأوعية."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "تجنب استعمال ديكلوفيناك مع أدوية أخرى من فئة NSAID مثل الإيبوبروفين أو النابروكسين دون استشارة الطبيب.",
            "مميعات الدم والستيرويدات وبعض أدوية الضغط أو الكلى قد تزيد المخاطر.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تصرف دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا تتناول ديكلوفيناك إذا كان لديك قرحة في المعدة أو نزيف منها. ولا تتناوله أيضًا إذا سبق أن سببت لك المسكنات مثل الإيبوبروفين نوبة ربو أو شرى أو تورمًا. وإذا أصبت بقرحة من قبل أو كان لديك مرض في الكلى أو الكبد، فتحدث مع الطبيب أولًا.",
            "أوقف الدواء واطلب مساعدة عاجلة عند براز أسود أو تقيؤ دم أو ضيق نفس أو ألم في الصدر.",
            "هل سبق أن أصبت بنوبة قلبية أو سكتة دماغية؟ إذا كان الجواب نعم، فلا تتناول أقراص ديكلوفيناك. وينطبق ذلك أيضًا على مرض القلب الإقفاري وأمراض الأوعية الدموية الدماغية وأمراض الشرايين الطرفية وبعض درجات قصور القلب. إذا كنت غير متأكد، فاسأل الطبيب قبل تناول الأقراص.",
            "هل أنتِ حامل أو تحاولين الحمل؟ لا تتناولي ديكلوفيناك إلا إذا وافق الطبيب. وفي الأشهر الثلاثة الأخيرة من الحمل يُمنع تناوله تمامًا."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر.",
            "إذا كانت الحاجة للعلاج خلال رمضان، يمكن للطبيب المساعدة في تعديل وقت الجرعة.",
            "وغالبا يكون تناوله بعد الإفطار ألطف على المعدة."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يفضل تناوله مع الطعام أو الحليب لحماية المعدة.",
            "تجنب الكحول لأنه قد يزيد خطر النزيف.",
            "حاول شرب كمية كافية من السوائل، خاصة إذا كنت مريضا أو في جو حار أو لديك جفاف."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية للحماية من الضوء والرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Diclofenac",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/368"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: قرحة المعدة بسبب NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "eliquis",
      "title": "Eliquis (apixaban): dhiig-khafiifiye",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Eliquis.mp3",
        "ar": "audio/Eliquis-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "Ofte 2 gange dagligt" },
          { "type": "repeat", "text": "Tag den regelmæssigt" },
          { "type": "warn", "text": "Glemt dosis? Se indlægssedlen for morgen og aften" }
        ],
        "en": [
          { "type": "frequency", "text": "Often twice daily" },
          { "type": "repeat", "text": "Take it regularly" },
          { "type": "warn", "text": "Missed a dose? Check the leaflet for morning and evening advice" }
        ],
        "so": [
          { "type": "frequency", "text": "Badanaa laba jeer maalintii" },
          { "type": "repeat", "text": "Si joogto ah u qaado" },
          { "type": "warn", "text": "Ma illowday qiyaas? Warqadda daawada ka eeg tilmaamaha subaxda iyo fiidka" }
        ],
        "ar": [
          { "type": "frequency", "text": "غالبًا مرتين يوميًا" },
          { "type": "repeat", "text": "تناوله بانتظام" },
          { "type": "warn", "text": "نسيت جرعة؟ راجع تعليمات الصباح والمساء في النشرة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Eliquis (apixaban): dhiig-khafiifiye",
          "hdrTitle": "Eliquis (apixaban): dhiig-khafiifiye",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Eliquis (apixaban): dhiig-khafiifiye",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Eliquis waa daawo dhiigga ka dhigta mid aan si sahlan u xinjiroobin. Tani waxay kaa caawin kartaa ka hortagga xinjiro halis ah, laakiin sidoo kale waxay ka dhigan tahay in jirku si fudud u dhiigi karo haddii dhaawac ama dhibaato timaaddo.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: Eliquis ma aha daawo aad si fudud u dareemi karto maalin kasta. Waxay ka shaqaysaa gudaha jirka, iyadoo ka hortagaysa in dhiiggu sameeyo xinjiro aan loo baahnayn. Sidaas darteed joogtayntu aad bay muhiim u tahay. Haddii daawada si joogto ah loo qaadan waayo, ilaalinta ay bixiso way yaraataa.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Eliquis waa dhiig-khafiifiye loo isticmaalo si loo yareeyo khatarta xinjirowga dhiigga.",
            "Waxaa loo isticmaalaa dadka qaarkood ee qaba garaaca wadnaha oo aan caadi ahayn (atrial fibrillation) iyo dadka loo daweynayo ama looga hortagayo xinjiro dhiig oo ku samaysma lugaha ama sambabbada.",
            "Mararka qaar waxaa kale oo loo isticmaalaa ka dib qalliin si loo yareeyo khatarta xinjirowga dhiigga."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qaado daawada sida dhakhtarkaagu kuu qoray. Dad badan waxay qaataan laba jeer maalintii, laakiin raac qorshahaaga gaarka ah.",
            "Eliquis ma qaadataa laba jeer maalintii? Haddii aad illowdo qiyaasta subaxdii, qaado isla marka aad xasuusato. Haddii la gaaray waqtigii qiyaasta fiidkii, labadaba hal mar ayaad qaadan kartaa. Haddii aad illowdo qiyaasta fiidkii, isla fiidkaas oo keliya ayaad qaadan kartaa. Subaxda xigta ha qaadan laba qiyaasood.",
            "Joogtayntu waa muhiim, sababtoo ah daawadani waxay u shaqaysaa si fiican marka jirku helo difaac joogto ah.",
            "Ha joojin daawada adigoon la tashan dhakhtarkaaga."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellada ugu muhiimsan waa dhiig-bax.",
            "Qaar waxay si fudud u yeelan karaan nabarro, dhiig-bax sanka ama dhiig-bax dheer marka ay dhaawacmaan.",
            "Daal, wareer ama dhiig-yaraan ayaa mararka qaarkood dhici kara haddii dhiig-bax yar-yar uu is uruursado.",
            "Haddii aad aragto calaamado aan caadi ahayn oo dhiig-bax ah, la xiriir dhakhtarkaaga."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyinka xanuunka qaarkood sida ibuprofen ama naproxen iyo dhiig-khafiifiyeyaal kale waxay kordhin karaan khatarta dhiig-baxa.",
            "Qaar ka mid ah antibiyootikada, dawooyinka fangaska iyo qaar ka mid ah dawooyinka dhirta ayaa beddeli kara sida Eliquis u shaqayso.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Raadi gargaar degdeg ah haddii aad aragto dhiig ku jira kaadida ama saxarada, saxaro madow, dhiig ku jira mataggaaga ama nabarro badan oo aan caadi ahayn.",
            "U sheeg dhakhtarkaaga ama dhakhtarka ilkaha inaad qaadato Eliquis ka hor qalliin ama daaweynta ilkaha.",
            "Haddii aad si xun u dhacdo ama madaxa ku dhacdo adigoo qaadanaya Eliquis, waa muhiim in dhakhtarkaagu si gaar ah kuu qiimeeyo.",
            "Ha joojin adigoon la tashan dhakhtarkaaga. Haddii Eliquis si kedis ah loo joojiyo, waxay kordhin kartaa khatarta xinjiro dhiig ama istaroog.",
            "Haddii aad uur leedahay ama aad naaska nuujiso, la hadal dhakhtarkaaga ka hor intaadan qaadan Eliquis. Waa in aan la isticmaalin xilliga uurka. Haddii aad uur yeelato inta aad daawada qaadanayso, isla markiiba wac dhakhtarkaaga. Iskaa ha u joojin."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "La hadal dhakhtarkaaga Ramadaanka ka hor si loo sameeyo qorshe kugu habboon.",
            "Haddii daawadu tahay laba jeer maalintii, badanaa waxaa loo habeyn karaa afurka iyo suxuurta sida dhakhtarkaagu kuu faro.",
            "Ha beddelin waqtiga ama qiyaasta adigoon talo ka helin dhakhtarkaaga.",
            "Joogteynta qaadashada daawada waqtigeeda waa muhiim."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon wax cunin ama adigoo cunto la qaadanaya.",
            "Ku qaado biyo.",
            "Ka fogow cabbitaanka khamriga badan, maadaama uu kordhin karo halista dhiig-baxa."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Apixaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3517"
            },
            {
              "text": "sundhed.dk: Daawaynta dhiig-khafiifiyaha (daawooyinka khafiifiya dhiigga)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Eliquis (apixaban): blodfortyndende",
          "hdrTitle": "Eliquis (apixaban): blodfortyndende",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Eliquis (apixaban): blodfortyndende",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Eliquis er en medicin, som gør det sværere for blodet at størkne. Det kan beskytte mod farlige blodpropper, men betyder også, at kroppen lettere kan bløde, hvis der opstår skade eller irritation.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Eliquis er ikke en medicin, man nødvendigvis kan mærke fra dag til dag. Den arbejder stille i baggrunden og holder blodet fra at danne propper, der ikke skal være der. Derfor er regelmæssighed noget af det vigtigste. Hvis man tager den ujævnt, bliver beskyttelsen mindre stabil.",
          "useTitle": "Anvendelse",
          "useList": [
            "Eliquis (apixaban) er blodfortyndende medicin, som bruges til at mindske risikoen for blodpropper.",
            "Det bruges hos nogle patienter med atrieflimren og til behandling eller forebyggelse af blodpropper i ben eller lunger.",
            "Det kan også bruges efter visse operationer for at mindske risikoen for blodpropdannelse."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Tag medicinen præcis som ordineret. Mange tager den to gange dagligt, men du skal følge din egen plan.",
            "Tager du Eliquis to gange om dagen? Glemmer du morgendosen, så tag den, så snart du kommer i tanke om det. Er det blevet tid til aftendosen, må du tage dem sammen. Glemmer du aftendosen, må du kun tage den samme aften. Tag ikke to doser næste morgen.",
            "Det er vigtigt at tage den regelmæssigt, fordi beskyttelsen ellers bliver ujævn.",
            "Stop ikke behandlingen uden at tale med lægen."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Den vigtigste bivirkning er blødning.",
            "Nogle får lettere blå mærker, næseblod eller længere blødningstid ved sår.",
            "Træthed, svimmelhed eller blodmangel kan nogle gange opstå, hvis små blødninger samler sig over tid.",
            "Kontakt læge, hvis du bemærker tegn på unormal blødning."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Visse smertestillende midler som ibuprofen eller naproxen og andre blodfortyndende midler kan øge risikoen for blødning.",
            "Nogle antibiotika, svampemidler og naturmidler kan ændre den måde, Eliquis virker på.",
            "Fortæl altid lægen eller apoteket om al medicin, du bruger, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Søg hurtigt hjælp, hvis du får blod i urinen eller afføringen, sort afføring, blodigt opkast eller mange uforklarlige blå mærker.",
            "Fortæl læge eller tandlæge, at du tager Eliquis, før operation eller tandbehandling.",
            "Hvis du slår hovedet eller falder hårdt, mens du er i behandling, er det vigtigt at blive vurderet.",
            "Stop ikke medicinen pludseligt uden lægens råd. Det kan øge risikoen for blodpropper eller blodprop i hjernen.",
            "Er du gravid, eller ammer du, så tal med lægen, før du tager Eliquis. Det bør ikke bruges under graviditet. Bliver du gravid under behandlingen, så ring til lægen med det samme. Stop ikke selv."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tal med lægen før Ramadan om en sikker plan.",
            "Hvis medicinen tages to gange dagligt, kan den ofte lægges ved iftar og suhoor efter lægens plan.",
            "Du må ikke selv ændre dosis eller tidspunkt.",
            "Det vigtigste er faste og stabile tidspunkter."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Medicinen kan tages med eller uden mad.",
            "Synk tabletten med vand.",
            "Undgå større alkoholindtag, da det kan øge risikoen for blødning."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn.",
            "Opbevar den i original emballage.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Apixaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3517"
            },
            {
              "text": "sundhed.dk: Antikoagulationsbehandling (blodfortyndende medicin)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Eliquis (apixaban): blood thinner",
          "hdrTitle": "Eliquis (apixaban): blood thinner",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Eliquis (apixaban): blood thinner",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Eliquis helps prevent harmful blood clots by making it harder for the blood to clot. This can protect against dangerous clots, but it also means the body may bleed more easily if an injury or irritation occurs.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Eliquis is not a medicine you usually feel working from day to day. It works quietly in the background and helps stop the blood from forming clots that should not be there. That is why regular use is so important. If it is taken unevenly, the protection becomes less reliable.",
          "useTitle": "Use",
          "useList": [
            "Eliquis (apixaban) is a blood thinner used to lower the risk of blood clots.",
            "It is used in some people with atrial fibrillation and for treatment or prevention of clots in the legs or lungs.",
            "It may also be used after certain operations to reduce the risk of clot formation."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Take the medicine exactly as prescribed. Many people take it twice daily, but you should follow your own treatment plan.",
            "Do you take Eliquis twice a day? If you miss your morning dose, take it as soon as you remember. If it is time for your evening dose, you can take both together. A missed evening dose may only be taken that same evening. Do not take two doses the next morning.",
            "Regular timing matters because the protection works best when it stays steady.",
            "Do not stop treatment without medical advice."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "The main side effect is bleeding.",
            "Some people notice easy bruising, nosebleeds, or longer bleeding after cuts.",
            "Tiredness, dizziness, or anaemia may sometimes happen if small bleeds build up over time.",
            "Contact a doctor if you notice signs of unusual bleeding."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some pain medicines such as ibuprofen or naproxen, and other blood thinners, can increase bleeding risk.",
            "Some antibiotics, antifungals, and herbal products can change the way Eliquis works.",
            "Always tell your doctor or pharmacist about all medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Seek help quickly if you get blood in the urine or stool, black stools, vomiting blood, or unusual bruising.",
            "Tell doctors or dentists that you take Eliquis before surgery or dental treatment.",
            "If you hit your head or have a hard fall while taking Eliquis, it is important to be assessed.",
            "Do not stop the medicine suddenly without medical advice. Stopping abruptly can increase the risk of blood clots or stroke.",
            "If you are pregnant or breastfeeding, talk to your doctor before taking Eliquis. It should not be used during pregnancy. If you become pregnant during treatment, call your doctor straight away. Do not stop on your own."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Speak with your doctor before Ramadan to make a safe plan.",
            "If the medicine is taken twice daily, it can often be arranged at Iftar and Suhoor as advised by your doctor.",
            "Do not change the dose or timing on your own.",
            "Steady timing is one of the most important parts of treatment."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "This medicine can be taken with or without food.",
            "Take the tablet with water.",
            "Avoid heavy alcohol use because it may increase bleeding risk."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging.",
            "Do not use after the expiry date.",
            "Return leftover medicine to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Apixaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3517"
            },
            {
              "text": "sundhed.dk: Anticoagulation treatment (blood-thinning medicine)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "إليكويس (أبيكسابان): مميع للدم",
          "hdrTitle": "إليكويس (أبيكسابان): مميع للدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "إليكويس (أبيكسابان): مميع للدم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "يجعل إليكويس الدم أقل ميلا لتكوين الجلطات، مما يساعد على الوقاية من الجلطات الخطيرة. لكنه قد يعني أيضا أن الجسم قد ينزف بسهولة أكبر إذا حدثت إصابة أو مشكلة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: إليكويس ليس دواء تشعر بمفعوله بشكل مباشر كل يوم. إنه يعمل بهدوء في الخلفية ويمنع الدم من تكوين جلطات غير مرغوبة. لذلك فإن الانتظام في تناوله مهم جدا. وإذا أخذ بشكل متقطع، تصبح الحماية أقل ثباتا.",
          "useTitle": "الاستخدام",
          "useList": [
            "إليكويس (أبيكسابان) هو مميع للدم يستخدم لتقليل خطر الجلطات.",
            "يستخدم لدى بعض المرضى المصابين بالرجفان الأذيني، ولعلاج أو الوقاية من الجلطات في الساقين أو الرئتين.",
            "وقد يستخدم أيضا بعد بعض العمليات لتقليل احتمال تكون الجلطات."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "خذ الدواء تماما كما وصفه الطبيب. كثير من الناس يتناولونه مرتين يوميا، لكن يجب اتباع خطتك الخاصة.",
            "هل تتناول إليكويس مرتين يوميًا؟ إذا نسيت جرعة الصباح، فتناولها فور تذكّرها. إذا حان وقت جرعة المساء، يمكنك تناول الجرعتين معًا. أما جرعة المساء المنسية فلا تؤخذ إلا في المساء نفسه. لا تتناول جرعتين في صباح اليوم التالي.",
            "الانتظام في التوقيت مهم لأن الحماية تكون أفضل عندما تبقى ثابتة.",
            "لا توقف العلاج دون استشارة طبية."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "أهم أثر جانبي هو النزيف.",
            "قد يلاحظ بعض الناس ظهور الكدمات بسهولة أو نزيف الأنف أو استمرار النزيف مدة أطول بعد الجروح.",
            "وقد يحدث تعب أو دوخة أو فقر دم أحيانا إذا تراكمت نزوف صغيرة مع الوقت.",
            "اتصل بالطبيب إذا ظهرت علامات نزيف غير معتاد."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض أدوية الألم مثل الإيبوبروفين أو النابروكسين، ومميعات الدم الأخرى، قد تزيد خطر النزيف.",
            "بعض المضادات الحيوية ومضادات الفطريات وبعض المنتجات العشبية قد تغير طريقة عمل إليكويس.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "اطلب المساعدة بسرعة إذا كان هناك دم في البول أو البراز، أو براز أسود، أو تقيؤ دم، أو كدمات غير معتادة.",
            "أخبر الطبيب أو طبيب الأسنان أنك تستخدم إليكويس قبل أي عملية أو علاج أسنان.",
            "إذا تعرضت لضربة على الرأس أو سقوط قوي أثناء استعمال إليكويس، فمن المهم تقييم حالتك.",
            "لا توقف الدواء فجأة دون نصيحة طبية، فالتوقف المفاجئ قد يزيد من خطر الجلطات الدموية أو السكتة الدماغية.",
            "إذا كنتِ حاملًا أو مرضعًا، فتحدثي مع طبيبك قبل تناول إليكويس. لا ينبغي استعماله أثناء الحمل. وإذا حدث حمل أثناء العلاج، فاتصلي بطبيبك فورًا. لا توقفي الدواء من تلقاء نفسك."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "تحدث مع الطبيب قبل رمضان لوضع خطة آمنة.",
            "إذا كان الدواء يؤخذ مرتين يوميا، فيمكن غالبا تنظيمه عند الإفطار والسحور حسب تعليمات الطبيب.",
            "لا تغير الجرعة أو التوقيت بنفسك.",
            "ثبات المواعيد من أهم الأمور."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناول هذا الدواء مع الطعام أو بدونه.",
            "خذ القرص مع الماء.",
            "تجنب الإفراط في الكحول لأنه قد يزيد خطر النزيف."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Apixaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3517"
            },
            {
              "text": "sundhed.dk: مضادات التخثر (الأدوية المميعة للدم)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "enalapril",
      "title": "Enalapril: dhiig-karka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Enalapril.mp3",
        "ar": "audio/Enalapril-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "1 eller 2 gange dagligt, se etiketten" },
          { "type": "trending", "text": "Dosis øges gradvist" },
          { "type": "warn", "text": "Rejs dig roligt op" }
        ],
        "en": [
          { "type": "frequency", "text": "Once or twice daily, see the label" },
          { "type": "trending", "text": "Dose increased gradually" },
          { "type": "warn", "text": "Stand up slowly" }
        ],
        "so": [
          { "type": "frequency", "text": "1 ama 2 jeer maalintii, eeg summadda" },
          { "type": "trending", "text": "Qiyaasta si tartiib ah ayaa loo kordhiyaa" },
          { "type": "warn", "text": "Si tartiib ah u kac" }
        ],
        "ar": [
          { "type": "frequency", "text": "مرة أو مرتين يوميًا، انظر الملصق" },
          { "type": "trending", "text": "تُزاد الجرعة تدريجيًا" },
          { "type": "warn", "text": "انهض ببطء" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Enalapril: dhiig-karka",
          "hdrTitle": "Enalapril: dhiig-karka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Enalapril: dhiig-karka",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Enalapril waa daawo loo isticmaalo dhiig-karka iyo mararka qaarkood wadne daciifnimo. Waxay ka caawisaa xididdada dhiigga inay nastaan, si dhiiggu u maro si deggan oo culayska wadnaha iyo xididdada loo yareeyo.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: haddii dhiiggu mar kasta ku socdo cadaadis sare, wadnaha iyo xididdada dhiiggu way daalaan waqti ka dib. Enalapril waxay ka dhigtaa nidaamkaas mid deggan oo nasasho badan leh. Laakiin bilowga dadka qaar waxay dareemaan wareer ama qufac qalalan, sidaas darteed waa muhiim in aan daawada la iska joojin keligaa, balse lala tashado dhakhtarkaaga haddii wax kugu cuslaadaan.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Enalapril waxaa loo isticmaalaa dhiig-karka iyo mararka qaarkood wadne daciifnimo.",
            "Waxay ka caawisaa xididdada dhiigga inay furmaan si cadaadiska dhiiggu u yaraado.",
            "Mararka qaar waxaa sidoo kale loo isticmaalaa si loo yareeyo culayska saaran wadnaha."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Marka dhiig-karka loo qaato, enalapril badanaa waa hal mar maalintii. Marka fashilka wadnaha loo qaatona, badanaa waa laba jeer. Inta badan waxaa lagu bilaabaa qiyaas hoose. Raac summadda ku dhegan baakadkaaga.",
            "Dhakhtarkaagu wuxuu si tartiib ah u beddeli karaa qiyaasta iyadoo lagu salaynayo cadaadiska dhiigga iyo baaritaannada dhiigga.",
            "Haddii aad bilowga dareento wareer, si tartiib ah uga kac sariirta ama kursiga.",
            "Ha joojin daawada adigoon la tashan dhakhtarkaaga."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Qufac qalalan, madax-wareer iyo daal ayaa dhici kara.",
            "Dad qaar waxay dareemi karaan cadaadiska dhiigga oo aad u hooseeya, gaar ahaan bilowga.",
            "Mararka qaar baaritaannada dhiigga ayaa muujin kara isbeddel ku yimaada shaqada kelyaha ama heerka potassium-ka.",
            "Bararka wajiga, bushimaha, carrabka ama cunaha waa waxyeello la yaqaan oo halis ah. Isla markiiba wac 112."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ka taxaddar daawooyinka ama beddelada cusbada ee ay ku jirto potassium.",
            "Daawooyinka xanuunka qaarkood sida ibuprofen ama diclofenac waxay kordhin karaan khatarta dhibaatooyinka kelyaha, gaar ahaan haddii aad fuuqbaxdo.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii wajigaaga, bushimahaaga, carrabkaaga ama cunahaagu ay bararaan, jooji daawada oo isla markiiba wac 112. Waxay ku badan tahay dadka asalkoodu Afrika yahay. Haddii ay hore kuugu dhacday, waa inaadan qaadan enalapril.",
            "Ha isticmaalin haddii aad uur leedahay ama aad qorshaynayso uur.",
            "La xiriir dhakhtarkaaga haddii aad aad u wareerto ama haddii aad kaadido wax ka yar intii caadiga ahayd.",
            "Haddii aad qabto matag, shuban ama fuuqbax, daawadani waxay mararka qaar u baahan kartaa in dhakhtarkaagu si gaar ah kuu qiimeeyo.",
            "Baaritaanno dhiig ayaa mararka qaar loo baahan karaa si loo hubiyo kelyaha iyo cusbada jirka ku jira."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Haddii daawadu tahay hal mar maalintii, badanaa waxaa lagu qaadan karaa fiidkii ama afurka ka dib.",
            "Haddii ay tahay laba jeer maalintii, dhakhtarkaagu wuxuu kaa caawin karaa in waqtiga daawada lagu toosiyo afurka iyo suxuurta.",
            "Haddii soonku kuu keeno fuuqbax ama wareer, la tasho dhakhtarkaaga.",
            "Ha beddelin jadwalka daawada adigoon talo ka helin dhakhtarkaaga."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Cab biyo kugu filan, gaar ahaan haddii ay jirto cimilo kulul ama aad matag ama shuban qabto.",
            "Ka taxaddar cuntooyinka ama beddelada cusbada ee leh potassium badan haddii dhakhtarkaagu kuu sheegay in la socodka loo baahan yahay."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah si looga ilaaliyo iftiinka iyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Enalapril",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/401"
            },
            {
              "text": "sundhed.dk: Dhiig-karka",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            },
            {
              "text": "sundhed.dk: Fashilka Wadnaha",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Enalapril: forhøjet blodtryk",
          "hdrTitle": "Enalapril: forhøjet blodtryk",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Enalapril: forhøjet blodtryk",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Enalapril bruges mod forhøjet blodtryk og i nogle tilfælde ved hjertesvigt. Den hjælper blodkarrene med at slappe af, så blodet kan løbe mere roligt, og belastningen på hjertet og kredsløbet bliver mindre.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: hvis blodet hele tiden skal presses rundt med for højt tryk, bliver både hjerte og blodkar trætte over tid. Enalapril gør systemet mere roligt. Men nogle mærker i starten svimmelhed eller tør hoste, og derfor er det vigtigt ikke bare at stoppe selv, men at tale med lægen, hvis noget begynder at fylde for meget.",
          "useTitle": "Anvendelse",
          "useList": [
            "Enalapril bruges ved forhøjet blodtryk og i nogle tilfælde ved hjertesvigt.",
            "Den hjælper blodkarrene med at åbne sig mere, så blodtrykket falder.",
            "I nogle tilfælde bruges den også for at mindske belastningen på hjertet."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Ved forhøjet blodtryk tages enalapril ofte 1 gang om dagen. Ved hjertesvigt tages det ofte 2 gange. Man starter ofte med en lav dosis. Følg etiketten på din pakke.",
            "Lægen kan justere dosis gradvist ud fra blodtryk og blodprøver.",
            "Hvis du føler dig svimmel i starten, så rejs dig roligt op fra seng eller stol.",
            "Stop ikke behandlingen uden at tale med lægen."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Tør hoste, svimmelhed og træthed kan forekomme.",
            "Nogle kan opleve for lavt blodtryk, især i starten.",
            "Blodprøver kan nogle gange vise ændringer i nyrefunktion eller kalium.",
            "Hævelse i ansigt, læber, tunge eller hals er en kendt og alvorlig bivirkning. Ring 112 med det samme."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Vær forsigtig med kaliumtilskud og salterstatning, der indeholder kalium.",
            "Visse smertestillende midler som ibuprofen eller diclofenac kan øge risikoen for nyrepåvirkning, især ved væskemangel.",
            "Fortæl altid lægen eller apoteket om al medicin, du bruger, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hæver dit ansigt, dine læber, din tunge eller din hals? Tag ikke mere, og ring 112 med det samme. Det ses oftere hos mennesker med afrikansk baggrund. Har du haft det før, må du ikke få enalapril.",
            "Må ikke bruges under graviditet eller hvis du planlægger graviditet.",
            "Kontakt lægen, hvis du bliver meget svimmel, eller hvis du tisser væsentligt mindre end normalt.",
            "Ved opkast, diarré eller væskemangel kan medicinen nogle gange kræve særlig vurdering.",
            "Blodprøver kan være nødvendige for at holde øje med nyrer og salte i kroppen."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Hvis medicinen tages én gang dagligt, kan den ofte tages om aftenen eller efter iftar.",
            "Hvis den tages to gange dagligt, kan lægen ofte hjælpe med at lægge den ved iftar og suhoor.",
            "Hvis fasten giver dig væskemangel eller svimmelhed, bør du tale med lægen.",
            "Du skal ikke selv ændre planen uden rådgivning."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Drik nok væske, især i varmt vejr eller ved opkast og diarré.",
            "Vær opmærksom på produkter med meget kalium, hvis lægen har bedt dig være forsigtig."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn.",
            "Opbevar den i original emballage for at beskytte mod lys og fugt.",
            "Brug ikke medicinen efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Enalapril",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/401"
            },
            {
              "text": "sundhed.dk: Forhøjet blodtryk",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            },
            {
              "text": "sundhed.dk: Hjertesvigt",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Enalapril: high blood pressure",
          "hdrTitle": "Enalapril: high blood pressure",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Enalapril: high blood pressure",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Enalapril is used for high blood pressure and, in some cases, for heart failure. It helps the blood vessels relax so that blood can flow more easily and the strain on the heart and circulation becomes lower.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: if the blood has to move under too much pressure every day, both the heart and the blood vessels become tired over time. Enalapril helps make that system calmer. But some people notice dizziness or a dry cough at the beginning, so it is important not to stop on your own, but to speak with your doctor if it starts to trouble you.",
          "useTitle": "Use",
          "useList": [
            "Enalapril is used for high blood pressure and, in some cases, for heart failure.",
            "It helps the blood vessels open more so the blood pressure can come down.",
            "In some cases it is also used to reduce the strain on the heart."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "For high blood pressure, enalapril is often taken once a day. For heart failure, it is often taken twice a day. Treatment often starts with a low dose. Follow the label on your pack.",
            "Your doctor may adjust the dose gradually based on blood pressure and blood tests.",
            "If you feel dizzy at the start, rise slowly from bed or from a chair.",
            "Do not stop treatment without medical advice."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Dry cough, dizziness, and tiredness can occur.",
            "Some people may experience blood pressure that becomes too low, especially at the beginning.",
            "Blood tests may sometimes show changes in kidney function or potassium levels.",
            "Swelling of the face, lips, tongue or throat is a known and serious side effect. Call 112 right away."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Be careful with potassium supplements and salt substitutes that contain potassium.",
            "Some pain medicines such as ibuprofen or diclofenac may increase the risk of kidney problems, especially if you are dehydrated.",
            "Always tell your doctor or pharmacist about all medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Are your face, lips, tongue or throat swelling? Do not take any more, and call 112 right away. It is seen more often in people of African descent. If you have had it before, you must not have enalapril.",
            "Do not use during pregnancy or if you are planning pregnancy.",
            "Contact your doctor if you feel very dizzy or if you pass much less urine than usual.",
            "Vomiting, diarrhoea, or dehydration may sometimes mean the medicine needs extra review.",
            "Blood tests may be needed to monitor the kidneys and body salts."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "If taken once daily, it can often be taken in the evening or after Iftar.",
            "If taken twice daily, the doctor can often help fit it around Iftar and Suhoor.",
            "If fasting causes dehydration or dizziness, speak with your doctor.",
            "Do not change the plan on your own."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "Drink enough fluids, especially in hot weather or if you have vomiting or diarrhoea.",
            "Be careful with products high in potassium if your doctor has advised caution."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging to protect from light and moisture.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Enalapril",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/401"
            },
            {
              "text": "sundhed.dk: High blood pressure",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            },
            {
              "text": "sundhed.dk: Heart failure",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "إنالابريل: ارتفاع ضغط الدم",
          "hdrTitle": "إنالابريل: ارتفاع ضغط الدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "إنالابريل: ارتفاع ضغط الدم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "يستخدم إنالابريل لارتفاع ضغط الدم، وفي بعض الحالات لقصور القلب. وهو يساعد الأوعية الدموية على الاسترخاء، حتى يتحرك الدم بسهولة أكبر ويخف العبء على القلب والدورة الدموية.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: إذا كان الدم يتحرك كل يوم تحت ضغط مرتفع، فإن القلب والأوعية الدموية يتعبان مع الوقت. إنالابريل يجعل هذا النظام أكثر هدوءا. لكن بعض الناس قد يلاحظون دوخة أو سعالا جافا في البداية، ولذلك من المهم ألا يوقف الشخص الدواء من نفسه، بل يتحدث مع الطبيب إذا أصبح الأمر مزعجا.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم إنالابريل لارتفاع ضغط الدم، وفي بعض الحالات لقصور القلب.",
            "يساعد الأوعية الدموية على الانفتاح أكثر حتى ينخفض الضغط.",
            "وفي بعض الحالات يستخدم أيضا لتخفيف العبء عن القلب."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "عند ارتفاع ضغط الدم يؤخذ إنالابريل غالبًا مرة واحدة يوميًا، وعند قصور القلب يؤخذ غالبًا مرتين يوميًا. وغالبًا ما يبدأ العلاج بجرعة منخفضة. اتبع الملصق على عبوتك.",
            "قد يعدل الطبيب الجرعة تدريجيا حسب ضغط الدم ونتائج التحاليل.",
            "إذا شعرت بدوخة في البداية، فقم ببطء من السرير أو الكرسي.",
            "لا توقف العلاج دون استشارة طبية."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يحدث سعال جاف أو دوخة أو تعب.",
            "وقد ينخفض ضغط الدم أكثر من اللازم عند بعض الناس، خاصة في البداية.",
            "قد تظهر التحاليل أحيانا تغيرات في وظائف الكلى أو في مستوى البوتاسيوم.",
            "تورم الوجه أو الشفتين أو اللسان أو الحلق أثر جانبي معروف وخطير. اتصل بالرقم 112 فورًا."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "يجب الحذر مع مكملات البوتاسيوم وبدائل الملح التي تحتوي على البوتاسيوم.",
            "بعض أدوية الألم مثل الإيبوبروفين أو الديكلوفيناك قد تزيد خطر مشكلات الكلى، خاصة عند الجفاف.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "هل يتورم وجهك أو شفتاك أو لسانك أو حلقك؟ لا تتناول المزيد واتصل بالرقم 112 فورًا. ويحدث ذلك أكثر لدى ذوي الأصول الأفريقية. وإذا سبق أن حدث لك، فيجب ألا تتناول إنالابريل.",
            "لا يستخدم أثناء الحمل أو عند التخطيط للحمل.",
            "اتصل بالطبيب إذا شعرت بدوخة شديدة أو إذا قل البول بشكل واضح.",
            "القيء أو الإسهال أو الجفاف قد تعني أحيانا أن الدواء يحتاج إلى مراجعة خاصة.",
            "قد تكون تحاليل الدم ضرورية لمتابعة الكلى والأملاح في الجسم."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "إذا كان الدواء يؤخذ مرة واحدة يوميا، فيمكن غالبا تناوله مساء أو بعد الإفطار.",
            "إذا كان يؤخذ مرتين يوميا، فيمكن للطبيب غالبا المساعدة في تنظيمه عند الإفطار والسحور.",
            "إذا سبب الصيام جفافا أو دوخة، فتحدث مع الطبيب.",
            "لا تغير الخطة العلاجية بنفسك."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "اشرب كمية كافية من السوائل، خاصة في الجو الحار أو عند القيء أو الإسهال.",
            "انتبه من المنتجات الغنية بالبوتاسيوم إذا نصحك الطبيب بالحذر."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية للحماية من الضوء والرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Enalapril",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/401"
            },
            {
              "text": "sundhed.dk: ارتفاع ضغط الدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-oversigt/"
            },
            {
              "text": "sundhed.dk: قصور القلب",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "hjertemagnyl",
      "title": "Hjertemagnyl: dhiig-xinjir ka hortag",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRedHM\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellowHM\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShineHM\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClipHM\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClipHM)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRedHM)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellowHM)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShineHM)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Hjertemagnyl.mp3",
        "ar": "audio/Hjertemagnyl-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "1 gang dagligt" },
          { "type": "repeat", "text": "Samme tidspunkt hver dag" },
          { "type": "warn", "text": "Ikke dobbeltdosis" }
        ],
        "en": [
          { "type": "amount", "text": "Once daily" },
          { "type": "repeat", "text": "Same time each day" },
          { "type": "warn", "text": "Don't double the dose" }
        ],
        "so": [
          { "type": "amount", "text": "Hal jeer maalintii" },
          { "type": "repeat", "text": "Isla wakhtiga maalin kasta" },
          { "type": "warn", "text": "Ha qaadan laba qiyaas" }
        ],
        "ar": [
          { "type": "amount", "text": "مرة واحدة يوميًا" },
          { "type": "repeat", "text": "في نفس الوقت كل يوم" },
          { "type": "warn", "text": "لا تضاعف الجرعة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Hjertemagnyl: dhiig-xinjir ka hortag",
          "hdrTitle": "Hjertemagnyl: dhiig-xinjir ka hortag",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Hjertemagnyl: dhiig-xinjir ka hortag",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Hjertemagnyl waa daawo qiyaas yar ah oo ka dhigta dhiiggu inuusan si fudud u xinjiroobin. Looma isticmaalo xanuun baabi'iye ahaan xaaladdan, balse waxaa loo isticmaalaa ka hortagga xinjiro dhiig ee dadka u baahan.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: Hjertemagnyl ma aha daawo aad si fudud u dareemi karto maalin kasta, balse waxay ka shaqaysaa gudaha jirka iyadoo yareynaysa khatarta in dhiiggu sameeyo xinjiro meelaha aan loo baahnayn. Sidaas darteed joogtayntu aad bay muhiim u tahay, gaar ahaan haddii laguugu qoray ka dib xinjiro wadnaha ah ama ka dib markii xidid dhiig oo wadnaha ah la geliyey tuubbo yar si loo furo.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Hjertemagnyl wuxuu ka kooban yahay qiyaas hoose oo acetylsalicylic acid ah.",
            "Waxay ka caawisaa in xinjirowga dhiiggu uusan si fudud u samaysmin, iyadoo yaraynaysa isku-dhegganaanta unugyada dhiigga qaarkood.",
            "Badanaa waxaa loo isticmaalaa dadka qaba cudurrada wadnaha iyo xididdada dhiigga, ama ka dib stent, ama xinjiro wadnaha ah."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar maalintii, isla waqtigaas maalin kasta.",
            "Ku liq biyo. Haddii aad hilmaanto qiyaas, qaado markaad xasuusato haddii ay weli ku dhowdahay waqtigeeda.",
            "Ha qaadan laba qiyaas isku mar.",
            "Ha joojin daawada adigoon talo ka helin dhakhtarkaaga, gaar ahaan haddii laguu qoray daawada wadnaha."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Calool-xanuun, laab-jeex, iyo u nuglaansho nabarro fudud ama dhiig-bax yar ayaa dhici kara.",
            "Marar dhif ah waxay sababi kartaa boogo caloosha ah ama fal-celin xasaasiyadeed.",
            "Dadka qaarkood waxay dareemi karaan raaxo-darro caloosha ah ama lalabo yar."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ka taxaddar ibuprofen iyo naproxen, sababtoo ah waxay kordhin karaan khatarta dhiig-baxa. Marka hore weydii dhakhtarka ama farmashiyaha. Haddii aad u baahan tahay ibuprofen, qaado Hjertemagnyl ugu yaraan 2 saacadood ka hor.",
            "Daawooyinka kale ee dhiig-khafiifiya sidoo kale waxay kordhin karaan khatarta dhiig-baxa.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Waxay kuu fududayn kartaa inaad yeelato nabarro fudud iyo dhiig-bax yar.",
            "La xiriir dhakhtarkaaga haddii aad aragto saxaro madow, dhiig ku jira mataggaaga, ama dhiig-bax aan joogsanayn.",
            "Ha qaadan Hjertemagnyl haddii aad hadda qabto boog caloosha ah ama aad caloosha ka dhiig baxayso. Haddii aad hore u lahayd boog ama dhiig-bax caloosha ah, aad qabto xiiq, ama aad xasaasiyad ku leedahay aspirin, la hadal dhakhtarkaaga ka hor inta aadan qaadan.",
            "Haddii aad leedahay stent ama aad hore u qabtay xinjiro dhiig, joojinta daawadan si kedis ah waxay kordhin kartaa khatarta xinjiro cusub.",
            "Ha siin Hjertemagnyl carruurta ka yar 15 sano ee qandhadu hayso. Waxay keeni kartaa cudur dhif ah laakiin halis ah oo la yiraahdo Reye syndrome."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Maadaama daawadu badanaa la qaato hal mar maalintii, waxaa lagu qaadan karaa afurka ama suxuurta.",
            "Haddii laguu qoray si looga hortago xinjiro dhiig, ha ka boodin qiyaaso.",
            "Haddii aad shaki qabto, la hadal dhakhtarkaaga."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Haddii calooshu ku dhibtooto, waxaad ku qaadan kartaa cunto.",
            "Ka taxaddar cabbitaanka khamriga badan, maadaama uu kordhin karo khatarta calool-dhiig-baxa."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel qalalan, heerkulka qolka, kana fog carruurta yar yar.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Acetylsalicylsyre",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/77"
            },
            {
              "text": "sundhed.dk: Daawaynta dhiig-khafiifiyaha",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            },
            {
              "text": "sundhed.dk: Laab-xanuun iyo xinjirowga dhiigga ee wadnaha",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Hjertemagnyl: blodpropforebyggelse",
          "hdrTitle": "Hjertemagnyl: blodpropforebyggelse",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Hjertemagnyl: blodpropforebyggelse",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Hjertemagnyl er acetylsalicylsyre i lav dosis, som gør blodpladerne mindre tilbøjelige til at klumpe sammen. Det bruges ikke som almindelig smertestillende i denne sammenhæng, men som beskyttelse mod blodpropper hos personer, der har behov for det.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Hjertemagnyl er ikke en medicin, man tydeligt mærker i hverdagen, men den arbejder stille og roligt i baggrunden for at mindske risikoen for, at blodet laver propper de forkerte steder. Derfor er regelmæssighed vigtig, især hvis den er ordineret efter blodprop i hjertet eller efter stent.",
          "useTitle": "Anvendelse",
          "useList": [
            "Hjertemagnyl indeholder acetylsalicylsyre i lav dosis.",
            "Det bruges til at mindske risikoen for blodpropper ved at hæmme blodpladernes sammenklumpning.",
            "Det anvendes ofte hos personer med hjerte-kar-sygdom eller efter stent eller blodprop i hjertet."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Det tages som regel én gang dagligt på samme tidspunkt hver dag.",
            "Synk tabletten med vand. Ved glemt dosis kan den tages, når du husker det, hvis det stadig er rimeligt tæt på tidspunktet.",
            "Tag ikke dobbeltdosis.",
            "Stop ikke behandlingen uden aftale med lægen, især hvis den er ordineret som hjertemedicin."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Maveirritation, halsbrand og lettere tendens til blå mærker eller småblødninger kan forekomme.",
            "Sjældent kan der opstå mavesår eller allergiske reaktioner.",
            "Nogle kan også mærke ubehag fra maven eller let kvalme."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Vær forsigtig med ibuprofen og naproxen, for du kan lettere bløde. Spørg lægen eller apoteket først. Skal du have ibuprofen, så tag Hjertemagnyl mindst 2 timer før.",
            "Anden blodfortyndende medicin kan også øge blødningsrisikoen.",
            "Fortæl altid lægen eller apoteket om al medicin, du tager."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Du kan lettere få blå mærker og småblødninger.",
            "Kontakt læge ved sort afføring, blodigt opkast eller vedvarende blødning.",
            "Tag ikke Hjertemagnyl, hvis du har mavesår eller bløder fra maven nu. Har du haft mavesår eller blødning før, har du astma, eller tåler du ikke aspirin? Så tal med lægen, før du tager det.",
            "Stop ikke behandlingen uden aftale med lægen, især hvis du har stent eller tidligere har haft blodprop.",
            "Giv ikke Hjertemagnyl til børn under 15 år med feber. Det kan give en sjælden, men alvorlig sygdom, der hedder Reyes syndrom."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Da medicinen ofte tages én gang dagligt, kan den som regel lægges ved Iftar eller Suhoor.",
            "Hvis medicinen er ordineret for at forebygge blodpropper, bør du ikke springe doser over.",
            "Er du i tvivl, bør du tale med lægen."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Hvis du får mavegener, kan du tage den sammen med mad.",
            "Vær forsigtig med større alkoholindtag, fordi det kan øge risikoen for maveblødning."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen tørt ved stuetemperatur og utilgængeligt for børn.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Acetylsalicylsyre",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/77"
            },
            {
              "text": "sundhed.dk: Blodfortyndende behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            },
            {
              "text": "sundhed.dk: Hjertekrampe og blodprop i hjertet",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Hjertemagnyl: blood clot prevention",
          "hdrTitle": "Hjertemagnyl: blood clot prevention",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Hjertemagnyl: blood clot prevention",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Hjertemagnyl is low-dose acetylsalicylic acid that makes blood platelets less likely to stick together. In this setting, it is not used as an ordinary painkiller, but as protection against blood clots in people who need it.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Hjertemagnyl is not a medicine you clearly feel from day to day, but it works quietly in the background to lower the risk that the blood forms dangerous clots in the wrong place. That is why regular use matters, especially if it has been prescribed after a heart attack or after a stent.",
          "useTitle": "Use",
          "useList": [
            "Hjertemagnyl contains low-dose acetylsalicylic acid.",
            "It helps reduce the risk of blood clots by making blood platelets less sticky.",
            "It is often used in people with cardiovascular disease or after a stent or heart attack."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is usually taken once daily at the same time each day.",
            "Swallow the tablet with water. If you miss a dose, take it when you remember if it is still reasonably close to the usual time.",
            "Do not take a double dose.",
            "Do not stop treatment without medical advice, especially if it has been prescribed for heart protection."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Stomach irritation, heartburn, and an increased tendency to bruise or have small bleeds may occur.",
            "Rarely, stomach ulcers or allergic reactions may occur.",
            "Some people may also notice stomach discomfort or mild nausea."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Be careful with ibuprofen and naproxen, because you can bleed more easily. Ask your doctor or pharmacist first. If you do need ibuprofen, take Hjertemagnyl at least 2 hours before it.",
            "Other blood-thinning medicines may also increase the risk of bleeding.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "You may bruise more easily and have minor bleeding.",
            "Contact a doctor if you notice black stools, vomiting blood, or bleeding that does not stop.",
            "Do not take Hjertemagnyl if you have a stomach ulcer or stomach bleeding now. Have you had an ulcer or bleeding before, do you have asthma, or can you not tolerate aspirin? Then talk to your doctor before you take it.",
            "Do not stop treatment without medical advice, especially if you have a stent or have had a previous blood clot.",
            "Do not give Hjertemagnyl to children under 15 with a fever. It can cause a rare but serious illness called Reye's syndrome."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Because this medicine is often taken once daily, it can usually be arranged at Iftar or Suhoor.",
            "If it has been prescribed to prevent blood clots, you should not skip doses.",
            "If you are unsure, speak with your doctor."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "If it upsets your stomach, take it with food.",
            "Be careful with heavy alcohol use because it may increase the risk of stomach bleeding."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Store in a dry place at room temperature and keep out of reach of children.",
            "Do not use after the expiry date.",
            "Return leftover medicine to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Acetylsalicylic acid",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/77"
            },
            {
              "text": "sundhed.dk: Blood-thinning treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            },
            {
              "text": "sundhed.dk: Angina and heart attack",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "هيارتماغنيل: الوقاية من الجلطات",
          "hdrTitle": "هيارتماغنيل: الوقاية من الجلطات",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "هيارتماغنيل: الوقاية من الجلطات",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "هيارتماغنيل هو دواء منخفض الجرعة من حمض الأسيتيل ساليسيليك، ويجعل الصفائح الدموية أقل ميلا للالتصاق ببعضها. في هذا الاستخدام لا يقصد به تسكين الألم المعتاد، بل الوقاية من الجلطات عند الأشخاص الذين يحتاجون إلى ذلك.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: هيارتماغنيل ليس دواء تشعر بمفعوله بشكل واضح كل يوم، لكنه يعمل بهدوء في الخلفية ليقلل احتمال تكون جلطات خطيرة في المكان الخطأ. لذلك فإن الانتظام عليه مهم، خاصة إذا وصف بعد جلطة قلبية أو بعد تركيب دعامة.",
          "useTitle": "الاستخدام",
          "useList": [
            "يحتوي هيارتماغنيل على جرعة منخفضة من حمض الأسيتيل ساليسيليك.",
            "يساعد على تقليل خطر الجلطات عن طريق جعل الصفائح الدموية أقل تلاصقا.",
            "يستخدم كثيرا عند مرضى القلب والأوعية أو بعد الدعامة أو الجلطة القلبية."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يؤخذ عادة مرة واحدة يوميا في الوقت نفسه كل يوم.",
            "ابتلع القرص مع الماء. إذا نسيت جرعة، فخذها عندما تتذكر إذا كان الوقت لا يزال قريبا من موعدها المعتاد.",
            "لا تضاعف الجرعة.",
            "لا توقف العلاج دون استشارة طبية، خاصة إذا كان موصوفا لحماية القلب."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يحدث تهيج في المعدة أو حرقة أو زيادة في سهولة الكدمات أو النزف البسيط.",
            "نادرا ما قد تحدث قرحة في المعدة أو تفاعلات تحسسية.",
            "قد يشعر بعض الناس أيضا بانزعاج في المعدة أو غثيان خفيف."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "احذر من الإيبوبروفين والنابروكسين، لأن النزيف قد يحدث بسهولة أكبر. اسأل الطبيب أو الصيدلي أولًا. وإذا احتجت إلى الإيبوبروفين، فتناول Hjertemagnyl قبله بساعتين على الأقل.",
            "الأدوية الأخرى المميعة للدم قد تزيد أيضا خطر النزيف.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "قد تلاحظ زيادة في الكدمات أو النزف البسيط.",
            "اتصل بالطبيب إذا لاحظت برازا أسود أو تقيؤ دم أو نزيفا لا يتوقف.",
            "لا تتناول Hjertemagnyl إذا كان لديك الآن قرحة في المعدة أو نزيف منها. هل أصبت بقرحة أو نزيف من قبل، أو لديك ربو، أو لا تتحمل الأسبرين؟ تحدث إذن مع الطبيب قبل تناوله.",
            "لا توقف العلاج دون استشارة طبية، خاصة إذا كان لديك دعامة أو سبق أن أصبت بجلطة.",
            "لا تعطِ Hjertemagnyl للأطفال دون 15 عامًا إذا كانت لديهم حمى. فقد يسبب مرضًا نادرًا لكنه خطير يسمى متلازمة راي."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "لأن هذا الدواء يؤخذ غالبا مرة واحدة يوميا، فيمكن عادة تنظيمه عند الإفطار أو السحور.",
            "إذا كان موصوفا للوقاية من الجلطات، فلا ينبغي تجاوز الجرعات.",
            "إذا كنت غير متأكد، فتحدث مع طبيبك."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "إذا سبب انزعاجا في المعدة، فتناوله مع الطعام.",
            "يجب الحذر من الإفراط في الكحول لأنه قد يزيد خطر نزيف المعدة."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف بدرجة حرارة الغرفة وبعيدا عن متناول الأطفال.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Acetylsalicylsyre",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/77"
            },
            {
              "text": "sundhed.dk: العلاج المميع للدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            },
            {
              "text": "sundhed.dk: الذبحة الصدرية والنوبة القلبية",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/koronarsygdom/hjertesygdom-forebyg-aareforkalkning-i-hjertetskranspulsaarer/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "ibuprofen",
      "title": "Ibuprofen: xanuun, barar & qandho",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRedIB\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellowIB\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShineIB\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClipIB\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClipIB)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRedIB)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellowIB)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShineIB)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Ibuprofen.mp3",
        "ar": "audio/Ibuprofen-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "200–400 mg" },
          { "type": "frequency", "text": "Højst 3 gange i døgnet, 4–6 timer imellem" },
          { "type": "food", "text": "Med mad" },
          { "type": "warn", "text": "Højst 1200 mg i døgnet, medmindre lægen siger andet" }
        ],
        "en": [
          { "type": "amount", "text": "200–400 mg" },
          { "type": "frequency", "text": "Up to 3 times a day, 4–6 hours apart" },
          { "type": "food", "text": "With food" },
          { "type": "warn", "text": "No more than 1200 mg a day unless your doctor says otherwise" }
        ],
        "so": [
          { "type": "amount", "text": "200–400 mg" },
          { "type": "frequency", "text": "Ugu badnaan 3 jeer maalintii, 4-6 saacadood ha u dhexeeyaan" },
          { "type": "food", "text": "Qaado cunto si caloosha loo ilaaliyo" },
          { "type": "warn", "text": "Ugu badnaan 1200 mg maalintii, haddii uusan dhakhtarku wax kale kuu sheegin" }
        ],
        "ar": [
          { "type": "amount", "text": "200–400 ملغ" },
          { "type": "frequency", "text": "3 مرات يوميًا كحد أقصى، بفاصل 4–6 ساعات" },
          { "type": "food", "text": "مع الطعام" },
          { "type": "warn", "text": "1200 ملغ يوميًا كحد أقصى، إلا إذا أوصى الطبيب بغير ذلك" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Ibuprofen: xanuun, barar & qandho",
          "hdrTitle": "Ibuprofen: xanuun, barar & qandho",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Ibuprofen: xanuun, barar & qandho",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Ibuprofen waa daawo loo isticmaalo xanuun, barar, iyo qandho. Waxay ka tirsan tahay koox daawooyin ah oo dejin kara xanuunka isla markaana yareyn kara bararka. Laakiin sida daawooyinka noocan ah badankood, waxay caloosha, kelyaha, ama wadnaha culays saari kartaa dadka qaarkood haddii si khaldan loo isticmaalo.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan dadka ugu sharxaa sidan: Ibuprofen waxay dejisaa xanuunka iyo bararka, laakiin ma aha daawo aan xad lahayn. Haddii si badan ama si joogto ah loo qaato, waxay jirka ka keeni kartaa dhib ka badan faa'iido. Sidaas darteed habka ugu fiican waa qiyaasta ugu yar ee kuu shaqaysa iyo muddada ugu gaaban ee suurtogalka ah.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Ibuprofen waxaa loo isticmaalaa xanuun, barar, iyo qandho.",
            "Waxaa loo isticmaalaa madax-xanuun, murqo-xanuun, xanuunka caadada, ilko-xanuun, iyo xanuunka kala-goysyada.",
            "Waxay ka tirsan tahay koox daawooyin ah oo la yiraahdo NSAID."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Dadka waaweyn badanaa waxay qaataan 200 ilaa 400 mg mar kasta, iyadoo u dhexeysa ugu yaraan 4 ilaa 6 saacadood sida loo baahdo.",
            "Haddii aad adigu soo iibsato, 24 saacadood gudahood ha qaadan wax ka badan 3 jeer ama wadar ka badan 1200 mg. Haddii dhakhtarku wax kale kuu sheegay, raac dhakhtarka.",
            "Waxaa ugu wanaagsan in daawada lala qaato cunto ama isla marka cuntada ka dib si loo ilaaliyo caloosha.",
            "Haddii xanuunku sii socdo maalmo badan, la xiriir dhakhtarkaaga halkii aad si joogto ah u sii qaadan lahayd."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Calool-xanuun, lalabo, laab-jeex, ama shuban ayaa dhici kara.",
            "Marar dhif ah waxay sababi kartaa boogo caloosha ah ama dhiig-bax.",
            "Dadka qaarkood waxay dareemi karaan wareer ama raaxo-darro caloosha ah."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ha isku darin ibuprofen iyo daawooyin kale oo NSAID ah sida diclofenac ama naproxen adigoon talo ka helin dhakhtarkaaga.",
            "Ka taxaddar haddii aad qaadato aspirin ama daawooyin dhiig-khafiifiya, maadaama ay kordhin karaan khatarta dhiig-baxa.",
            "Daawooyinka qaar ee kelyaha, dhiig-karka, ama daawooyinka steroid-ka ah waxay sidoo kale kordhin karaan khatarta waxyeellooyinka."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha isticmaalin haddii aad hore u lahayd boogo caloosha ah, dhiig-bax caloosha ah, ama xasaasiyad NSAID.",
            "Haddii aad aragto saxaro madow, dhiig ku jira mataggaaga, ama calool-xanuun daran, raadi gargaar caafimaad.",
            "Dadka qaba xanuun kelyo, beer, ama wadne waa inay si gaar ah uga taxaddaraan isticmaalka daawadan.",
            "Haddii aad uur leedahay, la hadal dhakhtarka ka hor inta aadan qaadan ibuprofen. Laga bilaabo toddobaadka 20-aad taxaddar dheeraad ah ayaa loo baahan yahay. Saddexda bilood ee uurka ugu dambeeya (laga bilaabo toddobaadka 28-aad) gebi ahaanba ha qaadan."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka ibuprofen wuxuu jebiyaa soonka haddii la qaato maalintii.",
            "Haddii loo baahdo, qiyaasta waxaa badanaa loo qorsheyn karaa fiidkii ama suxuurta iyadoo talo laga helayo dhakhtarkaaga.",
            "Maadaama daawadani mararka qaar caloosha dhibaato u keeni karto, waxaa fiican in lagu qaato afurka ka dib haddii ay suurtagal tahay."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Waxaa fiican in lagu qaato cunto ama isla markiiba ka dib cuntada si caloosha loo ilaaliyo.",
            "Cab biyo kugu filan markaad daawada qaadanayso.",
            "Ka fogow cabbitaanka khamriga badan, maadaama uu kordhin karo khatarta calool-dhiig-baxa."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay meel qalalan oo aan aad u kululayn.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ibuprofen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/551"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: Boog calool ah oo ay keento NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Ibuprofen: smerter, betændelse og feber",
          "hdrTitle": "Ibuprofen: smerter, betændelse og feber",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Ibuprofen: smerter, betændelse og feber",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Ibuprofen er medicin mod smerter, betændelse og feber. Det tilhører en gruppe lægemidler, som både kan dæmpe smerte og inflammation. Men som andre NSAID'er kan det også belaste maven, nyrerne eller hjertet hos nogle personer, hvis det bruges forkert eller for længe.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Ibuprofen kan være en god hjælp ved smerter og betændelse, men det er ikke en medicin uden grænser. Hvis man tager for meget eller for ofte, kan kroppen betale en pris for det. Derfor er den bedste regel ofte den laveste dosis, der virker, i den kortest nødvendige tid.",
          "useTitle": "Anvendelse",
          "useList": [
            "Ibuprofen bruges mod smerter, betændelse og feber.",
            "Det kan bruges ved hovedpine, muskelsmerter, menstruationssmerter, tandpine og ledsmerter.",
            "Det tilhører gruppen NSAID."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Voksne tager ofte 200 til 400 mg ad gangen med mindst 4 til 6 timers mellemrum efter behov.",
            "Køber du den selv, så tag den højst 3 gange og højst 1200 mg i døgnet. Har lægen sagt noget andet, så følg lægen.",
            "Det er bedst at tage medicinen sammen med eller lige efter mad for at beskytte maven.",
            "Hvis smerterne fortsætter i flere dage, bør du kontakte lægen i stedet for blot at fortsætte behandlingen."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Mavesmerter, kvalme, halsbrand eller diarré kan forekomme.",
            "Sjældent kan ibuprofen give mavesår eller blødning.",
            "Nogle kan også blive svimle eller få uro i maven."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Undgå at kombinere ibuprofen med andre NSAID'er som diclofenac eller naproxen uden lægens råd.",
            "Vær forsigtig ved samtidig brug af aspirin eller blodfortyndende medicin, fordi det kan øge risikoen for blødning.",
            "Visse lægemidler mod nyrer, blodtryk eller steroidbehandling kan også øge risikoen for bivirkninger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Brug ikke ibuprofen, hvis du tidligere har haft mavesår, mave-tarm-blødning eller allergi over for NSAID.",
            "Søg lægehjælp ved sort afføring, blodigt opkast eller kraftige mavesmerter.",
            "Personer med nyre-, lever- eller hjertesygdom skal være særligt forsigtige.",
            "Er du gravid, så tal med lægen, før du tager ibuprofen. Fra uge 20 skal du være særligt forsigtig. De sidste 3 måneder (fra uge 28) må du slet ikke tage det."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Ibuprofen som tablet bryder fasten, hvis den tages i dagtimerne.",
            "Hvis der er behov, kan dosis ofte planlægges til om aftenen eller ved Suhoor efter aftale med lægen.",
            "Da medicinen kan irritere maven, er det ofte bedst at tage den efter Iftar, hvis det er muligt."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Det er bedst at tage ibuprofen sammen med mad eller lige efter mad for at beskytte maven.",
            "Drik tilstrækkeligt med vand, når du tager medicinen.",
            "Undgå større alkoholindtag, fordi det kan øge risikoen for maveblødning."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn.",
            "Opbevar den tørt og ikke for varmt.",
            "Brug ikke medicinen efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ibuprofen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/551"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: Mavesår forårsaget af NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Ibuprofen: pain, inflammation and fever",
          "hdrTitle": "Ibuprofen: pain, inflammation and fever",
          "hdrSubtitle": "A clear and patient-friendly explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Ibuprofen: pain, inflammation and fever",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Ibuprofen is used for pain, inflammation, and fever. It belongs to a group of medicines that can reduce both pain and inflammation. But like other NSAIDs, it can also put strain on the stomach, kidneys, or heart in some people if used incorrectly or for too long.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Ibuprofen can be very helpful for pain and inflammation, but it is not a medicine without limits. If it is used too much or too often, the body may pay a price for that. So the best rule is usually the lowest dose that works for the shortest time needed.",
          "useTitle": "Use",
          "useList": [
            "Ibuprofen is used for pain, inflammation, and fever.",
            "It may be used for headaches, muscle pain, period pain, toothache, and joint pain.",
            "It belongs to the NSAID group."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Adults often take 200 to 400 mg at a time, with at least 4 to 6 hours between doses as needed.",
            "If you buy it yourself, take it no more than 3 times and no more than 1200 mg in 24 hours. If your doctor has told you something else, follow your doctor.",
            "It is best taken with food or just after food to protect the stomach.",
            "If symptoms continue for several days, contact a doctor instead of simply continuing treatment."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Stomach pain, nausea, heartburn, or diarrhoea may occur.",
            "Rarely, ibuprofen may cause stomach ulcers or bleeding.",
            "Some people may also feel dizzy or have stomach upset."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Do not combine ibuprofen with other NSAIDs such as diclofenac or naproxen unless advised by a doctor.",
            "Be careful if you use aspirin or blood thinners at the same time, because this may increase bleeding risk.",
            "Some kidney, blood pressure, or steroid medicines may also increase the risk of side effects."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not use ibuprofen if you have had stomach ulcers, gastrointestinal bleeding, or an allergy to NSAIDs.",
            "Seek medical help if you notice black stools, vomiting blood, or severe stomach pain.",
            "People with kidney, liver, or heart disease need extra caution.",
            "If you are pregnant, talk to your doctor before taking ibuprofen. Take particular care from week 20. In the last 3 months (from week 28) you must not take it at all."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Ibuprofen tablets break the fast if taken during the daytime.",
            "If needed, the dose can often be planned for the evening or at Suhoor with medical advice.",
            "Because this medicine may irritate the stomach, it is often better taken after Iftar if possible."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It is best taken with food or just after food to protect the stomach.",
            "Drink enough water when taking the medicine.",
            "Avoid heavy alcohol use because it may increase the risk of stomach bleeding."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Store in a dry place and not too hot.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a simple and personal style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ibuprofen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/551"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: NSAID-induced ulcer",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "إيبوبروفين: الألم والالتهاب والحمى",
          "hdrTitle": "إيبوبروفين: الألم والالتهاب والحمى",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "إيبوبروفين: الألم والالتهاب والحمى",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "الإيبوبروفين دواء يستخدم لعلاج الألم والالتهاب والحمى. وهو من مجموعة أدوية يمكنها تقليل الألم والالتهاب معا. لكن مثل غيره من أدوية NSAID، قد يسبب إجهادا للمعدة أو الكلى أو القلب عند بعض الأشخاص إذا استخدم بطريقة غير صحيحة أو لمدة طويلة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: الإيبوبروفين قد يكون مفيدا جدا للألم والالتهاب، لكنه ليس دواء بلا حدود. إذا استخدم كثيرا أو بشكل متكرر، فقد يدفع الجسم الثمن. لذلك تكون القاعدة الأفضل غالبا هي أقل جرعة فعالة لأقصر مدة ضرورية.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم الإيبوبروفين لعلاج الألم والالتهاب والحمى.",
            "يمكن استخدامه للصداع وآلام العضلات وآلام الدورة الشهرية وألم الأسنان وآلام المفاصل.",
            "وهو من مجموعة NSAID."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا ما يتناول البالغون 200 إلى 400 ملغ في المرة الواحدة مع ترك 4 إلى 6 ساعات بين الجرعات حسب الحاجة.",
            "إذا اشتريته بنفسك، فلا تتناوله أكثر من 3 مرات ولا أكثر من 1200 ملغ خلال 24 ساعة. وإذا أوصاك الطبيب بغير ذلك، فاتبع تعليمات الطبيب.",
            "يفضل تناوله مع الطعام أو بعد الطعام مباشرة لحماية المعدة.",
            "إذا استمرت الأعراض عدة أيام، فينبغي مراجعة الطبيب بدلا من الاستمرار في العلاج فقط."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يحدث ألم في المعدة أو غثيان أو حرقة أو إسهال.",
            "نادرا ما قد يسبب الإيبوبروفين قرحة أو نزيفا في المعدة.",
            "قد يشعر بعض الناس أيضا بدوخة أو انزعاج في المعدة."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "لا تجمع الإيبوبروفين مع أدوية NSAID أخرى مثل الديكلوفيناك أو النابروكسين دون استشارة الطبيب.",
            "يجب الحذر عند استخدامه مع الأسبرين أو مميعات الدم لأن ذلك قد يزيد خطر النزيف.",
            "بعض أدوية الكلى أو الضغط أو العلاج بالكورتيزون قد تزيد أيضا خطر الآثار الجانبية."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا تستخدم الإيبوبروفين إذا كنت قد أصبت سابقا بقرحة المعدة أو نزيف هضمي أو حساسية من NSAIDs.",
            "اطلب المساعدة الطبية إذا لاحظت برازا أسود أو تقيؤا دمويا أو ألما شديدا في المعدة.",
            "الأشخاص المصابون بأمراض الكلى أو الكبد أو القلب يحتاجون إلى حذر إضافي.",
            "إذا كنتِ حاملًا، فتحدثي مع الطبيب قبل تناول الإيبوبروفين. يلزم الحذر بشكل خاص من الأسبوع العشرين. وفي الأشهر الثلاثة الأخيرة (من الأسبوع الثامن والعشرين) يُمنع تناوله تمامًا."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "أقراص الإيبوبروفين تفطر إذا أخذت نهارا.",
            "عند الحاجة، يمكن غالبا تنظيم الجرعة مساء أو عند السحور بعد استشارة طبية.",
            "ولأن هذا الدواء قد يهيج المعدة، فمن الأفضل غالبا تناوله بعد الإفطار إذا أمكن."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يفضل تناوله مع الطعام أو بعد الطعام مباشرة لحماية المعدة.",
            "اشرب كمية كافية من الماء عند تناول الدواء.",
            "تجنب الإفراط في الكحول لأنه قد يزيد خطر نزيف المعدة."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في مكان جاف وغير شديد الحرارة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ibuprofen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/551"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            },
            {
              "text": "sundhed.dk: قرحة المعدة بسبب NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/mave-og-tarm/sygdomme/mavesaek/mavesaar-foraarsaget-af-nsaid/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "insulin",
      "title": "Insulin: daaweynta sonkorowga",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"penBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8fbff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"penCap\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#93c5fd\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#2563eb\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"penWindow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#e5eefc\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-35 32 32)\">\r\n              <rect x=\"21\" y=\"11\" width=\"22\" height=\"9\" rx=\"4.5\" fill=\"url(#penCap)\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"></rect>\r\n              <rect x=\"23\" y=\"18\" width=\"18\" height=\"28\" rx=\"7\" fill=\"url(#penBody)\" stroke=\"#6b7280\" stroke-width=\"1.3\"></rect>\r\n              <rect x=\"26\" y=\"23\" width=\"12\" height=\"10\" rx=\"2.5\" fill=\"url(#penWindow)\" stroke=\"#cbd5e1\" stroke-width=\"1\"></rect>\r\n              <line x1=\"29\" y1=\"35\" x2=\"35\" y2=\"35\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <line x1=\"29\" y1=\"38\" x2=\"35\" y2=\"38\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"25.5\" y=\"45\" width=\"13\" height=\"4.5\" rx=\"2.2\" fill=\"#e5e7eb\" stroke=\"#9ca3af\" stroke-width=\"1\"></rect>\r\n              <line x1=\"32\" y1=\"49.5\" x2=\"32\" y2=\"57\" stroke=\"#6b7280\" stroke-width=\"1.4\"></line>\r\n              <circle cx=\"32\" cy=\"57.8\" r=\"1.2\" fill=\"#6b7280\"></circle>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Insulin.mp3",
        "ar": "audio/Insulin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "injection", "text": "Individuel dosis" },
          { "type": "food", "text": "Ofte tæt knyttet til måltider" },
          { "type": "repeat", "text": "Skift stiksted" }
        ],
        "en": [
          { "type": "injection", "text": "Individual dose" },
          { "type": "food", "text": "Often closely tied to meals" },
          { "type": "repeat", "text": "Rotate injection site" }
        ],
        "so": [
          { "type": "injection", "text": "Qiyaas shakhsi ah" },
          { "type": "food", "text": "Badanaa waxay xiriirtaa cuntada" },
          { "type": "repeat", "text": "Bedel meesha lagu duro" }
        ],
        "ar": [
          { "type": "injection", "text": "تختلف من شخص لآخر" },
          { "type": "food", "text": "غالبًا مرتبطة بالوجبات" },
          { "type": "repeat", "text": "غيّر موضع الحقن" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💉",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Insulin: daaweynta sonkorowga",
          "hdrTitle": "Insulin: daaweynta sonkorowga",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Insulin: daaweynta sonkorowga",
          "drugForm": "Cirbad hoosta maqaarka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Insulin waa daawo ka caawisa jirka inuu sonkorta dhiigga si sax ah u maareeyo. Marka insulin-ku yaraado ama uusan si fiican u shaqayn, sonkorta dhiigga way kordhi kartaa. Daawadani waxay ka caawisaa sonkorta inay gasho unugyada jirka si tamar loogu helo.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: insulin-ku waa furaha albaabka u fura sonkorta inay gasho unugyada jirka. Haddii furahaasi yaraado ama uusan si fiican u shaqayn, sonkortu waxay ku sii jirtaa dhiigga halkii ay jirka uga faa'iidaysan lahayd. Sidaas darteed insulin ma aha oo keliya cirbad, balse waa daawo ilaalisa jirka maalin kasta. Waxa ugu muhiimsan waa in si sax ah loo qaato, isla markaana sonkorta dhiigga si joogto ah loola socdo.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Insulin waxaa loo isticmaalaa daaweynta sonkorowga.",
            "Waxay ka caawisaa sonkorta dhiigga inay gasho unugyada jirka si tamar loo helo, taas oo hoos u dhigta sonkorta dhiigga.",
            "Noocyada insulin-ka qaarkood si degdeg ah ayey u shaqeeyaan, halka qaar kalena si tartiib ah oo muddo dheer ah u shaqeeyaan."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta insulin-ka waa mid qof walba gaar u ah, waxayna ku xiran tahay nooca insulin-ka, cuntada, dhaqdhaqaaqa, iyo sonkorta dhiigga.",
            "Raac qorshaha dhakhtarkaaga ama kalkaalisada sonkorowga.",
            "Beddel meesha cirbaddu lagu duro si looga fogaado burooyin ama isbeddel maqaarka ah.",
            "Noocyada insulin-ka qaarkood waqtigooda si dhow ayuu ula xiriiraa waqtiga cuntada, sidaas darteed jadwal sax ah ayaa muhiim ah."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellada ugu muhiimsan waa sonkor dhiig oo hooseysa.",
            "Qaar waxay yeelan karaan miisaan kordha ama casaan iyo cuncun meesha lagu duro.",
            "Haddii insulin marar badan lagu duro isla meel, maqaarku wuu adkaan karaa ama isbeddel yar ayaa samaysmi kara."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaarkood sida dawooyinka steroid-ka ah, daawooyinka kaadida kordhiya, iyo beta blockers waxay beddeli karaan baahida insulin-ka.",
            "Xanuun, caabuq, ama isbeddel weyn oo ku yimaadda cuntada ama dhaqdhaqaaqa ayaa sidoo kale beddeli kara sonkorta dhiigga.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn, kuna cabbir sonkorta dhiigga sida lagu faray."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Calaamadaha sonkor hoose waxaa ka mid noqon kara dhidid, gariir, gaajo, wadne garaac degdeg ah, wareer, ama jahawareer.",
            "Haddii sonkortu hoos u dhacdo, qaado sonkor degdeg ah sida dhakhtarkaagu kuu sheegay.",
            "Haddii qofku jahawareersan yahay, uu suuxdin la gariirayo ama uu miyir beelo, wac 112. Weligaa cunto ama cabitaan ha siin qof miyir la'.",
            "Haddii aad isticmaasho laba nooc oo insulin ah, labada qalin kala fogee, mar walbana akhri magaca ku qoran qalinka. Haddii aad qaadato nooca khaldan, cabbir sonkorta dhiiggaaga, isla markiibana wac dhakhtarkaaga ama dhakhtarka heeganka ah (lægevagten).",
            "Ha wadin gaari haddii aad dareemayso calaamadaha sonkor hoose.",
            "Ma matagaysaa, mise wax ma cuni kartid? Weligaa insulin-ka gebi ahaanba ha joojin. Sonkorta dhiiggaaga si joogto ah u cabbir, isla markiibana wac dhakhtarkaaga ama dhakhtarka heeganka ah (lægevagten). Waxaa kugu dhici kara aashito badan oo dhiigga gasha (ketoacidosis), taas oo nafta khatar gelin karta."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Insulin badanaa waa la isticmaali karaa inta lagu jiro soonka, laakiin qorshaha daawada waa in la hagaajiyaa ka hor adigoo la tashanaya dhakhtarkaaga.",
            "La hadal dhakhtarkaaga ama kooxda sonkorowga ka hor Ramadaan.",
            "Haddii sonkorta dhiiggu aad u hoos u dhacdo, waa inaad jebisaa soonka si aad u badbaado.",
            "Kormeerka sonkorta dhiigga inta lagu jiro soonka waa mid aad muhiim u ah."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Haddii aad isticmaalayso insulin degdeg u shaqeeya, waqtiga cuntadu waa muhiim.",
            "Had iyo jeer hayso sonkor degdeg ah sida kaniiniga glucose-ka ama casiir yar haddii sonkortu hoos u dhacdo.",
            "Cuntooyinka iyo qadarka karbohaydraytka waxay si toos ah u saameyn karaan baahida insulin-ka."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Insulin aan la furin badanaa waxaa lagu hayaa qaboojiyaha, laakiin lama barafeeyo.",
            "Pen-ka ama insulin-ka la isticmaalayo mararka qaar waxaa lagu hayn karaa heerkulka qolka muddo xaddidan, sida ku qoran baakadka.",
            "Ka ilaali kulaylka iyo qorraxda tooska ah.",
            "Had iyo jeer raac tilmaamaha nooca insulin-ka aad isticmaalayso."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Insulin (humant)",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/566"
            },
            {
              "text": "sundhed.dk: Sonkorowga nooca 1aad",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/type-1-diabetes/"
            },
            {
              "text": "sundhed.dk: Sonkorowga nooca 2aad",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Sonkorta hoosaysa (hypoglycemia) ee la xiriirta sonkorowga",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/hypoglykaemi-ved-diabetes-mellitus-lavt-blodsukker/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Insulin: behandling af diabetes",
          "hdrTitle": "Insulin: behandling af diabetes",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Insulin: behandling af diabetes",
          "drugForm": "Injektion under huden",
          "badgeText": "Kort og letlæselig",
          "introBox": "Insulin hjælper kroppen med at regulere blodsukkeret. Når kroppen mangler insulin, eller når insulin ikke virker godt nok, bliver sukkeret i blodet for højt. Denne medicin hjælper sukkeret ind i kroppens celler, så det kan bruges som energi.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: insulin er nøglen, som åbner døren, så sukkeret kan komme ind i kroppens celler. Hvis den nøgle mangler eller ikke virker godt nok, bliver sukkeret i blodet i stedet for at blive brugt af kroppen. Derfor er insulin ikke bare en sprøjte, men en vigtig daglig behandling, som hjælper kroppen med at fungere. Det vigtigste er korrekt brug og regelmæssig kontrol af blodsukkeret.",
          "useTitle": "Anvendelse",
          "useList": [
            "Insulin bruges til behandling af diabetes.",
            "Det hjælper sukker fra blodet ind i kroppens celler, så blodsukkeret falder.",
            "Nogle typer insulin virker hurtigt, mens andre virker langsommere og over længere tid."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Insulindosis er individuel og afhænger af insulintype, mad, aktivitet og blodsukker.",
            "Følg altid den plan, du har fået af lægen eller diabetessygeplejersken.",
            "Skift stiksted for at undgå knuder eller forandringer i huden.",
            "For nogle insulintyper er tidspunktet tæt knyttet til måltiderne, så korrekt timing er meget vigtig."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Den vigtigste bivirkning er lavt blodsukker.",
            "Nogle kan tage på i vægt eller få rødme og kløe ved stikstedet.",
            "Hvis man ofte stikker samme sted, kan huden blive fortykket eller ujævn."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle lægemidler, f.eks. steroidbehandling, visse vanddrivende midler og beta-blokkere, kan ændre behovet for insulin.",
            "Sygdom, infektion eller større ændringer i kost og motion kan også påvirke blodsukkeret.",
            "Fortæl lægen eller apoteket om al medicin, du tager, og mål blodsukker efter aftale."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Tegn på lavt blodsukker kan være sved, rysten, sult, hjertebanken, forvirring eller svimmelhed.",
            "Ved lavt blodsukker skal du tage hurtig sukker efter den plan, du har fået.",
            "Er personen forvirret, har kramper eller er bevidstløs, så ring 112. Giv aldrig mad eller drikke til en, der er bevidstløs.",
            "Har du to slags insulin, så hold pennene adskilt, og læs navnet på pennen hver gang. Har du taget den forkerte, så mål dit blodsukker, og ring til lægen eller lægevagten med det samme.",
            "Kør ikke bil, hvis du føler dig påvirket af lavt blodsukker.",
            "Kaster du op, eller kan du ikke spise? Stop aldrig helt med insulin. Mål dit blodsukker ofte, og ring til lægen eller lægevagten med det samme. Du kan få syreforgiftning, som er livsfarligt."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Insulin kan som regel bruges under Ramadan, men behandlingsplanen skal tilpasses på forhånd.",
            "Tal med lægen eller diabetesteamet før Ramadan.",
            "Hvis blodsukkeret falder for meget, bør du afbryde fasten af hensyn til din sikkerhed.",
            "Kontrol af blodsukker under fasten er meget vigtig."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Hvis du bruger hurtigtvirkende insulin, er tidspunktet for måltidet vigtigt.",
            "Hav altid hurtig sukker ved hånden, f.eks. druesukker eller lidt juice, hvis blodsukkeret falder.",
            "Mængden af kulhydrat i maden påvirker direkte behovet for insulin."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Uåbnet insulin opbevares som regel i køleskab, men må ikke fryses.",
            "Insulin eller pen i brug kan ofte opbevares ved stuetemperatur i en begrænset periode, som angivet på pakningen.",
            "Beskyt mod varme og direkte sollys.",
            "Læs altid vejledningen til den konkrete insulin, du bruger."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Insulin (humant)",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/566"
            },
            {
              "text": "sundhed.dk: Type 1-diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/type-1-diabetes/"
            },
            {
              "text": "sundhed.dk: Type 2-diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Hypoglykæmi ved diabetes mellitus",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/hypoglykaemi-ved-diabetes-mellitus-lavt-blodsukker/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Insulin: treatment of diabetes",
          "hdrTitle": "Insulin: treatment of diabetes",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Insulin: treatment of diabetes",
          "drugForm": "Injection under the skin",
          "badgeText": "Short and easy to read",
          "introBox": "Insulin helps the body regulate blood sugar properly. When the body does not have enough insulin, or when insulin does not work well enough, sugar remains too high in the blood. This medicine helps sugar move into the body's cells so it can be used for energy.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: insulin is the key that opens the door so sugar can enter the body's cells. If that key is missing or does not work properly, the sugar stays in the blood instead of being used by the body. So insulin is not just an injection. It is an important daily treatment that helps the body function properly. The most important things are correct use and regular blood sugar monitoring.",
          "useTitle": "Use",
          "useList": [
            "Insulin is used to treat diabetes.",
            "It helps sugar move from the blood into the body's cells so blood sugar can come down.",
            "Some types of insulin act quickly, while others work more slowly and for longer."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Insulin dose is individual and depends on the type of insulin, food, activity, and blood sugar level.",
            "Always follow the plan from your doctor or diabetes nurse.",
            "Change injection site to avoid lumps or skin changes.",
            "For some insulins, timing is closely linked to meals, so correct timing is very important."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "The most important side effect is low blood sugar.",
            "Some people may gain weight or notice redness and itching at the injection site.",
            "If you often inject in the same place, the skin may become thickened or uneven."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some medicines, such as steroid treatment, certain diuretics, and beta blockers, may change the need for insulin.",
            "Illness, infection, or major changes in diet and exercise can also affect blood sugar.",
            "Tell your doctor or pharmacist about all medicines you use, and check blood sugar as advised."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Signs of low blood sugar may include sweating, shaking, hunger, palpitations, confusion, or dizziness.",
            "If blood sugar drops too low, take fast sugar according to your treatment plan.",
            "If the person is confused, has seizures or is unconscious, call 112. Never give food or drink to someone who is unconscious.",
            "If you use two types of insulin, keep the pens apart and read the name on the pen every time. If you have taken the wrong one, measure your blood sugar and call your doctor or the out-of-hours doctor (lægevagten) straight away.",
            "Do not drive if you feel affected by low blood sugar.",
            "Are you vomiting or unable to eat? Never stop insulin completely. Measure your blood sugar often and call your doctor or the out-of-hours doctor (lægevagten) straight away. You can develop ketoacidosis, which is life-threatening."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Insulin can usually be used during Ramadan, but the treatment plan should be adjusted beforehand.",
            "Talk with your doctor or diabetes team before Ramadan.",
            "If blood sugar falls too low, you should break the fast for safety.",
            "Monitoring blood sugar during fasting is very important."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "If you use rapid-acting insulin, meal timing is important.",
            "Always keep fast sugar nearby, such as glucose tablets or some juice, in case blood sugar drops.",
            "The amount of carbohydrate in meals directly affects insulin needs."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Unopened insulin is usually stored in the refrigerator, but must not be frozen.",
            "Insulin or pens in use can often be stored at room temperature for a limited time, as stated on the package.",
            "Protect from heat and direct sunlight.",
            "Always read the instructions for the exact insulin you are using."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Human insulin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/566"
            },
            {
              "text": "sundhed.dk: Type 1 diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/type-1-diabetes/"
            },
            {
              "text": "sundhed.dk: Type 2 diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Hypoglycaemia in diabetes mellitus",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/hypoglykaemi-ved-diabetes-mellitus-lavt-blodsukker/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "الإنسولين: علاج السكري",
          "hdrTitle": "الإنسولين: علاج السكري",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "الإنسولين: علاج السكري",
          "drugForm": "حقن تحت الجلد",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "الإنسولين يساعد الجسم على تنظيم سكر الدم بشكل صحيح. عندما لا يكون هناك ما يكفي من الإنسولين أو عندما لا يعمل بشكل جيد، يبقى السكر مرتفعا في الدم. هذا العلاج يساعد السكر على الدخول إلى خلايا الجسم ليستخدم كمصدر للطاقة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: الإنسولين هو المفتاح الذي يفتح الباب حتى يدخل السكر إلى خلايا الجسم. إذا كان هذا المفتاح ناقصا أو لا يعمل جيدا، يبقى السكر في الدم بدل أن يستفيد منه الجسم. لذلك فالإنسولين ليس مجرد حقنة، بل علاج يومي مهم يساعد الجسم على العمل بشكل صحيح. والأهم هو استخدامه بدقة ومتابعة سكر الدم بانتظام.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم الإنسولين لعلاج السكري.",
            "يساعد السكر على الانتقال من الدم إلى خلايا الجسم، مما يؤدي إلى خفض مستوى السكر في الدم.",
            "بعض أنواع الإنسولين تعمل بسرعة، بينما تعمل أنواع أخرى ببطء ولمدة أطول."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "جرعة الإنسولين تختلف من شخص لآخر بحسب نوع الإنسولين والطعام والنشاط ومستوى السكر في الدم.",
            "اتبع دائما الخطة التي وضعها الطبيب أو ممرضة السكري.",
            "غير مكان الحقن لتجنب ظهور كتل أو تغيرات في الجلد.",
            "في بعض أنواع الإنسولين يكون توقيت الجرعة مرتبطا بشكل وثيق بوقت الوجبات، لذلك فالتوقيت الصحيح مهم جدا."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "أهم أثر جانبي هو انخفاض السكر في الدم.",
            "قد يزداد الوزن عند بعض الأشخاص أو يحدث احمرار وحكة في مكان الحقن.",
            "إذا تكرر الحقن في نفس المكان فقد يصبح الجلد أكثر سماكة أو غير منتظم."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض الأدوية مثل العلاج بالكورتيزون، وبعض المدرات، وحاصرات بيتا قد تغير الحاجة إلى الإنسولين.",
            "المرض أو الالتهابات أو التغير الكبير في الطعام والنشاط قد يؤثر أيضا في مستوى السكر.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، وافحص مستوى السكر حسب التعليمات."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "من علامات انخفاض السكر: التعرق، الرجفة، الجوع، خفقان القلب، الارتباك، أو الدوخة.",
            "إذا انخفض السكر كثيرا، تناول سكرا سريع المفعول حسب خطتك العلاجية.",
            "إذا كان الشخص مرتبكًا أو لديه تشنجات أو فاقدًا للوعي، فاتصل بالرقم 112. لا تعطِ أبدًا طعامًا أو شرابًا لشخص فاقد للوعي.",
            "إذا كنت تستخدم نوعين من الإنسولين، فاحفظ الأقلام منفصلة، واقرأ الاسم المكتوب على القلم في كل مرة. وإذا أخذت النوع الخطأ، فقس سكر الدم واتصل فورا بطبيبك أو بالطبيب المناوب (lægevagten).",
            "لا تقد السيارة إذا كنت تشعر بتأثر بسبب انخفاض السكر.",
            "هل تتقيأ أو لا تستطيع الأكل؟ لا توقف الإنسولين تمامًا أبدًا. قس سكر الدم كثيرًا، واتصل فورًا بطبيبك أو بالطبيب المناوب (lægevagten). فقد تصاب بالحماض الكيتوني، وهو خطر على الحياة."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "يمكن عادة استخدام الإنسولين خلال رمضان، لكن يجب تعديل الخطة العلاجية مسبقا.",
            "تحدث مع الطبيب أو فريق السكري قبل رمضان.",
            "إذا انخفض السكر أكثر من اللازم، فيجب قطع الصيام حفاظا على السلامة.",
            "مراقبة مستوى السكر أثناء الصيام أمر مهم جدا."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "إذا كنت تستخدم إنسولين سريع المفعول، فإن توقيت الوجبة مهم.",
            "احرص دائما على وجود سكر سريع المفعول مثل أقراص الجلوكوز أو القليل من العصير إذا انخفض السكر.",
            "كمية الكربوهيدرات في الطعام تؤثر مباشرة في الحاجة إلى الإنسولين."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "عادة ما يحفظ الإنسولين غير المفتوح في الثلاجة، لكن لا يجوز تجميده.",
            "يمكن غالبا حفظ قلم الإنسولين أو الإنسولين المستخدم في درجة حرارة الغرفة لمدة محدودة حسب ما هو مكتوب على العبوة.",
            "احمه من الحرارة وأشعة الشمس المباشرة.",
            "اقرأ دائما التعليمات الخاصة بنوع الإنسولين الذي تستخدمه."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Insulin (بشري)",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/566"
            },
            {
              "text": "sundhed.dk: السكري من النوع الأول",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/type-1-diabetes/"
            },
            {
              "text": "sundhed.dk: السكري من النوع الثاني",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: انخفاض السكر في الدم عند السكري",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-1-hvad-er-det/hypoglykaemi-ved-diabetes-mellitus-lavt-blodsukker/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "lamotrigin",
      "title": "Lamotrigin: suuxdin iyo laba-cirifood",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Lamotrigin.mp3",
        "ar": "audio/Lamotrigin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "trending", "text": "Optrappes langsomt over uger" },
          { "type": "warn", "text": "Stop ikke pludseligt" }
        ],
        "en": [
          { "type": "trending", "text": "Increased slowly over weeks" },
          { "type": "warn", "text": "Don't stop suddenly" }
        ],
        "so": [
          { "type": "trending", "text": "Si tartiib ah ayaa loo kordhiyaa muddo toddobaadyo ah" },
          { "type": "warn", "text": "Ha joojin si kedis ah" }
        ],
        "ar": [
          { "type": "trending", "text": "تُزاد ببطء على مدى أسابيع" },
          { "type": "warn", "text": "لا تتوقف فجأة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Lamotrigin: suuxdin iyo laba-cirifood",
          "hdrTitle": "Lamotrigin: suuxdin iyo laba-cirifood",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Lamotrigin: suuxdin iyo laba-cirifood",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Lamotrigin waa daawo saameysa fariimaha korontada ee maskaxda. Waxaa loo isticmaalaa suuxdinta, mararka qaarkoodna laba-cirifoodka, si maskaxdu u noqoto mid deggan oo xasilloon. Daawadan si tartiib ah ayaa loo bilaabaa, sababtoo ah jirku wuxuu u baahan yahay waqti uu ula qabsado.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: lamotrigin ma aha daawo lagu degdego, ee waa daawo loo dhiso si tartiib ah. Sababtaas waxay tahay in aan rabno in maskaxdu si deggan ula qabsato daawada, isla markaana aan yareyno khatarta finan ama falcelin adag. Sidaas darteed qiyaasta ha kordhin adigoo iskaa u go'aansan, hana joojin si kedis ah.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Lamotrigin waa daawo ka hortagta suuxdinta.",
            "Waxay saameysaa fariimaha maskaxda si ay u yareyso ama u xakameyso suuxdinta.",
            "Mararka qaar waxaa loo isticmaalaa laba-cirifoodka si looga hortago xilliyada murugada."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa lagu bilaabaa qiyaas yar, kadibna si tartiib ah ayaa loo kordhiyaa toddobaadyo gudahood.",
            "Qiyaastu way kala duwanaan kartaa iyadoo ku xiran daawooyin kale oo aad qaadato.",
            "Ha joojin si kedis ah, sababtoo ah khatarta suuxdintu way kordhi kartaa.",
            "Haddii aad hilmaanto dhowr maalmood oo isku xigta, la xiriir dhakhtarkaaga ama farmashiyaha ka hor inta aadan dib u bilaabin."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Madax-xanuun, wareer, daal ama hurdo badan.",
            "Lalabo, calool-xanuun ama matag.",
            "Arag laba-laab ah ama aragga oo mugdi ah.",
            "Finan ama raash ayaa dhici kara, gaar ahaan bilowga."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaar sida valproat waxay kordhin karaan saameynta lamotrigin.",
            "Daawooyin kale sida carbamazepin, phenytoin ama phenobarbital waxay yareyn karaan saameynta lamotrigin.",
            "Ka hortagga uurka ee hormoonka ku salaysan iyo lamotrigin waxay saameyn karaan midba midka kale, sidaas darteed la tasho dhakhtarkaaga ama farmashiyaha."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii aad yeelato finan, finan-biyo, nabro afka ama indhaha ah, qandho ama jirro daran, la xiriir dhakhtar isla markiiba.",
            "Haddii aad hore uga joojisay lamotrigin finan awgeed, dib ha u bilaabin adigoon la tashan dhakhtarkaaga.",
            "Bilowga daawada waxaad dareemi kartaa wareer ama aragga oo mugdi ah, markaa taxaddar markaad gaari waddo."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "La hadal dhakhtarkaaga ka hor soonka.",
            "Haddii aad qaadato laba jeer maalintii, badanaa waxaa lagu beegaa afurka iyo suxuurta sida qorshaha dhakhtarkaaga.",
            "Ha beddelin jadwalka daawada adigoon talo ka helin dhakhtarkaaga."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Ku liq kiniinka adigoo cabbaya hal koob oo biyo ah.",
            "Haddii lalabo kugu timaaddo, qaado adigoo cunto la qaadanaya."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay daawada meel ka fog carruurta yar yar, kuna hay meel ka hooseysa 25°C.",
            "Ku hay baakadka asalka ah.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Lamotrigin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2035"
            },
            {
              "text": "sundhed.dk: Suuxdinta, daaweynta",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerne-og-nerver/sygdomme/epilepsi/epilepsi-behandling/"
            },
            {
              "text": "sundhed.dk: Xamaasad xad-dhaaf ah iyo cudurka laba-cirifka ah",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/mani-og-bipolar-lidelse/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Lamotrigin: epilepsi og bipolar lidelse",
          "hdrTitle": "Lamotrigin: epilepsi og bipolar lidelse",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Lamotrigin: epilepsi og bipolar lidelse",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Lamotrigin er en medicin, der påvirker de elektriske signaler i hjernen. Den bruges ved epilepsi og i nogle tilfælde ved bipolar lidelse for at skabe mere ro og stabilitet. Medicinen startes langsomt op, fordi kroppen skal have tid til at vænne sig til den.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: lamotrigin er ikke en medicin, man bare sætter hurtigt op. Den skal bygges roligt op, så hjernen får tid til at vænne sig til behandlingen, og så man mindsker risikoen for udslæt eller kraftige reaktioner. Derfor må man ikke selv ændre dosis eller stoppe pludseligt.",
          "useTitle": "Anvendelse",
          "useList": [
            "Lamotrigin bruges mod epilepsi.",
            "Medicinen påvirker signalerne i hjernen og kan mindske eller forebygge anfald.",
            "Den bruges også hos nogle med bipolar lidelse, især for at forebygge depressive perioder."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Man starter ofte med en lav dosis og trapper langsomt op over flere uger.",
            "Dosis kan afhænge af anden medicin, du tager samtidig.",
            "Stop ikke pludseligt, da risikoen for anfald kan øges.",
            "Hvis du har glemt medicinen flere dage i træk, skal du kontakte læge eller apotek, før du starter igen."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Hovedpine, svimmelhed, træthed eller døsighed.",
            "Kvalme, mavegener eller opkast.",
            "Sløret syn eller dobbeltsyn.",
            "Udslæt kan forekomme, især i starten."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle lægemidler som valproat kan øge virkningen af lamotrigin.",
            "Andre lægemidler som carbamazepin, phenytoin eller phenobarbital kan nedsætte virkningen af lamotrigin.",
            "Hormonel prævention og lamotrigin kan påvirke hinanden, så tal med læge eller apotek."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hvis du får udslæt, blærer, sår i mund eller øjne, feber eller kraftig sygdomsfølelse, skal du kontakte læge straks.",
            "Hvis du tidligere har stoppet lamotrigin på grund af udslæt, må du ikke starte igen uden lægens vurdering.",
            "I starten af behandlingen kan svimmelhed eller sløret syn forekomme, så vær forsigtig ved bilkørsel."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tal med lægen før Ramadan.",
            "Hvis du tager medicinen to gange dagligt, kan det ofte passe med iftar og suhoor efter lægens plan.",
            "Ændr ikke doseringen uden lægens råd."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Synk tabletten med et glas vand.",
            "Ved kvalme kan den tages sammen med mad."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevares utilgængeligt for børn og under 25°C.",
            "Opbevar i original emballage.",
            "Brug ikke efter udløbsdato.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Lamotrigin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2035"
            },
            {
              "text": "sundhed.dk: Epilepsi, behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerne-og-nerver/sygdomme/epilepsi/epilepsi-behandling/"
            },
            {
              "text": "sundhed.dk: Mani og bipolar lidelse",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/mani-og-bipolar-lidelse/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Lamotrigine: epilepsy and bipolar disorder",
          "hdrTitle": "Lamotrigine: epilepsy and bipolar disorder",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Lamotrigine: epilepsy and bipolar disorder",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "Lamotrigine is a medicine that affects electrical signaling in the brain. It is used for epilepsy and sometimes for bipolar disorder to create more stability and calm. This medicine is started slowly because the body needs time to get used to it.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: lamotrigine is not a medicine that should be increased too quickly. It has to be built up slowly so the brain can adjust calmly and so the risk of rash or stronger reactions becomes lower. That is why you should not change the dose on your own or stop suddenly.",
          "useTitle": "Use",
          "useList": [
            "Lamotrigine is used for epilepsy.",
            "It affects brain signaling and can reduce or prevent seizures.",
            "It is also used in some people with bipolar disorder, especially to help prevent depressive episodes."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is often started at a low dose and increased slowly over several weeks.",
            "The dose may depend on other medicines you take at the same time.",
            "Do not stop suddenly, because seizure risk may increase.",
            "If you have missed the medicine for several days in a row, contact your doctor or pharmacy before restarting."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Headache, dizziness, tiredness, or drowsiness.",
            "Nausea, stomach upset, or vomiting.",
            "Blurred vision or double vision.",
            "Rash may occur, especially at the beginning."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some medicines such as valproate can increase the effect of lamotrigine.",
            "Other medicines such as carbamazepine, phenytoin, or phenobarbital can reduce the effect of lamotrigine.",
            "Hormonal contraception and lamotrigine can affect each other, so ask your doctor or pharmacist."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "If you get a rash, blisters, sores in the mouth or eyes, fever, or a strong feeling of illness, seek medical advice immediately.",
            "If you previously stopped lamotrigine because of a rash, do not restart it without medical advice.",
            "Dizziness or blurred vision may happen early in treatment, so be careful with driving."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Talk with your doctor before Ramadan.",
            "If you take the medicine twice daily, it can often be timed with iftar and suhoor as part of the treatment plan.",
            "Do not change the dosing plan on your own."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "Swallow the tablet with a glass of water.",
            "If nausea happens, take it with food."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and store below 25°C.",
            "Keep in the original packaging.",
            "Do not use after the expiry date.",
            "Return leftover medicine to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Lamotrigine",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2035"
            },
            {
              "text": "sundhed.dk: Epilepsy, treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerne-og-nerver/sygdomme/epilepsi/epilepsi-behandling/"
            },
            {
              "text": "sundhed.dk: Bipolar disorder",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/mani-og-bipolar-lidelse/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "لاموتريجين: الصرع والاضطراب ثنائي القطب",
          "hdrTitle": "لاموتريجين: الصرع والاضطراب ثنائي القطب",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "لاموتريجين: الصرع والاضطراب ثنائي القطب",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "لاموتريجين دواء يؤثر في الإشارات الكهربائية في الدماغ. يستخدم لعلاج الصرع وأحيانا في الاضطراب ثنائي القطب للمساعدة على الاستقرار والهدوء. ويبدأ هذا الدواء بشكل تدريجي لأن الجسم يحتاج إلى وقت ليتأقلم معه.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: لاموتريجين ليس دواء نرفع جرعته بسرعة. بل يجب بناؤه تدريجيا حتى يعتاد الدماغ عليه بهدوء، وحتى نقلل خطر الطفح الجلدي أو التفاعلات القوية. لذلك لا تغير الجرعة بنفسك ولا توقفه فجأة.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم لاموتريجين لعلاج الصرع.",
            "يؤثر في إشارات الدماغ وقد يساعد على تقليل النوبات أو الوقاية منها.",
            "ويستخدم أيضا عند بعض المرضى المصابين بالاضطراب ثنائي القطب، خاصة للمساعدة على الوقاية من نوبات الاكتئاب."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا يبدأ العلاج بجرعة منخفضة ثم تزاد تدريجيا خلال عدة أسابيع.",
            "قد تعتمد الجرعة على أدوية أخرى تتناولها في الوقت نفسه.",
            "لا توقف الدواء فجأة لأن خطر النوبات قد يزداد.",
            "إذا نسيت الدواء عدة أيام متتالية، فاتصل بالطبيب أو الصيدلية قبل إعادة البدء."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "صداع، دوخة، تعب أو نعاس.",
            "غثيان، اضطراب المعدة أو قيء.",
            "تشوش الرؤية أو ازدواج الرؤية.",
            "قد يحدث طفح جلدي، خاصة في البداية."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض الأدوية مثل فالبروات قد تزيد تأثير لاموتريجين.",
            "أدوية أخرى مثل كاربامازيبين أو فينيتوين أو فينوباربيتال قد تقلل تأثير لاموتريجين.",
            "موانع الحمل الهرمونية ولاموتريجين قد يؤثر كل منهما في الآخر، لذلك استشر الطبيب أو الصيدلي."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "إذا ظهر طفح جلدي أو فقاعات أو تقرحات في الفم أو العينين أو حمى أو شعور شديد بالمرض، فاطلب المشورة الطبية فورا.",
            "إذا سبق أن أوقفت لاموتريجين بسبب طفح جلدي، فلا تعد إليه إلا بعد استشارة طبية.",
            "قد تحدث دوخة أو تشوش في الرؤية في بداية العلاج، لذلك كن حذرا عند القيادة."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "تحدث مع طبيبك قبل رمضان.",
            "إذا كنت تتناول الدواء مرتين يوميا، فيمكن غالبا تنسيقه مع الإفطار والسحور ضمن الخطة العلاجية.",
            "لا تغير مواعيد الجرعات بنفسك."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "ابتلع القرص مع كوب من الماء.",
            "إذا حدث غثيان، يمكن تناوله مع الطعام."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال وتحت 25°م.",
            "يحفظ في العبوة الأصلية.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Lamotrigin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2035"
            },
            {
              "text": "sundhed.dk: علاج الصرع",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerne-og-nerver/sygdomme/epilepsi/epilepsi-behandling/"
            },
            {
              "text": "sundhed.dk: الاضطراب ثنائي القطب",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/mani-og-bipolar-lidelse/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "losartan",
      "title": "Losartan: dhiig-karka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Losartan.mp3",
        "ar": "audio/Losartan-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "1 gang dagligt" },
          { "type": "food", "text": "Med eller uden mad" },
          { "type": "warn", "text": "Rejs dig roligt op" }
        ],
        "en": [
          { "type": "amount", "text": "Once daily" },
          { "type": "food", "text": "With or without food" },
          { "type": "warn", "text": "Stand up slowly" }
        ],
        "so": [
          { "type": "amount", "text": "Hal jeer maalintii" },
          { "type": "food", "text": "Waxaa lagu qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya" },
          { "type": "warn", "text": "Si tartiib ah u kac" }
        ],
        "ar": [
          { "type": "amount", "text": "مرة واحدة يوميًا" },
          { "type": "food", "text": "مع الطعام أو بدونه" },
          { "type": "warn", "text": "انهض ببطء" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Losartan: dhiig-karka",
          "hdrTitle": "Losartan: dhiig-karka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Losartan: dhiig-karka",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Dhiig-karka marar badan lama dareemo, laakiin gudaha ayuu si tartiib ah u waxyeelleeyaa wadnaha, maskaxda iyo kelyaha. Losartan waxay ka caawisaa xakameynta dhiig-karka, si cadaadiska dhiiggu u noqdo mid deggan oo culaysku u yaraado.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: marka dhiig-karka la daaweeyo, calaamadaha mararka qaar si degdeg ah uma baaba'aan, laakiin gudaha jidhka ayuu shaqo culus ka wadaa. Losartan ma aha daawo aad isla markiiba dareemayso, balse waa daawo si aamusan u ilaalisa jirka. Sidaas darteed joogtayntu waa muhiim, xataa maalmaha aad is leedahay wax dhib ah ma qabo.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Losartan waxaa loo isticmaalaa in lagu dejiyo dhiig-karka.",
            "Waxay ka shaqaysaa yareynta saamaynta cadaadiska dhiigga, si xididdada dhiiggu u nastaan.",
            "Mararka qaar waxaa kale oo loo isticmaalaa in lagu ilaaliyo kelyaha, gaar ahaan dadka qaba sonkorow."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar maalintii, isla waqtigaas maalin kasta.",
            "Dadka badankood waxay bilaabaan qiyaas caadi ah, dhakhtarkaaguna wuxuu go'aamiyaa tan kuu haboon.",
            "Kiniinka waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Haddii aad bilowga dareento dawakh, si tartiib ah u kac markaad ka soo kacayso fadhi ama jiif."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Dawakh ama daal ayaa dhici kara, gaar ahaan bilowga daawada.",
            "Dadka qaarkood waxaa ku kici kara potassium-ka dhiigga.",
            "Mararka qaarkood waxay saameyn kartaa kelyaha, sidaas darteed mararka qaar baaritaan dhiig ayaa loo baahan yahay."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ka taxaddar daawooyinka ama beddelada cusbada ee ay ku jirto potassium.",
            "Daawooyinka xanuunka qaarkood sida ibuprofen ama diclofenac, haddii muddo dheer la qaato, waxay culays saari karaan kelyaha.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha isticmaalin haddii aad uur leedahay ama qorshaynayso uur.",
            "Haddii aad matagto, shuban qabto ama fuuqbax dareento, la tasho dhakhtarkaaga, sababtoo ah jirku wuu u baahan karaa qiimayn gaar ah.",
            "Haddii aad aad u wareerto ama kaadidaadu si muuqata isu beddesho, la xiriir dhakhtarkaaga."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Haddii aad qaadato hal mar maalintii, badanaa waxaa lagu qaataa afurka ka dib ama suxuurta.",
            "Dooro waqti aad si joogto ah u qaadan karto maalin kasta.",
            "Haddii soonku kuu keeno fuuqbax ama dawakh, la tasho dhakhtarkaaga."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Cab biyo kugu filan, gaar ahaan haddii ay jirto cimilo kulul ama aad matag ama shuban qabto.",
            "Ka taxaddar cuntooyinka potassium-ka badan haddii dhakhtarku kuu sheego in laga fogaado."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta, kana hooseysa 25°C.",
            "Ku hay baakadka asalka ah si looga ilaaliyo iftiinka iyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Losartankalium",
              "href": "https://pro.medicin.dk/medicin/praeparater/4894"
            },
            {
              "text": "pro.medicin.dk: Xannibayaasha Receptor-ka Angiotensin II",
              "href": "https://pro.medicin.dk/Laegemiddelgrupper/grupper/97038"
            },
            {
              "text": "sundhed.dk: Dhiig-karka, daaweynta",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Losartan: forhøjet blodtryk",
          "hdrTitle": "Losartan: forhøjet blodtryk",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Losartan: forhøjet blodtryk",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Forhøjet blodtryk kan være stille i hverdagen, men det belaster over tid både hjerte, hjerne og nyrer. Losartan hjælper blodkarrene med at slappe mere af, så blodet kan løbe roligere og med mindre pres.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: højt blodtryk føles ikke altid som noget, men kroppen kan stadig arbejde hårdt imod det hver eneste dag. Losartan er ikke en medicin, man nødvendigvis mærker med det samme, men den hjælper stille og roligt kroppen med at få mere ro i kredsløbet. Derfor er faste vaner vigtigere end, om man føler noget her og nu.",
          "useTitle": "Anvendelse",
          "useList": [
            "Losartan bruges til at sænke forhøjet blodtryk.",
            "Det dæmper en påvirkning i kroppen, som ellers får blodkarrene til at trække sig sammen.",
            "I nogle tilfælde bruges det også for at beskytte nyrerne, især hos patienter med sukkersyge."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Den tages som regel én gang dagligt, gerne på omtrent samme tidspunkt hver dag.",
            "Mange starter på en almindelig standarddosis, men lægen vurderer, hvad der passer bedst til dig.",
            "Tabletten kan tages med eller uden mad.",
            "Hvis du bliver svimmel i starten, så rejs dig roligt fra stol eller seng."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Svimmelhed eller træthed kan især mærkes i starten.",
            "Hos nogle kan kalium i blodet stige.",
            "Der kan blive taget blodprøver for at holde øje med nyrer og salte."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Vær forsigtig med kaliumtilskud og salterstatning, der indeholder kalium.",
            "Smertestillende som ibuprofen eller diclofenac kan ved længere tids brug belaste nyrerne.",
            "Fortæl altid lægen eller apoteket om al medicin, du bruger, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Må ikke bruges under graviditet eller ved planlagt graviditet.",
            "Ved opkast, diarré eller væskemangel kan medicinen nogle gange kræve ekstra vurdering.",
            "Kontakt lægen, hvis du bliver meget svimmel, eller hvis vandladningen ændrer sig tydeligt."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Hvis du tager medicinen én gang dagligt, kan den ofte tages efter iftar eller ved suhoor.",
            "Vælg et tidspunkt, som du realistisk kan holde hver dag.",
            "Hvis fasten giver tydelig væskemangel eller svimmelhed, bør du tale med lægen."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan tages med eller uden mad.",
            "Drik nok væske, især i varmt vejr eller ved opkast og diarré.",
            "Vær opmærksom på kaliumrige produkter, hvis lægen har bedt dig være forsigtig."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn og under 25°C.",
            "Opbevar den i original emballage for at beskytte mod lys og fugt.",
            "Brug ikke medicinen efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Losartankalium",
              "href": "https://pro.medicin.dk/medicin/praeparater/4894"
            },
            {
              "text": "pro.medicin.dk: Angiotensin II-receptorblokkere",
              "href": "https://pro.medicin.dk/Laegemiddelgrupper/grupper/97038"
            },
            {
              "text": "sundhed.dk: Forhøjet blodtryk, behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Losartan: high blood pressure",
          "hdrTitle": "Losartan: high blood pressure",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Losartan: high blood pressure",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "High blood pressure often stays quiet, but over time it can put strain on the heart, brain, and kidneys. Losartan helps the blood vessels relax more, so the blood can move with less pressure.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: high blood pressure does not always feel like something is wrong, but the body may still be working against that pressure every day. Losartan is not always a medicine you feel straight away, but it quietly helps the circulation become calmer. That is why steady routines matter more than whether you feel an immediate effect.",
          "useTitle": "Use",
          "useList": [
            "Losartan is used to lower high blood pressure.",
            "It reduces a body signal that would otherwise tighten the blood vessels.",
            "In some people it is also used to help protect the kidneys, especially in patients with diabetes."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is usually taken once daily, preferably around the same time each day.",
            "Many people begin with a usual starting dose, but your doctor decides what suits you best.",
            "The tablet can be taken with or without food.",
            "If you feel dizzy at the beginning, stand up slowly from bed or from a chair."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Dizziness or tiredness may happen, especially at the start.",
            "Some people may get higher potassium levels in the blood.",
            "Blood tests may be used to monitor the kidneys and salts."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Be careful with potassium supplements and salt substitutes that contain potassium.",
            "Pain medicines such as ibuprofen or diclofenac may strain the kidneys if used for longer periods.",
            "Always tell your doctor or pharmacist about all the medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not use during pregnancy or if you are planning pregnancy.",
            "Vomiting, diarrhoea, or dehydration may sometimes mean the medicine needs extra review.",
            "Contact your doctor if you become very dizzy or if your urine output changes clearly."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "If taken once daily, it can often be taken after iftar or at suhoor.",
            "Choose a time you can realistically keep every day.",
            "If fasting causes clear dehydration or dizziness, speak with your doctor."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can be taken with or without food.",
            "Drink enough fluids, especially in hot weather or if you have vomiting or diarrhoea.",
            "Be careful with high-potassium products if your doctor has advised caution."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and store below 25°C.",
            "Keep in the original packaging to protect from light and moisture.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Losartankalium",
              "href": "https://pro.medicin.dk/medicin/praeparater/4894"
            },
            {
              "text": "pro.medicin.dk: Angiotensin II receptor blockers",
              "href": "https://pro.medicin.dk/Laegemiddelgrupper/grupper/97038"
            },
            {
              "text": "sundhed.dk: High blood pressure, treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "لوسارتان: ارتفاع ضغط الدم",
          "hdrTitle": "لوسارتان: ارتفاع ضغط الدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "لوسارتان: ارتفاع ضغط الدم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "ارتفاع ضغط الدم قد يمر من دون أعراض واضحة، لكنه مع الوقت يرهق القلب والدماغ والكلى. يساعد لوسارتان الأوعية الدموية على الاسترخاء أكثر، حتى يتحرك الدم بضغط أقل وبهدوء أكبر.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: أحيانا لا يشعر الإنسان بارتفاع الضغط، لكن الجسم يبقى متحملا لهذا العبء كل يوم. لوسارتان ليس دواء تشعر بمفعوله فورا دائما، لكنه يعمل بهدوء ليجعل الدورة الدموية أكثر راحة. لذلك الانتظام أهم من انتظار شعور مباشر بالتغير.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم لوسارتان لخفض ضغط الدم المرتفع.",
            "يخفف من تأثير في الجسم يجعل الأوعية الدموية أكثر تضيقا.",
            "وفي بعض الحالات يستخدم أيضا للمساعدة في حماية الكلى، خاصة لدى مرضى السكري."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يؤخذ غالبا مرة واحدة يوميا، ويفضل في وقت متقارب كل يوم.",
            "كثير من المرضى يبدأون بجرعة معتادة يحددها الطبيب بحسب حالتهم.",
            "يمكن تناول القرص مع الطعام أو بدونه.",
            "إذا شعرت بدوخة في البداية، فقم ببطء من السرير أو الكرسي."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد تحدث دوخة أو تعب، خاصة في بداية العلاج.",
            "قد يرتفع البوتاسيوم في الدم عند بعض الأشخاص.",
            "وقد تستخدم تحاليل الدم لمتابعة الكلى والأملاح."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "يجب الحذر مع مكملات البوتاسيوم وبدائل الملح التي تحتوي على البوتاسيوم.",
            "مسكنات الألم مثل الإيبوبروفين أو الديكلوفيناك قد ترهق الكلى عند استعمالها لفترة أطول.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا يستخدم أثناء الحمل أو عند التخطيط للحمل.",
            "القيء أو الإسهال أو الجفاف قد تعني أحيانا أن الدواء يحتاج إلى مراجعة خاصة.",
            "اتصل بالطبيب إذا حدثت دوخة شديدة أو تغير واضح في كمية البول."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "إذا كان يؤخذ مرة واحدة يوميا، فيمكن غالبا تناوله بعد الإفطار أو عند السحور.",
            "اختر وقتا يمكنك الالتزام به كل يوم.",
            "إذا سبب الصيام جفافا واضحا أو دوخة، فتحدث مع الطبيب."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناوله مع الطعام أو بدونه.",
            "اشرب كمية كافية من السوائل، خاصة في الجو الحار أو عند القيء أو الإسهال.",
            "انتبه من المنتجات الغنية بالبوتاسيوم إذا نصحك الطبيب بالحذر."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال وتحت 25°م.",
            "يحفظ في العبوة الأصلية للحماية من الضوء والرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Losartankalium",
              "href": "https://pro.medicin.dk/medicin/praeparater/4894"
            },
            {
              "text": "pro.medicin.dk: حاصرات مستقبلات الأنجيوتنسين 2",
              "href": "https://pro.medicin.dk/Laegemiddelgrupper/grupper/97038"
            },
            {
              "text": "sundhed.dk: علاج ارتفاع ضغط الدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "marevan",
      "title": "Marevan: dhiig-khafiifiye",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Marevan.mp3",
        "ar": "audio/Marevan-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "evening", "text": "Ofte om aftenen" },
          { "type": "frequency", "text": "Individuel dosis" },
          { "type": "warn", "text": "INR-blodprøver er vigtige" }
        ],
        "en": [
          { "type": "evening", "text": "Often in the evening" },
          { "type": "frequency", "text": "Individual dose" },
          { "type": "warn", "text": "INR blood tests are important" }
        ],
        "so": [
          { "type": "evening", "text": "Badanaa fiidkii" },
          { "type": "frequency", "text": "Qiyaas shakhsi ah" },
          { "type": "warn", "text": "Baaritaannada dhiigga ee INR waa muhiim" }
        ],
        "ar": [
          { "type": "evening", "text": "غالبًا مساءً" },
          { "type": "frequency", "text": "تختلف من شخص لآخر" },
          { "type": "warn", "text": "فحوصات INR للدم مهمة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Marevan: dhiig-khafiifiye",
          "hdrTitle": "Marevan: dhiig-khafiifiye",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Marevan: dhiig-khafiifiye",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Marevan waa daawo dhiigga ka dhigta mid aan si sahlan u xinjiroobin. Waxay ka hortagtaa xinjiro halis ah, laakiin sidoo kale waxay kordhin kartaa khatarta dhiig-baxa haddii qiyaasta aan si sax ah loo qaadan ama daawo kale lala isku daro.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: Marevan waa daawo ilaalisa jirka oo u baahan miisaan sax ah. Haddii ay yaraato, xinjiro ayaa samaysmi kara; haddii ay badato, dhiig-bax ayaa dhici kara. Sidaas darteed waa daawo u baahan in si joogto ah loo qaato, lana ixtiraamo qiyaasta, cuntada iyo baaritaanka INR.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Marevan waxaa loo isticmaalaa si loo yareeyo khatarta xinjirowga dhiigga.",
            "Waxaa la siiyaa dadka qaar si looga hortago xinjiro hore u soo maray, garaaca wadnaha oo aan caadi ahayn (atrial fibrillation) ama waalka wadnaha oo macmal ah.",
            "Waxay shaqadeedu tahay inay gaabiso habka dhiiggu u xinjiroobo."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta Marevan waa mid qof walba u gaar ah, waxayna ku kala duwanaan kartaa qof ilaa qof.",
            "Badanaa waxaa la qaataa hal mar maalintii, inta badan fiidkii, sida qorshaha uu dhakhtarkaagu kuu dejiyey.",
            "Baaritaanka INR ayaa muhiim u ah in la ogaado in qiyaastu sax tahay.",
            "Haddii aad hilmaanto qiyaas, raac tilmaamaha laguu siiyey, hana qaadan laba qiyaas isku mar."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellada ugu muhiimsan waa dhiig-bax ama nabarro si fudud kuugu samaysma.",
            "Dadka qaar waxay arkaan sanka oo dhiig baxa ama cidiyaha oo dhiig baxa.",
            "Mararka qaarkood daal ama wareer ayaa iman kara haddii dhiig-bax yar jiro.",
            "La xiriir dhakhtarkaaga haddii aad aragto calaamado dhiig-bax aan caadi ahayn."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Marevan waxaa saameyn kara daawooyin badan oo kale, sidaas darteed waa muhiim in daawo kasta oo cusub la sheego.",
            "Xanuun baabi'iyeyaasha sida ibuprofen iyo naproxen waxay kordhin karaan khatarta dhiig-baxa.",
            "Antibiyootiko, daawooyinka fangaska, qaar ka mid ah dawooyinka niyadda iyo dawooyinka dabiiciga ah qaarkood waxay beddeli karaan INR.",
            "Had iyo jeer u sheeg farmashiyaha iyo dhakhtarkaaga in aad qaadanayso Marevan."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Raadi gargaar degdeg ah haddii aad aragto dhiig kaadida ku jira, saxaro madow, dhiig ku jira mataggaaga, madax-xanuun daran, ama nabarro badan oo aan sabab lahayn.",
            "U sheeg dhakhtarkaaga ama dhakhtarka ilkaha inaad qaadato Marevan ka hor qalliin ama daaweyn kale.",
            "Haddii aad uur leedahay ama qorshaynayso uur, isla markiiba la hadal dhakhtarkaaga.",
            "Ha joojin daaweynta adigoon talo ka helin dhakhtarkaaga."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Soonku badanaa waa suurtagal, laakiin isbeddelka cuntada inta lagu jiro Ramadaan wuxuu saameyn ku yeelan karaa INR.",
            "Qaado daawada waqti joogto ah, tusaale ahaan ka dib afurka.",
            "La xiriir rugta INR-ka haddii cuntadaadu si muuqata isu beddesho.",
            "Waxa ugu muhiimsan waa joogteynta caadooyinka iyo sii wadista kormeerka."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Cuntooyinka leh fitamiin K, gaar ahaan khudradda cagaaran, waa in si joogto ah oo isku dhow loogu daraa cuntada.",
            "Ujeeddadu ma aha in gebi ahaanba laga fogaado, balse waa in laga fogaado isbeddello waaweyn oo lama filaan ah.",
            "Ka fogow cabbitaanka khamriga badan, maadaama uu kordhin karo khatarta dhiig-baxa.",
            "La tasho dhakhtarkaaga ka hor intaadan bilaabin kaabisyo ama dawooyin dabiici ah."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel qalalan oo ka fog carruurta.",
            "Ku hay baakadka asalka ah.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Warfarin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1042"
            },
            {
              "text": "sundhed.dk: Daawaynta dhiig-khafiifiyaha (daawooyinka khafiifiya dhiigga)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Marevan: blodfortyndende",
          "hdrTitle": "Marevan: blodfortyndende",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Marevan: blodfortyndende",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Marevan gør det sværere for blodet at størkne. Det kan beskytte mod farlige blodpropper, men betyder også, at man lettere kan bløde, hvis dosis bliver for kraftig, eller hvis anden medicin påvirker behandlingen.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Marevan er en medicin, hvor dosis skal ramme meget præcist. Er virkningen for svag, kan der komme blodpropper. Er den for stærk, kan man få blødning. Derfor er det ikke bare en tablet, man tager fast. Det er en behandling, man skal følge tæt med dosis, kost og INR-kontrol.",
          "useTitle": "Anvendelse",
          "useList": [
            "Marevan bruges til at mindske risikoen for blodpropper.",
            "Det bruges blandt andet hos nogle med atrieflimren, tidligere blodpropper eller mekaniske hjerteklapper.",
            "Det virker ved at gøre blodets størkning langsommere."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosen af Marevan er individuel og kan være forskellig fra person til person.",
            "Den tages ofte én gang dagligt, ofte om aftenen, efter den plan du har fået.",
            "INR-blodprøver er vigtige for at se, om behandlingen ligger rigtigt.",
            "Ved glemt dosis skal du følge den vejledning, du har fået, og ikke tage dobbeltdosis."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Den vigtigste bivirkning er blødning eller let tendens til blå mærker.",
            "Nogle oplever næseblod eller at tandkødet bløder lettere.",
            "Træthed eller svimmelhed kan nogle gange hænge sammen med mindre blødninger over tid.",
            "Kontakt læge, hvis du får tegn på usædvanlig blødning."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Marevan påvirkes af mange andre lægemidler, så ny medicin skal altid nævnes.",
            "Smertestillende som ibuprofen og naproxen kan øge risikoen for blødning.",
            "Antibiotika, svampemidler, visse antidepressiva og nogle naturmidler kan ændre INR.",
            "Sig altid på apoteket og hos lægen, at du får Marevan."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Søg hurtigt hjælp ved blod i urinen, sort afføring, blodigt opkast, kraftig hovedpine eller mange uforklarlige blå mærker.",
            "Fortæl tandlæge eller anden læge om behandlingen før indgreb.",
            "Tal straks med lægen, hvis du er gravid eller planlægger graviditet.",
            "Stop ikke behandlingen uden lægens råd."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Faste kan ofte lade sig gøre, men ændringer i kosten under Ramadan kan påvirke INR.",
            "Tag medicinen på et fast tidspunkt, for eksempel efter iftar, hvis det passer med din plan.",
            "Kontakt INR-klinikken, hvis din kost ændrer sig tydeligt.",
            "Det vigtigste er stabile vaner og fortsat kontrol."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Mad med vitamin K, især grønne grøntsager, skal helst indgå nogenlunde stabilt i kosten.",
            "Det handler ikke om at undgå dem helt, men om at undgå store pludselige ændringer.",
            "Undgå stort alkoholforbrug, fordi det kan øge blødningsrisikoen.",
            "Spørg før du starter kosttilskud eller naturprodukter."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen tørt og utilgængeligt for børn.",
            "Opbevar den i original emballage.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Warfarin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1042"
            },
            {
              "text": "sundhed.dk: Antikoagulationsbehandling (blodfortyndende medicin)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Marevan: blood thinner",
          "hdrTitle": "Marevan: blood thinner",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Marevan: blood thinner",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Marevan makes it harder for the blood to clot. This can protect against dangerous clots, but it also means bleeding can happen more easily if the dose becomes too strong or if another medicine changes the effect.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Marevan works best when it stays in balance. If the effect is too weak, clots may form. If it is too strong, bleeding may happen. So this is not just a tablet you take every day without thinking. It is a treatment that needs respect for the dose, the diet, and the INR checks.",
          "useTitle": "Use",
          "useList": [
            "Marevan is used to reduce the risk of blood clots.",
            "It is used in some people with atrial fibrillation, previous clots, or mechanical heart valves.",
            "It works by slowing down the clotting process in the blood."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose of Marevan is individual and may differ from one person to another.",
            "It is often taken once daily, often in the evening, according to your treatment plan.",
            "INR blood tests are important to check whether the dose is right.",
            "If you miss a dose, follow the advice you were given and do not double the next dose."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "The most important side effect is bleeding or easy bruising.",
            "Some people notice nosebleeds or gums that bleed more easily.",
            "Tiredness or dizziness may sometimes be linked to small bleeds over time.",
            "Contact a doctor if you notice signs of unusual bleeding."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Marevan is affected by many other medicines, so any new treatment should always be mentioned.",
            "Painkillers such as ibuprofen and naproxen may increase the risk of bleeding.",
            "Antibiotics, antifungals, some antidepressants, and some herbal products may change the INR.",
            "Always tell doctors and pharmacists that you use Marevan."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Seek help quickly if you get blood in the urine, black stools, vomiting blood, severe headache, or many unusual bruises.",
            "Tell your dentist or another doctor about the treatment before any procedure.",
            "Speak to a doctor straight away if you are pregnant or planning pregnancy.",
            "Do not stop treatment without medical advice."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Fasting is often possible, but changes in diet during Ramadan can affect the INR.",
            "Take the medicine at a regular time, for example after iftar, if that fits your plan.",
            "Contact your INR clinic if your diet changes clearly.",
            "The key is stable habits and continued monitoring."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Foods with vitamin K, especially green vegetables, should stay reasonably consistent in your diet.",
            "The aim is not to avoid them completely, but to avoid large sudden changes.",
            "Avoid heavy alcohol use because it may increase bleeding risk.",
            "Ask before starting supplements or herbal products."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep in a dry place and out of reach of children.",
            "Keep in the original packaging.",
            "Do not use after the expiry date.",
            "Return leftover medicine to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Warfarin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1042"
            },
            {
              "text": "sundhed.dk: Anticoagulation treatment (blood-thinning medicine)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "ماريفان: مميع للدم",
          "hdrTitle": "ماريفان: مميع للدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "ماريفان: مميع للدم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "ماريفان يجعل الدم أقل ميلا إلى التجلط. هذا قد يحمي من الجلطات الخطيرة، لكنه يعني أيضا أن النزيف قد يحدث بسهولة أكبر إذا أصبحت الجرعة قوية أكثر من اللازم أو إذا غير دواء آخر مفعوله.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: ماريفان يحتاج إلى توازن دقيق. إذا كان تأثيره ضعيفا فقد تتكون الجلطات، وإذا كان تأثيره قويا أكثر من اللازم فقد يحدث نزيف. لذلك فهو ليس مجرد قرص يؤخذ كل يوم، بل علاج يحتاج إلى انتباه للجرعة والطعام وفحوصات INR.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم ماريفان لتقليل خطر الجلطات الدموية.",
            "يستعمل لدى بعض المرضى المصابين بالرجفان الأذيني أو من لديهم جلطة سابقة أو صمامات قلبية صناعية.",
            "يعمل عن طريق إبطاء عملية تخثر الدم."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "جرعة ماريفان تختلف من شخص إلى آخر.",
            "غالبا يؤخذ مرة واحدة يوميا، وغالبا في المساء، حسب الخطة العلاجية.",
            "تحاليل INR مهمة لمعرفة ما إذا كانت الجرعة مناسبة أم لا.",
            "إذا نسيت جرعة، فاتبع التعليمات التي أعطيت لك ولا تضاعف الجرعة التالية."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "أهم أثر جانبي هو النزيف أو سهولة ظهور الكدمات.",
            "قد يلاحظ بعض الناس نزيف الأنف أو نزيف اللثة بسهولة أكبر.",
            "وقد يحدث تعب أو دوخة أحيانا إذا تراكمت نزوف صغيرة مع الوقت.",
            "اتصل بالطبيب إذا ظهرت علامات نزيف غير معتاد."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "يتأثر ماريفان بكثير من الأدوية الأخرى، لذلك يجب دائما ذكر أي علاج جديد.",
            "مسكنات الألم مثل الإيبوبروفين والنابروكسين قد تزيد خطر النزيف.",
            "المضادات الحيوية ومضادات الفطريات وبعض مضادات الاكتئاب وبعض المنتجات العشبية قد تغير INR.",
            "أخبر الطبيب والصيدلي دائما أنك تستخدم ماريفان."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "اطلب المساعدة بسرعة إذا ظهر دم في البول أو براز أسود أو تقيؤ دم أو صداع شديد أو كدمات كثيرة غير معتادة.",
            "أخبر طبيب الأسنان أو أي طبيب آخر قبل أي إجراء أو تدخل.",
            "تحدث مع الطبيب فورا إذا كنت حاملا أو تخططين للحمل.",
            "لا توقف العلاج دون استشارة طبية."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الصيام غالبا ممكن، لكن تغير الطعام في رمضان قد يؤثر على INR.",
            "خذ الدواء في وقت ثابت، مثلا بعد الإفطار، إذا كان ذلك مناسبا لخطة العلاج.",
            "اتصل بعيادة INR إذا تغير نظامك الغذائي بشكل واضح.",
            "الأهم هو الاستمرار على نمط ثابت والمتابعة المنتظمة."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "الأطعمة التي تحتوي على فيتامين K، وخاصة الخضروات الخضراء، يفضل أن تبقى ثابتة تقريبا في نظامك الغذائي.",
            "المقصود ليس منعها تماما، بل تجنب التغيرات الكبيرة المفاجئة.",
            "تجنب الإفراط في الكحول لأنه قد يزيد خطر النزيف.",
            "استشر قبل البدء بالمكملات أو المنتجات العشبية."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف وبعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Warfarin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1042"
            },
            {
              "text": "sundhed.dk: مضادات التخثر (الأدوية المميعة للدم)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "melatonin",
      "title": "Melatonin: hurdo la'aan",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Melatonin.mp3",
        "ar": "audio/Melatonin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "evening", "text": "30–60 min før sengetid" },
          { "type": "repeat", "text": "Samme tidspunkt hver aften" }
        ],
        "en": [
          { "type": "evening", "text": "30–60 min before bedtime" },
          { "type": "repeat", "text": "Same time each evening" }
        ],
        "so": [
          { "type": "evening", "text": "30-60 daqiiqo ka hor seexashada" },
          { "type": "repeat", "text": "Isla wakhtiga habeen kasta" }
        ],
        "ar": [
          { "type": "evening", "text": "30–60 دقيقة قبل النوم" },
          { "type": "repeat", "text": "في نفس الوقت كل مساء" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Melatonin: hurdo la'aan",
          "hdrTitle": "Melatonin: hurdo la'aan",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Melatonin: hurdo la'aan",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Mararka qaar jidhku wuu daalaa, laakiin saacadda hurdadu si fiican uma shaqayso. Melatonin waxay jirka ka caawisaa inuu helo fariinta habeenka, si hurdadu u noqoto mid dabiici ah oo deggan.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan dadka ugu sharxaa sidan: melatonin ma aha daawo xoog ku seexisa qofka, balse waa caawiye u sheegaya jirka in la joogo waqtigii hurdada. Sidaas darteed waxay si fiican u shaqaysaa marka hurdada loo diyaargaroobo si joogto ah, nalka la yareeyo, shaashaddana laga dheeraado.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Melatonin waa hormoon dabiici ah oo jirku sameeyo fiidkii si uu hurdada u diyaariyo.",
            "Daawo ahaan waxaa loo isticmaalaa marka hurdadu dib u dhacdo ama ay adagtahay in la seexdo waqtiga saxda ah.",
            "Mararka qaarkood waxaa kale oo loo isticmaalaa marka saacadda hurdadu is beddesho, tusaale ahaan safar dheer ka dib."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Raac qiyaasta uu dhakhtarkaagu kuu qoray ama tilmaamaha baakadka. Kiniinnada caadiga ah badanaa waxaa la qaataa 30 ilaa 60 daqiiqo ka hor hurdada. Kiniinnada daawada si tartiib ah u sii daaya ee dadka waaweyn badanaa waxaa la qaataa 1 ilaa 2 saacadood ka hor hurdada.",
            "Kiniinnada qaar waa in la liqaa oo dhan, mana aha in la jebiyo ama la calaliyo.",
            "Ku dadaal inaad qaadato waqti isku mid ah maalin kasta si jirku ula qabsado jadwalka.",
            "Haddii aad wax faa'iido ah dareemi weydo ama aad la kulanto waxyeellooyin, la tasho dhakhtarkaaga ama farmashiyaha."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Qaar ka mid ah dadka waxay dareemaan hurdo ama daal maalinta xigta.",
            "Madax-xanuun ama wareer yar ayaa dhici kara.",
            "Dadka qaarkood waxay arkaan riyooyin xooggan ama hurdada oo noqota mid kala go'an."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyinka kale ee hurdo keena ama dejinaya waxay kordhin karaan dareenka lulmada ama hurdo badan.",
            "Daawooyin qaar, tusaale ahaan qaar ka mid ah dawooyinka dhiig-khafiifiya ama dawooyinka lidka diiqadda, waxay u baahan karaan feejignaan dheeraad ah.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka iyo kaabisyada aad isticmaasho."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii aad weli dareemayso hurdo ama wareer, taxaddar samee marka aad wado gaari ama aad qabanayso hawlo u baahan feejignaan.",
            "Ka fogow cabbitaanka khamriga badan, maadaama uu carqaladeyn karo hurdada isla markaana kordhin karo dareenka lulmada.",
            "La tasho dhakhtarkaaga haddii aad uur leedahay, nuujinayso, ama aad qabto xanuun beerka ah."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Badanaa melatonin waxaa la qaataa fiidkii, marka afurka ka dib la isu diyaarinayo hurdada.",
            "Haddii jadwalka hurdadaadu is beddelo inta lagu jiro Ramadaan, la tasho dhakhtarkaaga ama farmashiyaha.",
            "Waxa ugu muhiimsan waa in la isku dayo in la ilaaliyo jadwal hurdo oo joogto ah."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Kiniinnada caadiga ah waxaa la qaataa 2 saacadood ka hor cuntada ama 2 saacadood ka dib. Kiniinnada daawada si tartiib ah u sii daaya ee dadka waaweyn waxaa la qaataa isla marka aad wax yar cunto. Haddii aad sonkorow qabto, marka hore weydii dhakhtarka ama farmashiyaha.",
            "Ka fogow cabbitaannada kafeeynta leh fiidkii, sida qaxwo, shaah xooggan ama cabbitaannada tamarta.",
            "Melatonin waxay si fiican u shaqaysaa marka jawigu taageero hurdada, tusaale ahaan iftiin daciif ah iyo degganaansho waqtiga hurdada."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku kaydi heerkulka qolka, kana ilaali huurka iyo iftiinka xooggan.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Melatonin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3339"
            },
            {
              "text": "sundhed.dk: Dhibaatooyinka hurdada iyo hurdo la'aanta",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/soevnproblemer/soevnproblemer-og-soevnloeshed/"
            },
            {
              "text": "sundhed.dk: Jetlag, isbeddelka hurdada ee socdaalka dheer",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/rejsemedicin/jetlag/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Melatonin: søvnbesvær",
          "hdrTitle": "Melatonin: søvnbesvær",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Melatonin: søvnbesvær",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Nogle gange er kroppen træt, men søvnrytmen kommer ikke helt på plads. Melatonin hjælper kroppen med at genkende, at det er aften, så det bliver lettere at falde til ro.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: melatonin er ikke en tung sovepille, der bare slår dig ud. Den hjælper mere kroppen med at finde tilbage til sit naturlige aftensignal. Derfor virker den bedst sammen med gode søvnvaner, dæmpet lys og færre skærme sent på aftenen.",
          "useTitle": "Anvendelse",
          "useList": [
            "Melatonin er et naturligt hormon, som kroppen danner om aftenen for at støtte søvn.",
            "Som medicin bruges det ved søvnbesvær, især når det er svært at falde i søvn på det ønskede tidspunkt.",
            "Det kan også bruges ved forstyrret døgnrytme, for eksempel efter lange rejser."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Følg lægens plan eller anvisningen på pakningen. Almindelige tabletter tages ofte 30 til 60 minutter før sengetid. Depottabletter til voksne tages ofte 1 til 2 timer før sengetid.",
            "Nogle tabletter skal synkes hele og må ikke knuses eller deles.",
            "Prøv at tage det omkring samme tidspunkt hver aften, så kroppen får en mere stabil rytme.",
            "Hvis du ikke mærker nogen effekt efter nogle dage eller uger, så tal med læge eller apotek."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Nogle føler sig trætte eller døsige næste morgen.",
            "Hovedpine eller let svimmelhed kan forekomme.",
            "Nogle oplever livlige drømme eller søvn, der føles anderledes end normalt."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Andre sovende eller sløvende lægemidler kan øge døsigheden.",
            "Nogle lægemidler, for eksempel visse blodfortyndende midler eller antidepressiva, kan kræve ekstra opmærksomhed.",
            "Fortæl lægen eller apoteket om al medicin og alle kosttilskud, du bruger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hvis du stadig føler dig søvnig eller svimmel, skal du være forsigtig med bilkørsel og andre opgaver, der kræver koncentration.",
            "Undgå større mængder alkohol, fordi det kan forstyrre søvnen og øge døsigheden.",
            "Tal med lægen, hvis du er gravid, ammer eller har leversygdom."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Melatonin tages ofte om aftenen efter iftar, når man gør sig klar til at sove.",
            "Hvis din søvnrytme ændrer sig meget i Ramadan, kan det være en god idé at tale med læge eller apotek om en passende plan.",
            "Det vigtigste er at prøve at holde et nogenlunde fast søvnmønster."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Almindelige tabletter tages 2 timer før eller efter et måltid. Depottabletter til voksne tages lige efter et mindre måltid. Har du diabetes, så spørg lægen eller apoteket først.",
            "Undgå meget koffein sent på dagen, for eksempel kaffe, stærk te eller energidrikke.",
            "Melatonin virker bedst, når omgivelserne også støtter søvnen, for eksempel dæmpet lys og ro omkring sengetid."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn.",
            "Opbevar ved stuetemperatur og beskyt mod fugt og stærkt lys.",
            "Brug ikke medicinen efter udløbsdato."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Melatonin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3339"
            },
            {
              "text": "sundhed.dk: Søvnproblemer og søvnløshed",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/soevnproblemer/soevnproblemer-og-soevnloeshed/"
            },
            {
              "text": "sundhed.dk: Jetlag",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/rejsemedicin/jetlag/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Melatonin: sleep problems",
          "hdrTitle": "Melatonin: sleep problems",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Melatonin: sleep problems",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "Sometimes the body feels tired, but the sleep rhythm does not settle properly. Melatonin helps the body recognise that it is night, so sleep can come more naturally.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: melatonin is not a strong sleeping pill that simply knocks you out. It works more like a gentle reminder to the body that night has arrived. That is why it works best together with a calm bedtime routine, lower light, and less screen time late in the evening.",
          "useTitle": "Use",
          "useList": [
            "Melatonin is a natural hormone made by the body in the evening to support sleep.",
            "As a medicine, it is used when it is difficult to fall asleep at the desired time.",
            "It may also be used when the sleep-wake rhythm has shifted, for example after long-distance travel."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Follow your doctor's plan or the instructions on the pack. Standard tablets are often taken 30 to 60 minutes before bedtime. Prolonged-release tablets for adults are often taken 1 to 2 hours before bedtime.",
            "Some tablets should be swallowed whole and should not be crushed or split.",
            "Try to take it around the same time each evening so the body can build a steadier rhythm.",
            "If you notice no benefit after several days or weeks, speak with your doctor or pharmacist."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Some people feel sleepy or tired the next morning.",
            "Headache or mild dizziness can happen.",
            "Some people notice vivid dreams or sleep that feels different from usual."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Other sleeping medicines or sedatives may increase drowsiness.",
            "Some medicines, such as certain blood thinners or antidepressants, may need extra attention.",
            "Tell your doctor or pharmacist about all medicines and supplements you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "If you still feel sleepy or dizzy, be careful with driving and tasks that need full attention.",
            "Avoid large amounts of alcohol because it may disturb sleep further and increase drowsiness.",
            "Speak with a doctor if you are pregnant, breastfeeding, or have liver disease."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Melatonin is often taken in the evening after Iftar, when you are preparing to sleep.",
            "If your sleep pattern changes a lot during Ramadan, it may be helpful to speak with your doctor or pharmacist.",
            "The most important thing is to keep the sleep routine as regular as possible."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Standard tablets are taken 2 hours before or after a meal. Prolonged-release tablets for adults are taken right after a small meal. If you have diabetes, ask your doctor or pharmacist first.",
            "Avoid too much caffeine late in the day, such as coffee, strong tea, or energy drinks.",
            "Melatonin works best when the surroundings also support sleep, such as dim light and a calm bedtime routine."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Store at room temperature and protect from moisture and strong light.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Melatonin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3339"
            },
            {
              "text": "sundhed.dk: Sleep problems and insomnia",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/soevnproblemer/soevnproblemer-og-soevnloeshed/"
            },
            {
              "text": "sundhed.dk: Jet lag",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/rejsemedicin/jetlag/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "الميلاتونين: صعوبة النوم",
          "hdrTitle": "الميلاتونين: صعوبة النوم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "الميلاتونين: صعوبة النوم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "أحيانا يكون الجسم متعبا لكن إيقاع النوم لا ينتظم كما ينبغي. يساعد الميلاتونين الجسم على فهم أن وقت الليل قد حان، فيسهل الدخول في النوم بشكل أكثر هدوءا.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: الميلاتونين ليس دواء قويا يفرض النوم بالقوة، بل هو أقرب إلى تذكير لطيف للجسم بأن الوقت صار وقت راحة. لذلك يعمل بشكل أفضل مع روتين هادئ قبل النوم، وإضاءة منخفضة، وتقليل الشاشات في آخر المساء.",
          "useTitle": "الاستخدام",
          "useList": [
            "الميلاتونين هرمون طبيعي يفرزه الجسم مساء للمساعدة على النوم.",
            "كدواء يستخدم عندما يكون من الصعب النوم في الوقت المطلوب.",
            "وقد يستخدم أيضا عند اضطراب إيقاع النوم، مثل ما يحدث بعد السفر الطويل."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "اتبع خطة الطبيب أو تعليمات العبوة. الأقراص العادية تؤخذ غالبا قبل النوم بـ 30 إلى 60 دقيقة. أما الأقراص ممتدة المفعول للبالغين فتؤخذ غالبا قبل النوم بساعة إلى ساعتين.",
            "بعض الأقراص يجب بلعها كاملة ولا ينبغي كسرها أو سحقها.",
            "حاول تناوله في وقت متقارب كل مساء حتى يعتاد الجسم على نمط أكثر ثباتا.",
            "إذا لم تشعر بفائدة بعد عدة أيام أو أسابيع، فتحدث مع الطبيب أو الصيدلي."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "قد يشعر بعض الناس بالنعاس أو التعب في صباح اليوم التالي.",
            "قد يحدث صداع أو دوخة خفيفة.",
            "بعض الناس يلاحظون أحلاما قوية أو نوما مختلفا عن المعتاد."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "الأدوية الأخرى المنومة أو المهدئة قد تزيد النعاس.",
            "بعض الأدوية، مثل بعض مميعات الدم أو مضادات الاكتئاب، قد تحتاج إلى انتباه إضافي.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية والمكملات التي تستعملها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "إذا بقي عندك نعاس أو دوخة، فكن حذرا عند القيادة أو عند أداء الأعمال التي تحتاج إلى تركيز كامل.",
            "تجنب الإكثار من الكحول لأنه قد يزيد النعاس ويربك النوم أكثر.",
            "استشر الطبيب إذا كنت حاملا أو مرضعة أو لديك مرض في الكبد."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "غالبا يؤخذ الميلاتونين مساء بعد الإفطار عندما تكون مستعدا للنوم.",
            "إذا تغير نظام نومك كثيرا في رمضان، فقد يكون من المفيد استشارة الطبيب أو الصيدلي.",
            "الأهم هو محاولة الحفاظ على روتين نوم منتظم قدر الإمكان."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "الأقراص العادية تؤخذ قبل الطعام بساعتين أو بعده بساعتين. أما الأقراص ممتدة المفعول للبالغين فتؤخذ مباشرة بعد وجبة صغيرة. إذا كنت مصابا بالسكري، فاسأل الطبيب أو الصيدلي أولا.",
            "تجنب الكافيين في وقت متأخر من اليوم مثل القهوة أو الشاي القوي أو مشروبات الطاقة.",
            "يعمل الميلاتونين بشكل أفضل عندما تساعد البيئة أيضا على النوم، مثل تخفيف الإضاءة وتهيئة جو هادئ قبل النوم."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في درجة حرارة الغرفة مع الحماية من الرطوبة والضوء الشديد.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Melatonin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3339"
            },
            {
              "text": "sundhed.dk: مشاكل النوم والأرق",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/soevnproblemer/soevnproblemer-og-soevnloeshed/"
            },
            {
              "text": "sundhed.dk: اضطراب الرحلات الجوية",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/rejsemedicin/jetlag/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "metformin",
      "title": "Metformin: sonkorowga nooca 2",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Metformin.mp3",
        "ar": "audio/Metformin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "trending", "text": "Øges gradvist" },
          { "type": "frequency", "text": "1–2 gange dagligt" },
          { "type": "food", "text": "Sammen med mad" }
        ],
        "en": [
          { "type": "trending", "text": "Increased gradually" },
          { "type": "frequency", "text": "1–2 times daily" },
          { "type": "food", "text": "Together with food" }
        ],
        "so": [
          { "type": "trending", "text": "Si tartiib ah ayaa loo kordhiyaa" },
          { "type": "frequency", "text": "1-2 jeer maalintii" },
          { "type": "food", "text": "Qaado adigoo cunto la qaadanaya" }
        ],
        "ar": [
          { "type": "trending", "text": "تُزاد تدريجيًا" },
          { "type": "frequency", "text": "1–2 مرة يوميًا" },
          { "type": "food", "text": "مع الطعام" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Metformin: sonkorowga nooca 2",
          "hdrTitle": "Metformin: sonkorowga nooca 2",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Metformin: sonkorowga nooca 2",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Metformin waa daawo ka caawisa jirka inuu sonkorta dhiigga si ka wanaagsan u maareeyo. Dad badan waxaa loo bilaabaa marka sonkorowga nooca 2 la ogaado, sababtoo ah waxay ka caawisaa jirka inuu si fiican uga jawaabo insulin-ka, isla markaana hoos u dhigto sonkorta dhiigga.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan dadka ugu sharxaa sidan: metformin ma aha daawo si degdeg ah loo dareemo, balse waxay si tartiib ah u caawisaa jirka maalmo iyo toddobaadyo gudahood. Bilowga dadka qaar waxay la kulmaan calool-xanuun ama shuban, laakiin badanaa way yaraadaan haddii qiyaasta si tartiib ah loo kordhiyo oo daawada lala qaato cunto. Sidaas darteed sabir iyo joogteyn ayaa muhiim u ah daawadan.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Metformin waa daawo loo isticmaalo daaweynta sonkorowga nooca 2.",
            "Waxay ka caawisaa in la xakameeyo sonkorta dhiigga, waxaana badanaa lala isticmaalaa cunto habboon, jimicsi iyo xakamaynta miisaanka.",
            "Dad badan, metformin waa daawada ugu horreysa ee lagu bilaabo daaweynta sonkorowga nooca 2."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa lagu bilaabaa qiyaas hoose, kadibna si tartiib ah ayaa loo kordhiyaa.",
            "Daawada waxaa badanaa la qaataa 1 ilaa 2 jeer maalintii, sida uu dhakhtarku kuu qoro.",
            "Waxaa fiican in lagu qaato cunto si loo yareeyo calool-xanuunka.",
            "Haddii shaqada kelyaha hoos u dhacdo, qiyaasta waxaa laga yaabaa in la beddelo, ama daawadani aysan kugu habboonayn."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Bilowga waxaa badanaa dhici kara shuban, lalabo, matag ama calool-xanuun.",
            "Qaar ka mid ah dadka waxay la kulmi karaan isbeddel ku yimaada dhadhanka afka.",
            "Isticmaalka muddada dheer mararka qaar wuxuu sababi karaa yaraanta vitamin B12.",
            "Dhibaatooyinka caloosha badanaa way yaraadaan marka daawada si tartiib ah loo bilaabo ama lagu qaato cunto."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaar sida daawooyinka steroid-ka ah waxay saameyn ku yeelan karaan sonkorta dhiigga.",
            "Haddii lagugu sameeyo baaritaan lagu isticmaalo walax ka muuqata sawirrada raajada, mararka qaar metformin waxaa loo joojin karaa si ku-meel-gaar ah.",
            "Cabbitaanka khamriga badan iyo daawooyin qaar oo saameeya kelyaha waxay kordhin karaan khatarta dhibaatooyinka.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Metformin ku qaado cunto si loo yareeyo dhibaatooyinka caloosha.",
            "La xiriir dhakhtarkaaga haddii aad fuuqbaxdo, aad matagto si daran, aad qabto caabuq daran ama neefsashadu kugu adkaato.",
            "Ka hor qalliin ama baaritaanno lagu isticmaalo walax muujisa sawirrada, waxaa laga yaabaa in lagu siiyo tilmaamo gaar ah oo ku saabsan metformin.",
            "Ma aad u matagaysaa, ma shuban daran ayaa ku haya, mise way kugu adag tahay inaad wax cunto ama cabto? Markaas metformin badanaa waa in si ku-meel-gaar ah loo joojiyaa. Isla markiiba wac dhakhtarka, weydiina goorta aad dib u bilaabi karto."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Metformin kiniin ahaan loo qaato wuxuu jebiyaa soonka haddii la qaato maalintii.",
            "Metformin kaligiis badanaa ma keeno in sonkorta dhiigga hoos u dhacdo, laakiin soonku wuxuu beddelaa jadwalka cuntada.",
            "Qiyaasta badanaa waxaa loo qorsheyn karaa afurka ama suxuurta.",
            "La tasho dhakhtarkaaga haddii aad dareento wareer, tabar-darro ama aadan cunin cunto ku filan inta aad sooman tahay."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Ku qaado daawada cunto iyo biyo.",
            "Raac talooyinka guud ee cuntada ee sonkorowga.",
            "Ka taxaddar cabbitaanka khamriga, gaar ahaan marka uu badan yahay.",
            "Cunto joogto ah iyo dhaqdhaqaaq jidheed weli waa qayb muhiim ah oo ka mid ah daaweynta."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta, kana hooseysa 25 °C.",
            "Ku hay baakadka asalka ah si looga ilaaliyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metformin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/684"
            },
            {
              "text": "sundhed.dk: Sonkorowga nooca 2aad",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Sonkorowga nooca 2aad, guudmarka",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Metformin: type 2-diabetes",
          "hdrTitle": "Metformin: type 2-diabetes",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Metformin: type 2-diabetes",
          "drugForm": "Tablet",
          "badgeText": "Kort og letlæselig",
          "introBox": "Metformin hjælper kroppen med at regulere blodsukkeret mere roligt og stabilt. Mange starter med denne medicin, når type 2-diabetes opdages, fordi den støtter kroppen uden typisk at give et pludseligt kraftigt fald i blodsukkeret.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: metformin er ikke en medicin, man nødvendigvis kan mærke fra den ene dag til den anden. Den hjælper stille kroppen i den rigtige retning over tid. I starten reagerer maven hos nogle, men det bliver ofte bedre, hvis man starter forsigtigt og tager den sammen med mad. Derfor er tålmodighed og faste vaner meget vigtige med metformin.",
          "useTitle": "Anvendelse",
          "useList": [
            "Metformin bruges til behandling af type 2-diabetes.",
            "Det hjælper med at regulere blodsukkeret og bruges ofte sammen med kost, motion og vægtkontrol.",
            "Det er for mange den første medicin, man starter med ved type 2-diabetes."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Man starter ofte med en lav dosis og øger derefter gradvist.",
            "Medicinen tages ofte 1 til 2 gange dagligt efter lægens plan.",
            "Det er bedst at tage den sammen med mad for at mindske mavegener.",
            "Ved nedsat nyrefunktion kan dosis skulle ændres, eller behandlingen kan være uegnet."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Hyppigst i starten er diarré, kvalme, opkastning eller mavesmerter.",
            "Nogle får smagsforstyrrelser i munden.",
            "Ved længere tids brug kan nogle udvikle B12-mangel.",
            "Mavegener bliver ofte mindre, når behandlingen startes forsigtigt eller tages med mad."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle lægemidler som steroider kan påvirke blodsukkeret.",
            "Ved CT eller røntgen med kontrast kan metformin nogle gange skulle pauses midlertidigt.",
            "Større alkoholindtag og visse lægemidler, som påvirker nyrerne, kan øge risikoen for komplikationer.",
            "Fortæl altid lægen eller apoteket om al medicin, du tager."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Tag metformin sammen med mad for at mindske mavegener.",
            "Kontakt læge ved dehydrering, kraftig opkastning, alvorlig infektion eller vejrtrækningsbesvær.",
            "Før operation eller kontrastundersøgelse kan du få særlige instruktioner om behandlingen.",
            "Kaster du meget op, har du kraftig diarré, eller kan du næsten ikke spise eller drikke? Så skal metformin ofte holde pause. Ring til lægen med det samme, og spørg også, hvornår du må begynde igen."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Metformin som tablet bryder fasten, hvis den tages i dagtimerne.",
            "Metformin giver typisk ikke lavt blodsukker alene, men faste ændrer måltidsrytmen.",
            "Doser kan ofte planlægges til iftar og/eller suhoor.",
            "Tal med lægen, hvis du føler svimmelhed, svaghed eller spiser for lidt under fasten."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Tages sammen med mad og vand.",
            "Følg de generelle kostråd ved diabetes.",
            "Vær forsigtig med alkohol, især større mængder.",
            "Regelmæssige måltider og bevægelse er stadig en vigtig del af behandlingen."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn og under 25 °C.",
            "Opbevar i original emballage for at beskytte mod fugt.",
            "Brug ikke efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metformin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/684"
            },
            {
              "text": "sundhed.dk: Type 2-diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Type 2-diabetes, oversigt",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Metformin: type 2 diabetes",
          "hdrTitle": "Metformin: type 2 diabetes",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Metformin: type 2 diabetes",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Metformin helps the body manage blood sugar in a steadier and more balanced way. Many people start this medicine when type 2 diabetes is diagnosed because it supports the body without usually causing a sudden strong drop in blood sugar.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: metformin is not a medicine you usually feel working right away. It quietly helps move the body in a better direction over time. At the beginning, some people notice stomach upset, but this often improves when the dose is increased slowly and the medicine is taken with food. So patience and consistency really matter with metformin.",
          "useTitle": "Use",
          "useList": [
            "Metformin is used to treat type 2 diabetes.",
            "It helps control blood sugar and is often used together with diet, exercise, and weight management.",
            "For many people, it is the first medicine started for type 2 diabetes."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Treatment often starts with a low dose and then increases gradually.",
            "It is often taken 1 to 2 times daily as prescribed.",
            "It is best taken with food to reduce stomach side effects.",
            "If kidney function is reduced, the dose may need to be changed or the medicine may not be suitable."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "The most common effects at the start are diarrhoea, nausea, vomiting, or stomach pain.",
            "Some people notice changes in taste.",
            "With long-term use, some may develop vitamin B12 deficiency.",
            "Stomach problems often improve when the medicine is started slowly or taken with food."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some medicines, such as steroids, can affect blood sugar.",
            "During CT or X-ray scans with contrast, metformin may sometimes need to be paused temporarily.",
            "Heavy alcohol use and some medicines affecting the kidneys may increase the risk of complications.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Take metformin with food to reduce stomach side effects.",
            "Contact a doctor if you become dehydrated, have severe vomiting, a serious infection, or breathing problems.",
            "Before surgery or scans with contrast, you may be given special instructions about your treatment.",
            "Are you vomiting a lot, do you have severe diarrhoea, or can you hardly eat or drink? Then metformin often needs to be paused. Call your doctor straight away, and ask when you can start again."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Metformin tablets break the fast if taken during the daytime.",
            "Metformin alone does not usually cause low blood sugar, but fasting changes meal timing.",
            "Doses can often be planned for Iftar and/or Suhoor.",
            "Speak with your doctor if you feel dizzy, weak, or are eating too little while fasting."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Take with food and water.",
            "Follow general dietary advice for diabetes.",
            "Be careful with alcohol, especially in larger amounts.",
            "Regular meals and physical activity still matter even when you take metformin."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and store below 25 °C.",
            "Keep in the original packaging to protect from moisture.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metformin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/684"
            },
            {
              "text": "sundhed.dk: Type 2 diabetes",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: Type 2 diabetes, overview",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "ميتفورمين: السكري من النوع الثاني",
          "hdrTitle": "ميتفورمين: السكري من النوع الثاني",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "ميتفورمين: السكري من النوع الثاني",
          "drugForm": "قرص فموي",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "الميتفورمين يساعد الجسم على تنظيم سكر الدم بطريقة أكثر هدوءا وثباتا. كثير من الناس يبدأون بهذا الدواء عند تشخيص السكري من النوع الثاني لأنه يدعم الجسم من دون أن يسبب عادة هبوطا مفاجئا وقويا في السكر.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: الميتفورمين ليس دواء تشعر بمفعوله فورا في اليوم نفسه. هو يعمل بهدوء ويساعد الجسم مع الوقت. في البداية قد تنزعج المعدة عند بعض الناس، لكن هذا يتحسن غالبا إذا بدأت الجرعة تدريجيا وتم تناول الدواء مع الطعام. لذلك الصبر والانتظام مهمان جدا مع الميتفورمين.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم الميتفورمين لعلاج السكري من النوع الثاني.",
            "يساعد على تنظيم سكر الدم وغالبا يستخدم مع الحمية والرياضة وضبط الوزن.",
            "وهو لدى كثير من المرضى أول دواء يبدأون به لعلاج السكري من النوع الثاني."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا يبدأ العلاج بجرعة منخفضة ثم تزاد تدريجيا.",
            "غالبا يؤخذ مرة أو مرتين يوميا حسب وصف الطبيب.",
            "يفضل تناوله مع الطعام لتقليل اضطرابات المعدة.",
            "إذا كانت وظائف الكلى ضعيفة فقد تحتاج الجرعة إلى تعديل أو قد لا يكون الدواء مناسبا."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "الأكثر شيوعا في البداية هي الإسهال أو الغثيان أو القيء أو ألم المعدة.",
            "قد يحدث تغير في الطعم عند بعض الناس.",
            "ومع الاستعمال الطويل قد يحدث نقص فيتامين B12 عند بعض المرضى.",
            "اضطرابات المعدة كثيرا ما تتحسن عندما يبدأ العلاج ببطء أو يؤخذ مع الطعام."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض الأدوية مثل الستيرويدات قد تؤثر في سكر الدم.",
            "في بعض فحوصات CT أو الأشعة مع مادة التباين قد يلزم إيقاف الميتفورمين مؤقتا.",
            "الكحول بكميات كبيرة وبعض الأدوية المؤثرة في الكلى قد تزيد خطر المضاعفات.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "يفضل تناول الميتفورمين مع الطعام لتقليل اضطرابات المعدة.",
            "اتصل بالطبيب عند الجفاف أو القيء الشديد أو العدوى الشديدة أو صعوبة التنفس.",
            "قبل العمليات أو فحوصات التباين قد تعطى تعليمات خاصة بخصوص الدواء.",
            "هل تتقيأ كثيرا، أو لديك إسهال شديد، أو لا تكاد تستطيع الأكل أو الشرب؟ في هذه الحالة يجب غالبا إيقاف الميتفورمين مؤقتا. اتصل بالطبيب فورا، واسأله أيضا متى يمكنك البدء من جديد."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "الميتفورمين وحده غالبا لا يسبب هبوط سكر، لكن الصيام يغير مواعيد الوجبات.",
            "يمكن غالبا تنظيم الجرعات مع الإفطار و/أو السحور.",
            "استشر الطبيب إذا شعرت بالدوخة أو الضعف أو كنت لا تأكل بما يكفي أثناء الصيام."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يؤخذ مع الطعام والماء.",
            "اتبع النصائح الغذائية العامة لمرضى السكري.",
            "ينبغي الحذر مع الكحول، خاصة بكميات كبيرة.",
            "الوجبات المنتظمة والنشاط البدني يبقيان مهمين حتى مع استعمال الميتفورمين."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن الأطفال وتحت 25°م.",
            "يحفظ في العبوة الأصلية للحماية من الرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metformin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/684"
            },
            {
              "text": "sundhed.dk: السكري من النوع الثاني",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/type-2-diabetes/"
            },
            {
              "text": "sundhed.dk: نظرة عامة على السكري من النوع الثاني",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hormoner-og-stofskifte/sygdomme/diabetes-type-2-hvad-er-det/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "metoprolol",
      "title": "Metoprolol: wadnaha & dhiig-karka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Metoprolol.mp3",
        "ar": "audio/Metoprolol-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "1–2 gange dagligt" },
          { "type": "repeat", "text": "Samme tidspunkt hver dag" },
          { "type": "warn", "text": "Stop ikke pludseligt" }
        ],
        "en": [
          { "type": "frequency", "text": "1–2 times daily" },
          { "type": "repeat", "text": "Same time each day" },
          { "type": "warn", "text": "Don't stop suddenly" }
        ],
        "so": [
          { "type": "frequency", "text": "1-2 jeer maalintii" },
          { "type": "repeat", "text": "Isla wakhtiga maalin kasta" },
          { "type": "warn", "text": "Ha joojin si kedis ah" }
        ],
        "ar": [
          { "type": "frequency", "text": "1–2 مرة يوميًا" },
          { "type": "repeat", "text": "في نفس الوقت كل يوم" },
          { "type": "warn", "text": "لا تتوقف فجأة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Metoprolol: wadnaha & dhiig-karka",
          "hdrTitle": "Metoprolol: wadnaha & dhiig-karka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Metoprolol: wadnaha & dhiig-karka",
          "drugForm": "Kiniin afka ah",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Metoprolol waa daawo ka caawisa wadnaha inuu si deggan u shaqeeyo. Waxay yareyn kartaa garaaca wadnaha, culayska wadnaha saaran iyo cadaadiska dhiigga, sidaas darteed waxaa badanaa loo isticmaalaa marka wadnuhu aad u degdegayo ama dhiig-karku sareeyo.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: metoprolol wuxuu wadnaha u sheegaa inuu yara nasto oo uusan si xad dhaaf ah u orodin. Taasi waa wax fiican marka wadnuhu aad u degdegayo ama uu culays saaran yahay. Laakiin sababtaas awgeed dadka qaar bilowga waxay dareemaan daal ama wareer yar. Inta badan jirku wuu la qabsadaa, laakiin daawada lama joojiyo si kedis ah.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Metoprolol waa daawo yaraysa garaaca wadnaha isla markaana hoos u dhigta cadaadiska dhiigga.",
            "Waxaa loo isticmaalaa dhiig-karka, xanuunnada wadnaha qaarkood, garaaca wadnaha oo aan caadi ahayn, iyo mararka qaarkood wadne-daciifnimo.",
            "Dadka qaar waxay sidoo kale u isticmaalaan si wadnuhu ugu shaqeeyo si deggan oo aan culays badan ku imaan."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qaado daawada sida dhakhtarkaagu kuu qoray, badanaa hal mar ama laba mar maalintii.",
            "Qaado waqti isku mid ah maalin kasta.",
            "Kiniinnada qaar waa nooc si tartiib ah u sii daaya daawada, sidaas darteed waa muhiim in loo qaato sida laguu faray.",
            "Ha joojin si kedis ah; haddii la joojinayo waa in si tartiib ah loo dhimaa iyadoo talo caafimaad la helayo."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Daal, hurdo, madax-wareer ama tabar-darro.",
            "Gacmo ama lugo qabow.",
            "Cadaadis dhiig oo hooseeya ama garaaca wadnaha oo gaabis noqda.",
            "Mararka qaarkood madax-xanuun ama calool-xanuun khafiif ah."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaar oo wadnaha ah sida verapamil, diltiazem ama digoxin waxay kordhin karaan saameynta metoprolol.",
            "Daawooyinka kale ee dhiig-karka waxay hoos u dhigi karaan cadaadiska dhiigga si badan.",
            "Daawooyinka xanuun-baabi'iyaha qaarkood sida ibuprofen mararka qaarkood waxay yareyn karaan saameynta daawada.",
            "Metoprolol ha la qaadan fluoxetin ama paroxetin (daawooyinka niyad-jabka). Haddii aad labadaba qaadato, wac dhakhtarka ama farmashiyaha, laakiin ha joojin adigoon la tashan. Sertralin waxay xoojin kartaa saameynta metoprolol. U sheeg dhakhtarka haddii aad dareento wareer ama garaaca wadnahaagu gaabiyo.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "La xiriir dhakhtarkaaga haddii garaaca wadnahaagu aad u gaabiyo, aad suuxdo, neefsashadu kugu adkaato ama aad yeelato laab-xanuun cusub.",
            "U sheeg dhakhtarkaaga haddii aad qabto neef, COPD, sonkorow ama dhibaatooyin wareegga dhiigga ah.",
            "Daawadu waxay qarin kartaa calaamadaha sonkorta dhiigga oo hoos u dhacda dadka sonkorowga qaba.",
            "Haddii daawadan si kedis ah loo joojiyo, garaaca wadnaha iyo cadaadiska dhiigga waxay si degdeg ah ugu kici karaan, taasoo kordhin karta khatarta wadnaha."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "La hadal dhakhtarkaaga ka hor soonka si loo sameeyo qorshe ammaan ah.",
            "Haddii daawada la qaato laba jeer maalintii, badanaa waxaa lagu qorsheyn karaa afurka iyo suxuurta.",
            "Ha beddelin ama ha joojin daawada adigoon talo ka helin dhakhtarkaaga.",
            "Haddii aad soonto oo aad dareento wareer badan ama tabar-darro, la tasho dhakhtarkaaga."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Daawadan waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Haddii calooshu ku dhibtooto, waxaad ku qaadan kartaa cunto.",
            "Waxaa fiican in laga taxaddaro khamriga haddii uu kuu keeno madax-wareer ama cadaadis dhiig oo hooseeya."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta, kana hooseysa 25 °C.",
            "Ku hay baakadka asalka ah si looga ilaaliyo huurka iyo iftiinka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metoprolol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/707"
            },
            {
              "text": "sundhed.dk: Dhiig-karka, daaweynta",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: Fashilka Wadnaha",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Metoprolol: hjerte & blodtryk",
          "hdrTitle": "Metoprolol: hjerte & blodtryk",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Metoprolol: hjerte & blodtryk",
          "drugForm": "Tabletter",
          "badgeText": "Kort og letlæselig",
          "introBox": "Metoprolol hjælper hjertet med at arbejde mere roligt. Det kan sænke pulsen, mindske belastningen på hjertet og dæmpe blodtrykket, og derfor bruges det ofte, når hjertet slår for hurtigt, eller blodtrykket er for højt.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: metoprolol beder hjertet om at tage det lidt mere roligt. Det er godt, når hjertet arbejder for hårdt eller for hurtigt. Men netop derfor kan nogle føle sig mere trætte eller lidt svimle i starten. Kroppen vænner sig ofte til det, men medicinen må ikke bare stoppes pludseligt.",
          "useTitle": "Anvendelse",
          "useList": [
            "Metoprolol er et lægemiddel, der sænker puls og blodtryk.",
            "Det bruges ved forhøjet blodtryk, visse hjertesygdomme, rytmeforstyrrelser og i nogle tilfælde hjertesvigt.",
            "Hos nogle hjælper det også hjertet med at arbejde mere roligt i hverdagen."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Tag medicinen som aftalt med lægen, ofte én eller to gange dagligt.",
            "Tag den på samme tidspunkt hver dag.",
            "Nogle tabletter er depottabletter, som frigiver medicinen langsomt, og de skal tages som anvist.",
            "Stop ikke pludseligt; nedtrapning bør ske i samråd med lægen."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Træthed, døsighed, svimmelhed eller kraftesløshed.",
            "Kolde hænder eller fødder.",
            "Lavt blodtryk eller langsom puls.",
            "Nogle får hovedpine eller lette mavegener."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Visse hjertelægemidler som verapamil, diltiazem eller digoxin kan forstærke effekten af metoprolol.",
            "Andre blodtrykssænkende lægemidler kan sænke blodtrykket yderligere.",
            "Visse smertestillende lægemidler som ibuprofen kan hos nogle mindske den blodtrykssænkende effekt.",
            "Tag ikke metoprolol sammen med fluoxetin eller paroxetin (medicin mod depression). Får du begge dele, så ring til lægen eller apoteket, men stop ikke selv. Sertralin kan gøre virkningen af metoprolol stærkere. Sig til, hvis du bliver svimmel eller får langsom puls.",
            "Fortæl altid lægen eller apoteket om al medicin, du tager, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Kontakt lægen ved meget langsom puls, besvimelse, åndenød eller nye brystsmerter.",
            "Fortæl lægen, hvis du har astma, KOL, diabetes eller kredsløbsproblemer.",
            "Medicinen kan skjule symptomer på lavt blodsukker hos personer med diabetes.",
            "Behandlingen må ikke stoppes brat uden lægens vurdering."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tal med lægen før Ramadan for at lave en sikker plan.",
            "Ved dosering to gange dagligt kan den ofte tilpasses til iftar og suhoor.",
            "Ændr ikke eller stop ikke behandlingen uden lægens råd.",
            "Hvis du bliver mere svimmel eller utilpas under fasten, bør du tale med lægen."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Kan som regel tages med eller uden mad.",
            "Hvis du får mavegener, kan du tage den sammen med mad.",
            "Vær forsigtig med alkohol, hvis du bliver mere svimmel eller får lavt blodtryk."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn og under 25 °C.",
            "Opbevar i original emballage for at beskytte mod fugt og lys.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metoprolol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/707"
            },
            {
              "text": "sundhed.dk: Forhøjet blodtryk, behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: Hjertesvigt",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Metoprolol: heart & blood pressure",
          "hdrTitle": "Metoprolol: heart & blood pressure",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Metoprolol: heart & blood pressure",
          "drugForm": "Tablets",
          "badgeText": "Short and easy to read",
          "introBox": "Metoprolol helps the heart work in a calmer way. It can slow the heart rate, reduce strain on the heart, and lower blood pressure, so it is often used when the heart is beating too fast or when blood pressure is too high.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: metoprolol tells the heart to take things a little easier. That is helpful when the heart is working too hard or too fast. But for that same reason, some people feel more tired or a bit dizzy at the beginning. The body often adjusts, but the medicine should not be stopped suddenly.",
          "useTitle": "Use",
          "useList": [
            "Metoprolol is a medicine that lowers heart rate and blood pressure.",
            "It is used for high blood pressure, certain heart conditions, abnormal heart rhythms, and in some cases heart failure.",
            "For some people, it also helps the heart work in a steadier and calmer way."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Take the medicine as prescribed by your doctor, often once or twice daily.",
            "Take it at the same time each day.",
            "Some tablets are modified-release forms, so they should be taken exactly as directed.",
            "Do not stop suddenly; dose reduction should be done gradually with medical advice."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Tiredness, drowsiness, dizziness, or weakness.",
            "Cold hands or feet.",
            "Low blood pressure or a slow pulse.",
            "Sometimes headache or mild stomach upset."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some heart medicines such as verapamil, diltiazem, or digoxin may increase the effect of metoprolol.",
            "Other blood-pressure-lowering medicines may lower blood pressure further.",
            "Some painkillers such as ibuprofen may reduce the blood-pressure-lowering effect in some people.",
            "Do not take metoprolol together with fluoxetine or paroxetine (medicines for depression). If you take both, call your doctor or pharmacy, but do not stop on your own. Sertraline can make the effect of metoprolol stronger. Tell your doctor if you feel dizzy or your pulse becomes slow.",
            "Always tell your doctor or pharmacist about all medicines you use, including non-prescription medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Contact a doctor if your heart rate becomes very slow, you faint, develop shortness of breath, or get new chest pain.",
            "Tell your doctor if you have asthma, COPD, diabetes, or circulation problems.",
            "This medicine may hide symptoms of low blood sugar in people with diabetes.",
            "Do not stop the medicine abruptly without medical advice."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Talk with your doctor before Ramadan to make a safe plan.",
            "If taken twice daily, doses can often be planned for Iftar and Suhoor.",
            "Do not change or stop the medicine without medical advice.",
            "If fasting makes you more dizzy or unwell, speak with your doctor."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It can usually be taken with or without food.",
            "If it causes stomach upset, take it with food.",
            "Be careful with alcohol if it makes you more dizzy or lowers your blood pressure."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and store below 25 °C.",
            "Keep in the original packaging to protect from moisture and light.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metoprolol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/707"
            },
            {
              "text": "sundhed.dk: High blood pressure, treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: Heart failure",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "ميتوبرولول: القلب وضغط الدم",
          "hdrTitle": "ميتوبرولول: القلب وضغط الدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "ميتوبرولول: القلب وضغط الدم",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "ميتوبرولول يساعد القلب على العمل بطريقة أهدأ. يمكنه إبطاء النبض وتقليل العبء على القلب وخفض ضغط الدم، لذلك يستخدم كثيرا عندما يكون النبض سريعا أو عندما يكون ضغط الدم مرتفعا.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: ميتوبرولول يطلب من القلب أن يهدأ قليلا ولا يركض بسرعة زائدة. هذا مفيد عندما يكون القلب متعبا أو سريعا أكثر من اللازم. لكن لهذا السبب نفسه قد يشعر بعض الناس في البداية بتعب أو دوخة خفيفة. غالبا يتأقلم الجسم، لكن لا يجوز إيقاف الدواء فجأة.",
          "useTitle": "الاستخدام",
          "useList": [
            "ميتوبرولول دواء يخفض نبض القلب وضغط الدم.",
            "يستخدم لعلاج ارتفاع ضغط الدم وبعض أمراض القلب واضطرابات النبض، وأحيانا قصور القلب.",
            "وعند بعض الناس يساعد القلب على العمل بشكل أهدأ وأكثر ثباتا."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "تناول الدواء حسب وصف الطبيب، وغالبا مرة أو مرتين يوميا.",
            "يفضل تناوله في الوقت نفسه كل يوم.",
            "بعض الأقراص تكون ممتدة المفعول، لذلك يجب تناولها بالطريقة التي وصفها الطبيب.",
            "لا توقفه فجأة؛ يجب تخفيف الجرعة تدريجيا بعد استشارة الطبيب."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "تعب، نعاس، دوخة أو ضعف.",
            "برودة اليدين أو القدمين.",
            "انخفاض ضغط الدم أو بطء النبض.",
            "أحيانا صداع أو اضطراب خفيف في المعدة."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض أدوية القلب مثل فيراباميل أو ديلتيازيم أو ديجوكسين قد تزيد من تأثير ميتوبرولول.",
            "قد تزيد أدوية ضغط الدم الأخرى من انخفاض الضغط.",
            "بعض المسكنات مثل الإيبوبروفين قد تقلل من تأثير خفض الضغط عند بعض الأشخاص.",
            "لا تتناول ميتوبرولول مع فلوكستين أو باروكستين (أدوية الاكتئاب). إذا كنت تتناولهما معا، فاتصل بالطبيب أو الصيدلية، لكن لا توقف الدواء من تلقاء نفسك. قد يزيد السيرترالين من تأثير ميتوبرولول. أخبر الطبيب إذا شعرت بدوخة أو أصبح نبضك بطيئا.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، حتى الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "اتصل بالطبيب إذا أصبح النبض بطيئا جدا، أو حدث إغماء، أو صعوبة في التنفس، أو ألم جديد في الصدر.",
            "أخبر الطبيب إذا كنت تعاني من الربو أو COPD أو السكري أو مشاكل في الدورة الدموية.",
            "قد يخفي الدواء أعراض انخفاض سكر الدم لدى مرضى السكري.",
            "لا توقف الدواء فجأة دون استشارة طبية."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "تحدث مع الطبيب قبل رمضان لوضع خطة آمنة.",
            "إذا كان الدواء يؤخذ مرتين يوميا، فيمكن غالبا تنظيمه مع الإفطار والسحور.",
            "لا تغير العلاج أو توقفه دون استشارة طبية.",
            "إذا شعرت بدوخة زائدة أو تعب أثناء الصيام، فاستشر الطبيب."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن غالبا تناوله مع الطعام أو بدونه.",
            "إذا سبب انزعاجا في المعدة، فتناوله مع الطعام.",
            "ينبغي الحذر مع الكحول إذا سبب لك زيادة في الدوخة أو انخفاض الضغط."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن الأطفال وتحت 25°م.",
            "يحفظ في العبوة الأصلية للحماية من الرطوبة والضوء.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Metoprolol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/707"
            },
            {
              "text": "sundhed.dk: علاج ارتفاع ضغط الدم",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/hoejt-blodtryk-hypertension/forhoejet-blodtryk-behandling/"
            },
            {
              "text": "sundhed.dk: قصور القلب",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/oevrige-tilstande/hjertesvigt/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "morfin_injektion",
      "title": "Morfiin (irbad): daaweynta xanuunka daran",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"syringeBody\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"syringeBlue\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#93c5fd\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#2563eb\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-35 32 32)\">\r\n              <rect x=\"18\" y=\"25\" width=\"24\" height=\"12\" rx=\"3\" fill=\"url(#syringeBody)\" stroke=\"#64748b\" stroke-width=\"1.5\"></rect>\r\n              <rect x=\"15\" y=\"27.5\" width=\"5\" height=\"7\" rx=\"1.4\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"1.2\"></rect>\r\n              <rect x=\"42\" y=\"27\" width=\"7\" height=\"8\" rx=\"2\" fill=\"url(#syringeBlue)\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"49\" y1=\"31\" x2=\"57\" y2=\"31\" stroke=\"#64748b\" stroke-width=\"1.4\"></line>\r\n              <line x1=\"57\" y1=\"31\" x2=\"61\" y2=\"31\" stroke=\"#64748b\" stroke-width=\"1\"></line>\r\n              <line x1=\"60.5\" y1=\"31\" x2=\"63\" y2=\"29.5\" stroke=\"#64748b\" stroke-width=\"1\"></line>\r\n              <line x1=\"60.5\" y1=\"31\" x2=\"63\" y2=\"32.5\" stroke=\"#64748b\" stroke-width=\"1\"></line>\r\n              <line x1=\"25\" y1=\"27\" x2=\"25\" y2=\"35\" stroke=\"#94a3b8\" stroke-width=\"1\"></line>\r\n              <line x1=\"30\" y1=\"27\" x2=\"30\" y2=\"35\" stroke=\"#94a3b8\" stroke-width=\"1\"></line>\r\n              <line x1=\"35\" y1=\"27\" x2=\"35\" y2=\"35\" stroke=\"#94a3b8\" stroke-width=\"1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Morfin.mp3",
        "ar": "audio/Morfin_injektion-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "injection", "text": "Gives af sundhedspersonale" },
          { "type": "frequency", "text": "Individuel dosis" },
          { "type": "warn", "text": "Følg planen nøje" }
        ],
        "en": [
          { "type": "injection", "text": "Given by healthcare staff" },
          { "type": "frequency", "text": "Individual dose" },
          { "type": "warn", "text": "Follow the plan closely" }
        ],
        "so": [
          { "type": "injection", "text": "Waxaa bixiya shaqaale caafimaad" },
          { "type": "frequency", "text": "Qiyaas shakhsi ah" },
          { "type": "warn", "text": "Si taxaddar leh u raac qorshaha" }
        ],
        "ar": [
          { "type": "injection", "text": "يُعطى بواسطة طاقم طبي" },
          { "type": "frequency", "text": "تختلف من شخص لآخر" },
          { "type": "warn", "text": "اتبع الخطة العلاجية بدقة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💉",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Morfiin: daaweynta xanuunka daran",
          "hdrTitle": "Morfiin: daaweynta xanuunka daran",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Morfiin: daaweynta xanuunka daran",
          "drugForm": "Duritaan / cirbad",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Morfiin waa daawo xanuun-joojiye aad u xooggan oo ka tirsan kooxda opioid-ka. Waxaa loo isticmaalaa xanuun daran marka dawooyin kale aysan ku filnayn. Duritaankiisa inta badan waxaa bixiya shaqaalaha caafimaadka ama waxaa loo isticmaalaa iyadoo la raacayo qorshe caafimaad oo si taxaddar leh loo dejiyey.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: morfiin waa daawo muhiim u noqon karta xanuun daran, laakiin waa daawo u baahan taxaddar. Waxay si fiican u dejin kartaa xanuunka, laakiin sidoo kale waxay keeni kartaa hurdo, calool-istaag iyo mararka qaarkood neefsasho gaabis ah haddii qiyaastu badato ama lagu daro dawooyin kale oo hurdo keena. Sidaas darteed waxa ugu muhiimsan waa in loo qaato sida lagu faray, lana ogaado calaamadaha digniinta.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Morfiin waxaa loo isticmaalaa xanuun daran marka xanuun-joojiye xooggan loo baahan yahay.",
            "Waxay ka tirsan tahay kooxda opioid-ka, waxayna yarayn kartaa sida jirku u dareemo xanuunka.",
            "Duritaanka badanaa waxaa la isticmaalaa marka xanuunku daran yahay ama marka daawo afka laga qaato aysan ku habboonayn."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta morfiin waa mid qof walba gaar u ah, waxayna ku xiran tahay xanuunka, da'da, miisaanka, shaqada kelyaha iyo beerka, iyo daawooyinka kale.",
            "Morfiin duritaan ahaan waxaa lagu siin karaa xidid, muruq ama maqaarka hoostiisa, sida uu dhakhtarku go'aamiyo.",
            "Raac qorshaha caafimaadka si sax ah, hana qaadan qiyaas dheeraad ah adigoon talo helin.",
            "Qofka waayeelka ah ama qofka qaba dhibaato neefsasho ama xanuun kelyaha ah wuxuu u baahan karaa taxaddar dheeraad ah."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara hurdo, dawakh, lalabo, matag iyo calool-istaag.",
            "Qaar waxay dareemi karaan cuncun ama jahawareer, gaar ahaan bilowga daawada ama marka qiyaasta la beddelo.",
            "Waxyeellada ugu halista badan waa neefsasho gaabis ah ama neefsasho daciif noqota."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyinka dejinta iyo hurdada, khamriga, iyo dawooyin kale oo lulmo keena waxay kordhin karaan khatarta hurdo badan iyo neefsasho gaabis ah.",
            "Daawooyin kale oo saameeya habdhiska neerfaha dhexe waxay sidoo kale kordhin karaan saameynta morfiin.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Wac 112 haddii neefsashadu aad u gaabiso, qofku aad u hurdo bato, bushimuhu buluug noqdaan, ama ay adkaato in la toosiyo.",
            "Morfiin waxay saameyn kartaa feejignaanta; ha wadin gaari hana isticmaalin mashiin haddii aad hurdo dareemayso ama aad wareersan tahay.",
            "Isticmaalka muddada dheer wuxuu keeni karaa la-qabsi, sidaas darteed joojinta daawadu waa in si qorsheysan loo sameeyaa haddii si joogto ah loo isticmaalay.",
            "Calool-istaagga opioid-ka waa wax caadi ah, mararka qaarkoodna wuxuu u baahan karaa daawo calool-furid ah.",
            "Ma uur baad leedahay, mise ilmo ayaad nuujisaa? Morfiin qaado oo keliya haddii dhakhtarku kuu oggolaado. Haddii ilmuhu aad u hurdo bato ama ay neeftu ku adkaato, wac 112."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Duritaannada daawada waxaa laga yaabaa in culimada qaarkood u arkaan si kala duwan, sidaas darteed la tasho imaamkaaga haddii aad rabto qiimeyn diini ah.",
            "Haddii xanuunku daran yahay ama daawadu caafimaad ahaan lagama maarmaan tahay, badbaadadu waa mudnaanta koowaad.",
            "La hadal dhakhtarkaaga ka hor Ramadaan haddii aad qorshaynayso soon."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Ka fogow khamriga inta aad isticmaalayso morfiin, sababtoo ah wuxuu kordhin karaa hurdo badan iyo neefsasho gaabis ah.",
            "Cab biyo ku filan, cunto leh fiber-na waxay kaa caawin kartaa calool-istaagga.",
            "Haddii lalabo timaado, mararka qaarkood cuntada yar-yar ama talada dhakhtarka ayaa caawin karta."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Haddii guriga lagu hayo, ku kaydi meel ammaan ah oo qufulan kana fog carruurta iyo dadka kale.",
            "Ku kaydi sida ku qoran tilmaamaha baakadka.",
            "Ha isticmaalin haddii taariikhdu dhacday ama ampoule-ku dhaawacmay.",
            "Wixii soo haray iyo qalabka la isticmaalay ku celi ama u tuur sida uu farmashiyaha ama deegaankaagu tilmaamo."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: Opioid-yada",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/narkotiske-stoffer/heroin-og-andre-opiater/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Morfin: behandling af stærke smerter",
          "hdrTitle": "Morfin: behandling af stærke smerter",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Morfin: behandling af stærke smerter",
          "drugForm": "Injektion",
          "badgeText": "Kort og let at læse",
          "introBox": "Morfin er et stærkt smertestillende lægemiddel i opioidgruppen. Det bruges ved stærke smerter, når anden smertestillende behandling ikke er tilstrækkelig. Som injektion gives det ofte af sundhedspersonale eller efter en nøje aftalt behandlingsplan.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Morfin kan være en meget vigtig hjælp ved stærke smerter, men det er også en medicin, som kræver respekt. Den kan lindre kraftige smerter, men kan samtidig give døsighed, forstoppelse og i alvorlige tilfælde langsom vejrtrækning. Derfor er det afgørende at bruge den korrekt og kende faresignalerne.",
          "useTitle": "Anvendelse",
          "useList": [
            "Morfin bruges til behandling af stærke smerter, hvor der er behov for et kraftigt smertestillende middel.",
            "Det tilhører gruppen af opioider og dæmper kroppens oplevelse af smerte.",
            "Injektion anvendes ofte ved akutte eller stærke smerter, eller når medicin gennem munden ikke er passende."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosen af morfin er individuel og afhænger blandt andet af smerternes styrke, alder, vægt, nyre- og leverfunktion samt anden medicin.",
            "Morfin som injektion kan gives i en blodåre, en muskel eller under huden efter lægens vurdering.",
            "Følg altid behandlingsplanen nøje, og tag ikke en ekstra dosis uden aftale.",
            "Ældre og personer med nedsat vejrtrækning eller nedsat nyrefunktion kan have behov for særlig forsigtighed."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være døsighed, svimmelhed, kvalme, opkastning og forstoppelse.",
            "Nogle kan også opleve kløe eller forvirring, især ved opstart eller dosisændring.",
            "Den vigtigste alvorlige bivirkning er langsom eller hæmmet vejrtrækning."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Benzodiazepiner, sovemedicin, alkohol og andre sløvende lægemidler kan øge risikoen for kraftig sløvhed og vejrtrækningsproblemer.",
            "Anden medicin, som påvirker centralnervesystemet, kan også forstærke virkningen af morfin.",
            "Fortæl altid lægen eller apoteket om al medicin, også håndkøbsmedicin og naturlægemidler."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Ring 112 ved meget langsom vejrtrækning, svær sløvhed, blå læber, eller hvis personen er svær at vække.",
            "Morfin kan påvirke reaktionsevnen. Kør ikke bil, og brug ikke maskiner, hvis du føler dig døsig eller omtåget.",
            "Ved længere tids brug kan kroppen vænne sig til behandlingen, så ophør bør planlægges og ikke ske brat, hvis medicinen har været brugt fast.",
            "Forstoppelse er almindelig ved opioidbehandling og kan kræve forebyggelse eller behandling.",
            "Er du gravid, eller ammer du? Så må du kun få morfin, hvis lægen har sagt ja. Bliver barnet meget søvnigt, eller trækker det vejret dårligt, så ring 112."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Der kan være forskellige religiøse vurderinger af injektioner under faste, så tal med en imam, hvis du ønsker vejledning om dette.",
            "Ved stærke smerter eller medicinsk nødvendighed er det vigtigt at prioritere sikker behandling.",
            "Tal med lægen før Ramadan, hvis du ønsker at faste under behandlingen."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Undgå alkohol under behandling med morfin, da det kan øge risikoen for sløvhed og vejrtrækningspåvirkning.",
            "Rigeligt med væske og fiberrig kost kan hjælpe mod forstoppelse.",
            "Ved kvalme kan små måltider nogle gange være lettere at klare."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Ved opbevaring i hjemmet skal morfin opbevares utilgængeligt for børn og andre, gerne aflåst.",
            "Opbevar det efter anvisningerne på pakningen.",
            "Brug ikke ampuller eller udstyr, hvis de er beskadigede eller har overskredet udløbsdatoen.",
            "Rester og brugt udstyr skal håndteres efter anvisning fra apotek eller lokale retningslinjer."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: Opioider",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/narkotiske-stoffer/heroin-og-andre-opiater/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Morphine: treatment of severe pain",
          "hdrTitle": "Morphine: treatment of severe pain",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Morphine: treatment of severe pain",
          "drugForm": "Injection",
          "badgeText": "Short and easy to read",
          "introBox": "Morphine is a strong pain medicine in the opioid group. It is used for severe pain when other pain relief is not enough. As an injection, it is often given by healthcare professionals or according to a carefully planned treatment schedule.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Morphine can be very important when pain is severe, but it is also a medicine that must be treated with respect. It can relieve severe pain, but it can also cause drowsiness, constipation, and in serious cases slow breathing. That is why correct use and knowing the warning signs are very important.",
          "useTitle": "Use",
          "useList": [
            "Morphine is used to treat severe pain when a strong pain medicine is needed.",
            "It belongs to the opioid group and reduces the body's experience of pain.",
            "Injection is often used for acute or severe pain, or when oral medicine is not suitable."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose of morphine is individual and depends on pain severity, age, weight, kidney and liver function, and other medicines.",
            "Morphine injection may be given into a vein, a muscle, or under the skin, depending on medical assessment.",
            "Always follow the treatment plan carefully and do not take extra doses without advice.",
            "Older adults and people with breathing problems or reduced kidney function may need extra caution."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include drowsiness, dizziness, nausea, vomiting, and constipation.",
            "Some people may also notice itching or confusion, especially when starting treatment or changing the dose.",
            "The most important serious side effect is slow or reduced breathing."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Benzodiazepines, sleeping tablets, alcohol, and other sedating medicines can increase the risk of severe drowsiness and breathing problems.",
            "Other medicines that affect the central nervous system may also increase the effects of morphine.",
            "Tell your doctor or pharmacist about all medicines you use, including over-the-counter products."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Call 112 if breathing becomes very slow, the person is very drowsy, their lips turn blue, or they are hard to wake.",
            "Morphine can affect alertness. Do not drive or use machines if you feel sleepy or impaired.",
            "With long-term use, the body may become used to treatment, so stopping should be planned and not done suddenly if the medicine has been used regularly.",
            "Constipation is common with opioid treatment and may need prevention or treatment.",
            "Are you pregnant or breastfeeding? Then you may only have morphine if your doctor has said yes. If the baby becomes very sleepy or has trouble breathing, call 112."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Religious views on injections during fasting may differ, so speak with an imam if you want faith-based guidance.",
            "When pain is severe or treatment is medically necessary, safe treatment should come first.",
            "Talk with your doctor before Ramadan if you plan to fast during treatment."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Avoid alcohol while using morphine because it can increase drowsiness and the risk of breathing problems.",
            "Plenty of fluids and fibre may help with constipation.",
            "If nausea occurs, smaller meals may sometimes be easier."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "If stored at home, keep morphine out of reach of children and others, preferably locked away.",
            "Store it according to the package instructions.",
            "Do not use ampoules or equipment that are damaged or expired.",
            "Dispose of leftovers and used equipment according to pharmacy or local guidance."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphine",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: Opioids",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/narkotiske-stoffer/heroin-og-andre-opiater/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "المورفين: علاج الألم الشديد",
          "hdrTitle": "المورفين: علاج الألم الشديد",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "المورفين: علاج الألم الشديد",
          "drugForm": "حقن",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "المورفين دواء قوي لتسكين الألم من مجموعة الأفيونات. يستخدم لعلاج الألم الشديد عندما لا تكفي المسكنات الأخرى. وعندما يعطى على شكل حقن، فإنه يكون غالبا بواسطة الطاقم الصحي أو وفق خطة علاجية دقيقة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: قد يكون المورفين مهما جدا عند وجود ألم شديد، لكنه أيضا دواء يحتاج إلى حذر. فهو قد يخفف الألم بشكل واضح، لكنه قد يسبب النعاس والإمساك، وفي الحالات الخطيرة قد يبطئ التنفس. لذلك فإن الاستخدام الصحيح ومعرفة علامات الخطر أمران أساسيان.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم المورفين لعلاج الألم الشديد عندما تكون هناك حاجة إلى مسكن قوي.",
            "ينتمي إلى مجموعة الأفيونات ويخفف إحساس الجسم بالألم.",
            "يستخدم الحقن غالبا في حالات الألم الحاد أو الشديد، أو عندما لا تكون الأدوية الفموية مناسبة."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "جرعة المورفين تختلف من شخص لآخر بحسب شدة الألم والعمر والوزن ووظائف الكلى والكبد والأدوية الأخرى.",
            "يمكن إعطاء حقن المورفين في الوريد أو العضلة أو تحت الجلد حسب التقييم الطبي.",
            "اتبع الخطة العلاجية بدقة، ولا تأخذ جرعة إضافية دون استشارة.",
            "قد يحتاج كبار السن أو من لديهم مشاكل في التنفس أو ضعف في وظائف الكلى إلى حذر إضافي."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: النعاس، والدوخة، والغثيان، والقيء، والإمساك.",
            "قد يشعر بعض الأشخاص أيضا بالحكة أو التشوش، خاصة عند بدء العلاج أو تغيير الجرعة.",
            "أهم أثر جانبي خطير هو بطء التنفس أو ضعف التنفس."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "البنزوديازيبينات، وأدوية النوم، والكحول، وغيرها من الأدوية المهدئة قد تزيد خطر النعاس الشديد ومشاكل التنفس.",
            "الأدوية الأخرى التي تؤثر في الجهاز العصبي المركزي قد تزيد أيضا من تأثير المورفين.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، بما في ذلك الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "اتصل بالرقم 112 إذا أصبح التنفس بطيئًا جدًا، أو كان الشخص شديد النعاس، أو تحولت الشفاه إلى اللون الأزرق، أو أصبح من الصعب إيقاظه.",
            "قد يؤثر المورفين على الانتباه. لا تقد السيارة ولا تستخدم الآلات إذا شعرت بالنعاس أو بضعف التركيز.",
            "عند الاستعمال لفترة طويلة قد يعتاد الجسم على العلاج، لذلك يجب أن يكون الإيقاف منظما وليس مفاجئا إذا كان الاستخدام منتظما.",
            "الإمساك شائع مع الأفيونات وقد يحتاج إلى وقاية أو علاج.",
            "هل أنتِ حامل أو مرضعة؟ لا يجوز لكِ أخذ المورفين إلا إذا وافق الطبيب. وإذا أصبح الطفل شديد النعاس أو واجه صعوبة في التنفس، فاتصلي بالرقم 112."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "قد تختلف الآراء الدينية حول الحقن أثناء الصيام، لذلك يمكن سؤال الإمام إذا كنت ترغب في توجيه ديني.",
            "عندما يكون الألم شديدا أو يكون العلاج ضروريا طبيا، فإن السلامة والعلاج الصحيح لهما الأولوية.",
            "تحدث مع الطبيب قبل رمضان إذا كنت تخطط للصيام أثناء العلاج."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "تجنب الكحول أثناء استخدام المورفين لأنه قد يزيد النعاس وخطر تأثر التنفس.",
            "شرب السوائل وتناول الألياف قد يساعدان في تقليل الإمساك.",
            "إذا حدث غثيان، فقد تكون الوجبات الصغيرة أسهل في التحمل."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "إذا تم حفظ المورفين في المنزل، فيجب إبقاؤه بعيدا عن الأطفال والآخرين، ويفضل في مكان مغلق.",
            "يحفظ حسب التعليمات الموجودة على العبوة.",
            "لا يستخدم إذا كانت الأمبولات أو الأدوات تالفة أو منتهية الصلاحية.",
            "تخلص من البقايا والأدوات المستعملة حسب تعليمات الصيدلية أو التعليمات المحلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphine",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: المواد الأفيونية",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/narkotiske-stoffer/heroin-og-andre-opiater/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "morfin_tablet",
      "title": "Morfiin (kiniin): daaweynta xanuunka daran",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Morfin2.mp3",
        "ar": "audio/Morfin_tablet-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "Individuel dosis" },
          { "type": "warn", "text": "Følg behandlingsplanen nøje" },
          { "type": "warn", "text": "Depottabletter må ikke knuses" }
        ],
        "en": [
          { "type": "amount", "text": "Individual dose" },
          { "type": "warn", "text": "Follow the treatment plan closely" },
          { "type": "warn", "text": "Don't crush slow-release tablets" }
        ],
        "so": [
          { "type": "amount", "text": "Qiyaas shakhsi ah" },
          { "type": "warn", "text": "Si taxaddar leh u raac qorshaha daawaynta" },
          { "type": "warn", "text": "Ha burburin kiniinnada daawada si tartiib ah u sii daaya" }
        ],
        "ar": [
          { "type": "amount", "text": "تختلف من شخص لآخر" },
          { "type": "warn", "text": "اتبع الخطة العلاجية بدقة" },
          { "type": "warn", "text": "لا تسحق أقراص الإطلاق البطيء" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Morfiin: daaweynta xanuunka daran",
          "hdrTitle": "Morfiin: daaweynta xanuunka daran",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Morfiin: daaweynta xanuunka daran",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Morfiin waa daawo xanuun-joojiye xooggan oo ka tirsan kooxda opioid-ka. Waxaa loo isticmaalaa xanuun daran marka daawooyin kale aysan ku filnayn. Noocyo qaar waa kiniinno caadi ah, halka noocyo kalena ay yihiin kiniinno si tartiib ah u sii daaya daawada maalinta oo dhan.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: morfiin kiniin ahaan loo qaato ma aha xanuun-joojiye caadi ah. Waa daawo xooggan oo si fiican u yareyn karta xanuun daran, laakiin waxay sidoo kale keeni kartaa hurdo, calool-istaag iyo mararka qaarkood neefsasho gaabis ah. Haddii ay tahay kiniin si tartiib ah u sii daaya daawada, waa in la liqaa sida ay tahay, mana aha in la jebiyo, la burburiyo ama la ruugo. Waxa ugu muhiimsan waa in loo isticmaalo si sax ah oo taxaddar leh.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Morfiin waxaa loo isticmaalaa xanuun daran marka xanuun-joojiye xooggan loo baahan yahay.",
            "Waxay ka tirsan tahay kooxda opioid-ka, waxayna yarayn kartaa sida jirku u dareemo xanuunka.",
            "Kiniinka waxaa la isticmaalaa marka daawada afka laga qaadan karo oo ay ku habboon tahay bukaanka."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta morfiin waa mid qof walba gaar u ah, waxayna ku xiran tahay xanuunka, da'da, shaqada kelyaha iyo beerka, iyo daawooyinka kale.",
            "Raac qorshaha caafimaadka si sax ah, hana qaadan qiyaas dheeraad ah adigoon talo helin.",
            "Haddii uu yahay kiniin si tartiib ah u sii daaya daawada, ha jebin, ha burburin, hana ruugin.",
            "Haddii aad hilmaanto qiyaas, raac tilmaamaha laguu siiyey ee nooca daawadaada."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara hurdo, dawakh, lalabo, matag iyo calool-istaag.",
            "Qaar waxay dareemi karaan cuncun, af qallayl ama jahawareer, gaar ahaan bilowga daawada.",
            "Waxyeellada ugu halista badan waa neefsasho gaabis ah ama neefsasho daciif noqota."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyinka dejinta iyo hurdada, khamriga, iyo opioid-yo kale waxay kordhin karaan khatarta hurdo badan iyo neefsasho gaabis ah.",
            "Daawooyin kale oo saameeya habdhiska neerfaha dhexe waxay sidoo kale kordhin karaan saameynta morfiin.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn iyo daawooyinka dabiiciga ah."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha wadin gaari hana isticmaalin mashiin haddii aad hurdo dareemayso ama aad wareersan tahay.",
            "Isticmaalka muddada dheer wuxuu keeni karaa la-qabsi iyo ku-tiirsanaan, sidaas darteed ha joojin daawada si kedis ah haddii si joogto ah loo isticmaalay.",
            "Wac 112 haddii neefsashadu aad u gaabiso, qofku aad u hurdo bato, ama ay adkaato in la toosiyo.",
            "Khatarta waxyeelladu way sii badan kartaa haddii aad tahay qof waayeel ah ama aad qabto dhibaato sambab ama kelyo.",
            "Ma uur baad leedahay, mise ilmo ayaad nuujisaa? Morfiin qaado oo keliya haddii dhakhtarku kuu oggolaado. Haddii ilmuhu aad u hurdo bato ama ay neeftu ku adkaato, wac 112."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "La hadal dhakhtarkaaga ka hor Ramadaan haddii aad rabto qorshe ammaan ah oo xanuun-maareyn ah.",
            "Haddii aad qabto xanuun daran ama daawadu caafimaad ahaan lagama maarmaan tahay, badbaadadu waa mudnaanta koowaad."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Morfiin waxaa lagu qaadan karaa cunto la jirto ama la'aan, laakiin cunto yar ayaa mararka qaarkood yareyn karta lalabada.",
            "Ka fogow khamriga inta aad isticmaalayso morfiin.",
            "Cab biyo ku filan, cunto leh fiber-na waxay kaa caawin kartaa calool-istaagga."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku kaydi meel ammaan ah oo qufulan kana fog carruurta iyo dadka kale.",
            "Ha la wadaagin daawada qof kale, xataa haddii uu xanuun la mid ah qabo.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: Sidee loo daaweeyaa xanuunka?",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/kraeft/sygdomme/behandlingsmetoder/hvordan-behandler-man-smerter/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Morfin: behandling af stærke smerter",
          "hdrTitle": "Morfin: behandling af stærke smerter",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Morfin: behandling af stærke smerter",
          "drugForm": "Tablet til oral brug",
          "badgeText": "Kort og let at læse",
          "introBox": "Morfin er et stærkt smertestillende lægemiddel i opioidgruppen. Det bruges ved stærke smerter, når anden smertestillende behandling ikke er tilstrækkelig. Nogle typer er almindelige tabletter, mens andre er depottabletter, som frigiver medicinen langsomt over længere tid.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Morfin som tablet er ikke almindelig smertemedicin. Det er en stærk behandling, som kan være meget vigtig ved kraftige smerter, men den kræver også respekt. Den kan give døsighed, forstoppelse og i alvorlige tilfælde langsom vejrtrækning. Hvis det er en depottablet, skal den sluges hel og ikke knuses eller tygges. Korrekt brug er det vigtigste.",
          "useTitle": "Anvendelse",
          "useList": [
            "Morfin bruges til behandling af stærke smerter, hvor der er behov for et kraftigt smertestillende middel.",
            "Det tilhører gruppen af opioider og dæmper kroppens oplevelse af smerte.",
            "Tabletbehandling bruges, når medicin gennem munden er mulig og passer til behandlingen."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosen af morfin er individuel og afhænger blandt andet af smerternes styrke, alder, nyre- og leverfunktion samt anden medicin.",
            "Følg altid behandlingsplanen nøje, og tag ikke en ekstra dosis uden aftale.",
            "Hvis det er en depottablet eller anden formulering med langsom frigivelse, må den ikke deles, knuses eller tygges.",
            "Hvis du glemmer en dosis, skal du følge den vejledning, du har fået til netop din type morfin."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være døsighed, svimmelhed, kvalme, opkastning og forstoppelse.",
            "Nogle kan også opleve kløe, mundtørhed eller forvirring, især ved opstart.",
            "Den vigtigste alvorlige bivirkning er langsom eller hæmmet vejrtrækning."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Benzodiazepiner, sovemedicin, alkohol og andre opioider kan øge risikoen for kraftig sløvhed og vejrtrækningsproblemer.",
            "Anden medicin, som påvirker centralnervesystemet, kan også forstærke virkningen af morfin.",
            "Fortæl altid lægen eller apoteket om al medicin, også håndkøbsmedicin og naturmidler."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Kør ikke bil, og brug ikke maskiner, hvis du føler dig døsig eller omtåget.",
            "Ved længere tids brug kan kroppen vænne sig til behandlingen, og der kan opstå afhængighed, så ophør bør planlægges.",
            "Ring 112 ved meget langsom vejrtrækning, svær sløvhed, eller hvis personen er svær at vække.",
            "Risikoen for bivirkninger kan være større hos ældre og ved sygdom i lunger eller nyrer.",
            "Er du gravid, eller ammer du? Så må du kun få morfin, hvis lægen har sagt ja. Bliver barnet meget søvnigt, eller trækker det vejret dårligt, så ring 112."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tabletter gennem munden bryder fasten, hvis de tages i dagtimerne.",
            "Tal med lægen før Ramadan, hvis du ønsker en sikker plan for smertebehandling.",
            "Ved stærke smerter eller medicinsk nødvendighed er sikker behandling vigtigst."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Morfin kan tages med eller uden mad, men lidt mad kan nogle gange mindske kvalme.",
            "Undgå alkohol under behandling med morfin.",
            "Rigeligt med væske og fiberrig kost kan hjælpe mod forstoppelse."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar morfin sikkert og utilgængeligt for børn og andre, gerne aflåst.",
            "Del ikke medicinen med andre.",
            "Brug ikke medicinen efter udløbsdato eller hvis pakningen er beskadiget.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: Hvordan behandler man smerter?",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/kraeft/sygdomme/behandlingsmetoder/hvordan-behandler-man-smerter/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Morphine: treatment of severe pain",
          "hdrTitle": "Morphine: treatment of severe pain",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Morphine: treatment of severe pain",
          "drugForm": "Oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Morphine is a strong pain medicine in the opioid group. It is used for severe pain when other pain relief is not enough. Some types are standard tablets, while others are modified-release tablets that release the medicine slowly over time.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Morphine tablets are not ordinary pain medicine. They are a strong treatment that can be very important for severe pain, but they must be used with respect. They can cause drowsiness, constipation, and in serious cases slow breathing. If it is a modified-release tablet, it should be swallowed whole and not crushed or chewed. Correct use is the most important thing.",
          "useTitle": "Use",
          "useList": [
            "Morphine is used to treat severe pain when a strong pain medicine is needed.",
            "It belongs to the opioid group and reduces the body's experience of pain.",
            "Tablet treatment is used when medicine by mouth is possible and suitable."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose of morphine is individual and depends on pain severity, age, kidney and liver function, and other medicines.",
            "Always follow the treatment plan carefully and do not take extra doses without advice.",
            "If it is a modified-release or extended-release tablet, do not split, crush, or chew it.",
            "If you miss a dose, follow the instructions given for your exact morphine product."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include drowsiness, dizziness, nausea, vomiting, and constipation.",
            "Some people may also notice itching, dry mouth, or confusion, especially when starting treatment.",
            "The most important serious side effect is slow or reduced breathing."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Benzodiazepines, sleeping tablets, alcohol, and other opioids can increase the risk of severe drowsiness and breathing problems.",
            "Other medicines that affect the central nervous system may also increase the effects of morphine.",
            "Tell your doctor or pharmacist about all medicines you use, including over-the-counter and herbal products."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not drive or use machines if you feel sleepy or impaired.",
            "With long-term use, the body may become used to treatment and dependence can occur, so stopping should be planned.",
            "Call 112 if breathing becomes very slow, the person is very drowsy, or is hard to wake.",
            "The risk of side effects may be higher in older adults and in people with lung or kidney disease.",
            "Are you pregnant or breastfeeding? Then you may only have morphine if your doctor has said yes. If the baby becomes very sleepy or has trouble breathing, call 112."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast if taken during the daytime.",
            "Talk with your doctor before Ramadan if you want a safe pain treatment plan.",
            "When pain is severe or treatment is medically necessary, safe treatment should come first."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Morphine can be taken with or without food, but a small meal may sometimes reduce nausea.",
            "Avoid alcohol while using morphine.",
            "Plenty of fluids and fibre may help with constipation."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Store morphine safely and out of reach of children and others, preferably locked away.",
            "Do not share the medicine with anyone else.",
            "Do not use it after the expiry date or if the package is damaged.",
            "Return unused medicine to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphine",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: How are pain conditions treated?",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/kraeft/sygdomme/behandlingsmetoder/hvordan-behandler-man-smerter/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "المورفين: علاج الألم الشديد",
          "hdrTitle": "المورفين: علاج الألم الشديد",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "المورفين: علاج الألم الشديد",
          "drugForm": "أقراص فموية",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "المورفين دواء قوي لتسكين الألم من مجموعة الأفيونات. يستخدم لعلاج الألم الشديد عندما لا تكفي المسكنات الأخرى. بعض الأنواع تكون أقراصا عادية، وبعضها أقراص ممتدة المفعول تطلق الدواء ببطء على مدى أطول.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: أقراص المورفين ليست مسكنا عاديا. فهي علاج قوي قد يكون مهما جدا عند وجود ألم شديد، لكنه يحتاج أيضا إلى استعمال دقيق وحذر. قد يسبب النعاس والإمساك، وفي الحالات الخطيرة قد يبطئ التنفس. وإذا كان القرص ممتد المفعول، فيجب بلعه كاملا من دون سحق أو مضغ. الأهم هو الاستعمال الصحيح.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم المورفين لعلاج الألم الشديد عندما تكون هناك حاجة إلى مسكن قوي.",
            "ينتمي إلى مجموعة الأفيونات ويخفف إحساس الجسم بالألم.",
            "يستخدم على شكل أقراص عندما يكون العلاج عن طريق الفم مناسبا وممكنا."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "جرعة المورفين تختلف من شخص لآخر بحسب شدة الألم والعمر ووظائف الكلى والكبد والأدوية الأخرى.",
            "اتبع الخطة العلاجية بدقة، ولا تأخذ جرعة إضافية دون استشارة.",
            "إذا كان القرص ممتد المفعول فلا تقسمه ولا تسحقه ولا تمضغه.",
            "إذا نسيت جرعة، فاتبع التعليمات الخاصة بنوع المورفين الذي تستخدمه."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: النعاس، والدوخة، والغثيان، والقيء، والإمساك.",
            "قد يشعر بعض الأشخاص أيضا بالحكة أو جفاف الفم أو التشوش، خاصة عند بدء العلاج.",
            "أهم أثر جانبي خطير هو بطء التنفس أو ضعف التنفس."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "البنزوديازيبينات، وأدوية النوم، والكحول، والأفيونات الأخرى قد تزيد خطر النعاس الشديد ومشاكل التنفس.",
            "الأدوية الأخرى التي تؤثر في الجهاز العصبي المركزي قد تزيد أيضا من تأثير المورفين.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، بما في ذلك الأدوية العشبية والتي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا تقد السيارة ولا تستخدم الآلات إذا شعرت بالنعاس أو بضعف التركيز.",
            "عند الاستعمال لفترة طويلة قد يحدث اعتماد على الدواء، لذلك يجب أن يكون الإيقاف منظما.",
            "اتصل بالرقم 112 إذا أصبح التنفس بطيئًا جدًا، أو كان الشخص شديد النعاس، أو أصبح من الصعب إيقاظه.",
            "قد يكون خطر الآثار الجانبية أعلى عند كبار السن أو لدى مرضى الرئة أو الكلى.",
            "هل أنتِ حامل أو مرضعة؟ لا يجوز لكِ أخذ المورفين إلا إذا وافق الطبيب. وإذا أصبح الطفل شديد النعاس أو واجه صعوبة في التنفس، فاتصلي بالرقم 112."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "تحدث مع الطبيب قبل رمضان إذا كنت تريد خطة آمنة لعلاج الألم.",
            "عندما يكون الألم شديدا أو يكون العلاج ضروريا طبيا، فإن السلامة والعلاج الصحيح لهما الأولوية."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناول المورفين مع الطعام أو بدونه، لكن وجبة خفيفة قد تقلل الغثيان أحيانا.",
            "تجنب الكحول أثناء استخدام المورفين.",
            "شرب السوائل وتناول الألياف قد يساعدان في تقليل الإمساك."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يجب حفظ المورفين في مكان آمن وبعيدا عن الأطفال والآخرين، ويفضل أن يكون مغلقا.",
            "لا تشارك الدواء مع أي شخص آخر.",
            "لا تستخدمه بعد تاريخ الانتهاء أو إذا كانت العبوة تالفة.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Morphine",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/722"
            },
            {
              "text": "sundhed.dk: كيف تعالج الآلام؟",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/kraeft/sygdomme/behandlingsmetoder/hvordan-behandler-man-smerter/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "naproxen",
      "title": "Naproxen: daaweynta xanuunka iyo bararka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Naproxen.mp3",
        "ar": "audio/Naproxen-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "250–500 mg" },
          { "type": "frequency", "text": "1–2 gange dagligt" },
          { "type": "warn", "text": "Ikke dobbeltdosis" }
        ],
        "en": [
          { "type": "amount", "text": "250–500 mg" },
          { "type": "frequency", "text": "1–2 times daily" },
          { "type": "warn", "text": "Don't double the dose" }
        ],
        "so": [
          { "type": "amount", "text": "250–500 mg" },
          { "type": "frequency", "text": "1-2 jeer maalintii" },
          { "type": "warn", "text": "Ha qaadan laba qiyaas" }
        ],
        "ar": [
          { "type": "amount", "text": "250–500 ملغ" },
          { "type": "frequency", "text": "1–2 مرة يوميًا" },
          { "type": "warn", "text": "لا تضاعف الجرعة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Naproxen: daaweynta xanuunka iyo bararka",
          "hdrTitle": "Naproxen: daaweynta xanuunka iyo bararka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Naproxen: daaweynta xanuunka iyo bararka",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Naproxen waa daawo ka tirsan kooxda NSAID. Waxay yareysaa xanuunka, bararka iyo mararka qaarkood qandhada. Waxaa loo isticmaalaa xaalado badan sida xanuunka murqaha, kala-goysyada, dhabarka iyo xanuunka caadada.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: naproxen waxay si fiican u dejin kartaa xanuunka iyo bararka, laakiin waa daawo u baahan in caloosha, kelyaha iyo xaaladaha kale lagu xisaabtamo. Talo aan mar walba bixiyo waa in lagu qaato cunto ama caano, isla markaana aan lala isku darin xanuun-joojiyeyaasha kale ee NSAID ah adigoon talo helin. Haddii saxaradaadu madow noqoto ama calool-xanuun daran yimaado, waa calaamad u baahan in si degdeg ah loo qiimeeyo.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Naproxen waxaa loo isticmaalaa xanuunka iyo bararka, gaar ahaan marka bararku qayb ka yahay dhibaatada.",
            "Waxay ka tirsan tahay kooxda NSAID, waxayna yareysaa xanuunka isla markaana dejisaa bararka.",
            "Waxaa loo isticmaali karaa xanuunka kala-goysyada, murqaha, dhabarka, xanuunka caadada iyo xaalado kale oo xanuun leh."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta naproxen waxay ku xiran tahay sababta daawada loo qaadanayo, da'da iyo caafimaadka guud.",
            "Raac qorshaha dhakhtarkaaga ama tilmaamaha baakadka haddii laguu sheegay in aad si gaar ah u isticmaasho.",
            "Dad badan oo waaweyn waxay isticmaalaan 250–500 mg hal ama laba jeer maalintii, laakiin tani way kala duwanaan kartaa.",
            "Ha qaadan laba qiyaas isku mar haddii aad hilmaanto mid, hana qaadan wax ka badan intii laguu sheegay."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara calool-xanuun, laab-jeex, lalabo, madax-xanuun ama dawakh.",
            "Dhibaatooyinka daran ee dhifka ah waxaa ka mid noqon kara boogo caloosha ah ama dhiig-bax caloosha ah.",
            "Isticmaalka muddada dheer ama qiyaaso sare waxay kordhin karaan khatarta dhibaatooyinka wadnaha, kelyaha ama beerka qaarkood."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ha isku darin naproxen iyo daawooyin kale oo NSAID ah sida ibuprofen ama diclofenac adigoon talo ka helin dhakhtarkaaga.",
            "Ka taxaddar haddii aad qaadato daawooyinka dhiig-khafiifiya, daawooyinka steroid-ka ah, daawooyinka dhiig-karka qaarkood ama daawooyinka saameeya kelyaha.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha qaadan naproxen haddii aad qabto boog caloosha ah, haddii aad hore u lahayd boog caloosha ah oo dhiig baxday, ama haddii aad qabto wadne-daciifnimo daran. Sidoo kale ha qaadan haddii daawooyinka xanuunka sida ibuprofen ay hore kuugu keeneen xiiq, finan cuncun leh ama barar. Haddii aad qabto cudur wadnaha, kelyaha ama beerka ah, marka hore la hadal dhakhtarka.",
            "Jooji daawada oo raadi gargaar degdeg ah haddii aad aragto saxaro madow, dhiig ku jira mataggaaga, neef-qabatin, wejiga oo barara ama xanuun laab ah.",
            "Dadka waayeelka ah iyo dadka qaba xanuunno daba-dheeraada waxay halis dheeraad ah ugu jiraan waxyeellooyin.",
            "Ha isticmaalin muddo dheer adigoon helin la socod caafimaad haddii daawada si joogto ah loo qaadanayo.",
            "Ma uur baad leedahay, mise waxaad qorshaynaysaa inaad uur qaaddo? Ha qaadan naproxen haddii uusan dhakhtarku kuu oggolaan. Saddexda bilood ee uurka ugu dambeeya gebi ahaanba ha qaadan."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "Haddii loo baahdo, kala hadal dhakhtarkaaga in lagu qaato afurka ka dib ama suxuurta, iyadoo lagu salaynayo baahidaada.",
            "Haddii daawadu caafimaad ahaan lagama maarmaan tahay, badbaadadaadu waa mudnaanta koowaad."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Naproxen ku qaado cunto ama caano si caloosha loo dejiyo.",
            "Ka fogow cabbitaanka khamriga, maadaama uu kordhin karo khatarta calool-dhiig-baxa ama calool-xanuunka.",
            "Haddii aad dareento laab-jeex ama calool-xanuun, la hadal dhakhtarkaaga ama farmashiyaha."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay daawada meel ka fog carruurta oo ku jirta baakadka asalka ah.",
            "Badanaa waxaa lagu hayaa heerkulka qolka, iyadoo la raacayo tilmaamaha baakadka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Naproxen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/733"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Naproxen: behandling af smerter og betændelse",
          "hdrTitle": "Naproxen: behandling af smerter og betændelse",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Naproxen: behandling af smerter og betændelse",
          "drugForm": "Tablet til oral brug",
          "badgeText": "Kort og let at læse",
          "introBox": "Naproxen er et lægemiddel i NSAID-gruppen. Det dæmper smerter, betændelse og i nogle tilfælde feber. Det bruges blandt andet ved muskel- og ledsmerter, rygsmerter og menstruationssmerter.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Naproxen kan være en god hjælp ved smerter og betændelse, men det er ikke en helt let tablet. Man skal tænke på maven, nyrerne og den øvrige medicin. Mit vigtigste råd er ofte at tage den sammen med mad eller mælk og ikke kombinere den med andre NSAID-præparater uden aftale. Sort afføring eller kraftige mavesmerter skal altid tages alvorligt.",
          "useTitle": "Anvendelse",
          "useList": [
            "Naproxen bruges mod smerter og betændelse, især når inflammation er en del af problemet.",
            "Det tilhører gruppen af NSAID og virker både smertestillende og antiinflammatorisk.",
            "Det kan bruges ved blandt andet led- og muskelsmerter, rygsmerter, menstruationssmerter og andre smertetilstande."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosen afhænger af, hvorfor du får naproxen, samt alder og dit generelle helbred.",
            "Følg altid lægens plan eller anvisningen til netop dit præparat.",
            "Mange voksne bruger 250–500 mg én til to gange dagligt, men behovet kan variere.",
            "Tag ikke dobbeltdosis ved glemt dosis, og brug ikke mere end aftalt."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være mavesmerter, halsbrand, kvalme, hovedpine eller svimmelhed.",
            "Sjældnere men alvorlige bivirkninger kan være mavesår eller blødning i mave-tarm-kanalen.",
            "Høj dosis eller længere tids brug kan øge risikoen for visse hjerte-kar-, nyre- eller leverproblemer."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Naproxen bør ikke kombineres med andre NSAID-præparater som ibuprofen eller diclofenac uden lægens råd.",
            "Der skal udvises forsigtighed ved blodfortyndende medicin, binyrebarkhormon, visse blodtryksmidler og medicin, som påvirker nyrerne.",
            "Fortæl altid lægen eller apoteket om al den medicin, du tager, også håndkøbsmedicin."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Tag ikke naproxen, hvis du har mavesår, har haft et blødende mavesår før eller har svært hjertesvigt. Tag det heller ikke, hvis du har fået astma, nældefeber eller hævelse af smertestillende medicin som ibuprofen. Har du en hjertesygdom, dårlige nyrer eller dårlig lever, så tal med lægen først.",
            "Stop behandlingen og søg akut hjælp ved sort afføring, blodigt opkast, åndenød, hævelse i ansigtet eller brystsmerter.",
            "Ældre og personer med kroniske sygdomme kan have større risiko for bivirkninger.",
            "Langvarig brug bør ikke fortsætte uden medicinsk vurdering.",
            "Er du gravid, eller prøver du at blive det? Tag ikke naproxen, uden at lægen har sagt ja. De sidste 3 måneder må du slet ikke tage det."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tabletter gennem munden bryder fasten, hvis de tages i dagtimerne.",
            "Tal med lægen om, hvorvidt doser kan planlægges til efter iftar eller ved suhoor.",
            "Hvis medicinen er nødvendig af helbredsmæssige grunde, kommer sikker behandling først."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Tag naproxen sammen med mad eller mælk for at skåne maven.",
            "Undgå alkohol, da det kan øge risikoen for maveirritation og blødning.",
            "Ved udtalte mavesymptomer bør du kontakte læge eller apotek."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn og i original emballage.",
            "Opbevares normalt ved stuetemperatur efter pakningens anvisninger.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Naproxen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/733"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Naproxen: treatment of pain and inflammation",
          "hdrTitle": "Naproxen: treatment of pain and inflammation",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Naproxen: treatment of pain and inflammation",
          "drugForm": "Oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Naproxen is a medicine in the NSAID group. It reduces pain, inflammation, and sometimes fever. It is used for conditions such as muscle pain, joint pain, back pain, and menstrual pain.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Naproxen can help well with pain and inflammation, but it is not a completely harmless tablet. You need to think about the stomach, kidneys, and other medicines you use. My most common advice is to take it with food or milk and not combine it with other NSAID medicines unless you have been told to. Black stools or severe stomach pain should always be taken seriously.",
          "useTitle": "Use",
          "useList": [
            "Naproxen is used for pain and inflammation, especially when swelling or inflammation is part of the problem.",
            "It belongs to the NSAID group and works as both a pain reliever and an anti-inflammatory medicine.",
            "It may be used for joint pain, muscle pain, back pain, menstrual pain, and other painful conditions."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose depends on why you are using naproxen, as well as age and general health.",
            "Always follow your doctor's plan or the instructions for your exact product.",
            "Many adults use 250–500 mg one to two times daily, but individual needs may differ.",
            "Do not double a missed dose and do not use more than agreed."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include stomach pain, heartburn, nausea, headache, or dizziness.",
            "Less common but serious side effects may include stomach ulcers or bleeding in the stomach or intestines.",
            "Higher doses or longer use may increase the risk of certain heart, kidney, or liver problems."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Naproxen should not be combined with other NSAID medicines such as ibuprofen or diclofenac unless advised by a doctor.",
            "Caution is needed with blood thinners, steroid treatment, some blood pressure medicines, and medicines that affect the kidneys.",
            "Always tell your doctor or pharmacist about all medicines you use, including over-the-counter medicines."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not take naproxen if you have a stomach ulcer, have had a bleeding ulcer before, or have severe heart failure. Do not take it either if painkillers such as ibuprofen have given you asthma, hives or swelling. If you have heart disease, or kidney or liver problems, talk to your doctor first.",
            "Stop the medicine and get urgent help if you notice black stools, vomiting blood, shortness of breath, swelling of the face, or chest pain.",
            "Older adults and people with chronic illness may have a higher risk of side effects.",
            "Long-term use should not continue without medical review.",
            "Are you pregnant or trying to become pregnant? Do not take naproxen unless your doctor has said yes. In the last 3 months of pregnancy you must not take it at all."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast if taken during the daytime.",
            "Talk with your doctor about whether doses can be planned after iftar or at suhoor.",
            "If the medicine is medically necessary, safe treatment should come first."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Take naproxen with food or milk to protect the stomach.",
            "Avoid alcohol because it can increase the risk of stomach irritation and bleeding.",
            "If stomach symptoms become severe, contact your doctor or pharmacy."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and in the original package.",
            "Usually stored at room temperature according to the package instructions.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Naproxen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/733"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "نابروكسين: علاج الألم والالتهاب",
          "hdrTitle": "نابروكسين: علاج الألم والالتهاب",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "نابروكسين: علاج الألم والالتهاب",
          "drugForm": "أقراص فموية",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "نابروكسين دواء من مجموعة مضادات الالتهاب غير الستيرويدية. يخفف الألم والالتهاب، وأحيانا الحمى. يستخدم في حالات مثل آلام العضلات والمفاصل والظهر وآلام الدورة الشهرية.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: قد يساعد نابروكسين بشكل جيد في تخفيف الألم والالتهاب، لكنه ليس دواء بسيطا تماما. يجب الانتباه إلى المعدة والكلى والأدوية الأخرى. أكثر نصيحة أكررها هي تناوله مع الطعام أو الحليب، وعدم جمعه مع أدوية NSAID أخرى إلا إذا أوصى الطبيب بذلك. والبراز الأسود أو ألم المعدة الشديد علامتان يجب أخذهما بجدية.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم نابروكسين للألم والالتهاب، خاصة عندما يكون الالتهاب جزءا من المشكلة.",
            "ينتمي إلى مجموعة مضادات الالتهاب غير الستيرويدية، ويعمل كمسكن ومضاد للالتهاب في الوقت نفسه.",
            "يمكن استخدامه لآلام المفاصل والعضلات والظهر وآلام الدورة الشهرية وغيرها من حالات الألم."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "تعتمد الجرعة على سبب استخدام نابروكسين وعلى العمر والحالة الصحية العامة.",
            "اتبع دائما خطة الطبيب أو التعليمات الخاصة بالدواء الذي تستخدمه.",
            "يستخدم كثير من البالغين 250–500 ملغ مرة إلى مرتين يوميا، لكن الحاجة تختلف من شخص لآخر.",
            "لا تضاعف الجرعة المنسية ولا تستخدم كمية أكبر من المتفق عليها."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: ألم المعدة، والحرقة، والغثيان، والصداع، أو الدوخة.",
            "من الآثار الأقل شيوعا لكنها خطيرة: قرحة المعدة أو النزيف في المعدة أو الأمعاء.",
            "الجرعات العالية أو الاستعمال الطويل قد يزيدان خطر بعض مشاكل القلب أو الكلى أو الكبد."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "لا ينبغي الجمع بين نابروكسين وأدوية NSAID أخرى مثل إيبوبروفين أو ديكلوفيناك إلا بتوجيه طبي.",
            "يلزم الحذر مع مميعات الدم، والعلاج بالكورتيزون، وبعض أدوية الضغط، والأدوية التي تؤثر في الكلى.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها، بما في ذلك الأدوية التي تؤخذ دون وصفة."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا تتناول نابروكسين إذا كان لديك قرحة في المعدة، أو سبق أن أصبت بقرحة نازفة، أو كان لديك قصور شديد في القلب. ولا تتناوله أيضًا إذا سبق أن سببت لك المسكنات مثل الإيبوبروفين نوبة ربو أو شرى أو تورمًا. وإذا كان لديك مرض في القلب أو الكلى أو الكبد، فتحدث مع الطبيب أولًا.",
            "أوقف الدواء واطلب مساعدة عاجلة إذا لاحظت برازا أسود أو تقيؤ دم أو ضيق نفس أو تورم الوجه أو ألم الصدر.",
            "قد يكون خطر الآثار الجانبية أعلى لدى كبار السن ومن لديهم أمراض مزمنة.",
            "لا ينبغي الاستمرار في الاستعمال الطويل من دون متابعة طبية.",
            "هل أنتِ حامل أو تحاولين الحمل؟ لا تتناولي نابروكسين إلا إذا وافق الطبيب. وفي الأشهر الثلاثة الأخيرة من الحمل يُمنع تناوله تمامًا."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "تحدث مع الطبيب حول إمكانية تنظيم الجرعات بعد الإفطار أو وقت السحور.",
            "إذا كان الدواء ضروريا طبيا، فإن العلاج الآمن له الأولوية."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "تناول نابروكسين مع الطعام أو الحليب لحماية المعدة.",
            "تجنب الكحول لأنه قد يزيد خطر تهيج المعدة والنزيف.",
            "إذا أصبحت أعراض المعدة شديدة، فاتصل بالطبيب أو الصيدلية."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال وفي العبوة الأصلية.",
            "يحفظ عادة في درجة حرارة الغرفة حسب تعليمات العبوة.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Naproxen",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/733"
            },
            {
              "text": "sundhed.dk: NSAID",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/nsaid/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "pantoprazol",
      "title": "Pantoprazol: aashitada caloosha iyo laab-jeexa",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Pantoprazol.mp3",
        "ar": "audio/Pantoprazol-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "Ofte 1 gang dagligt" },
          { "type": "morning", "text": "Bedst 30–60 minutter før et måltid" },
          { "type": "warn", "text": "Må ikke tygges/deles" }
        ],
        "en": [
          { "type": "frequency", "text": "Often once daily" },
          { "type": "morning", "text": "Best 30–60 minutes before a meal" },
          { "type": "warn", "text": "Don't chew or split" }
        ],
        "so": [
          { "type": "frequency", "text": "Badanaa hal jeer maalintii" },
          { "type": "morning", "text": "Waxaa fiican in cuntada/quraacda ka hor la qaato, 30–60 daqiiqo ka hor" },
          { "type": "warn", "text": "Ha ruugin ama kala-goyn" }
        ],
        "ar": [
          { "type": "frequency", "text": "غالبًا مرة واحدة يوميًا" },
          { "type": "morning", "text": "يفضل قبل الوجبة بـ30–60 دقيقة" },
          { "type": "warn", "text": "لا تمضغ أو تقسم القرص" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Pantoprazol: aashitada caloosha iyo laab-jeexa",
          "hdrTitle": "Pantoprazol: aashitada caloosha iyo laab-jeexa",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Pantoprazol: aashitada caloosha iyo laab-jeexa",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Pantoprazol waa daawo yareysa aashitada caloosha. Waxaa loo isticmaalaa laab-jeex, dib-u-soo-noqoshada aashitada caloosha, boogo caloosha ah iyo xaalado kale oo la xiriira aashito badan. Kiniinka waa in la liqaa isagoo dhan.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: pantoprazol ma aha daawo xanuun-joojiye ah, balse waa daawo dejisa aashitada caloosha si hunguriga iyo calooshu uga nastaan. Talo aan mar walba bixiyo waa in kiniinka la liqo isagoo dhan oo aan la calalin ama la burburin, isla markaana badanaa la qaato ka hor cuntada. Haddii aad aragto saxaro madow, dhiig ku jira mataggaaga ama liqid kugu adkaato, waa in si degdeg ah loo qiimeeyo.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Pantoprazol waxaa loo isticmaalaa in lagu yareeyo aashitada caloosha.",
            "Waxay caawin kartaa laab-jeexa, dib-u-soo-noqoshada aashitada caloosha, boogaha caloosha ama hunguriga, iyo xaalado kale oo la xiriira aashito badan.",
            "Mararka qaarkood waxaa lala isticmaalaa antibiyootiko si loogu daaweeyo Helicobacter pylori."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar maalintii, laakiin dadka qaarkood waxaa loo qoraa laba jeer maalintii.",
            "Kiniinka ku liq biyo adigoon jebin, calalin ama burburin.",
            "Pantoprazol waxay ugu fiican tahay marka la qaato 30 ilaa 60 daqiiqo ka hor cuntada, badanaa subaxdii.",
            "Haddii aad hilmaanto qiyaas, qaado marka aad xasuusato, laakiin ha qaadan laba qiyaas isku mar."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara madax-xanuun, lalabo, calool-xanuun, shuban ama calool-istaag.",
            "Qaar waxay dareemi karaan gaas ama calool-barar.",
            "Haddii finan daran ama dhibaatooyin joogto ah dhacaan, la xiriir dhakhtarkaaga."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Pantoprazol wuxuu beddeli karaa nuugista daawooyin qaarkood oo u baahan aashitada caloosha.",
            "U sheeg dhakhtarkaaga ama farmashiyaha haddii aad isticmaasho daawooyinka dhiigga khafiifiya ama daawooyin kale oo joogto ah.",
            "Haddii aad qaadato daawooyin badan, had iyo jeer sheeg dhammaantood si loo hubiyo inay is waafaqayaan."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Raadi talo caafimaad haddii aad leedahay dhiig ku jira mataggaaga, saxaro madow, liqid kugu adkaata, miisaan lumis aan la sharxi karin ama calool-xanuun daran oo joogto ah.",
            "Isticmaalka muddada dheer mararka qaarkood waa in dib loo qiimeeyaa, sababtoo ah magnesium ama vitamin B12 way hoos u dhici karaan dadka qaarkood.",
            "Ha joojin si kedis ah ka dib isticmaal dheer adigoon la tashan dhakhtarkaaga haddii daawada si joogto ah loo isticmaalay."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "Qaado 30 ilaa 60 daqiiqo ka hor intaadan suxuurta cunin. Haddii ay tahay inaad fiidkii qaadato, qaado marka aad afurto, kadibna sug 30 ilaa 60 daqiiqo ka hor intaadan cuntada weyn cunin.",
            "La hadal dhakhtarkaaga haddii aad rabto in waqtiga qiyaasta loo habeeyo soonka."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Pantoprazol waxay ugu fiican tahay marka la qaato 30 ilaa 60 daqiiqo ka hor cuntada.",
            "Ku qaado hal koob oo biyo ah.",
            "Ka fogow waxyaabaha ka sii dara calaamadaha, sida cuntooyinka ku dhibaya ama khamriga badan, haddii aad dareento inay caloosha ka sii xumeeyaan."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay daawada meel ka fog carruurta oo ku jirta baakadka asalka ah.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Pantoprazol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2167"
            },
            {
              "text": "sundhed.dk: Dib-u-soo-noqoshada aashitada caloosha iyo hunguriga",
              "href": "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/mave-tarm/tilstande-og-sygdomme/spiseroer/gastrooesofageal-reflukssygdom/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Pantoprazol: mavesyre og refluks",
          "hdrTitle": "Pantoprazol: mavesyre og refluks",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Pantoprazol: mavesyre og refluks",
          "drugForm": "Enterotablet / tablet til oral brug",
          "badgeText": "Kort og let at læse",
          "introBox": "Pantoprazol er en medicin, der nedsætter mavesyre. Den bruges ved refluks, halsbrand, mavesår og andre syrerelaterede problemer. Tabletformen er ofte en enterotablet, og derfor skal den sluges hel.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Pantoprazol er ikke en smertestillende tablet, men en medicin, der giver ro i maven og spiserøret ved at dæmpe syren. Mit vigtigste råd er ofte at tage tabletten hel og ikke tygge eller knuse den, og gerne tage den før et måltid. Sort afføring, blodigt opkast eller synkebesvær skal altid tages alvorligt.",
          "useTitle": "Anvendelse",
          "useList": [
            "Pantoprazol bruges til at nedsætte mavesyren.",
            "Det kan hjælpe ved refluks, halsbrand, mavesår og andre syrerelaterede tilstande.",
            "Nogle gange bruges det også sammen med antibiotika ved behandling af Helicobacter pylori."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Det tages ofte én gang dagligt, men nogle får det to gange dagligt efter lægens plan.",
            "Tabletten skal sluges hel med vand og må ikke tygges, deles eller knuses.",
            "Pantoprazol virker bedst, når du tager det 30-60 minutter før et måltid, ofte om morgenen.",
            "Hvis du glemmer en dosis, så tag den, når du husker det, men ikke som dobbeltdosis."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være hovedpine, kvalme, mavesmerter, diarré eller forstoppelse.",
            "Nogle kan få oppustethed eller luft i maven.",
            "Kontakt lægen ved kraftigt udslæt eller vedvarende gener."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Pantoprazol kan påvirke optagelsen af visse lægemidler, som kræver mavesyre for at blive optaget normalt.",
            "Fortæl lægen eller apoteket, hvis du bruger blodfortyndende medicin eller anden fast medicin.",
            "Hvis du får flere lægemidler samtidig, er det vigtigt at nævne dem alle."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Søg læge ved blod i opkast eller afføring, sort afføring, synkebesvær, uforklarligt vægttab eller stærke vedvarende mavesmerter.",
            "Ved langtidsbrug bør behandlingen indimellem vurderes, da nogle kan få lavt magnesium eller vitamin B12.",
            "Stop ikke pludseligt efter lang tids brug uden at tale med lægen først, hvis du har været i fast behandling."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tabletter taget gennem munden bryder fasten, hvis de tages i dagtimerne.",
            "Tag det 30-60 minutter, før du spiser suhoor. Skal du tage det om aftenen, så tag det, når du bryder fasten, og vent 30-60 minutter med det store måltid.",
            "Tal med lægen, hvis du ønsker hjælp til at tilpasse dosistidspunktet."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Pantoprazol virker bedst, når du tager det 30-60 minutter før et måltid.",
            "Tag det med et glas vand.",
            "Undgå store mængder alkohol eller andre ting, der tydeligt forværrer dine mavesymptomer."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn og i original emballage.",
            "Brug ikke medicinen efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Pantoprazol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2167"
            },
            {
              "text": "sundhed.dk: Gastroøsofageal reflukssygdom",
              "href": "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/mave-tarm/tilstande-og-sygdomme/spiseroer/gastrooesofageal-reflukssygdom/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Pantoprazole: stomach acid and reflux",
          "hdrTitle": "Pantoprazole: stomach acid and reflux",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Pantoprazole: stomach acid and reflux",
          "drugForm": "Gastro-resistant / oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Pantoprazole is a medicine that reduces stomach acid. It is used for reflux, heartburn, ulcers, and other acid-related problems. The tablet is often gastro-resistant, so it should be swallowed whole.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Pantoprazole is not a pain tablet. It is a medicine that calms the stomach and food pipe by reducing acid. My most common advice is to swallow the tablet whole and not crush or chew it, and often to take it before a meal. Black stools, vomiting blood, or trouble swallowing should always be taken seriously.",
          "useTitle": "Use",
          "useList": [
            "Pantoprazole is used to reduce stomach acid.",
            "It can help with reflux, heartburn, ulcers, and other acid-related conditions.",
            "Sometimes it is also used together with antibiotics for Helicobacter pylori treatment."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is often taken once daily, but some people are prescribed it twice daily.",
            "Swallow the tablet whole with water. Do not chew, split, or crush it.",
            "Pantoprazole works best when you take it 30 to 60 minutes before a meal, often in the morning.",
            "If you forget a dose, take it when you remember, but do not take a double dose."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include headache, nausea, stomach pain, diarrhoea, or constipation.",
            "Some people may get bloating or gas.",
            "Contact a doctor if you develop a severe rash or persistent problems."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Pantoprazole can affect the absorption of some medicines that need stomach acid.",
            "Tell your doctor or pharmacist if you use blood thinners or other regular medicines.",
            "If you take several medicines, it is important to mention all of them."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Seek medical advice if you vomit blood, pass black stools, have trouble swallowing, unexplained weight loss, or severe persistent stomach pain.",
            "Long-term treatment should sometimes be reviewed because some people can develop low magnesium or vitamin B12.",
            "Do not stop suddenly after long-term regular use without medical advice."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast if taken during the daytime.",
            "Take it 30 to 60 minutes before you eat suhoor. If you need to take it in the evening, take it when you break your fast, and wait 30 to 60 minutes before the main meal.",
            "Talk with your doctor if you want help adjusting the dose timing."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Pantoprazole works best when you take it 30 to 60 minutes before a meal.",
            "Take it with a glass of water.",
            "Avoid large amounts of alcohol or anything that clearly worsens your stomach symptoms."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and in the original packaging.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Pantoprazol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2167"
            },
            {
              "text": "sundhed.dk: Gastro-oesophageal reflux disease",
              "href": "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/mave-tarm/tilstande-og-sygdomme/spiseroer/gastrooesofageal-reflukssygdom/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "بانتوبرازول: حموضة المعدة والارتجاع",
          "hdrTitle": "بانتوبرازول: حموضة المعدة والارتجاع",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "بانتوبرازول: حموضة المعدة والارتجاع",
          "drugForm": "أقراص فموية / مغلفة معويا",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "بانتوبرازول دواء يقلل حمض المعدة. يستخدم لعلاج الارتجاع وحرقة المعدة والقرحة وغيرها من المشاكل المرتبطة بزيادة الحمض. وغالبا يكون القرص مغلفا معويا، لذلك يجب بلعه كاملا.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: بانتوبرازول ليس مسكنا للألم، بل دواء يهدئ المعدة والمريء عن طريق تقليل الحمض. أكثر نصيحة أكررها هي بلع القرص كاملا من دون سحق أو مضغ، وغالبا تناوله قبل الطعام. أما البراز الأسود أو تقيؤ الدم أو صعوبة البلع فهي علامات يجب أخذها بجدية.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم بانتوبرازول لتقليل حمض المعدة.",
            "يمكن أن يساعد في الارتجاع وحرقة المعدة والقرحة وغيرها من الحالات المرتبطة بزيادة الحمض.",
            "وأحيانا يستخدم مع المضادات الحيوية لعلاج Helicobacter pylori."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "غالبا يؤخذ مرة واحدة يوميا، وبعض المرضى يحتاجون إليه مرتين يوميا.",
            "يبلع القرص كاملا مع الماء، ولا يمضغ ولا يقسم ولا يسحق.",
            "يعمل بانتوبرازول بشكل أفضل عند تناوله قبل الطعام بـ 30 إلى 60 دقيقة، وغالبا في الصباح.",
            "إذا نسيت الجرعة، خذها عند التذكر لكن لا تضاعف الجرعة."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: الصداع، والغثيان، وألم المعدة، والإسهال، أو الإمساك.",
            "قد يحدث أيضا انتفاخ أو غازات.",
            "اتصل بالطبيب إذا ظهر طفح شديد أو استمرت المشاكل المزعجة."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "قد يؤثر بانتوبرازول على امتصاص بعض الأدوية التي تحتاج إلى حمض المعدة.",
            "أخبر الطبيب أو الصيدلي إذا كنت تستخدم مميعات الدم أو أدوية منتظمة أخرى.",
            "إذا كنت تتناول عدة أدوية، فمن المهم ذكرها كلها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "اطلب المشورة الطبية إذا تقيأت دما، أو لاحظت برازا أسود، أو وجدت صعوبة في البلع، أو نقص وزن غير مفسر، أو ألم معدة شديدا مستمرا.",
            "قد يحتاج العلاج الطويل إلى مراجعة لأن بعض المرضى قد يصابون بنقص المغنيسيوم أو فيتامين B12.",
            "لا توقف العلاج فجأة بعد الاستعمال المنتظم لفترة طويلة دون استشارة طبية."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "تناوله قبل أن تأكل وجبة السحور بـ 30 إلى 60 دقيقة. وإذا كان عليك تناوله مساء، فتناوله عندما تفطر، ثم انتظر 30 إلى 60 دقيقة قبل الوجبة الرئيسية.",
            "تحدث مع الطبيب إذا أردت مساعدة في تعديل وقت الجرعات."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يعمل بانتوبرازول بشكل أفضل عند تناوله قبل الطعام بـ 30 إلى 60 دقيقة.",
            "يؤخذ مع كوب من الماء.",
            "تجنب الكميات الكبيرة من الكحول أو أي شيء يزيد أعراض المعدة بوضوح."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال وفي العبوة الأصلية.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Pantoprazol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2167"
            },
            {
              "text": "sundhed.dk: مرض الارتجاع المعدي المريئي",
              "href": "https://www.sundhed.dk/sundhedsfaglig/laegehaandbogen/mave-tarm/tilstande-og-sygdomme/spiseroer/gastrooesofageal-reflukssygdom/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "paracetamol",
      "title": "Paracetamol: xanuunka iyo qandhada",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Paracetamol.mp3",
        "ar": "audio/Paracetamol-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "Almindelige tabletter, fra 12 år og mindst 50 kg: 500–1000 mg" },
          { "type": "frequency", "text": "Min. 4 timers mellemrum" },
          { "type": "warn", "text": "Maks. 4000 mg i døgnet" }
        ],
        "en": [
          { "type": "amount", "text": "Immediate-release tablets, age 12+ and at least 50 kg: 500–1000 mg" },
          { "type": "frequency", "text": "At least 4 hours apart" },
          { "type": "warn", "text": "Max 4000 mg per day" }
        ],
        "so": [
          { "type": "amount", "text": "Kiniinnada caadiga ah, ugu yaraan 12 sano iyo 50 kg: 500–1000 mg" },
          { "type": "frequency", "text": "Ugu yaraan 4 saacadood dhexdood" },
          { "type": "warn", "text": "Ugu badnaan 4000 mg maalintii" }
        ],
        "ar": [
          { "type": "amount", "text": "أقراص عادية، من عمر 12 سنة وبوزن 50 كغ على الأقل: 500–1000 ملغ" },
          { "type": "frequency", "text": "فاصل 4 ساعات على الأقل" },
          { "type": "warn", "text": "الحد الأقصى 4000 ملغ يوميًا" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Paracetamol: xanuunka iyo qandhada",
          "hdrTitle": "Paracetamol: xanuunka iyo qandhada",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Paracetamol: xanuunka iyo qandhada",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Paracetamol waa daawo loo isticmaalo xanuun fudud ilaa dhexdhexaad ah iyo qandho. Waxay ka caawin kartaa madax-xanuun, ilko-xanuun, murqo-xanuun iyo calaamadaha qandhada. Waa daawo si badan loo isticmaalo, laakiin qiyaasta saxda ahi aad bay muhiim u tahay.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: paracetamol waa daawo fiican oo ammaan badan marka si sax ah loo qaato, laakiin dhibaatadu badanaa waxay timaaddaa marka qofku qaato noocyo badan oo isla daawadaas leh isaga oo aan ogayn. Qaar ka mid ah daawooyinka hargabka iyo qandhada ayaa sidoo kale ku jiri kara paracetamol. Sidaas darteed waxa ugu muhiimsan waa inaan la dhaafin qiyaasta oo aan la isku darin daawooyin badan oo ay ku jirto isla maaddadaas.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Paracetamol waxaa loo isticmaalaa xanuun fudud ilaa dhexdhexaad ah iyo qandho.",
            "Waxay ka caawin kartaa madax-xanuun, ilko-xanuun, murqo-xanuun iyo calaamadaha qandhada ama hargabka.",
            "Waxay leedahay saameyn xanuun-joojin iyo qandho-dajin, laakiin si xoog leh uma yareyso bararka."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Waxaan halkan ka hadlaynaa kiniinnada caadiga ah ee aan daawada tartiib u sii dayn. Haddii aad jirto ugu yaraan 12 sano oo miisaankaagu yahay ugu yaraan 50 kg, qiyaasta caadiga ah waa 500–1000 mg halkii mar. Ugu yaraan 4 saacadood ha u dhexeeyaan qiyaasaha.",
            "Ha qaadan wax ka badan 4 qiyaasood ama wadar ka badan 4000 mg 24 saacadood gudahood. Haddii miisaankaagu ka yar yahay 50 kg ama aad qabto cudur beerka ah, weydii dhakhtarka ama farmashiistaha qiyaasta kugu habboon.",
            "Carruurta qiyaastoodu waxay ku xiran tahay miisaanka, sidaas darteed raac tilmaamaha baakadka ama talada dhakhtarkaaga ama farmashiyaha.",
            "Hubi in daawooyinka kale ee aad qaadanayso aysan sidoo kale ku jirin paracetamol."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Paracetamol badanaa si fiican ayaa loo qaataa marka qiyaasta saxda ah la raaco.",
            "Marar dhif ah waxaa dhici kara finan, cuncun ama xasaasiyad.",
            "Khatarta ugu weyn waa qiyaas badan, taas oo dhaawici karta beerka."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ka taxaddar daawooyin kale oo sidoo kale leh paracetamol, sida qaar ka mid ah daawooyinka hargabka ama qandhada.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad isticmaasho, gaar ahaan haddii aad si joogto ah u qaadato daawooyin kale.",
            "Haddii aad cabto khamri badan ama aad qabto xanuun beerka ah, waxaa jiri kara taxaddar dheeraad ah."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Ha dhaafin qiyaasta ku qoran baakadka ama laguu sheegay.",
            "Haddii qandho ama xanuun uusan ka roonaan 3–5 maalmood gudahood, la xiriir dhakhtarkaaga.",
            "Haddii aad si qalad ah u qaadato qiyaas aad u badan, raadi gargaar caafimaad degdeg ah xataa haddii aad weli dareemayso fiicnaan.",
            "Qof kasta oo qaba xanuun beerka ah ama leh arrimo halis gaar ah wuxuu u baahan karaa qiimeyn dheeraad ah."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Paracetamol kiniinku wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "Qiyaasta badanaa waxaa loo qorsheyn karaa fiidkii ama suxuurta, haddii loo baahdo.",
            "Haddii xanuun ama qandho jirto oo daawadu lagama maarmaan noqoto, badbaadadaadu waa mudnaanta koowaad."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Paracetamol waxaa la qaadan karaa cunto la'aan ama cunto la socota.",
            "Haddii aad calool-xanuun dareento, qaado cunto yar ka dib.",
            "Ka taxaddar khamriga badan, gaar ahaan haddii daawada si badan loo isticmaalo."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah si looga ilaaliyo iftiinka iyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Paracetamol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/812"
            },
            {
              "text": "sundhed.dk: Sunta Paracetamol",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/akutte-sygdomme/sygdomme/forgiftninger/paracetamolforgiftning/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Paracetamol: smerter og feber",
          "hdrTitle": "Paracetamol: smerter og feber",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Paracetamol: smerter og feber",
          "drugForm": "Tablet til oral brug",
          "badgeText": "Kort og let at læse",
          "introBox": "Paracetamol bruges mod lette til moderate smerter og feber. Det kan hjælpe ved hovedpine, tandpine, muskelsmerter og febertilstande. Det er en almindelig medicin, men korrekt dosering er meget vigtig.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Paracetamol er en god og ofte skånsom smertestillende medicin, når den bruges rigtigt. Problemet opstår tit, når man kommer til at tage flere produkter med paracetamol samtidig, for eksempel nogle forkølelsesmidler oveni almindelige tabletter. Derfor er mit vigtigste råd altid at holde øje med den samlede dosis og læse på pakningen.",
          "useTitle": "Anvendelse",
          "useList": [
            "Paracetamol bruges mod lette til moderate smerter og feber.",
            "Det kan hjælpe ved hovedpine, tandpine, muskelsmerter og symptomer ved forkølelse eller feber.",
            "Det virker smertestillende og febernedsættende, men kun svagt antiinflammatorisk."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Her taler vi om almindelige tabletter, der ikke er depottabletter. Er du fyldt 12 år og vejer mindst 50 kg, er den sædvanlige dosis 500–1000 mg ad gangen med mindst 4 timers mellemrum.",
            "Tag højst 4 doser og i alt højst 4000 mg på 24 timer. Vejer du under 50 kg, eller har du en leversygdom, så spørg lægen eller apoteket, hvilken dosis der passer til dig.",
            "Børn doseres efter vægt, så følg anvisning fra læge, apotek eller pakning.",
            "Kontrollér altid, om andre lægemidler, du tager, også indeholder paracetamol."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Paracetamol tåles som regel godt ved korrekt brug.",
            "Sjældent kan der komme udslæt, kløe eller allergiske reaktioner.",
            "Den vigtigste risiko er overdosering, som kan skade leveren alvorligt."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Vær opmærksom på andre produkter, der også indeholder paracetamol, f.eks. nogle forkølelses- og influenzamidler.",
            "Fortæl lægen eller apoteket om anden fast medicin, hvis du bruger paracetamol ofte eller i længere tid.",
            "Ved stort alkoholforbrug eller leversygdom kan der være behov for særlig forsigtighed."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Overskrid ikke den anbefalede dosis på pakningen eller fra lægen.",
            "Kontakt læge, hvis feber eller smerter ikke bedres inden for 3–5 dage.",
            "Ved mistanke om overdosis skal du søge akut hjælp, også selv om du endnu ikke føler dig syg.",
            "Personer med leversygdom eller særlige risikofaktorer kan have behov for individuel vurdering."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Paracetamol som tablet bryder fasten, hvis den tages i dagtimerne.",
            "Doser kan ofte planlægges til aften eller til suhoor.",
            "Hvis medicinen er nødvendig mod smerter eller feber, er sikker behandling vigtigst."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Paracetamol kan tages både med og uden mad.",
            "Hvis du får lette mavegener, kan du tage det sammen med lidt mad.",
            "Vær forsigtig med stort alkoholforbrug, især hvis du bruger paracetamol ofte."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn.",
            "Opbevar i original emballage for at beskytte mod lys og fugt.",
            "Brug ikke efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Paracetamol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/812"
            },
            {
              "text": "sundhed.dk: Paracetamolforgiftning",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/akutte-sygdomme/sygdomme/forgiftninger/paracetamolforgiftning/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Paracetamol: pain and fever",
          "hdrTitle": "Paracetamol: pain and fever",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Paracetamol: pain and fever",
          "drugForm": "Oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Paracetamol is used for mild to moderate pain and fever. It can help with headache, toothache, muscle pain, and fever symptoms. It is a common medicine, but correct dosing is very important.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Paracetamol is a good and usually gentle pain medicine when it is used correctly. The problem often happens when people accidentally take several products with paracetamol at the same time, such as cold medicines together with regular tablets. That is why my most important advice is always to check the total daily dose.",
          "useTitle": "Use",
          "useList": [
            "Paracetamol is used for mild to moderate pain and fever.",
            "It can help with headache, toothache, muscle pain, and symptoms from colds or fever.",
            "It relieves pain and lowers fever, but has only a weak anti-inflammatory effect."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "This advice is for immediate-release tablets. If you are at least 12 years old and weigh at least 50 kg, the usual dose is 500–1000 mg at a time, at least 4 hours apart.",
            "Do not take more than 4 doses or a total of 4000 mg in 24 hours. If you weigh less than 50 kg or have liver disease, ask your doctor or pharmacist which dose is right for you.",
            "Children are dosed by weight, so follow the advice from your doctor, pharmacy, or package instructions.",
            "Always check whether other medicines you use also contain paracetamol."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Paracetamol is usually well tolerated when used correctly.",
            "Rarely, rash, itching, or allergic reactions can occur.",
            "The most important risk is overdose, which can seriously damage the liver."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Be careful with other products that also contain paracetamol, such as some cold and flu medicines.",
            "Tell your doctor or pharmacist about other regular medicines if you use paracetamol often or for longer periods.",
            "Heavy alcohol use or liver disease may require extra caution."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "Do not exceed the recommended dose on the package or from your doctor.",
            "Contact a doctor if fever or pain does not improve within 3–5 days.",
            "If an overdose may have happened, seek urgent medical help even if you still feel well.",
            "People with liver disease or special risk factors may need individual assessment."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Paracetamol tablets break the fast if taken during the daytime.",
            "Doses can often be planned for the evening or at suhoor.",
            "If the medicine is necessary for pain or fever, safe treatment comes first."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Paracetamol can be taken with or without food.",
            "If it causes mild stomach upset, take it with a small amount of food.",
            "Be careful with heavy alcohol use, especially if you use paracetamol often."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging to protect from light and moisture.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Paracetamol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/812"
            },
            {
              "text": "sundhed.dk: Paracetamol poisoning",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/akutte-sygdomme/sygdomme/forgiftninger/paracetamolforgiftning/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "باراسيتامول: الألم والحمى",
          "hdrTitle": "باراسيتامول: الألم والحمى",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "باراسيتامول: الألم والحمى",
          "drugForm": "أقراص فموية",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "يستخدم الباراسيتامول للألم الخفيف إلى المتوسط والحمى. يمكن أن يساعد في الصداع وألم الأسنان وآلام العضلات وأعراض الحمى. وهو دواء شائع الاستخدام، لكن الجرعة الصحيحة مهمة جدا.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: الباراسيتامول دواء جيد وآمن غالبا عندما يستخدم بشكل صحيح. المشكلة تحدث كثيرا عندما يأخذ الشخص أكثر من منتج يحتوي على باراسيتامول من دون أن ينتبه، مثل أدوية الزكام مع الأقراص العادية. لذلك فإن أهم نصيحة هي الانتباه إلى مجموع الجرعة اليومية.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم الباراسيتامول للألم الخفيف إلى المتوسط والحمى.",
            "يمكن أن يساعد في الصداع وألم الأسنان وآلام العضلات وأعراض الزكام أو الحمى.",
            "له تأثير مسكن وخافض للحرارة، لكن تأثيره المضاد للالتهاب ضعيف."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "نتحدث هنا عن الأقراص العادية وليست ممتدة المفعول. إذا كان عمرك 12 سنة على الأقل ووزنك 50 كغ على الأقل، فالجرعة المعتادة هي 500–1000 ملغ في المرة الواحدة، بفاصل لا يقل عن 4 ساعات بين الجرعات.",
            "لا تتجاوز 4 جرعات أو ما مجموعه 4000 ملغ خلال 24 ساعة. إذا كان وزنك أقل من 50 كغ أو كنت مصابًا بمرض في الكبد، فاسأل الطبيب أو الصيدلي عن الجرعة المناسبة لك.",
            "الأطفال: الجرعة حسب الوزن، لذلك اتبع تعليمات الطبيب أو الصيدلية أو العبوة.",
            "تحقق دائما من أن الأدوية الأخرى التي تستخدمها لا تحتوي أيضا على باراسيتامول."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "عادة ما يكون الباراسيتامول جيد التحمل عند استخدامه بشكل صحيح.",
            "نادرا قد يحدث طفح جلدي أو حكة أو تفاعل تحسسي.",
            "أهم خطر هو الجرعة الزائدة التي قد تضر الكبد بشكل خطير."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "احذر من المنتجات الأخرى التي تحتوي أيضا على باراسيتامول، مثل بعض أدوية الزكام والإنفلونزا.",
            "أخبر الطبيب أو الصيدلي عن الأدوية المنتظمة الأخرى إذا كنت تستخدم الباراسيتامول كثيرا أو لفترة طويلة.",
            "قد يلزم حذر إضافي عند كثرة شرب الكحول أو وجود مرض في الكبد."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "لا تتجاوز الجرعة الموصى بها على العبوة أو من الطبيب.",
            "راجع الطبيب إذا لم يتحسن الألم أو الحمى خلال 3–5 أيام.",
            "إذا كان هناك احتمال لجرعة زائدة، فاطلب مساعدة طبية عاجلة حتى لو كنت تشعر بأنك بخير.",
            "قد يحتاج مرضى الكبد أو من لديهم عوامل خطورة خاصة إلى تقييم فردي."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "أقراص الباراسيتامول تفطر إذا أخذت نهارا.",
            "يمكن غالبا تنظيم الجرعات مساء أو في السحور.",
            "إذا كان الدواء ضروريا للألم أو الحمى، فإن العلاج الآمن له الأولوية."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناول الباراسيتامول مع الطعام أو بدونه.",
            "إذا سبب انزعاجا خفيفا للمعدة، فتناوله مع كمية قليلة من الطعام.",
            "يلزم الحذر مع كثرة شرب الكحول، خاصة عند استخدام الدواء بشكل متكرر."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية للحماية من الضوء والرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Paracetamol",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/812"
            },
            {
              "text": "sundhed.dk: التسمم بالباراسيتامول",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/akutte-sygdomme/sygdomme/forgiftninger/paracetamolforgiftning/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "quetiapin",
      "title": "Quetiapin: jahwareer maskaxeed (sikisofireeniya) iyo xanuunka laba-cirifoodka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Quetiapin.mp3",
        "ar": "audio/Quetiapin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "trending", "text": "Optrappes langsomt" },
          { "type": "food", "text": "Afhænger af tablettype" },
          { "type": "warn", "text": "Ret ikke selv dosis" }
        ],
        "en": [
          { "type": "trending", "text": "Increased slowly" },
          { "type": "food", "text": "Depends on tablet type" },
          { "type": "warn", "text": "Don't adjust the dose yourself" }
        ],
        "so": [
          { "type": "trending", "text": "Si tartiib ah ayaa loo kordhiyaa" },
          { "type": "food", "text": "Waxay ku xiran tahay nooca kiniinka" },
          { "type": "warn", "text": "Ha beddelin qiyaasta adigoon helin talo caafimaad" }
        ],
        "ar": [
          { "type": "trending", "text": "تُزاد ببطء" },
          { "type": "food", "text": "يعتمد على نوع القرص" },
          { "type": "warn", "text": "لا تغيّر الجرعة بنفسك" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Quetiapin: jahwareer maskaxeed (sikisofireeniya) iyo xanuunka laba-cirifoodka",
          "hdrTitle": "Quetiapin: jahwareer maskaxeed (sikisofireeniya) iyo xanuunka laba-cirifoodka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Quetiapin: jahwareer maskaxeed (sikisofireeniya) iyo xanuunka laba-cirifoodka",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Quetiapin waa daawo ka tirsan daawooyinka dejisa calaamadaha xanuunka dhimirka. Waxaa loo isticmaalaa xanuunka dhimirka sida sikisofireeniya (jahwareer maskaxeed) iyo xanuunka laba-cirifoodka. Waxay yareyn kartaa maqalka ama aragga wax aan jirin, shaki badan, fikir isku dhex yaacsan, ama isbeddello xooggan oo niyadda ah. Waxay ku timaaddaa kiniin caadi ah iyo nooc kiniin ah oo daawada si tartiib ah u sii daaya.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: quetiapin waxay ka caawin kartaa maskaxda inay degto, qofkuna uu si deggan u fikiro, hurdaduna mararka qaarkood way hagaagtaa. Laakiin bilowga daawada, dadka qaar waxay dareemaan hurdo badan ama dawakh. Haddii ay tahay nooca daawada si tartiib ah u sii daaya, waa in la liqaa iyadoo dhan, mana aha in la jebiyo ama la calaliyo. Waxa ugu muhiimsan waa in qiyaasta si tartiib ah loo raaco sida laguu qorsheeyey, oo aan daawada si kedis ah loo joojin.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Quetiapin waxaa loo isticmaalaa xanuunka dhimirka sida sikisofireeniya (jahwareer maskaxeed) iyo xanuunka laba-cirifoodka.",
            "Waxay ka caawin kartaa calaamado sida maqalka ama aragga wax aan jirin, shaki badan, fikir isku dhex yaacsan, iyo niyad aad u kacda ama aad u degta.",
            "Dhakhtarku mararka qaarkood wuxuu u qori karaa xaalado kale oo gaar ah marka uu arko inay ku habboon tahay."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta waxaa go'aamiya dhakhtarka, waxaana badanaa si tartiib ah loo kordhiyaa maalmaha hore.",
            "Kiniinnada caadiga ah waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Nooca daawada si tartiib ah u sii daaya badanaa waxaa lagu qaataa calool madhan, ugu yaraan hal saac ka hor cuntada, mana aha in la jebiyo ama la calaliyo. Waa in la liqaa iyadoo dhan.",
            "Ha beddelin qiyaasta adigoon helin talo caafimaad."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara hurdo badan, daal ama dawakh.",
            "Qaar waxay yeelan karaan rabitaan cunto oo kordha ama miisaan kordha.",
            "Calool-istaag, madax-xanuun ama af qallalan sidoo kale way dhici karaan."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Quetiapin wuxuu la falgali karaa daawooyin kale, gaar ahaan kuwa hurdada keena ama saameeya maskaxda.",
            "Ha isku darin quetiapin iyo antibiyootiga la yiraahdo clarithromycin ama erythromycin, daawooyinka fangaska qaarkood ama daawooyinka HIV-ga qaarkood. Waxay aad u kordhin karaan heerka quetiapin ee jirkaaga. Haddii mid ka mid ah daawooyinkaas laguu qoro, marka hore wac dhakhtarka ama farmashiyaha.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadato, xataa kuwa aan warqad dhakhtareed u baahnayn."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Daawadani waxay keeni kartaa hurdo iyo dawakh, sidaas darteed taxaddar marka aad gaari waddo ama mashiin isticmaasho.",
            "Qaar ka mid ah dadka waxay yeelan karaan sonkorta dhiigga oo kacda ama miisaan kordha, sidaas darteed mararka qaarkood kormeer ayaa loo baahan karaa.",
            "Ha joojin quetiapin si kedis ah adigoon la tashan dhakhtarkaaga.",
            "Haddii aad yeelato garaaca wadnaha oo aan caadi ahayn, suuxdin ama calaamado daran oo cusub, raadi talo caafimaad."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "Ka hor Ramadaan, la hadal dhakhtarkaaga si loo sameeyo qorshe ammaan ah oo ku saabsan waqtiga qiyaasta.",
            "Ha beddelin qiyaasta ama waqtiga qaadashada adiga oo aan helin talo caafimaad."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Kiniinnada caadiga ah waxaa la qaadan karaa adigoon cunto cunin ama adigoo cunto la qaadanaya.",
            "Nooca daawada si tartiib ah u sii daaya badanaa waxaa lagu qaataa calool madhan, ugu yaraan hal saac ka hor cuntada.",
            "Haddii daawadu kordhiso rabitaanka cuntada, cunto dheellitiran iyo dhaqdhaqaaq ayaa caawin kara xakamaynta miisaanka."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah sida lagu faray.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Quetiapin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3128"
            },
            {
              "text": "sundhed.dk: Daawooyinka dejisa calaamadaha xanuunka dhimirka",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/antipsykotisk-medicin/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Quetiapin: psykose og bipolar lidelse",
          "hdrTitle": "Quetiapin: psykose og bipolar lidelse",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Quetiapin: psykose og bipolar lidelse",
          "drugForm": "Tablet til oral brug / depottablet",
          "badgeText": "Kort og let at læse",
          "introBox": "Quetiapin er en medicin, der bruges ved nogle psykiske sygdomme som skizofreni og bipolar lidelse. Den kan hjælpe ved symptomer som hallucinationer, stærk mistænksomhed, tankeforstyrrelser eller store svingninger i humøret. Den findes som almindelige tabletter og som depottabletter.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Quetiapin kan hjælpe hjernen med at falde mere til ro, og nogle oplever også bedre søvn. Men især i starten kan man blive meget træt eller svimmel. Hvis det er en depottablet, skal den sluges hel og ikke knuses eller tygges. Det vigtigste er at følge optrapningen og ikke stoppe pludseligt uden aftale.",
          "useTitle": "Anvendelse",
          "useList": [
            "Quetiapin bruges til behandling af skizofreni og bipolar lidelse.",
            "Det kan hjælpe mod symptomer som hallucinationer, stærk mistænksomhed, tankeforstyrrelser og store humørudsving.",
            "Hos nogle bruges det også i andre sammenhænge efter lægens vurdering."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosis bestemmes af lægen og trappes ofte langsomt op i starten.",
            "Almindelige tabletter kan tages med eller uden mad.",
            "Depottabletter tages typisk uden mad, mindst 1 time før et måltid, og de må ikke tygges, knuses eller deles.",
            "Du må ikke selv ændre dosis uden aftale."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være søvnighed, træthed eller svimmelhed.",
            "Nogle får øget appetit eller vægtøgning.",
            "Forstoppelse, hovedpine eller mundtørhed kan også forekomme."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Quetiapin kan påvirkes af andre lægemidler, især medicin der også virker sløvende eller påvirker hjernen.",
            "Tag ikke quetiapin sammen med antibiotika, der hedder clarithromycin eller erythromycin, visse svampemidler eller visse hiv-midler. Så kan du få alt for meget quetiapin i kroppen. Har du fået en af dem, så ring til lægen eller apoteket først.",
            "Fortæl altid lægen eller apoteket om al medicin, du tager."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Medicinen kan gøre dig søvnig eller svimmel, så vær forsigtig med bilkørsel og maskiner.",
            "Hos nogle kan blodsukker og vægt stige, så der kan være behov for kontrol hos lægen.",
            "Stop ikke behandlingen pludseligt uden aftale med lægen.",
            "Ved hjertebanken, besvimelse eller andre alvorlige nye symptomer skal du søge lægehjælp."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tabletter gennem munden bryder fasten, hvis de tages i dagtimerne.",
            "Tal med lægen før Ramadan om en sikker plan for tidspunktet for dine doser.",
            "Ændr ikke selv dosis eller tidspunkt uden lægens råd."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Almindelige tabletter kan tages med eller uden mad.",
            "Depottabletter tages typisk på tom mave.",
            "Hvis du får øget appetit, kan sund kost og bevægelse hjælpe med at begrænse vægtøgning."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn.",
            "Opbevar i original emballage som angivet.",
            "Brug ikke efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Quetiapin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3128"
            },
            {
              "text": "sundhed.dk: Antipsykotisk medicin",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/antipsykotisk-medicin/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Quetiapine: psychosis and bipolar disorder",
          "hdrTitle": "Quetiapine: psychosis and bipolar disorder",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Quetiapine: psychosis and bipolar disorder",
          "drugForm": "Oral tablet / extended-release tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Quetiapine is a medicine used for some mental health conditions such as schizophrenia and bipolar disorder. It can help with symptoms like hallucinations, strong suspiciousness, disorganised thinking, or major mood changes. It comes as regular tablets and extended-release tablets.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Quetiapine can help the brain become calmer, and some people also sleep better. But especially at the beginning, it can make you very sleepy or dizzy. If it is an extended-release tablet, it should be swallowed whole and not crushed or chewed. The most important thing is to follow the dose increase plan and not stop suddenly without advice.",
          "useTitle": "Use",
          "useList": [
            "Quetiapine is used to treat schizophrenia and bipolar disorder.",
            "It can help with symptoms such as hallucinations, strong suspiciousness, disorganised thinking, and major mood changes.",
            "In some people, it is also used in other situations based on medical assessment."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose is decided by your doctor and is often increased gradually at the start.",
            "Regular tablets can be taken with or without food.",
            "Extended-release tablets are usually taken without food, at least 1 hour before a meal, and should not be chewed, crushed, or split.",
            "Do not change the dose on your own."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include sleepiness, tiredness, or dizziness.",
            "Some people may get increased appetite or weight gain.",
            "Constipation, headache, or dry mouth can also happen."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Quetiapine can interact with other medicines, especially medicines that also cause drowsiness or affect the brain.",
            "Do not take quetiapine together with the antibiotics clarithromycin or erythromycin, certain antifungal medicines or certain HIV medicines. They can leave far too much quetiapine in your body. If you have been given one of them, call your doctor or pharmacy first.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "This medicine can make you sleepy or dizzy, so be careful with driving and machinery.",
            "In some people, blood sugar and weight may increase, so medical follow-up may be needed.",
            "Do not stop treatment suddenly without speaking to your doctor.",
            "Seek medical advice if you get palpitations, fainting, or other serious new symptoms."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast if taken during the daytime.",
            "Talk to your doctor before Ramadan to make a safe plan for dose timing.",
            "Do not change the dose or timing on your own."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Regular tablets can be taken with or without food.",
            "Extended-release tablets are usually taken on an empty stomach.",
            "If your appetite increases, healthy eating and activity may help reduce weight gain."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging as instructed.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Quetiapin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3128"
            },
            {
              "text": "sundhed.dk: Antipsychotic medicine",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/antipsykotisk-medicin/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "كويتيابين: الذهان والاضطراب ثنائي القطب",
          "hdrTitle": "كويتيابين: الذهان والاضطراب ثنائي القطب",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "كويتيابين: الذهان والاضطراب ثنائي القطب",
          "drugForm": "أقراص فموية / أقراص ممتدة المفعول",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "كويتيابين دواء يستخدم لبعض الأمراض النفسية مثل الفصام والاضطراب ثنائي القطب. قد يساعد في أعراض مثل الهلاوس، والشك الشديد، واضطراب التفكير، أو التغيرات الكبيرة في المزاج. ويوجد على شكل أقراص عادية وأقراص ممتدة المفعول.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: قد يساعد كويتيابين الدماغ على الهدوء، وبعض الناس ينامون بشكل أفضل معه. لكن خاصة في بداية العلاج قد يسبب نعاسا شديدا أو دوخة. وإذا كان القرص ممتد المفعول، فيجب بلعه كاملا وعدم سحقه أو مضغه. الأهم هو اتباع خطة الجرعة وعدم التوقف المفاجئ دون استشارة.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم كويتيابين لعلاج الفصام والاضطراب ثنائي القطب.",
            "قد يساعد في أعراض مثل الهلاوس، والشك الشديد، واضطراب التفكير، والتغيرات الكبيرة في المزاج.",
            "وفي بعض الأشخاص قد يستخدم أيضا في حالات أخرى حسب التقييم الطبي."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يحدد الطبيب الجرعة، وغالبا تزداد تدريجيا في البداية.",
            "يمكن تناول الأقراص العادية مع الطعام أو بدونه.",
            "أما الأقراص ممتدة المفعول فعادة تؤخذ من دون طعام، قبل الطعام بساعة على الأقل، ويجب عدم مضغها أو سحقها أو تقسيمها.",
            "لا تغير الجرعة بنفسك."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: النعاس، والتعب، أو الدوخة.",
            "قد يحدث زيادة في الشهية أو الوزن عند بعض الأشخاص.",
            "كما قد يحدث إمساك أو صداع أو جفاف الفم."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "قد يتداخل كويتيابين مع أدوية أخرى، خصوصا الأدوية التي تسبب النعاس أو تؤثر على الدماغ.",
            "لا تتناول كويتيابين مع المضادين الحيويين كلاريثروميسين أو إريثروميسين، أو مع بعض أدوية الفطريات أو بعض أدوية فيروس HIV، لأن كمية كويتيابين في جسمك قد ترتفع كثيرًا. وإذا وُصف لك أحدها، فاتصل بالطبيب أو الصيدلية أولًا.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية التي تستخدمها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "قد يجعلك الدواء تشعر بالنعاس أو الدوخة، لذلك يجب الحذر عند القيادة أو استخدام الآلات.",
            "عند بعض الأشخاص قد يرتفع السكر أو الوزن، لذلك قد يلزم المتابعة الطبية.",
            "لا توقف العلاج فجأة دون استشارة الطبيب.",
            "اطلب المشورة الطبية إذا حدث خفقان أو إغماء أو أعراض جديدة شديدة."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "تحدث مع الطبيب قبل رمضان لوضع خطة آمنة لتوقيت الجرعات.",
            "لا تغير الجرعة أو وقت الاستعمال بنفسك."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناول الأقراص العادية مع الطعام أو بدونه.",
            "الأقراص ممتدة المفعول تؤخذ عادة على معدة فارغة.",
            "إذا زادت الشهية، فقد يساعد الطعام الصحي والنشاط البدني في تقليل زيادة الوزن."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية حسب التعليمات.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Quetiapin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3128"
            },
            {
              "text": "sundhed.dk: الأدوية المضادة للذهان",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/sundhedsoplysning/medicininformationer/laegemidler/antipsykotisk-medicin/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "sertralin",
      "title": "Sertralin: niyad-jab iyo welwel",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"tabletTop\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ffffff\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#dbeafe\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"tabletBottom\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#bfdbfe\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#60a5fa\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-20 32 32)\">\r\n              <rect x=\"14\" y=\"18\" width=\"36\" height=\"14\" rx=\"7\" fill=\"url(#tabletTop)\" stroke=\"#64748b\" stroke-width=\"1.4\"></rect>\r\n              <line x1=\"32\" y1=\"19.8\" x2=\"32\" y2=\"30.2\" stroke=\"#94a3b8\" stroke-width=\"1.2\"></line>\r\n              <rect x=\"18\" y=\"34\" width=\"28\" height=\"12\" rx=\"6\" fill=\"url(#tabletBottom)\" stroke=\"#2563eb\" stroke-width=\"1.2\"></rect>\r\n              <line x1=\"32\" y1=\"35.5\" x2=\"32\" y2=\"44.5\" stroke=\"#dbeafe\" stroke-width=\"1.1\"></line>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Sertralin.mp3",
        "ar": "audio/Sertralin-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "1 gang dagligt" },
          { "type": "frequency", "text": "Fuld effekt efter flere uger" },
          { "type": "warn", "text": "Stop ikke selv" }
        ],
        "en": [
          { "type": "amount", "text": "Once daily" },
          { "type": "frequency", "text": "Full effect after several weeks" },
          { "type": "warn", "text": "Don't stop on your own" }
        ],
        "so": [
          { "type": "amount", "text": "Hal jeer maalintii" },
          { "type": "frequency", "text": "Saameynta buuxda toddobaadyo ka dib" },
          { "type": "warn", "text": "Adigu keligaa ha joojin" }
        ],
        "ar": [
          { "type": "amount", "text": "مرة واحدة يوميًا" },
          { "type": "frequency", "text": "المفعول الكامل بعد عدة أسابيع" },
          { "type": "warn", "text": "لا تتوقف من تلقاء نفسك" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Sertralin: niyad-jab iyo welwel",
          "hdrTitle": "Sertralin: niyad-jab iyo welwel",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Sertralin: niyad-jab iyo welwel",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Sertralin waa daawo loo isticmaalo niyad-jabka iyo welwelka. Waxay ka shaqaysaa dheellitirka maaddooyinka maskaxda ee saameeya niyadda iyo welwelka. Daawadani ma shaqayso isla markiiba, waxaana badanaa loo baahan yahay dhowr toddobaad si saameynteedu si fiican u muuqato.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: sertralin ma aha daawo degdeg ku dejisa isla maalintaas, balse waa daawo si tartiib ah u hagaajisa niyadda iyo welwelka marka si joogto ah loo qaato. Bilowga waxaa dhici kara lalabbo, calool-kacsanaan ama hurdo isbeddel ah, laakiin dadka badankood calaamadahani way yaraadaan marka jirku la qabsado. Waxa ugu muhiimsan waa in daawada la qaato maalin kasta sida laguu faray, oo aan si kedis ah loo joojin.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Sertralin waxaa loo isticmaalaa niyad-jabka iyo noocyo ka mid ah welwelka.",
            "Waxay caawin kartaa hagaajinta niyadda, yareynta walbahaarka iyo welwelka.",
            "Dhakhtarku mararka qaarkood wuxuu u qori karaa xaalado kale oo la xiriira welwel ama cabsi xooggan."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Qiyaasta waxaa go'aamiya dhakhtarka, badanaana waxaa lagu bilaabaa qiyaas hoose oo si tartiib ah loo hagaajiyo haddii loo baahdo.",
            "Daawada badanaa waxaa la qaataa hal mar maalintii.",
            "Saameynta buuxda badanaa waxay qaadan kartaa dhowr toddobaad, sidaas darteed dulqaad ayaa muhiim ah.",
            "Ha beddelin qiyaasta, hana joojin daawada adigoon la tashan dhakhtarkaaga."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Waxyeellooyinka caadiga ah waxaa ka mid noqon kara lalabbo, madax-xanuun ama dawakh.",
            "Qaar ka mid ah dadka waxay la kulmi karaan hurdo la'aan ama hurdo badan.",
            "Qaar waxay yeelan karaan af qallalan, shuban ama rabitaanka cuntada oo is beddela."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Sertralin wuxuu la falgali karaa daawooyin kale, gaar ahaan qaar ka mid ah daawooyinka niyadda, xanuun-joojiyeyaasha qaarkood iyo daawooyinka dhiigga khafiifiya.",
            "Ha isku darin sertralin iyo daawooyinka loo yaqaan MAO inhibitors (nooc ka mid ah daawooyinka niyad-jabka ama cudurka Parkinson). Sidoo kale u sheeg dhakhtarka ama farmashiyaha haddii aad xanuun u qaadato tramadol ama aad dhanjaf u qaadato daawooyinka triptan.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad isticmaasho."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Bilowga daawada ama marka qiyaasta la beddelo, dadka qaarkood waxay dareemi karaan welwel kordha ama isbeddel niyadeed.",
            "Haddii aad yeelato fikirro isdil ama niyad-jab si xun u sii dara, isla markiiba la xiriir dhakhtarkaaga.",
            "Haddii aad yeelato qandho, gariir, murqo adag iyo jahawareer, waxay noqon kartaa xaalad halis ah oo la yiraahdo serotonin syndrome. Isla markiiba wac 112 ama dhakhtarka heeganka ah (lægevagten).",
            "Ha joojin sertralin si kedis ah, sababtoo ah calaamado ka dhalan kara joojinta daawada ayaa dhici kara.",
            "La xiriir dhakhtarkaaga haddii aad yeelato calaamado daran ama aan caadi ahayn."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Kiniinka afka laga qaato wuxuu jebinayaa soonka haddii la qaato maalintii.",
            "Badanaa waxaa la qaadan karaa fiidkii ama ka dib afurka haddii taasi kugu habboon tahay.",
            "Ka hor Ramadaan, kala hadal dhakhtarkaaga haddii waqtiga daawada loo baahan yahay in la habeeyo."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Sertralin waxaa la qaadan karaa cunto la jirto ama la'aan.",
            "Haddii ay kaa keento lalabbo ama calool-kacsanaan, qaado cuntada ka dib.",
            "Ku qaado biyo.",
            "Khamrigu wuxuu kordhin karaa dhibaatooyinka qaarkood, sidaas darteed taxaddar ayaa muhiim ah."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta.",
            "Ku hay baakadka asalka ah si looga ilaaliyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawada soo hartay ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Sertralin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2033"
            },
            {
              "text": "sundhed.dk: SSRI og antidepressiv medicin",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/laegemidler/ssri-antidepressivum/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Sertralin: depression og angst",
          "hdrTitle": "Sertralin: depression og angst",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Sertralin: depression og angst",
          "drugForm": "Tablet til oral brug",
          "badgeText": "Kort og let at læse",
          "introBox": "Sertralin er et antidepressivt lægemiddel, som bruges mod depression og angst. Det hører til gruppen SSRI og virker ved at påvirke serotoninsystemet i hjernen. Effekten kommer ikke med det samme, og der går ofte nogle uger, før den mærkes tydeligt.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: Sertralin er ikke en hurtigt beroligende tablet, men en behandling, som langsomt hjælper hjernen tilbage i bedre balance. I starten kan nogle få kvalme, uro eller ændret søvn, men det bliver ofte mildere efter noget tid. Det vigtigste er at tage den fast hver dag og ikke stoppe pludseligt uden aftale.",
          "useTitle": "Anvendelse",
          "useList": [
            "Sertralin bruges mod depression og forskellige former for angst.",
            "Det kan forbedre humøret og mindske uro, bekymring og indre spænding.",
            "Lægen kan også bruge det ved andre tilstande, hvor angst eller tvangsprægede symptomer spiller en rolle."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Dosis bestemmes af lægen, og man starter ofte lavt og justerer gradvist efter behov.",
            "Medicinen tages som regel én gang dagligt.",
            "Den fulde virkning kommer ofte først efter flere uger, så tålmodighed er vigtig.",
            "Du må ikke selv ændre dosis eller stoppe behandlingen uden aftale."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være kvalme, hovedpine eller svimmelhed.",
            "Nogle oplever søvnløshed eller søvnighed.",
            "Tør mund, diarré eller ændret appetit kan også forekomme."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Sertralin kan interagere med anden medicin, især visse antidepressiva, nogle smertestillende midler og blodfortyndende medicin.",
            "Tag ikke sertralin sammen med MAO-hæmmere (en type medicin mod depression eller Parkinson). Sig det også til lægen eller apoteket, hvis du får tramadol mod smerter eller triptaner mod migræne.",
            "Fortæl altid lægen eller apoteket om al medicin, du bruger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "I starten af behandlingen eller ved dosisændringer kan nogle føle mere uro eller få ændringer i humøret.",
            "Kontakt straks læge ved selvmordstanker eller hvis depressionen forværres.",
            "Får du feber, rysten og stive muskler, og bliver du forvirret? Det kan være serotoninsyndrom. Ring 112 eller til lægevagten med det samme.",
            "Stop ikke pludseligt med sertralin, da der kan komme gener ved ophør.",
            "Søg lægehjælp ved alvorlige eller usædvanlige symptomer."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tabletter gennem munden bryder fasten, hvis de tages i dagtimerne.",
            "Sertralin kan ofte tages om aftenen eller efter iftar, hvis det passer til behandlingsplanen.",
            "Tal med lægen før Ramadan, hvis tidspunktet skal ændres."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Sertralin kan tages med eller uden mad.",
            "Hvis du får kvalme eller mavegener, kan du tage den efter mad.",
            "Synkes med vand.",
            "Alkohol kan forværre nogle gener, så forsigtighed er vigtig."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar utilgængeligt for børn.",
            "Opbevar i original emballage for at beskytte mod fugt.",
            "Brug ikke efter udløbsdatoen.",
            "Aflever rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Sertralin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2033"
            },
            {
              "text": "sundhed.dk: SSRI, antidepressiv medicin",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/laegemidler/ssri-antidepressivum/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Sertraline: depression and anxiety",
          "hdrTitle": "Sertraline: depression and anxiety",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Sertraline: depression and anxiety",
          "drugForm": "Oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Sertraline is an antidepressant used for depression and anxiety. It belongs to the SSRI group and works by affecting the serotonin system in the brain. It does not work immediately, and it often takes a few weeks before the effect is clearly felt.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: Sertraline is not a fast-acting calming tablet. It is a treatment that slowly helps the brain return to better balance. At the beginning, some people may feel nausea, restlessness, or changed sleep, but this often becomes milder with time. The most important thing is to take it every day and not stop suddenly without advice.",
          "useTitle": "Use",
          "useList": [
            "Sertraline is used for depression and different types of anxiety.",
            "It can improve mood and reduce worry, inner tension, and nervousness.",
            "Doctors may also use it for other conditions where anxiety or obsessive symptoms are important."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "The dose is decided by your doctor. Treatment often starts low and is adjusted gradually if needed.",
            "It is usually taken once daily.",
            "The full effect often takes several weeks, so patience is important.",
            "Do not change the dose or stop treatment on your own."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include nausea, headache, or dizziness.",
            "Some people notice insomnia or sleepiness.",
            "Dry mouth, diarrhoea, or changes in appetite can also happen."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Sertraline can interact with other medicines, especially certain antidepressants, some painkillers, and blood thinners.",
            "Do not take sertraline together with MAO inhibitors (a type of medicine for depression or Parkinson's). Also tell your doctor or pharmacist if you take tramadol for pain or triptans for migraine.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "At the start of treatment or after dose changes, some people may feel more restless or notice mood changes.",
            "Seek medical help immediately if you have suicidal thoughts or if depression becomes worse.",
            "Do you get a fever, shaking and stiff muscles, and feel confused? It can be serotonin syndrome. Call 112 or the out-of-hours doctor right away.",
            "Do not stop sertraline suddenly because withdrawal symptoms can occur.",
            "Get medical advice if you develop severe or unusual symptoms."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Oral tablets break the fast if taken during the daytime.",
            "Sertraline can often be taken in the evening or after iftar if that fits your treatment plan.",
            "Talk to your doctor before Ramadan if the timing needs to be changed."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Sertraline can be taken with or without food.",
            "If it causes nausea or stomach upset, take it after food.",
            "Swallow it with water.",
            "Alcohol may worsen some side effects, so caution is important."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children.",
            "Keep in the original packaging to protect from moisture.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Sertralin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2033"
            },
            {
              "text": "sundhed.dk: SSRI antidepressant",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/laegemidler/ssri-antidepressivum/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "سيرترالين: الاكتئاب والقلق",
          "hdrTitle": "سيرترالين: الاكتئاب والقلق",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "سيرترالين: الاكتئاب والقلق",
          "drugForm": "أقراص فموية",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "سيرترالين دواء مضاد للاكتئاب يستخدم لعلاج الاكتئاب والقلق. ينتمي إلى مجموعة SSRI ويؤثر على نظام السيروتونين في الدماغ. لا يعمل بشكل فوري، وغالبا يحتاج إلى عدة أسابيع حتى يظهر تأثيره بوضوح.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أشرح هذا الدواء لكثير من المرضى بهذه الطريقة: سيرترالين ليس حبة مهدئة سريعة، بل علاج يساعد الدماغ تدريجيا على العودة إلى توازن أفضل. في البداية قد يشعر بعض الناس بالغثيان أو التوتر أو تغير النوم، لكن هذه الأعراض غالبا تخف مع الوقت. والأهم هو أخذه يوميا وعدم إيقافه فجأة دون استشارة.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم سيرترالين لعلاج الاكتئاب وأنواع مختلفة من القلق.",
            "قد يساعد على تحسين المزاج وتقليل القلق والتوتر الداخلي.",
            "وقد يصفه الطبيب أيضا لحالات أخرى يكون فيها القلق أو الأعراض الوسواسية جزءا من المشكلة."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يحدد الطبيب الجرعة، وغالبا يبدأ العلاج بجرعة منخفضة ثم تعدل تدريجيا عند الحاجة.",
            "عادة يؤخذ مرة واحدة يوميا.",
            "غالبا يحتاج إلى عدة أسابيع حتى يظهر التأثير الكامل، لذلك الصبر مهم.",
            "لا تغير الجرعة ولا توقف العلاج بنفسك."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: الغثيان، والصداع، أو الدوخة.",
            "قد يحدث أرق أو نعاس عند بعض الأشخاص.",
            "كما قد يحدث جفاف الفم أو الإسهال أو تغير في الشهية."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "قد يتداخل سيرترالين مع أدوية أخرى، خاصة بعض مضادات الاكتئاب وبعض المسكنات ومميعات الدم.",
            "لا تتناول سيرترالين مع مثبطات أكسيداز أحادي الأمين (MAO)، وهي نوع من أدوية الاكتئاب أو مرض باركنسون. وأخبر الطبيب أو الصيدلي أيضًا إذا كنت تتناول ترامادول للألم أو أدوية التريبتان للصداع النصفي.",
            "أخبر الطبيب أو الصيدلي دائما بكل الأدوية التي تستعملها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "في بداية العلاج أو بعد تغيير الجرعة قد يشعر بعض الأشخاص بزيادة التوتر أو تغيرات في المزاج.",
            "اطلب المساعدة الطبية فورا إذا ظهرت أفكار انتحارية أو إذا ساء الاكتئاب.",
            "إذا أصبت بحمى ورعشة وتيبس في العضلات وارتباك، فقد تكون هذه متلازمة السيروتونين. اتصل فورًا بالرقم 112 أو بالطبيب المناوب (lægevagten).",
            "لا توقف سيرترالين فجأة لأن أعراض التوقف قد تحدث.",
            "اطلب المشورة الطبية إذا ظهرت أعراض شديدة أو غير معتادة."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "الأقراص الفموية تفطر إذا أخذت نهارا.",
            "غالبا يمكن تناول سيرترالين مساء أو بعد الإفطار إذا كان ذلك مناسبا لخطة العلاج.",
            "تحدث مع الطبيب قبل رمضان إذا كان وقت الجرعة يحتاج إلى تعديل."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يمكن تناول سيرترالين مع الطعام أو بدونه.",
            "إذا سبب غثيانا أو انزعاجا في المعدة فخذه بعد الطعام.",
            "يبلع مع الماء.",
            "قد يزيد الكحول بعض الأعراض الجانبية، لذلك يجب الحذر."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال.",
            "يحفظ في العبوة الأصلية للحماية من الرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "أعد البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Sertralin",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/2033"
            },
            {
              "text": "sundhed.dk: SSRI antidepressivum",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/psyke/sygdomme/laegemidler/ssri-antidepressivum/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "symbicort",
      "title": "Symbicort: neef-mareenka",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\">\r\n            <path fill=\"#e8f3ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linejoin=\"round\" d=\"M22 18\r\n                                   C22 14, 25 12, 29 12\r\n                                   H39\r\n                                   C43 12, 46 15, 46 19\r\n                                   V26\r\n                                   H34\r\n                                   C31 26, 29 28, 29 31\r\n                                   V46\r\n                                   C29 50, 26 53, 22 53\r\n                                   H18\r\n                                   C14 53, 11 50, 11 46\r\n                                   V25\r\n                                   C11 21, 14 18, 18 18\r\n                                   Z\"/>\r\n            <rect x=\"29\" y=\"26\" width=\"18\" height=\"9\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\r\n            <line x1=\"28\" y1=\"18\" x2=\"40\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\r\n            <path d=\"M50 23 C54 23, 56 21, 58 18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\r\n            <path d=\"M49 29 C54 29, 57 27, 60 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\r\n          </svg>",
      "audio": {
        "so": "audio/Symbicort.mp3",
        "ar": "audio/Symbicort-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "1–2 pust, 1–2 gange dagligt" },
          { "type": "warn", "text": "Følg din recept" }
        ],
        "en": [
          { "type": "frequency", "text": "1–2 puffs, 1–2 times daily" },
          { "type": "warn", "text": "Follow your prescription" }
        ],
        "so": [
          { "type": "frequency", "text": "1-2 neefsasho, 1-2 jeer maalintii" },
          { "type": "warn", "text": "Raac warqaddaada dhakhtareed" }
        ],
        "ar": [
          { "type": "frequency", "text": "1–2 نفخة، 1–2 مرة يوميًا" },
          { "type": "warn", "text": "اتبع وصفتك الطبية" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Symbicort: neef-mareenka",
          "hdrTitle": "Symbicort: neef-mareenka",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Symbicort: neef-mareenka",
          "drugForm": "Buufin la neefsado",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Symbicort waa daawo la neefsado oo ka kooban laba walax: budesonid iyo formoterol. Budesonid waxay yareysaa bararka marinnada hawada, formoterol-na waxay furtaa marinnada hawada si neefsashadu u fududaato. Waxaa loo isticmaalaa neefta, dadka qaarkoodna sidoo kale cudurka sambabada ee xaniba neefsashada.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Marka bukaanku ii yimaado farmashiyaha, waxa ugu horreeya ee aan badanaa hubiyaa waa farsamada neefsashada. Qofka markii ugu horreysa isticmaalaya waxaan tusaa tallaabo tallaabo sida saxda ah ee loo isticmaalo, qofka horay u isticmaalayana waxaan weydiiyaa inuu weli si sax ah u isticmaalo iyo inuu xasuusto inuu afka biyo ku luqluqdo ka dib isticmaalka. Tani aad bay muhiim u tahay, sababtoo ah haddii farsamada buufintu aysan sax ahayn, daawadu si fiican uguma gaarto sambabada. Sidoo kale, haddii afka aan la dhaqin, waxay kordhin kartaa khatarta fangaska afka iyo cuncunka cunaha.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Symbicort waa buufin isku jir ah oo ka kooban budesonid iyo formoterol.",
            "Waxay yareysaa bararka marinnada hawada, waxayna fududeysaa neefsashada.",
            "Waxaa loo isticmaalaa neefta, dadka qaarkoodna sidoo kale cudurka sambabada ee xaniba neefsashada."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Raac qorshaha dhakhtarkaaga, sababtoo ah qiyaastu way ku kala duwanaan kartaa qofba qofka kale.",
            "Dad badan waxay qaataan 1 ilaa 2 neefsi 1 ilaa 2 jeer maalintii, laakiin warqadda dhakhtareed ee laguu qoray ayaa ah tan ugu muhiimsan.",
            "Qaar ka mid ah dadka qaba neefta waxaa loogu qori karaa in Symbicort loo isticmaalo si joogto ah iyo marka calaamado soo baxaan, laakiin tani waa in si cad laguu faro.",
            "Farsamada neefsashada saxda ah waa muhiim. Haddii aadan hubin, la xiriir farmashiyaha ama kalkaaliyaha caafimaadka."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Qaar ka mid ah dadka waxay la kulmi karaan cod xabeeb, cuncun cunaha ama qufac yar.",
            "Qaybta steroid-ka ah waxay kordhin kartaa khatarta fangaska afka, gaar ahaan haddii afka aan la dhaqin ka dib isticmaalka.",
            "Qaar ka mid ah dadka waxay dareemi karaan gariir, wadne garaac degdeg ah ama madax-xanuun."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaarkood sida qaar ka mid ah antibiyootigga, daawooyinka fangaska iyo beta-blockers-ka waxay saameyn karaan Symbicort.",
            "Daawooyinka kale ee saameeya wadnaha ama neefsashada waa muhiim in la sheego.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadanayso."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii calaamadaha neefta ay ka sii daraan ama aad u baahato daawo degdeg ah si ka badan caadiga, la xiriir dhakhtarkaaga.",
            "Ha joojin daawada adigoon talo ka helin dhakhtarkaaga.",
            "Isticmaalka ka dib, afka biyo ku luqluqo si aad uga yaraato khatarta fangaska iyo xanaaqa hunguriga.",
            "Haddii aanay daawadu u muuqan mid shaqaynaysa sida la filayay, waa in farsamada buufinta lagu hubiyaa."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Daawooyinka la neefsado badanaa looma arko kuwo jebiya soonka, laakiin aragtiyada diimeed way kala duwanaan karaan.",
            "Dhanka caafimaadka, aad bay muhiim u tahay inaadan joojin daawada adigoon la tashan dhakhtarkaaga.",
            "Haddii aad shaki qabto, kala hadal dhakhtarkaaga iyo caalim diimeed aad ku kalsoon tahay."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Symbicort cunto kuma xirna.",
            "Waxa ugu muhiimsan waa in aad afka biyo ku luqluqato ka dib isticmaalka.",
            "Tani waxay yareyn kartaa khatarta fangaska afka iyo cuncunka cunaha."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku kaydi meel qalalan oo ka fog carruurta.",
            "Ka ilaali kulaylka badan iyo qorraxda tooska ah.",
            "Afka qalabka ku hay nadiif oo qalalan sida lagu faray.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Symbicort",
              "href": "https://pro.medicin.dk/medicin/praeparater/2789"
            },
            {
              "text": "sundhed.dk: Neef-mareenka, daaweynta caafimaad",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Neef-mareenka iyo farsamada buufinta",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Symbicort: luftveje",
          "hdrTitle": "Symbicort: luftveje",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Symbicort: luftveje",
          "drugForm": "Inhalator til indånding",
          "badgeText": "Kort og letlæselig",
          "introBox": "Symbicort er inhalationsmedicin med to stoffer: budesonid og formoterol. Budesonid dæmper betændelse i luftvejene, og formoterol udvider luftvejene, så det bliver lettere at trække vejret. Det bruges ved astma og hos nogle også ved KOL.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Når en patient kommer på apoteket med Symbicort, er noget af det første, jeg plejer at tjekke, inhalationsteknikken. Hvis det er første gang, viser jeg trin for trin, hvordan den bruges. Hvis patienten har brugt den før, spørger jeg ofte, om teknikken stadig sidder rigtigt, og om man husker at skylle munden efter brug. Det er vigtigt, fordi forkert teknik betyder, at medicinen ikke kommer godt nok ned i lungerne, og manglende mundskyl kan øge risikoen for svamp i munden og irritation i halsen.",
          "useTitle": "Anvendelse",
          "useList": [
            "Symbicort er en kombinationsinhalator med budesonid og formoterol.",
            "Den dæmper betændelse i luftvejene og gør det lettere at trække vejret.",
            "Den bruges ved astma og hos nogle patienter også ved KOL."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Følg altid den plan, du har fået af lægen, da dosen kan være forskellig fra person til person.",
            "Mange bruger 1 til 2 pust 1 til 2 gange dagligt, men din recept er det vigtigste.",
            "Nogle personer med astma kan have en plan, hvor Symbicort både bruges fast og ved behov, men kun hvis det er tydeligt aftalt med lægen.",
            "Korrekt inhalationsteknik er meget vigtig. Bed om hjælp på apoteket eller i klinikken, hvis du er i tvivl."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være hæshed, irritation i halsen eller let hoste.",
            "Steroiddelen kan give svamp i munden, især hvis du ikke skyller munden efter brug.",
            "Nogle oplever også rysten, hjertebanken eller hovedpine."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle antibiotika, svampemidler og betablokkere kan påvirke Symbicort.",
            "Anden medicin, som påvirker hjerte eller vejrtrækning, bør også nævnes.",
            "Fortæl altid lægen eller apoteket om al den medicin, du bruger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hvis dine symptomer forværres, eller du har brug for mere anfaldsmedicin end normalt, skal du kontakte lægen.",
            "Stop ikke din faste inhalationsbehandling uden aftale med lægen.",
            "Efter brug skal du skylle munden for at mindske risikoen for svamp og irritation.",
            "Hvis medicinen ikke ser ud til at virke som forventet, bør du få tjekket din inhalationsteknik."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Inhalationsmedicin vurderes ofte som ikke-fastbrydende, men religiøse holdninger kan variere.",
            "Sundhedsmæssigt er det vigtigt ikke at stoppe behandling for astma eller KOL uden rådgivning.",
            "Ved tvivl kan du tale både med lægen og en religiøs vejleder, du har tillid til."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Symbicort er ikke afhængig af mad.",
            "Det vigtigste er mundskyl efter brug.",
            "Det mindsker risikoen for svamp i munden og irritation i halsen."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar tørt og utilgængeligt for børn.",
            "Beskyt mod kraftig varme og direkte sol.",
            "Hold mundstykket rent og tørt som anvist.",
            "Brug ikke efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Symbicort",
              "href": "https://pro.medicin.dk/medicin/praeparater/2789"
            },
            {
              "text": "sundhed.dk: Astma, medicinsk behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Astma og inhalationsteknik",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Symbicort: airways",
          "hdrTitle": "Symbicort: airways",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Symbicort: airways",
          "drugForm": "Inhaler",
          "badgeText": "Short and easy to read",
          "introBox": "Symbicort is an inhaled medicine containing two ingredients: budesonide and formoterol. Budesonide reduces inflammation in the airways, and formoterol opens the airways to make breathing easier. It is used for asthma and, in some people, also for COPD.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "When a patient comes to the pharmacy with Symbicort, one of the first things I usually check is inhaler technique. If it is their first time, I show step by step how to use it. If they have used it before, I often ask whether the technique is still correct and whether they remember to rinse the mouth after use. This matters because poor technique means the medicine may not reach the lungs properly, and not rinsing the mouth can increase the risk of oral thrush and throat irritation.",
          "useTitle": "Use",
          "useList": [
            "Symbicort is a combination inhaler containing budesonide and formoterol.",
            "It reduces airway inflammation and helps breathing become easier.",
            "It is used for asthma and, in some patients, also for COPD."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Always follow your doctor's plan, because the dose can differ from person to person.",
            "Many people use 1 to 2 inhalations 1 to 2 times daily, but your prescription is the key guide.",
            "Some people with asthma may have a plan where Symbicort is used both regularly and when symptoms appear, but only if this is clearly agreed with the clinician.",
            "Correct inhaler technique is very important. Ask your pharmacy or clinic for help if you are unsure."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include hoarseness, throat irritation, or a mild cough.",
            "The steroid part can cause oral thrush, especially if you do not rinse your mouth after use.",
            "Some people may also notice tremor, palpitations, or headache."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some antibiotics, antifungals, and beta-blockers may affect Symbicort.",
            "Other medicines that affect the heart or breathing should also be mentioned.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "If your breathing symptoms get worse, or you need more rescue medicine than usual, contact a doctor.",
            "Do not stop your regular inhaler treatment without medical advice.",
            "After use, rinse your mouth to reduce the risk of thrush and throat irritation.",
            "If the medicine does not seem to work as expected, your inhaler technique should be checked."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Inhalers are often considered not to break the fast, but religious opinions may vary.",
            "From a health point of view, it is important not to stop asthma or COPD treatment without advice.",
            "If you are unsure, you can speak both with your doctor and with a religious advisor you trust."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Symbicort is not related to food.",
            "The most important thing is rinsing the mouth after use.",
            "This helps reduce oral thrush and throat irritation."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Store in a dry place and out of reach of children.",
            "Protect from strong heat and direct sunlight.",
            "Keep the mouthpiece clean and dry as instructed.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Symbicort",
              "href": "https://pro.medicin.dk/medicin/praeparater/2789"
            },
            {
              "text": "sundhed.dk: Asthma, medical treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Asthma and inhaler technique",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "سيمبيكورت: الجهاز التنفسي",
          "hdrTitle": "سيمبيكورت: الجهاز التنفسي",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "سيمبيكورت: الجهاز التنفسي",
          "drugForm": "بخاخ للاستنشاق",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "سيمبيكورت دواء للاستنشاق ويحتوي على مادتين: بوديزونيد وفورموتيرول. يقلل بوديزونيد الالتهاب في الشعب الهوائية، بينما يفتح فورموتيرول الشعب الهوائية لتسهيل التنفس. يستخدم للربو، وعند بعض المرضى أيضا لمرض الانسداد الرئوي المزمن.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "عندما يأتي المريض إلى الصيدلية ومعه سيمبيكورت، فإن من أول الأمور التي أراجعها عادة طريقة الاستنشاق. إذا كان يستعمله لأول مرة أشرح له الخطوات خطوة بخطوة، وإذا كان قد استعمله من قبل أسأله هل ما زال يستخدمه بشكل صحيح وهل يتذكر غسل الفم بعد الاستعمال. هذا مهم جدا، لأن الطريقة غير الصحيحة قد تجعل الدواء لا يصل جيدا إلى الرئتين، وعدم غسل الفم قد يزيد خطر فطريات الفم وتهيج الحلق.",
          "useTitle": "الاستخدام",
          "useList": [
            "سيمبيكورت بخاخ مركب يحتوي على بوديزونيد وفورموتيرول.",
            "يقلل التهاب الشعب الهوائية ويساعد على تسهيل التنفس.",
            "يستخدم لعلاج الربو، وعند بعض المرضى أيضا لعلاج مرض الانسداد الرئوي المزمن."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "اتبع دائما خطة الطبيب، لأن الجرعة قد تختلف من شخص لآخر.",
            "كثير من المرضى يستخدمون 1 إلى 2 بخة مرة إلى مرتين يوميا، لكن الوصفة الطبية هي الأساس.",
            "بعض مرضى الربو قد تكون لديهم خطة لاستخدام سيمبيكورت بشكل منتظم وأيضا عند ظهور الأعراض، لكن ذلك يجب أن يكون باتفاق واضح مع الطبيب.",
            "طريقة الاستنشاق الصحيحة مهمة جدا. اطلب المساعدة من الصيدلية أو العيادة إذا كنت غير متأكد."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: بحة الصوت أو تهيج الحلق أو سعال خفيف.",
            "قد يسبب الجزء الستيرويدي فطريات الفم، خاصة إذا لم يتم غسل الفم بعد الاستعمال.",
            "قد يشعر بعض المرضى أيضا برجفان أو خفقان أو صداع."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض المضادات الحيوية ومضادات الفطريات وحاصرات بيتا قد تؤثر على سيمبيكورت.",
            "كما يجب ذكر الأدوية الأخرى التي تؤثر على القلب أو التنفس.",
            "أخبر الطبيب أو الصيدلي دائما بجميع الأدوية التي تستعملها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "إذا ساءت أعراض التنفس أو احتجت إلى دواء الإسعاف أكثر من المعتاد، فاتصل بالطبيب.",
            "لا توقف علاج الاستنشاق المنتظم دون استشارة طبية.",
            "بعد الاستعمال يجب غسل الفم لتقليل خطر الفطريات وتهيج الحلق.",
            "إذا بدا أن الدواء لا يعمل كما هو متوقع، فيجب مراجعة طريقة الاستنشاق."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "غالبا ما يعتبر بخاخ الاستنشاق غير مفطر، لكن الآراء الدينية قد تختلف.",
            "من الناحية الصحية من المهم عدم إيقاف علاج الربو أو الانسداد الرئوي دون استشارة.",
            "إذا كان لديك شك، يمكنك التحدث مع الطبيب ومع مرشد ديني تثق به."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "سيمبيكورت لا يعتمد على الطعام.",
            "الأهم هو غسل الفم بعد الاستعمال.",
            "هذا يساعد على تقليل فطريات الفم وتهيج الحلق."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف وبعيدا عن متناول الأطفال.",
            "يحمى من الحرارة العالية وأشعة الشمس المباشرة.",
            "حافظ على فوهة الجهاز نظيفة وجافة حسب التعليمات.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Symbicort",
              "href": "https://pro.medicin.dk/medicin/praeparater/2789"
            },
            {
              "text": "sundhed.dk: الربو، العلاج الطبي",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: الربو وتقنية الاستنشاق",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "ventoline",
      "title": "Ventoline: marinnada hawada",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" aria-hidden=\"true\">\r\n            <path fill=\"#e8f3ff\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linejoin=\"round\" d=\"M22 18 C22 14, 25 12, 29 12 H39 C43 12, 46 15, 46 19 V26 H34 C31 26, 29 28, 29 31 V46 C29 50, 26 53, 22 53 H18 C14 53, 11 50, 11 46 V25 C11 21, 14 18, 18 18 Z\"/>\r\n            <rect x=\"29\" y=\"26\" width=\"18\" height=\"9\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\r\n            <line x1=\"28\" y1=\"18\" x2=\"40\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\r\n            <path d=\"M50 23 C54 23, 56 21, 58 18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\r\n            <path d=\"M49 29 C54 29, 57 27, 60 24\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\r\n          </svg>",
      "audio": {
        "so": "audio/Ventoline.mp3",
        "ar": "audio/Ventoline-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "frequency", "text": "1–2 pust efter behov" },
          { "type": "warn", "text": "Kontakt lægen ved hyppigt behov" }
        ],
        "en": [
          { "type": "frequency", "text": "1–2 puffs as needed" },
          { "type": "warn", "text": "Contact your doctor if needed often" }
        ],
        "so": [
          { "type": "frequency", "text": "1-2 neefsasho marka loo baahdo" },
          { "type": "warn", "text": "La xiriir dhakhtarka haddii aad inta badan u baahato" }
        ],
        "ar": [
          { "type": "frequency", "text": "1–2 نفخة عند الحاجة" },
          { "type": "warn", "text": "اتصل بالطبيب إذا احتجته كثيرًا" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Ventoline: marinnada hawada",
          "hdrTitle": "Ventoline: marinnada hawada",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Ventoline: marinnada hawada",
          "drugForm": "Buufin la neefsado",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Ventoline waa daawo degdeg u shaqaysa oo la neefsado. Waxay furtaa marinnada hawada si neefsashadu u fududaato marka neef-qabatinku si kedis ah kuugu soo boodo. Daawadani badanaa waxaa loo isticmaalaa nafis degdeg ah marka calaamadaha xiiqda ama xannibaadda marinnada hawadu soo baxaan.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Marka qof Ventoline ii yimaado farmashiyaha, waxaan si gaar ah u eegaa sida uu u isticmaalo buufinta. Qofka markii ugu horreysa isticmaalaya waxaan tusaa tallaabo tallaabo sida saxda ah ee loo neefsado. Qofka horay u isticmaalayana waxaan weydiiyaa inuu weli si sax ah u isticmaalo iyo in buufintu si fiican ugu gaarto sambabada. Haddii farsamadu khaldan tahay, daawadu saameynteeda degdegga ah si fiican uma muujin karto. Mararka qaar qalab lagu xiro buufinta si daawadu si fudud ugu gaarto sambabada ayaa waxtar leh, gaar ahaan carruurta iyo dadka waaweyn ee ku adag inay buufinta iyo neefsashada isku waafajiyaan.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Ventoline waa buufin degdeg u shaqaysa oo ka kooban salbutamol.",
            "Waxay furtaa marinnada hawada si neefsashadu u fududaato marka neef-qabatinku yimaado.",
            "Waxaa loo isticmaalaa nafis degdeg ah marka calaamadaha xiiqdu soo baxaan, dadka qaarkoodna sidoo kale waxaa loogu isticmaalaa cudurka sambabada ee xanniba neefsashada."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Raac qorshaha dhakhtarkaaga. Dad badan waxay isticmaalaan 1 ilaa 2 neefsi marka loo baahdo.",
            "Haddii calaamaduhu sii socdaan, mararka qaar qiyaas kale ayaa loo baahan karaa sida laguu faray.",
            "Haddii aad u baahato Ventoline si ka badan caadiga, la xiriir dhakhtarkaaga si daawadaada dib loogu eego.",
            "Farsamada neefsashada saxda ah waa muhiim. Haddii aadan hubin, la xiriir farmashiyaha ama dhakhtarkaaga."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Qaar ka mid ah dadka waxay la kulmi karaan gariir yar, wadne garaac ama dareen kacsanaan.",
            "Madax-xanuun ama cuncun yar oo cunaha ah ayaa dhici kara.",
            "Waxyeellooyinkani badanaa waa kuwo fudud oo muddo gaaban socda."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Daawooyin qaarkood sida beta-blockers-ka waxay yareyn karaan saameynta Ventoline.",
            "Daawooyinka kale ee saameeya wadnaha ama sambabada sidoo kale waa muhiim in la sheego.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadanayso."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Haddii Ventoline kuu shaqayn waydo ama neef-qabatinku ka sii daro, raadi gargaar caafimaad.",
            "Haddii aad si joogto ah ugu baahan tahay buufinta degdegga ah, waxaa laga yaabaa in daawada joogtada ah dib loo eego.",
            "Ha ka badin qiyaasta laguu qoray adigoon talo caafimaad helin.",
            "Haddii saameyntu kaa yaraato ama buufintaadu u muuqato inaysan si fiican kuugu shaqaynayn, hubi farsamada neefsashada."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "Daawooyinka la neefsado badanaa looma arko kuwo jebiya soonka, laakiin aragtiyada diimeed way kala duwanaan karaan.",
            "Caafimaad ahaan waa muhiim inaadan joojin buufinta degdegga ah marka neefsashadu kugu adkaato inta aad sooman tahay.",
            "Haddii aad shaki qabto, kala hadal dhakhtarkaaga iyo caalim diimeed aad ku kalsoon tahay."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Ventoline cunto kuma xirna.",
            "Waxaad isticmaali kartaa marka loo baahdo sida dhakhtarku kuu faray."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku kaydi meel qalalan oo ka fog carruurta.",
            "Ka ilaali kulaylka badan iyo qorraxda tooska ah. Ha daloolin hana gubin weelka, xitaa haddii uu madhan yahay.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ventoline",
              "href": "https://pro.medicin.dk/medicin/praeparater/404"
            },
            {
              "text": "sundhed.dk: Neef-mareenka, daaweynta caafimaad",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Neef-mareenka iyo farsamada buufinta",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Ventoline: luftveje",
          "hdrTitle": "Ventoline: luftveje",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Ventoline: luftveje",
          "drugForm": "Inhalator til indånding",
          "badgeText": "Kort og let at læse",
          "introBox": "Ventoline er en hurtigtvirkende inhalationsmedicin. Den åbner luftvejene, så det bliver lettere at trække vejret, når åndenød eller pibende vejrtrækning kommer hurtigt. Medicinen bruges især som hurtig lindring ved astmasymptomer eller andre tilfælde med sammentrukne luftveje.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Når en patient kommer på apoteket med Ventoline, plejer jeg altid at se på inhalationsteknikken. Ved førstegangsbrug viser jeg trin for trin, hvordan den bruges rigtigt. Ved senere brug spørger jeg ofte, om teknikken stadig sidder korrekt, og om medicinen faktisk når godt ned i lungerne. Hvis teknikken er forkert, får man ikke den ønskede hurtige virkning. Hos nogle kan en spacer være en god hjælp, især for børn og voksne, som har svært ved at koordinere spray og indånding.",
          "useTitle": "Anvendelse",
          "useList": [
            "Ventoline er en hurtigtvirkende inhalator med salbutamol.",
            "Den åbner luftvejene og gør det lettere at trække vejret ved åndenød.",
            "Den bruges ved symptomer på astma og hos nogle også ved KOL eller anden forsnævring af luftvejene."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Følg din læges plan. Mange bruger 1 til 2 pust efter behov.",
            "Hvis symptomerne fortsætter, kan der i nogle tilfælde være behov for ekstra pust efter lægens anvisning.",
            "Hvis du får behov for Ventoline oftere end normalt, bør du kontakte lægen for at få behandlingen vurderet.",
            "Korrekt inhalationsteknik er vigtig. Hvis du er i tvivl, så kontakt apoteket eller din læge."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Almindelige bivirkninger kan være let rysten, hjertebanken eller uro.",
            "Hovedpine eller let irritation i halsen kan også forekomme.",
            "Bivirkningerne er ofte milde og går som regel hurtigt over."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Nogle lægemidler som betablokkere kan nedsætte virkningen af Ventoline.",
            "Anden medicin, som påvirker hjerte eller lunger, bør også nævnes.",
            "Fortæl altid lægen eller apoteket om al den medicin, du bruger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Hvis Ventoline ikke hjælper, eller hvis åndenøden bliver værre, skal du søge lægehjælp.",
            "Hvis du ofte har brug for anfaldsmedicin, kan det være tegn på, at din faste behandling skal justeres.",
            "Brug ikke mere end ordineret uden at tale med lægen.",
            "Hvis virkningen føles svagere end før, bør du også få tjekket din inhalationsteknik."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Inhalationsmedicin vurderes ofte som ikke-fastbrydende, men religiøse holdninger kan variere.",
            "Sundhedsmæssigt er det vigtigt ikke at undlade nødvendig anfaldsmedicin ved åndenød under faste.",
            "Ved tvivl kan du tale både med lægen og en religiøs vejleder, du har tillid til."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Ventoline er ikke afhængig af mad.",
            "Det kan bruges ved behov på de tidspunkter, som er aftalt med lægen."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar tørt, utilgængeligt for børn og væk fra stærk varme og direkte sol.",
            "Dåsen må ikke punkteres eller brændes, heller ikke når den er tom.",
            "Brug ikke efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ventoline",
              "href": "https://pro.medicin.dk/medicin/praeparater/404"
            },
            {
              "text": "sundhed.dk: Astma, medicinsk behandling",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Astma og inhalationsteknik",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Ventoline: airways",
          "hdrTitle": "Ventoline: airways",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Ventoline: airways",
          "drugForm": "Inhaler",
          "badgeText": "Short and easy to read",
          "introBox": "Ventoline is a quick-relief inhaled medicine. It opens the airways to make breathing easier when shortness of breath or wheezing comes on quickly. This medicine is mainly used for fast relief of asthma symptoms or other episodes of narrowed airways.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "When a patient comes to the pharmacy with Ventoline, I always pay attention to inhaler technique. For a first-time user, I show step by step how to use it correctly. For someone who has used it before, I often ask whether the technique is still correct and whether the medicine is really reaching the lungs well. If the technique is wrong, the fast effect may not come as expected. For some people, a spacer can be very helpful, especially for children and adults who find it hard to coordinate the spray and the inhalation.",
          "useTitle": "Use",
          "useList": [
            "Ventoline is a quick-relief inhaler containing salbutamol.",
            "It opens the airways and makes breathing easier during shortness of breath.",
            "It is used for asthma symptoms and, in some people, also for COPD or other narrowing of the airways."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "Follow your doctor's plan. Many people use 1 to 2 inhalations when needed.",
            "If symptoms continue, an extra dose may sometimes be needed according to your clinician's advice.",
            "If you need Ventoline more often than usual, contact a doctor to review your treatment.",
            "Correct inhaler technique is important. If you are unsure, contact your pharmacy or your doctor."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Common side effects may include mild tremor, a fast heartbeat, or feeling restless.",
            "Headache or mild throat irritation can also occur.",
            "These side effects are often mild and usually short-lasting."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Some medicines, such as beta-blockers, may reduce the effect of Ventoline.",
            "Other medicines that affect the heart or lungs should also be mentioned.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "If Ventoline does not help, or if your breathing gets worse, seek medical help.",
            "If you need your reliever inhaler often, your regular treatment may need adjustment.",
            "Do not exceed the prescribed dose without medical advice.",
            "If the effect feels weaker than before, your inhaler technique should also be checked."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Inhalers are often considered not to break the fast, but religious opinions may vary.",
            "From a health perspective, do not avoid necessary rescue inhaler treatment during fasting if you are short of breath.",
            "If unsure, speak with both your doctor and a religious advisor you trust."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "Ventoline is not related to food.",
            "It can be used when needed according to your treatment plan."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Store in a dry place, out of reach of children, away from strong heat and direct sunlight.",
            "Do not puncture or burn the canister, even when it seems empty.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ventoline",
              "href": "https://pro.medicin.dk/medicin/praeparater/404"
            },
            {
              "text": "sundhed.dk: Asthma, medical treatment",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: Asthma and inhalation technique",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "فنتولين: الشعب الهوائية",
          "hdrTitle": "فنتولين: الشعب الهوائية",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "فنتولين: الشعب الهوائية",
          "drugForm": "بخاخ للاستنشاق",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "فنتولين دواء استنشاقي سريع المفعول. يفتح الشعب الهوائية ليسهل التنفس عندما يظهر ضيق النفس أو الصفير بسرعة. يستخدم هذا الدواء غالبا كعلاج سريع لتخفيف أعراض الربو أو نوبات تضيق الشعب الهوائية.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "عندما يأتي المريض إلى الصيدلية ومعه فنتولين، فأنا أهتم كثيرا بطريقة استخدام البخاخ. إذا كان يستخدمه لأول مرة أشرح له الخطوات خطوة بخطوة، وإذا كان قد استعمله من قبل أسأله هل ما زالت الطريقة صحيحة وهل الدواء يصل فعلا إلى الرئتين بشكل جيد. إذا كانت الطريقة غير صحيحة فقد لا يظهر التأثير السريع كما ينبغي. وفي بعض الحالات يكون استخدام الأنبوب المساعد مفيدا جدا، خاصة للأطفال والبالغين الذين يجدون صعوبة في تنسيق الضغط على البخاخ مع الشهيق.",
          "useTitle": "الاستخدام",
          "useList": [
            "فنتولين بخاخ سريع المفعول يحتوي على سالبوتامول.",
            "يفتح الشعب الهوائية ويجعل التنفس أسهل عند حدوث ضيق النفس.",
            "يستخدم لأعراض الربو، وعند بعض المرضى أيضا لمرض الانسداد الرئوي المزمن أو غيره من حالات تضيق الشعب الهوائية."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "اتبع خطة الطبيب. كثير من المرضى يستخدمون 1 إلى 2 بخة عند الحاجة.",
            "إذا استمرت الأعراض فقد تكون هناك حاجة أحيانا إلى جرعة إضافية حسب تعليمات الطبيب.",
            "إذا احتجت إلى فنتولين أكثر من المعتاد فيجب مراجعة الطبيب لتقييم العلاج.",
            "تقنية الاستنشاق الصحيحة مهمة. إذا لم تكن متأكدا، فتواصل مع الصيدلية أو مع طبيبك."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "من الآثار الجانبية الشائعة: رجفة خفيفة أو خفقان أو شعور بالتوتر.",
            "قد يحدث أيضا صداع أو تهيج خفيف في الحلق.",
            "هذه الآثار غالبا خفيفة وتستمر لفترة قصيرة."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "بعض الأدوية مثل حاصرات بيتا قد تقلل تأثير فنتولين.",
            "كما يجب ذكر الأدوية الأخرى التي تؤثر على القلب أو الرئتين.",
            "أخبر الطبيب أو الصيدلي دائما بجميع الأدوية التي تستعملها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "إذا لم يساعدك فنتولين أو إذا ازداد ضيق النفس سوءا، فاطلب المساعدة الطبية.",
            "إذا كنت تحتاج إلى بخاخ الإسعاف كثيرا، فقد تكون هناك حاجة لتعديل علاجك المنتظم.",
            "لا تتجاوز الجرعة الموصوفة دون استشارة طبية.",
            "إذا شعرت أن التأثير أصبح أضعف من قبل، فيجب أيضا مراجعة طريقة الاستنشاق."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "غالبا ما يعتبر بخاخ الاستنشاق غير مفطر، لكن الآراء الدينية قد تختلف.",
            "من الناحية الصحية لا ينبغي ترك بخاخ الإسعاف الضروري عند ضيق النفس أثناء الصيام.",
            "إذا كان لديك شك، يمكنك التحدث مع الطبيب ومع مرشد ديني تثق به."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "فنتولين لا يعتمد على الطعام.",
            "يمكن استخدامه عند الحاجة حسب الخطة العلاجية."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ في مكان جاف بعيدا عن متناول الأطفال وبعيدا عن الحرارة الشديدة وأشعة الشمس المباشرة.",
            "لا تثقب العبوة ولا تحرقها حتى لو بدت فارغة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Ventoline",
              "href": "https://pro.medicin.dk/medicin/praeparater/404"
            },
            {
              "text": "sundhed.dk: الربو، العلاج الطبي",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/lunger/sygdomme/astma/astma-medicinsk-behandling/"
            },
            {
              "text": "sundhed.dk: الربو وتقنية الاستنشاق",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/syddanmark/almen-praksis/patientbehandling/laegemidler/basislisten/basislisten-indikationer-syddanmark/astma/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "xarelto",
      "title": "Xarelto (rivaroxaban): daawo ka hortagta xinjirowga dhiigga",
      "iconSvg": "<svg viewBox=\"0 0 64 64\">\r\n            <ellipse cx=\"32\" cy=\"32\" rx=\"22\" ry=\"14\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"></ellipse>\r\n            <line x1=\"20\" y1=\"20\" x2=\"44\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"4\" stroke-linecap=\"round\"></line>\r\n          </svg>",
      "audio": {
        "so": "audio/Xarelto.mp3",
        "ar": "audio/Xarelto-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "amount", "text": "Som ordineret af lægen" },
          { "type": "repeat", "text": "Samme tidspunkt hver dag" },
          { "type": "warn", "text": "Glemt dosis? Følg indlægssedlen for din dosis og behandling" }
        ],
        "en": [
          { "type": "amount", "text": "As prescribed by your doctor" },
          { "type": "repeat", "text": "Same time each day" },
          { "type": "warn", "text": "Missed a dose? Check the leaflet for your dose and treatment" }
        ],
        "so": [
          { "type": "amount", "text": "Sida dhakhtarku ku qoray" },
          { "type": "repeat", "text": "Isla wakhtiga maalin kasta" },
          { "type": "warn", "text": "Ma illowday qiyaas? Ka eeg warqadda daawada tilmaamaha ku saabsan qiyaastaada iyo daaweyntaada" }
        ],
        "ar": [
          { "type": "amount", "text": "حسب وصفة الطبيب" },
          { "type": "repeat", "text": "في نفس الوقت كل يوم" },
          { "type": "warn", "text": "نسيت جرعة؟ راجع النشرة الخاصة بجرعتك ونظام علاجك" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "sec0Title",
          "listKey": "sec0"
        },
        {
          "variant": "use",
          "icon": "✔",
          "titleKey": "sec1Title",
          "listKey": "sec1"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "sec2Title",
          "listKey": "sec2"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "sec3Title",
          "listKey": "sec3"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "sec4Title",
          "listKey": "sec4"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sec5Title",
          "listKey": "sec5"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "sec6Title",
          "listKey": "sec6"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "sec7Title",
          "listKey": "sec7"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "sec8Title",
          "listKey": "sec8"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Xarelto (rivaroxaban): daawo ka hortagta xinjirowga dhiigga",
          "hdrTitle": "Xarelto (rivaroxaban): daawo ka hortagta xinjirowga dhiigga",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Xarelto (rivaroxaban)",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "audioLabel": "Dhageyso codkan",
          "introBox": "Xarelto waa daawo ka hortagta xinjirowga dhiigga. Waxay yaraysaa halista in dhiiggu sameeyo xinjirro waxyeello keeni kara. Daawadan waxaa loo isticmaalaa in laga hortago ama lagu daaweeyo xinjirowga dhiigga, iyadoo ku xiran xaaladda bukaanka.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Marka qof Xarelto qaadanaya ii yimaado farmashiyaha, waxaan si gaar ah u hubiyaa inuu fahmay laba arrimood: midda koowaad waa in daawadan aan si kedis ah loo joojin, tan labaadna waa in qofku si fiican u yaqaan calaamadaha dhiig-baxa. Waxaan sidoo kale mar walba xusuusiyaa in qiyaasaha 15 mg iyo 20 mg lala qaato cunto, sababtoo ah taasi waxay ka caawisaa jirka inuu si fiican u nuugo daawada. Haddii qofku arko dhiig-bax aan caadi ahayn ama nabarro badan, waa inuu si degdeg ah ula xiriiraa dhakhtar.",
          "sec0Title": "Waa maxay Xarelto?",
          "sec0": [
            "Xarelto waa <span class='highlight'>daawo ka hortagta xinjirowga dhiigga</span>.",
            "Waxay yaraysaa halista samaysanka <span class='highlight'>xinjirro dhiig</span> oo waxyeello keeni kara."
          ],
          "sec1Title": "Maxaa loo isticmaalaa?",
          "sec1": [
            "Waxaa loo isticmaalaa in laga hortago xinjirowga dhiigga dadka qaarkood ee qaba <span class='highlight'>garaaca wadnaha ee aan joogtada ahayn</span>.",
            "Waxaa sidoo kale loo isticmaalaa daaweynta iyo ka hortagga <span class='highlight'>xinjirowga lugta</span> iyo <span class='highlight'>xinjirowga sambabka</span>, sida uu dhakhtarkaagu kuu qoro."
          ],
          "sec2Title": "Sida loo qaato daawada",
          "sec2": [
            "Qaado daawada <span class='highlight'>sida saxda ah ee laguu qoray</span>; qiyaastu waxay ku xiran tahay sababta aad u qaadanayso.",
            "Isku day inaad qaadato <span class='highlight'>waqti isku mid ah</span> maalin kasta.",
            "Haddii aad ilowdo qiyaas, raac talada dhakhtarkaaga ama warqadda farmashiyaha; <span class='highlight'>ha qaadan laba qiyaasood isku mar</span> haddii aan si gaar ah laguu farayn."
          ],
          "sec3Title": "Cunto iyo cabitaan",
          "sec3": [
            "Kiniinka ku liq <span class='highlight'>biyo</span>.",
            "<span class='highlight'>Kiniinnada 15 mg iyo 20 mg waa in lala qaataa cunto.</span>",
            "Tani waa muhiim, sababtoo ah cunnadu waxay kordhisaa nuugista rivaroxaban waxayna ka caawisaa daawada inay si sax ah u shaqeyso.",
            "Ka fogow khamriga badan, sababtoo ah dadka qaarkood wuxuu kordhin karaa khatarta dhiig-baxa."
          ],
          "sec4Title": "Digniino muhiim ah",
          "sec4": [
            "La xiriir dhakhtar si degdeg ah haddii aad aragto calaamado <span class='highlight'>dhiig-bax</span>: dhiig kaadida ama saxarada ku jira, saxaro madow, matag dhiig leh, nabarro aan caadi ahayn ama san-dhiig muddo dheer soconaya.",
            "U sheeg dhakhtarka ama <span class='highlight'>dhakhtarka ilkaha</span> in aad qaadato daawo ka hortagta xinjirowga dhiigga ka hor qalliin ama wax faragelin ah.",
            "<span class='highlight'>Ha joojin</span> daawada adigoon la tashan dhakhtarkaaga, sababtoo ah khatarta xinjirowgu way kordhi kartaa.",
            "Ha qaadan Xarelto haddii aad uur leedahay ama aad naaska nuujiso. Haddii aad uur yeelato inta aad daawada qaadanayso, isla markiiba wac dhakhtarkaaga. Iskaa ha u joojin."
          ],
          "sec5Title": "Waxyeellooyinka",
          "sec5": [
            "Waxyeellada ugu muhiimsan waa <span class='highlight'>dhiig-bax</span>.",
            "Dadka qaarkood waxay yeelan karaan calool-xanuun, lalabo ama nabarro si fudud ku yimaada.",
            "Haddii dhiig-baxu bato ama calaamaduhu noqdaan kuwo culus, la xiriir dhakhtarkaaga."
          ],
          "sec6Title": "Isdhexgalka daawooyinka",
          "sec6": [
            "Daawooyinka xanuun-joojinta qaarkood sida <span class='highlight'>ibuprofen</span> iyo <span class='highlight'>naproxen</span>, iyo sidoo kale daawooyinka kale ee ka hortaga xinjirowga dhiigga, waxay kordhin karaan khatarta dhiig-baxa.",
            "Qaar ka mid ah antibiyootigyada iyo daawooyinka fangaska ayaa beddeli kara saameynta daawadan.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka, daawooyinka dhirta laga sameeyo iyo waxyaabaha kale ee aad isticmaasho."
          ],
          "sec7Title": "Ramadaan iyo soonka",
          "sec7": [
            "Kala hadal dhakhtarkaaga ka hor Ramadaan si uu kuugu qorsheeyo sida ugu habboon ee aad daawada u qaadanayso inta aad sooman tahay.",
            "Maaddaama <span class='highlight'>15 mg iyo 20 mg</span> loo baahan yahay in lala qaato cunto, waqtiga qiyaasta waxaa badanaa lagu waafajin karaa <span class='highlight'>afurka</span> ama cunto kale, sida uu dhakhtarkaagu kuu qorsheeyo.",
            "Ha beddelin qiyaasta ama waqtiga adigoon la tashan dhakhtarkaaga."
          ],
          "sec8Title": "Kaydinta daawada",
          "sec8": [
            "Ku hay meel ka fog carruurta, kuna hay baakadka asalka ah.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay.",
            "Daawooyinka soo hara ku celi farmashiyaha."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Xarelto",
              "href": "https://pro.medicin.dk/medicin/praeparater/4568"
            },
            {
              "text": "pro.medicin.dk: Rivaroxaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3381"
            },
            {
              "text": "sundhed.dk: Daawaynta dhiig-khafiifiyaha (daawooyinka khafiifiya dhiigga)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Xarelto (rivaroxaban): blodfortyndende medicin",
          "hdrTitle": "Xarelto (rivaroxaban): blodfortyndende medicin",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Xarelto (rivaroxaban)",
          "drugForm": "Tablet",
          "badgeText": "Kort og let at læse",
          "audioLabel": "Lyt til denne lyd",
          "introBox": "Xarelto er blodfortyndende medicin. Det mindsker risikoen for, at blodet danner skadelige blodpropper. Medicinen bruges hos nogle patienter til at forebygge eller behandle blodpropper afhængigt af deres situation.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Når en patient kommer på apoteket med Xarelto, plejer jeg især at sikre mig to ting: at personen ved, at behandlingen ikke må stoppes pludseligt, og at personen kender tegn på blødning. Jeg minder også altid om, at 15 mg og 20 mg skal tages sammen med mad, fordi det hjælper kroppen med at optage medicinen ordentligt. Hvis patienten får usædvanlig blødning eller mange blå mærker, skal lægen kontaktes hurtigt.",
          "sec0Title": "Hvad er Xarelto?",
          "sec0": [
            "Xarelto er <span class='highlight'>blodfortyndende medicin</span>.",
            "Det mindsker risikoen for, at der dannes <span class='highlight'>blodpropper</span>."
          ],
          "sec1Title": "Hvad bruges det til?",
          "sec1": [
            "Det bruges til at forebygge blodpropper hos nogle patienter med <span class='highlight'>atrieflimren</span>.",
            "Det bruges også til behandling og forebyggelse af <span class='highlight'>blodprop i benet</span> og <span class='highlight'>blodprop i lungen</span>, sådan som lægen har ordineret det."
          ],
          "sec2Title": "Sådan tages medicinen",
          "sec2": [
            "Tag medicinen <span class='highlight'>præcis som lægen har ordineret</span>; dosis afhænger af, hvorfor du får den.",
            "Forsøg at tage den på <span class='highlight'>samme tidspunkt</span> hver dag.",
            "Hvis du glemmer en dosis, så følg lægens eller apotekets vejledning; <span class='highlight'>tag ikke dobbeltdosis</span>, medmindre du specifikt har fået besked på det."
          ],
          "sec3Title": "Mad og drikke",
          "sec3": [
            "Synkes med <span class='highlight'>vand</span>.",
            "<span class='highlight'>Tablet 15 mg og 20 mg skal tages sammen med mad.</span>",
            "Det er vigtigt, fordi mad øger optagelsen af rivaroxaban og hjælper medicinen med at virke, som den skal.",
            "Undgå større alkoholindtag, da det hos nogle kan øge risikoen for blødning."
          ],
          "sec4Title": "Vigtige advarsler",
          "sec4": [
            "Kontakt læge straks ved tegn på <span class='highlight'>blødning</span>: blod i urin eller afføring, sort afføring, blodigt opkast, usædvanlige blå mærker eller langvarig næseblod.",
            "Fortæl altid lægen eller tandlægen, at du får blodfortyndende medicin før operation eller indgreb.",
            "Stop <span class='highlight'>ikke</span> behandlingen uden aftale, da det kan øge risikoen for blodprop.",
            "Tag ikke Xarelto, hvis du er gravid eller ammer. Bliver du gravid under behandlingen, så ring til lægen med det samme. Stop ikke selv."
          ],
          "sec5Title": "Bivirkninger",
          "sec5": [
            "Den vigtigste bivirkning er <span class='highlight'>blødning</span>.",
            "Nogle kan få mavegener, kvalme eller lettere blå mærker.",
            "Kontakt lægen, hvis blødning eller andre symptomer bliver mere udtalte."
          ],
          "sec6Title": "Interaktioner",
          "sec6": [
            "Nogle smertestillende midler som <span class='highlight'>ibuprofen</span> og <span class='highlight'>naproxen</span>, samt andre blodfortyndende lægemidler, kan øge blødningsrisikoen.",
            "Visse antibiotika og svampemidler kan ændre virkningen af denne medicin.",
            "Fortæl altid lægen eller apoteket om al medicin, naturmedicin og andre produkter, du bruger."
          ],
          "sec7Title": "Ramadan og faste",
          "sec7": [
            "Tal med lægen før Ramadan, så lægen kan planlægge, hvordan du bedst tager medicinen under fasten.",
            "Da <span class='highlight'>15 mg og 20 mg</span> skal tages sammen med mad, kan tidspunktet ofte lægges til <span class='highlight'>iftar</span> eller et andet måltid, sådan som lægen planlægger det.",
            "Ændr ikke dosis eller tidspunkt uden at tale med lægen."
          ],
          "sec8Title": "Opbevaring",
          "sec8": [
            "Opbevares utilgængeligt for børn og i original emballage.",
            "Brug ikke medicinen efter udløbsdato.",
            "Aflevér rester på apoteket."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Xarelto",
              "href": "https://pro.medicin.dk/medicin/praeparater/4568"
            },
            {
              "text": "pro.medicin.dk: Rivaroxaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3381"
            },
            {
              "text": "sundhed.dk: Antikoagulationsbehandling (blodfortyndende medicin)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Xarelto (rivaroxaban): blood thinner",
          "hdrTitle": "Xarelto (rivaroxaban): blood thinner",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Xarelto (rivaroxaban)",
          "drugForm": "Tablet",
          "badgeText": "Short and easy to read",
          "audioLabel": "Listen to this audio",
          "introBox": "Xarelto is a blood thinner. It lowers the risk that the blood will form harmful clots. This medicine is used in some patients to prevent or treat blood clots, depending on their condition.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "When a patient comes to the pharmacy with Xarelto, I usually make sure of two things: first, that the person understands the medicine should not be stopped suddenly; second, that the person knows the signs of bleeding. I also always remind patients that the 15 mg and 20 mg tablets should be taken with food, because that helps the body absorb the medicine properly. If unusual bleeding or many bruises appear, medical advice should be sought quickly.",
          "sec0Title": "What is Xarelto?",
          "sec0": [
            "Xarelto is a <span class='highlight'>blood thinner</span>.",
            "It lowers the risk of forming <span class='highlight'>blood clots</span>."
          ],
          "sec1Title": "What is it used for?",
          "sec1": [
            "It is used to prevent blood clots in some people with <span class='highlight'>atrial fibrillation</span>.",
            "It is also used to treat and prevent a <span class='highlight'>blood clot in the leg</span> and a <span class='highlight'>blood clot in the lung</span> as prescribed by the doctor."
          ],
          "sec2Title": "How to take the medicine",
          "sec2": [
            "Take it <span class='highlight'>exactly as prescribed</span>; the dose depends on why you are taking it.",
            "Try to take it at the <span class='highlight'>same time</span> every day.",
            "If you miss a dose, follow your doctor's or pharmacy label instructions; <span class='highlight'>do not take a double dose</span> unless you were specifically told to do so."
          ],
          "sec3Title": "Food and drink",
          "sec3": [
            "Swallow with <span class='highlight'>water</span>.",
            "<span class='highlight'>The 15 mg and 20 mg tablets must be taken with food.</span>",
            "This is important because food improves the absorption of rivaroxaban and helps the medicine work as intended.",
            "Avoid heavy alcohol use, as this may increase bleeding risk in some people."
          ],
          "sec4Title": "Important warnings",
          "sec4": [
            "Seek medical help right away for signs of <span class='highlight'>bleeding</span>: blood in urine or stool, black stool, vomiting blood, unusual bruising, or prolonged nosebleeds.",
            "Always tell your doctor or dentist that you take a blood thinner before procedures.",
            "Do <span class='highlight'>not</span> stop treatment without medical advice, as this can increase the risk of blood clots.",
            "Do not take Xarelto if you are pregnant or breastfeeding. If you become pregnant during treatment, call your doctor straight away. Do not stop on your own."
          ],
          "sec5Title": "Side effects",
          "sec5": [
            "The main side effect is <span class='highlight'>bleeding</span>.",
            "Some people may get stomach upset, nausea, or bruise more easily.",
            "Contact your doctor if bleeding or other symptoms become more pronounced."
          ],
          "sec6Title": "Drug interactions",
          "sec6": [
            "Some painkillers such as <span class='highlight'>ibuprofen</span> and <span class='highlight'>naproxen</span>, and other blood thinners, can increase bleeding risk.",
            "Some antibiotics and antifungals can change how this medicine works.",
            "Tell your doctor or pharmacist about all medicines, herbal products, and other products you use."
          ],
          "sec7Title": "Ramadan and fasting",
          "sec7": [
            "Talk with your doctor before Ramadan so the doctor can plan how you should best take the medicine during fasting.",
            "Because the <span class='highlight'>15 mg and 20 mg</span> tablets need to be taken with food, the dose can often be timed for <span class='highlight'>iftar</span> or another meal, as planned by your doctor.",
            "Do not change the dose or timing without speaking with your doctor."
          ],
          "sec8Title": "Storage",
          "sec8": [
            "Keep out of reach of children and in the original package.",
            "Do not use after the expiry date.",
            "Return leftovers to the pharmacy."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Xarelto",
              "href": "https://pro.medicin.dk/medicin/praeparater/4568"
            },
            {
              "text": "pro.medicin.dk: Rivaroxaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3381"
            },
            {
              "text": "sundhed.dk: Anticoagulation treatment (blood-thinning medicine)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "زاريلتو (ريفاروكسابان): دواء يمنع تجلط الدم",
          "hdrTitle": "زاريلتو (ريفاروكسابان): دواء يمنع تجلط الدم",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "زاريلتو (ريفاروكسابان)",
          "drugForm": "أقراص",
          "badgeText": "مختصر وسهل القراءة",
          "audioLabel": "استمع إلى التسجيل",
          "introBox": "زاريلتو دواء يمنع تجلط الدم. يقلل من احتمال تكون جلطات ضارة في الدم. يستخدم هذا الدواء عند بعض المرضى للوقاية من الجلطات أو لعلاجها حسب الحالة.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "عندما يأتي المريض إلى الصيدلية ومعه زاريلتو، فأنا أحرص عادة على أمرين: الأول أن يفهم المريض أن الدواء يجب عدم إيقافه فجأة، والثاني أن يعرف علامات النزف. كما أذكر دائما بأن أقراص 15 ملغ و20 ملغ يجب أن تؤخذ مع الطعام، لأن ذلك يساعد الجسم على امتصاص الدواء بشكل صحيح. وإذا ظهر نزف غير معتاد أو كثرت الكدمات، فيجب طلب المشورة الطبية بسرعة.",
          "sec0Title": "ما هو زاريلتو؟",
          "sec0": [
            "زاريلتو دواء <span class='highlight'>يمنع تجلط الدم</span>.",
            "يقلل خطر تكون <span class='highlight'>الجلطات</span>."
          ],
          "sec1Title": "لماذا يستخدم؟",
          "sec1": [
            "يستخدم للوقاية من الجلطات لدى بعض المرضى المصابين بـ <span class='highlight'>الرجفان الأذيني</span>.",
            "ويستخدم أيضا لعلاج والوقاية من <span class='highlight'>جلطة في الساق</span> و<span class='highlight'>جلطة في الرئة</span> حسب وصف الطبيب."
          ],
          "sec2Title": "كيف تؤخذ الجرعة؟",
          "sec2": [
            "خذ الدواء <span class='highlight'>تماما كما وصفه الطبيب</span>؛ فالجرعة تعتمد على سبب الاستعمال.",
            "حاول تناوله <span class='highlight'>في الوقت نفسه</span> كل يوم.",
            "إذا نسيت جرعة، فاتبع تعليمات الطبيب أو ملصق الصيدلية؛ <span class='highlight'>لا تضاعف الجرعة</span> إلا إذا طلب منك ذلك صراحة."
          ],
          "sec3Title": "الطعام والشراب",
          "sec3": [
            "يبلع مع <span class='highlight'>الماء</span>.",
            "<span class='highlight'>يجب تناول أقراص 15 ملغ و20 ملغ مع الطعام.</span>",
            "وهذا مهم لأن الطعام يساعد على تحسين امتصاص ريفاروكسابان ويجعل الدواء يعمل بالشكل المطلوب.",
            "تجنب الكحول بكميات كبيرة لأنه قد يزيد خطر النزف لدى بعض الأشخاص."
          ],
          "sec4Title": "تحذيرات مهمة",
          "sec4": [
            "اطلب مساعدة طبية فورا عند ظهور علامات <span class='highlight'>النزف</span>: دم في البول أو البراز، براز أسود، قيء دموي، كدمات غير معتادة، أو نزيف أنفي طويل.",
            "أخبر دائما الطبيب أو طبيب الأسنان أنك تتناول دواء يمنع تجلط الدم قبل أي إجراء.",
            "لا <span class='highlight'>توقف</span> العلاج دون استشارة، لأن ذلك قد يزيد خطر الجلطة.",
            "لا تتناولي زاريلتو إذا كنتِ حاملًا أو مرضعًا. وإذا حدث حمل أثناء العلاج، فاتصلي بطبيبك فورًا. لا توقفي الدواء من تلقاء نفسك."
          ],
          "sec5Title": "الآثار الجانبية",
          "sec5": [
            "أهم أثر جانبي هو <span class='highlight'>النزف</span>.",
            "قد يحدث اضطراب في المعدة أو غثيان أو سهولة في ظهور الكدمات.",
            "تواصل مع الطبيب إذا أصبح النزف أو غيره من الأعراض أكثر وضوحا."
          ],
          "sec6Title": "التداخلات الدوائية",
          "sec6": [
            "بعض مسكنات الألم مثل <span class='highlight'>إيبوبروفين</span> و<span class='highlight'>نابروكسين</span>، والأدوية الأخرى المانعة لتجلط الدم، قد تزيد خطر النزف.",
            "بعض المضادات الحيوية ومضادات الفطريات قد تغير تأثير هذا الدواء.",
            "أخبر الطبيب أو الصيدلي بكل الأدوية والأعشاب والمنتجات الأخرى التي تستخدمها."
          ],
          "sec7Title": "رمضان والصيام",
          "sec7": [
            "تحدث مع طبيبك قبل رمضان حتى يحدد لك أفضل طريقة لتناول الدواء أثناء الصيام.",
            "ولأن <span class='highlight'>15 ملغ و20 ملغ</span> يجب أن تؤخذا مع الطعام، فيمكن غالبا توقيت الجرعة مع <span class='highlight'>الإفطار</span> أو مع وجبة أخرى حسب ما يحدده الطبيب.",
            "لا تغير الجرعة أو التوقيت دون استشارة الطبيب."
          ],
          "sec8Title": "تخزين الدواء",
          "sec8": [
            "يحفظ بعيدا عن متناول الأطفال وفي العبوة الأصلية.",
            "لا يستخدم بعد تاريخ الانتهاء.",
            "سلم البقايا إلى الصيدلية."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Xarelto",
              "href": "https://pro.medicin.dk/medicin/praeparater/4568"
            },
            {
              "text": "pro.medicin.dk: Rivaroxaban",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/3381"
            },
            {
              "text": "sundhed.dk: مضادات التخثر (الأدوية المميعة للدم)",
              "href": "https://www.sundhed.dk/borger/patienthaandbogen/hjerte-og-blodkar/sygdomme/behandlinger/antikoagulationsbehandling-blodfortyndende-medicin/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    },
    {
      "slug": "zopiclon",
      "title": "Zopiclon: hurdo la'aan",
      "iconSvg": "<svg viewBox=\"0 0 64 64\" id=\"drugSvg\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"pillRed\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#ff8a7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#d63b2e\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillYellow\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"#f8df7a\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"#caa61a\"></stop>\r\n              </linearGradient>\r\n              <linearGradient id=\"pillShine\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                <stop offset=\"0%\" stop-color=\"rgba(255,255,255,0.95)\"></stop>\r\n                <stop offset=\"100%\" stop-color=\"rgba(255,255,255,0)\"></stop>\r\n              </linearGradient>\r\n            </defs>\r\n            <g transform=\"rotate(-45 32 32)\">\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"#ffffff\" opacity=\"0.22\"></rect>\r\n              <clipPath id=\"pillClip\">\r\n                <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\"></rect>\r\n              </clipPath>\r\n              <g clip-path=\"url(#pillClip)\">\r\n                <rect x=\"14\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillRed)\"></rect>\r\n                <rect x=\"32\" y=\"22\" width=\"18\" height=\"20\" fill=\"url(#pillYellow)\"></rect>\r\n                <rect x=\"30.8\" y=\"22\" width=\"2.4\" height=\"20\" fill=\"#ffffff\" opacity=\"0.9\"></rect>\r\n                <ellipse cx=\"24\" cy=\"27.5\" rx=\"10\" ry=\"4.2\" fill=\"url(#pillShine)\" opacity=\"0.55\"></ellipse>\r\n                <ellipse cx=\"40\" cy=\"36.5\" rx=\"8.5\" ry=\"3.5\" fill=\"#000000\" opacity=\"0.05\"></ellipse>\r\n              </g>\r\n              <rect x=\"14\" y=\"22\" width=\"36\" height=\"20\" rx=\"10\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"1.4\"></rect>\r\n            </g>\r\n          </svg>",
      "audio": {
        "so": "audio/Imozop.mp3",
        "ar": "audio/Imozop-arabisk.mp3"
      },
      "dosagePictogram": {
        "da": [
          { "type": "evening", "text": "15–30 min før sengetid" },
          { "type": "amount", "text": "7,5 mg (3,75 mg for ældre)" },
          { "type": "warn", "text": "Ikke ekstra dosis samme nat" }
        ],
        "en": [
          { "type": "evening", "text": "15–30 min before bedtime" },
          { "type": "amount", "text": "7.5 mg (3.75 mg for elderly)" },
          { "type": "warn", "text": "No extra dose the same night" }
        ],
        "so": [
          { "type": "evening", "text": "15-30 daqiiqo ka hor seexashada" },
          { "type": "amount", "text": "7.5 mg (3.75 mg dadka waayeelka ah)" },
          { "type": "warn", "text": "Ha qaadan qiyaas dheeraad ah habeenkaas" }
        ],
        "ar": [
          { "type": "evening", "text": "15–30 دقيقة قبل النوم" },
          { "type": "amount", "text": "7.5 ملغ (3.75 ملغ لكبار السن)" },
          { "type": "warn", "text": "لا جرعة إضافية في نفس الليلة" }
        ]
      },
      "sections": [
        {
          "variant": "use",
          "icon": "💊",
          "titleKey": "useTitle",
          "listKey": "useList"
        },
        {
          "variant": "dose",
          "icon": "⏰",
          "titleKey": "doseTitle",
          "listKey": "doseList"
        },
        {
          "variant": "side",
          "icon": "⚠",
          "titleKey": "sideTitle",
          "listKey": "sideList"
        },
        {
          "variant": "interact",
          "icon": "⇄",
          "titleKey": "interactTitle",
          "listKey": "interactList"
        },
        {
          "variant": "warn",
          "icon": "!",
          "titleKey": "warnTitle",
          "listKey": "warnList"
        },
        {
          "variant": "ramadan",
          "icon": "☾",
          "titleKey": "ramadanTitle",
          "listKey": "ramadanList"
        },
        {
          "variant": "food",
          "icon": "🍽",
          "titleKey": "foodTitle",
          "listKey": "foodList"
        },
        {
          "variant": "store",
          "icon": "⧉",
          "titleKey": "storeTitle",
          "listKey": "storeList"
        }
      ],
      "translations": {
        "so": {
          "pageTitle": "Zopiclon: hurdo la'aan",
          "hdrTitle": "Zopiclon: hurdo la'aan",
          "hdrSubtitle": "Waa warbixin sahlan oo ku saabsan daawadan, si bukaanka iyo qoysaskoodu ay si fudud u fahmaan.",
          "backLabel": "Ku laabo liiska daawooyinka",
          "langLabel": "Dooro luqadda:",
          "drugName": "Zopiclon: hurdo la'aan",
          "drugForm": "Kiniin afka laga qaato",
          "badgeText": "Akhris fudud oo kooban",
          "introBox": "Zopiclon waa daawo hurdada kaa caawin karta marka hurdo la'aantu noqoto dhibaato muddo gaaban ah. Waxay kaa caawin kartaa inaad si fudud u seexato, laakiin saameynteedu waxay sii jiri kartaa ilaa subaxda xigta dadka qaarkood. Sidaas darteed waa in si taxaddar leh loo isticmaalaa oo aan loo qaadan caado joogto ah.",
          "ibrahimTitle": "Talo gaar ah oo Ibraahim ka timid",
          "ibrahimText": "Waxaan bukaan badan ugu sharxaa sidan: daawadan waa in loo arkaa caawiye hurdada ah, ee ma aha xal joogto ah oo hurdo kasta lagu xalliyo. Haddii aad qaadato habeen kasta muddo dheer, jirku wuu la qabsan karaa. Sidaas darteed qaado keliya marka loo baahdo iyo sida dhakhtarku kuu faray, adigoo hubinaya inaad haysato waqti hurdo oo kugu filan ilaa subaxda.",
          "useTitle": "Isticmaalka",
          "useList": [
            "Zopiclon waxaa loo isticmaalaa hurdo la'aan muddo gaaban ah.",
            "Waxay kaa caawin kartaa inaad si fudud u seexato ama hurdada sii wadato habeenkii.",
            "Waxaa loogu talagalay muddo gaaban oo keliya, badanaa ugu badnaan 2 toddobaad. Haddii aad u baahan tahay muddo ka dheer, la hadal dhakhtarka."
          ],
          "doseTitle": "Qiyaasta iyo talooyinka Ibraahim",
          "doseList": [
            "Badanaa waxaa la qaataa hal mar fiidkii, 15 ilaa 30 daqiiqo ka hor hurdada.",
            "Qiyaasta dadka waaweyn badanaa waa 7.5 mg, laakiin dadka waayeelka ah ama dadka leh dhibaatooyin neefsasho badanaa waxay ku bilaabaan 3.75 mg.",
            "Qaado keliya marka aad diyaar u tahay inaad seexato oo aad haysato waqti hurdo oo kugu filan ilaa subaxda.",
            "Ha qaadan qiyaas labaad isla habeenkaas."
          ],
          "sideTitle": "Waxyeellooyinka",
          "sideList": [
            "Dhadhan qadhaadh ama bir u eg afka, af qallalan, madax-wareer ama hurdo badan subaxda dambe.",
            "Qaar waxay dareemi karaan wareer ama xusuus daciif ah subaxda xigta.",
            "Dhif ahaan, dadka qaarkood waxay sameyn karaan dhaqan aan caadi ahayn iyagoo aan si buuxda u baraarugsanayn."
          ],
          "interactTitle": "Isdhexgalka daawooyinka",
          "interactList": [
            "Ha ku darin khamri, opioid-yo ama daawooyin kale oo hurdo iyo dejin ah adigoon talo ka helin dhakhtarkaaga.",
            "Daawooyin qaar oo maskaxda saameeya waxay kordhin karaan saameynta daawadan.",
            "U sheeg dhakhtarkaaga ama farmashiyaha dhammaan daawooyinka aad qaadanayso."
          ],
          "warnTitle": "Digniino muhiim ah",
          "warnList": [
            "Waxay keeni kartaa hurdo, dawakh ama feejignaan yaraata maalinta xigta.",
            "Khatarta la qabsashada iyo ku tiirsanaanta daawadu way kordhi kartaa haddii muddo dheer la isticmaalo.",
            "12-ka saacadood ee ugu horreeya marka aad kiniinka qaadato ka dib, ha wadin gaari hana isticmaalin mashiin halis ah, xitaa haddii aad fiican tahay. Maalinta xigtana taxaddar.",
            "Ha joojin si kedis ah haddii aad si joogto ah u qaadanaysay muddo dheer adigoon la tashan dhakhtar.",
            "Ha qaadan zopiclon haddii neeftu si daran kaaga istaagto hurdada (søvnapnø), haddii neefsashadaadu aad u liidato, haddii aad qabto cudurka murqaha ee myasthenia gravis, ama haddii aad hore hurdo ugu socotay ama wax kale ugu samaysay hurdo daawada hurdada awgeed. Haddii ay taasi dhacdo, jooji oo wac dhakhtarkaaga."
          ],
          "ramadanTitle": "Ramadaan iyo soonka",
          "ramadanList": [
            "La hadal dhakhtarkaaga ka hor Ramadaan haddii aad si joogto ah u qaadato.",
            "Badanaa waxaa la qaataa fiidkii ka dib afurka marka aad seexanayso.",
            "Hubi inaad haysato waqti hurdo oo kugu filan si daalku uusan kuugu sii jirin maalinta xigta."
          ],
          "foodTitle": "Cunto iyo cabitaan",
          "foodList": [
            "Waxaa fiican in lagu qaato calool madhan. Ha ku qaadan cunto dufan badan leh.",
            "Ku qaado biyo.",
            "Ka fogow khamriga inta aad daawadan qaadanayso."
          ],
          "storeTitle": "Kaydinta daawada",
          "storeList": [
            "Ku hay meel ka fog carruurta, kana hooseysa 25°C.",
            "Ku hay baakadka asalka ah si looga ilaaliyo huurka.",
            "Ha isticmaalin daawada haddii taariikhda dhicitaankeeda la dhaafay."
          ],
          "sourcesTitle": "Ilaha xogta",
          "sourcesText": "Qoraalkan waxaa loo qoray si gaar ah oo sahlan, laakiin xogta caafimaadku waxay ku salaysan tahay ilo rasmi ah.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Zopiclon",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1055"
            },
            {
              "text": "min.medicin.dk: Zopiclon",
              "href": "https://min.medicin.dk/medicin/praeparater/3662"
            },
            {
              "text": "sundhed.dk: Hurdo la'aan",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/sjaelland/almen-praksis/patientbehandling/laegemidler/basislisten-sjaelland/basislisten-efter-o-z/soevnloeshed/"
            }
          ],
          "footerNote": "Qoraalkan waxaa diyaariyay farmashiiste: Ibraahim Dahir Xanaf. Qoraalka waa mid waxbarasho ah, mana beddelayo talada dhakhtarkaaga ama farmashiyaha."
        },
        "da": {
          "pageTitle": "Zopiclon: søvnløshed",
          "hdrTitle": "Zopiclon: søvnløshed",
          "hdrSubtitle": "En let og personlig forklaring på medicinen, så patienter og familier bedre kan forstå behandlingen.",
          "backLabel": "Tilbage til medicinlisten",
          "langLabel": "Vælg sprog:",
          "drugName": "Zopiclon: søvnløshed",
          "drugForm": "Tablet til oral brug",
          "badgeText": "Kort og letlæselig",
          "introBox": "Zopiclon er en sovemedicin, som kan hjælpe ved kortvarig søvnløshed. Den kan gøre det lettere at falde i søvn, men virkningen kan hos nogle mærkes næste morgen. Derfor skal den bruges med omtanke og helst kun i en begrænset periode.",
          "ibrahimTitle": "Ibrahims forklaring fra apoteket",
          "ibrahimText": "Jeg plejer at forklare det sådan: denne medicin skal ses som en hjælp til søvnen, ikke som en fast løsning på alle søvnproblemer. Hvis man bruger den for ofte eller for længe, kan kroppen vænne sig til den. Derfor er det vigtigt at tage den som aftalt og kun, når man faktisk har mulighed for at sove længe nok bagefter.",
          "useTitle": "Anvendelse",
          "useList": [
            "Zopiclon bruges mod kortvarig søvnløshed.",
            "Den kan hjælpe dig med at falde i søvn eller sove igennem om natten.",
            "Den er kun til kort tids brug, normalt højst 2 uger. Har du brug for den i længere tid, så tal med lægen."
          ],
          "doseTitle": "Dosering og Ibrahims råd",
          "doseList": [
            "Den tages normalt én gang om aftenen, 15 til 30 minutter før sengetid.",
            "Den almindelige dosis for voksne er ofte 7,5 mg, men ældre eller personer med vejrtrækningsproblemer starter ofte med 3,75 mg.",
            "Tag den kun, når du er klar til at sove og har tid til flere timers søvn.",
            "Tag ikke en ekstra dosis samme nat."
          ],
          "sideTitle": "Bivirkninger",
          "sideList": [
            "Bitter eller metallisk smag i munden, mundtørhed, svimmelhed eller træthed næste morgen.",
            "Nogle kan opleve forvirring eller nedsat hukommelse morgenen efter.",
            "I sjældne tilfælde kan man have usædvanlig adfærd uden at være helt vågen."
          ],
          "interactTitle": "Interaktioner",
          "interactList": [
            "Undgå alkohol, opioider og andre sovende eller sløvende lægemidler uden aftale med lægen.",
            "Visse lægemidler, der påvirker hjernen, kan forstærke virkningen af Zopiclon.",
            "Fortæl altid lægen eller apoteket om al den medicin, du bruger."
          ],
          "warnTitle": "Vigtige advarsler",
          "warnList": [
            "Det kan give døsighed, svimmelhed eller nedsat opmærksomhed dagen efter.",
            "Risikoen for tilvænning og afhængighed øges ved længere tids brug.",
            "Kør ikke bil, og brug ikke farlige maskiner de første 12 timer efter tabletten, heller ikke selv om du føler dig frisk. Vær også forsigtig dagen efter.",
            "Stop ikke pludseligt efter længere tids fast brug uden lægens vurdering.",
            "Tag ikke zopiclon, hvis du har svær søvnapnø, meget dårlig vejrtrækning eller muskelsygdommen myasthenia gravis, eller hvis du før har gået i søvne eller gjort andre ting i søvne af sovemedicin. Sker det, så stop, og ring til lægen."
          ],
          "ramadanTitle": "Ramadan og faste",
          "ramadanList": [
            "Tal med lægen før Ramadan, hvis du bruger medicinen regelmæssigt.",
            "Den tages ofte om aftenen efter iftar, når du skal sove.",
            "Sørg for at have tid nok til søvn, så du ikke er påvirket næste dag."
          ],
          "foodTitle": "Mad og drikke",
          "foodList": [
            "Det er bedst at tage den på tom mave eller væk fra meget fed mad.",
            "Synk tabletten med vand.",
            "Undgå alkohol sammen med denne medicin."
          ],
          "storeTitle": "Opbevaring",
          "storeList": [
            "Opbevar medicinen utilgængeligt for børn og under 25°C.",
            "Opbevar den i original emballage for at beskytte mod fugt.",
            "Brug ikke medicinen efter udløbsdatoen."
          ],
          "sourcesTitle": "Kilder",
          "sourcesText": "Teksten er skrevet i et personligt og let sprog, men bygger fagligt på officielle kilder.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Zopiclon",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1055"
            },
            {
              "text": "min.medicin.dk: Zopiclon",
              "href": "https://min.medicin.dk/medicin/praeparater/3662"
            },
            {
              "text": "sundhed.dk: Søvnløshed",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/sjaelland/almen-praksis/patientbehandling/laegemidler/basislisten-sjaelland/basislisten-efter-o-z/soevnloeshed/"
            }
          ],
          "footerNote": "Denne tekst er udarbejdet af farmakonom: Ibrahim Dahir Hanaf. Teksten er vejledende og erstatter ikke lægens eller apotekets rådgivning."
        },
        "en": {
          "pageTitle": "Zopiclone: insomnia",
          "hdrTitle": "Zopiclone: insomnia",
          "hdrSubtitle": "A simple and personal explanation of the medicine for patients and families.",
          "backLabel": "Back to medication list",
          "langLabel": "Select language:",
          "drugName": "Zopiclone: insomnia",
          "drugForm": "Oral tablet",
          "badgeText": "Short and easy to read",
          "introBox": "Zopiclone is a sleeping medicine that may help with short-term insomnia. It can make it easier to fall asleep, but in some people the effect may still be felt the next morning. That is why it should be used carefully and preferably only for a limited period.",
          "ibrahimTitle": "Ibrahim's pharmacy advice",
          "ibrahimText": "I often explain it like this: this medicine should be seen as a helper for sleep, not as a permanent solution to every sleep problem. If it is used too often or for too long, the body can get used to it. That is why it is important to take it exactly as agreed and only when you actually have enough time to sleep afterwards.",
          "useTitle": "Use",
          "useList": [
            "Zopiclone is used for short-term insomnia.",
            "It may help you fall asleep or stay asleep during the night.",
            "It is only for short-term use, normally no more than 2 weeks. If you need it for longer, talk to your doctor."
          ],
          "doseTitle": "Dosage and Ibrahim's advice",
          "doseList": [
            "It is usually taken once in the evening, 15 to 30 minutes before bedtime.",
            "The usual adult dose is often 7.5 mg, but older adults or people with breathing problems often start at 3.75 mg.",
            "Take it only when you are ready to sleep and have time for several hours of rest.",
            "Do not take an extra dose the same night."
          ],
          "sideTitle": "Side effects",
          "sideList": [
            "Bitter or metallic taste in the mouth, dry mouth, dizziness, or sleepiness the next morning.",
            "Some people may feel confused or have reduced memory the following morning.",
            "In rare cases, unusual behaviour may happen without being fully awake."
          ],
          "interactTitle": "Drug interactions",
          "interactList": [
            "Avoid alcohol, opioids, and other sleeping or sedating medicines unless agreed with your doctor.",
            "Some medicines that affect the brain may increase the effect of Zopiclone.",
            "Always tell your doctor or pharmacist about all medicines you use."
          ],
          "warnTitle": "Important warnings",
          "warnList": [
            "It may cause drowsiness, dizziness, or reduced alertness the next day.",
            "The risk of dependence and habit formation increases with longer use.",
            "Do not drive or use dangerous machinery for the first 12 hours after taking the tablet, even if you feel fine. Be careful the next day too.",
            "Do not stop suddenly after longer regular use without medical advice.",
            "Do not take zopiclone if you have severe sleep apnoea, very poor breathing or the muscle disease myasthenia gravis, or if you have ever sleepwalked or done other things in your sleep after taking sleeping pills. If this happens, stop and call your doctor."
          ],
          "ramadanTitle": "Ramadan and fasting",
          "ramadanList": [
            "Talk with your doctor before Ramadan if you use the medicine regularly.",
            "It is often taken in the evening after iftar when you are going to sleep.",
            "Make sure you have enough time to sleep so you are not still affected the next day."
          ],
          "foodTitle": "Food and drink",
          "foodList": [
            "It is best taken on an empty stomach or away from very fatty meals.",
            "Swallow the tablet with water.",
            "Avoid alcohol with this medicine."
          ],
          "storeTitle": "Storage",
          "storeList": [
            "Keep out of reach of children and store below 25°C.",
            "Keep in the original packaging to protect from moisture.",
            "Do not use after the expiry date."
          ],
          "sourcesTitle": "Sources",
          "sourcesText": "This text is written in a personal and simple style, but the medical information is based on official sources.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Zopiclon",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1055"
            },
            {
              "text": "min.medicin.dk: Zopiclon",
              "href": "https://min.medicin.dk/medicin/praeparater/3662"
            },
            {
              "text": "sundhed.dk: Insomnia",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/sjaelland/almen-praksis/patientbehandling/laegemidler/basislisten-sjaelland/basislisten-efter-o-z/soevnloeshed/"
            }
          ],
          "footerNote": "This text was prepared by pharmaconomist Ibrahim Dahir Hanaf. It is educational and does not replace advice from your doctor or pharmacist."
        },
        "ar": {
          "pageTitle": "زوبيكلون: الأرق",
          "hdrTitle": "زوبيكلون: الأرق",
          "hdrSubtitle": "شرح مبسط وواضح عن هذا الدواء، لمساعدة المرضى وعائلاتهم على فهم العلاج بسهولة.",
          "backLabel": "العودة إلى قائمة الأدوية",
          "langLabel": "اختر اللغة:",
          "drugName": "زوبيكلون: الأرق",
          "drugForm": "أقراص فموية",
          "badgeText": "مختصر وسهل القراءة",
          "introBox": "زوبيكلون دواء مساعد على النوم يمكن استخدامه في حالات الأرق قصيرة المدة. قد يسهّل عليك النوم، لكن بعض الناس قد يشعرون بتأثيره في صباح اليوم التالي. لذلك يجب استخدامه بحذر ولمدة محدودة قدر الإمكان.",
          "ibrahimTitle": "نصيحة خاصة من إبراهيم",
          "ibrahimText": "أنا أشرحها لكثير من المرضى بهذه الصورة: هذا الدواء مساعد على النوم، لكنه ليس حلا دائما لكل مشاكل النوم. إذا استعمل كثيرا أو لفترة طويلة، فقد يعتاد عليه الجسم. لذلك من المهم أن يؤخذ فقط حسب الخطة العلاجية وعندما يكون لديك وقت كاف للنوم بعده.",
          "useTitle": "الاستخدام",
          "useList": [
            "يستخدم زوبيكلون لعلاج الأرق لفترة قصيرة.",
            "قد يساعدك على النوم أو الاستمرار في النوم أثناء الليل.",
            "وهو مخصص للاستعمال لفترة قصيرة فقط، وعادةً لا تزيد على أسبوعين. إذا احتجت إليه لفترة أطول، فتحدث مع الطبيب."
          ],
          "doseTitle": "الجرعة ونصائح إبراهيم",
          "doseList": [
            "يؤخذ عادة مرة واحدة مساء قبل النوم بـ 15 إلى 30 دقيقة.",
            "الجرعة المعتادة للبالغين غالبا 7.5 ملغ، لكن كبار السن أو من لديهم مشاكل في التنفس يبدأون غالبا بجرعة 3.75 ملغ.",
            "خذه فقط عندما تكون مستعدا للنوم ولديك وقت كاف لعدة ساعات من الراحة.",
            "لا تأخذ جرعة إضافية في الليلة نفسها."
          ],
          "sideTitle": "الآثار الجانبية",
          "sideList": [
            "طعم مر أو معدني في الفم، جفاف الفم، دوخة أو نعاس في صباح اليوم التالي.",
            "قد يشعر بعض الناس بالارتباك أو ضعف الذاكرة في صباح اليوم التالي.",
            "وفي حالات نادرة قد تحدث تصرفات غير معتادة دون أن يكون الشخص مستيقظا بالكامل."
          ],
          "interactTitle": "التداخلات الدوائية",
          "interactList": [
            "تجنب الكحول والأفيونات والأدوية الأخرى المنومة أو المهدئة إلا بعد استشارة الطبيب.",
            "بعض الأدوية التي تؤثر في الدماغ قد تزيد تأثير زوبيكلون.",
            "أخبر الطبيب أو الصيدلي دائما بجميع الأدوية التي تستعملها."
          ],
          "warnTitle": "تحذيرات مهمة",
          "warnList": [
            "قد يسبب النعاس أو الدوخة أو قلة الانتباه في اليوم التالي.",
            "يزداد خطر التعود على الدواء والاعتماد عليه مع الاستعمال الطويل.",
            "لا تقد السيارة ولا تستخدم الآلات الخطرة خلال أول 12 ساعة بعد تناول القرص، حتى لو شعرت بأنك بخير. وكن حذرًا في اليوم التالي أيضًا.",
            "لا توقفه فجأة بعد الاستعمال المنتظم لفترة طويلة دون استشارة طبية.",
            "لا تتناول زوبيكلون إذا كنت تعاني من انقطاع شديد في التنفس أثناء النوم، أو ضعف شديد في التنفس، أو مرض العضلات المسمى الوهن العضلي الوبيل (myasthenia gravis)، أو إذا سبق أن مشيت أو قمت بأشياء أخرى وأنت نائم بسبب أدوية النوم. إذا حدث ذلك، فتوقف عن الدواء واتصل بطبيبك."
          ],
          "ramadanTitle": "رمضان والصيام",
          "ramadanList": [
            "تحدث مع طبيبك قبل رمضان إذا كنت تستخدم الدواء بانتظام.",
            "يؤخذ غالبا مساء بعد الإفطار عند الاستعداد للنوم.",
            "تأكد من أن لديك وقتا كافيا للنوم حتى لا يستمر التأثير إلى اليوم التالي."
          ],
          "foodTitle": "الطعام والشراب",
          "foodList": [
            "يفضل تناوله على معدة فارغة أو بعيدا عن الوجبات الدسمة.",
            "خذ القرص مع الماء.",
            "تجنب الكحول مع هذا الدواء."
          ],
          "storeTitle": "تخزين الدواء",
          "storeList": [
            "يحفظ بعيدا عن متناول الأطفال وتحت 25°م.",
            "احفظه في العبوة الأصلية للحماية من الرطوبة.",
            "لا يستخدم بعد تاريخ الانتهاء."
          ],
          "sourcesTitle": "المصادر",
          "sourcesText": "هذا النص مكتوب بأسلوب مبسط، لكن المعلومات الطبية فيه تستند إلى مصادر رسمية.",
          "sourcesList": [
            {
              "text": "pro.medicin.dk: Zopiclon",
              "href": "https://pro.medicin.dk/Medicin/Indholdsstoffer/1055"
            },
            {
              "text": "min.medicin.dk: Zopiclon",
              "href": "https://min.medicin.dk/medicin/praeparater/3662"
            },
            {
              "text": "sundhed.dk: الأرق",
              "href": "https://www.sundhed.dk/sundhedsfaglig/information-til-praksis/sjaelland/almen-praksis/patientbehandling/laegemidler/basislisten-sjaelland/basislisten-efter-o-z/soevnloeshed/"
            }
          ],
          "footerNote": "تم إعداد هذا النص من قبل فني صيدلي: إبراهيم ظاهر حنف. هذا النص للتوعية فقط ولا يغني عن نصيحة الطبيب أو الصيدلي."
        }
      }
    }
];

// Kun til ældre/stray kode, der evt. forventer den gamle, kombinerede
// form — selve app-koden bør importere siteIndex/siteMedicines direkte.
export const siteData = { index: siteIndex, medicines: siteMedicines };

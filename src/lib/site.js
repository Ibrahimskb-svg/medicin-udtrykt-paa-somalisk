// Denne fil må IKKE importere ../data/site-data (494KB, alle 25 medicin ×
// 4 sprog) eller noget, der gør — kun sprog-tema-/UI-tekst-/ikon-relaterede
// værdier, som enhver side (inkl. cookiepolitik, persondatapolitik,
// dashboard) har brug for via fx AppNavbar. Funktioner der faktisk slår en
// medicin op bor i ./site-data-access i stedet, så de sider, der ikke har
// brug for dem, ikke tvinges til at bundle hele medicin-databasen.
export const languages = ["so", "da", "en", "ar"];
export const rtlLanguages = new Set(["ar"]);
export const arabicAudioLabel = "استمع إلى التسجيل";


// Sprogvælgerens egen farve pr. sprog — accent1 bruges normalt, men for
// engelsk er accent1 bevidst mørk/dæmpet andre steder på sitet (kontrast-
// krav til tekst på hvid baggrund). Her, hvor farven kun bruges som en
// gennemsigtig baggrundstone (ikke tekst på hvid), giver accent2 (en mere
// levende rød) mere "pop" og gør alle fire sprog lige så livlige.
export function pickerAccent(code, theme) {
  return code === "en" ? theme.accent2 : theme.accent1;
}

export const languageThemes = {
  so: {
    // Original #00a676 gav kun 3.13:1 mod hvid som tekstfarve (AudioButton
    // m.fl. bruger accent1 direkte som color, ikke kun baggrund) — WCAG AA
    // kræver 4.5:1. accent1/accent er derfor mørknet ens, som de var før.
    accent1: "#00855e",
    accent2: "#0b6b57",
    accent: "#00855e",
    flash: "#d1fae5",
    badgeBg: "#d1fae5",
    badgeText: "#0b6b57",
    soft: "#ecfdf5",
    softBorder: "#6ee7b7",
    link: "#00855e",
    drugIconBg: "#ecfdf5",
    drugIconBorder: "#6ee7b7",
    langBarAccent: "#00a676",
    sourceBorderAccent: "#0b6b57",
    heroBg: "linear-gradient(135deg, #0A7A73 0%, #0D9488 50%, #0E7FC0 100%)",
  },
  da: {
    // Samme kontrast-fix som so: #0ea5e9 er kun 2.77:1 mod hvid som tekstfarve
    // (bruges bl.a. direkte i AudioButton's color-egenskab, ikke kun baggrund).
    accent1: "#0b7caf",
    // #60a5fa gav kun 2.54:1 mod hvid — AudioButton (sekundær) bruger den
    // både som kant og som baggrund bag et hvidt ikon, hvor WCAG 1.4.11
    // (ikke-tekst-kontrast) kræver mindst 3:1. #3b82f6 giver 3.68:1.
    accent2: "#3b82f6",
    accent: "#0b7caf",
    flash: "#e0f2fe",
    badgeBg: "#e0f2fe",
    badgeText: "#0369a1",
    soft: "#f0f9ff",
    softBorder: "#bae6fd",
    link: "#0b7caf",
    drugIconBg: "#f0f9ff",
    drugIconBorder: "#bae6fd",
    langBarAccent: "#0ea5e9",
    sourceBorderAccent: "#3b82f6",
    heroBg: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 50%, #60a5fa 100%)",
  },
  en: {
    accent1: "#7f1d1d",
    accent2: "#b91c1c",
    accent: "#7f1d1d",
    flash: "#fee2e2",
    badgeBg: "#fee2e2",
    badgeText: "#7f1d1d",
    soft: "#fef2f2",
    softBorder: "#fecaca",
    link: "#b91c1c",
    drugIconBg: "#fef2f2",
    drugIconBorder: "#fecaca",
    langBarAccent: "#7f1d1d",
    sourceBorderAccent: "#b91c1c",
    heroBg: "linear-gradient(135deg, #450a0a 0%, #7f1d1d 50%, #b91c1c 100%)",
  },
  ar: {
    accent1: "#c2410c",
    // #fb923c gav kun 2.26:1 mod hvid — AudioButton (sekundær) bruger den
    // både som kant og som baggrund bag et hvidt ikon, hvor WCAG 1.4.11
    // (ikke-tekst-kontrast) kræver mindst 3:1. #ea580c giver 3.56:1.
    accent2: "#ea580c",
    accent: "#c2410c",
    flash: "#ffedd5",
    badgeBg: "#ffedd5",
    badgeText: "#9a3412",
    soft: "#fff7ed",
    softBorder: "#fed7aa",
    link: "#c2410c",
    drugIconBg: "#fff7ed",
    drugIconBorder: "#fed7aa",
    langBarAccent: "#c2410c",
    sourceBorderAccent: "#ea580c",
    heroBg: "linear-gradient(135deg, #431407 0%, #c2410c 50%, #fb923c 100%)",
  },
};

export const uiText = {
  so: {
    navbarTitle: "somalimed",
    heroEyebrow: "Hagitaan fudud oo casri ah",
    heroFormatLabel: "Qaab",
    heroFormatValue: "Qoraal kooban, cod iyo sharaxaad sahlan",
    heroFocusLabel: "Ujeeddo",
    heroFocusValue: "Helitaanka xogta daawada si degdeg ah oo kalsooni leh",
    libraryEyebrow: "Maktabad",
    medicinePill: "Daawo",
    openDetails: "Fur faahfaahinta",
    quickInfoToggle: "Arag warbixin kooban",
    quickInfoHide: "Qari warbixinta kooban",
    nowLabel: "Hadda",
    searchLabel: "Raadi",
    searchPlaceholder: "Raadi magaca daawada ama qaybta...",
    categoryLabel: "Qayb",
    allCategories: "Dhammaan",
    clearFilters: "Nadiifi",
    didYouMean: "Magacaas ma aannaan helin. Ma tan baad raadinaysay? Hubi magaca ku qoran baakadka.",
    noResultsTitle: "Wax natiijo ah lama helin",
    noResultsBody: "Isku day magac kale ama ka saar filtarrada.",
    medicinesStat: "daawo",
    languagesStat: "luuqadood",
    videoEyebrow: "Muuqaal",
    videoTitle: "Arag sida loo isticmaalo Somalimed",
    videoSubtitle: "Dooro luuqaddaada oo arag muuqaal gaaban",
    videoTabSo: "Af-Soomaali",
    videoTabDa: "Af-Deenish",
    videoTabEn: "Af-Ingiriis",
    videoTabAr: "Af-Carabi",
    voiceLabel: "Codka raadi",
    voiceListening: "Waan dhegaysanayaa...",
    voiceErrorDenied: "Idanka mikirifoonka lama helin. Fadlan ogolow.",
    voiceErrorNoSpeech: "Wax cod ah lama helin. Isku day mar kale.",
    voiceErrorGeneric: "Wax baa qaldamay. Isku day mar kale.",
    photoLabel: "Sawir baakadda daawada",
    photoProcessing: "Waan akhrinayaa sawirka...",
    photoNotFoundTitle: "Daawadan lama helin liiska",
    photoNotFoundBody: "Daawadan lagama helin 25-ka daawo ee liiska hadda, laakiin Ibraahim wuxuu si joogto ah ugu dari doonaa daawooyin cusub. Isku day sawir kale, ama raadi magaca daawada gacanta.",
    photoErrorGeneric: "Wax baa qaldamay markii sawirka la akhrinayay. Isku day mar kale.",
  },
  da: {
    navbarTitle: "somalimed",
    heroEyebrow: "En moderne og enkel guide",
    heroFormatLabel: "Format",
    heroFormatValue: "Korte forklaringer, lyd og let sprog",
    heroFocusLabel: "Fokus",
    heroFocusValue: "Hurtig og tryg adgang til oplysninger om din medicin",
    libraryEyebrow: "Bibliotek",
    medicinePill: "Medicin",
    openDetails: "Åbn detaljer",
    quickInfoToggle: "Se kort info",
    quickInfoHide: "Skjul kort info",
    nowLabel: "Nu",
    searchLabel: "Søg",
    searchPlaceholder: "Søg efter medicin eller kategori...",
    categoryLabel: "Kategori",
    allCategories: "Alle",
    clearFilters: "Nulstil",
    didYouMean: "Vi fandt ikke det navn. Mente du en af disse? Tjek navnet på din æske.",
    noResultsTitle: "Ingen resultater",
    noResultsBody: "Prøv et andet søgeord eller fjern filtrene.",
    medicinesStat: "lægemidler",
    languagesStat: "sprog",
    videoEyebrow: "Guide",
    videoTitle: "Se, hvordan du bruger SomaliMed",
    videoSubtitle: "Vælg dit sprog og se en kort videoguide",
    videoTabSo: "Somalisk",
    videoTabDa: "Dansk",
    videoTabEn: "Engelsk",
    videoTabAr: "Arabisk",
    voiceLabel: "Søg med stemme",
    voiceListening: "Lytter...",
    voiceErrorDenied: "Mikrofonadgang blev ikke givet. Tillad venligst adgang.",
    voiceErrorNoSpeech: "Hørte ikke noget. Prøv igen.",
    voiceErrorGeneric: "Noget gik galt. Prøv igen.",
    photoLabel: "Fotografer medicinæske",
    photoProcessing: "Læser billedet...",
    photoNotFoundTitle: "Denne medicin er ikke på listen endnu",
    photoNotFoundBody: "Vi kunne ikke finde denne medicin blandt de 25 på listen lige nu, men Ibrahim tilføjer løbende flere. Prøv et andet billede, eller søg efter navnet manuelt.",
    photoErrorGeneric: "Noget gik galt under læsning af billedet. Prøv igen.",
  },
  en: {
    navbarTitle: "somalimed",
    heroEyebrow: "A modern and simple guide",
    heroFormatLabel: "Format",
    heroFormatValue: "Short explanations, audio and plain language",
    heroFocusLabel: "Focus",
    heroFocusValue: "Fast and reliable access to medicine information",
    libraryEyebrow: "Library",
    medicinePill: "Medicine",
    openDetails: "Open details",
    quickInfoToggle: "See a quick summary",
    quickInfoHide: "Hide quick summary",
    nowLabel: "Now",
    searchLabel: "Search",
    searchPlaceholder: "Search medicine or category...",
    categoryLabel: "Category",
    allCategories: "All",
    clearFilters: "Reset",
    didYouMean: "We could not find that name. Did you mean one of these? Check the name on your box.",
    noResultsTitle: "No results found",
    noResultsBody: "Try another keyword or remove the filters.",
    medicinesStat: "Medicines",
    languagesStat: "Languages",
    videoEyebrow: "Guide",
    videoTitle: "See how to use Somalimed",
    videoSubtitle: "Choose your language and watch a short video guide",
    videoTabSo: "Somali",
    videoTabDa: "Danish",
    videoTabEn: "English",
    videoTabAr: "Arabic",
    voiceLabel: "Search by voice",
    voiceListening: "Listening...",
    voiceErrorDenied: "Microphone access wasn't granted. Please allow access.",
    voiceErrorNoSpeech: "Didn't catch that. Try again.",
    voiceErrorGeneric: "Something went wrong. Try again.",
    photoLabel: "Photograph medicine box",
    photoProcessing: "Reading the photo...",
    photoNotFoundTitle: "This medicine isn't on the list yet",
    photoNotFoundBody: "We couldn't find this medicine among the 25 currently on the list, but Ibrahim keeps adding more over time. Try another photo, or search for the name manually.",
    photoErrorGeneric: "Something went wrong while reading the photo. Try again.",
  },
  ar: {
    navbarEyebrow: "دليل رقمي",
    navbarTitle: "somalimed",
    heroEyebrow: "دليل حديث وبسيط",
    heroFormatLabel: "الأسلوب",
    heroFormatValue: "شرح مختصر وصوت ولغة سهلة",
    heroFocusLabel: "التركيز",
    heroFocusValue: "وصول سريع وموثوق إلى معلومات الدواء",
    libraryEyebrow: "المكتبة",
    medicinePill: "دواء",
    openDetails: "افتح التفاصيل",
    quickInfoToggle: "عرض ملخص سريع",
    quickInfoHide: "إخفاء الملخص السريع",
    nowLabel: "الان",
    searchLabel: "بحث",
    searchPlaceholder: "ابحث عن دواء أو فئة...",
    categoryLabel: "الفئة",
    allCategories: "الكل",
    clearFilters: "إعادة ضبط",
    didYouMean: "لم نجد هذا الاسم. هل تقصد أحد هذه الأدوية؟ تحقق من الاسم على علبة الدواء.",
    noResultsTitle: "لا توجد نتائج",
    noResultsBody: "جرب كلمة أخرى أو أزل الفلاتر.",
    medicinesStat: "دواء",
    languagesStat: "لغات",
    videoEyebrow: "دليل",
    videoTitle: "شاهد كيف تستخدم Somalimed",
    videoSubtitle: "اختر لغتك وشاهد دليل فيديو قصير",
    videoTabSo: "الصومالية",
    videoTabDa: "الدنماركية",
    videoTabEn: "الإنجليزية",
    videoTabAr: "العربية",
    voiceLabel: "البحث بالصوت",
    voiceListening: "جارٍ الاستماع...",
    voiceErrorDenied: "لم يتم منح إذن الميكروفون. يرجى السماح بالوصول.",
    voiceErrorNoSpeech: "لم يتم التقاط أي صوت. حاول مرة أخرى.",
    voiceErrorGeneric: "حدث خطأ ما. حاول مرة أخرى.",
    photoLabel: "البحث بالصورة",
    photoProcessing: "جارٍ قراءة الصورة...",
    photoNotFoundTitle: "هذا الدواء غير موجود في القائمة بعد",
    photoNotFoundBody: "لم نتمكن من العثور على هذا الدواء ضمن الأدوية المتوفرة حاليا في القائمة (25 دواء)، لكن إبراهيم يضيف المزيد باستمرار. جرّب صورة أخرى، أو ابحث عن الاسم يدويا.",
    photoErrorGeneric: "حدث خطأ أثناء قراءة الصورة. حاول مرة أخرى.",
  },
};

const LANGUAGE_NAME_KEYS = { so: "videoTabSo", da: "videoTabDa", en: "videoTabEn", ar: "videoTabAr" };

// Sprognavnene vises på det aktive UI-sprog (ikke altid dansk) — genbruger
// videoTab-oversættelserne, som allerede findes korrekt på alle 4 sprog.
export function getLanguageName(uiLanguage, code) {
  const t = uiText[uiLanguage] ?? uiText.so;
  return t[LANGUAGE_NAME_KEYS[code]];
}

export const sectionIcons = {
  use: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/>
    <path d="m8.5 8.5 7 7"/>
  </svg>`,
  dose: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>`,
  side: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
    <path d="M12 9v4"/>
    <path d="M12 17h.01"/>
  </svg>`,
  interact: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m17 2 4 4-4 4"/>
    <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
    <path d="m7 22-4-4 4-4"/>
    <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
  </svg>`,
  warn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>`,
  ramadan: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>`,
  food: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
    <path d="M7 2v20"/>
    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
  </svg>`,
  store: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/>
    <path d="M12 22V12"/>
  </svg>`,
};

export const sectionStyles = {
  use: "bg-emerald-50/90",
  dose: "bg-sky-50/90",
  side: "bg-amber-50/90",
  interact: "bg-violet-50/90",
  warn: "bg-rose-50/90",
  ramadan: "bg-fuchsia-50/90",
  food: "bg-green-50/90",
  store: "bg-slate-50/90",
};

// ── Translated display names ───────────────────────────────────────────────
export const SLUG_DISPLAY_NAMES = {
  amlodipin:        { da:"Amlodipin",                             en:"Amlodipine",                          ar:"أملوديبين",                              so:"Amlodipin" },
  hjertemagnyl:     { da:"Hjertemagnyl (Acetylsalicylsyre, ASA)", en:"Aspirin (Acetylsalicylic acid, ASA)", ar:"أسبرين (حمض أسيتيل الساليسيليك، ASA)", so:"Hjertemagnyl (Acetylsalicylsyre, ASA)" },
  zopiclon:         { da:"Zopiclon",                              en:"Zopiclone",                           ar:"زوبيكلون",                               so:"Zopiclon" },
  lamotrigin:       { da:"Lamotrigin",                            en:"Lamotrigine",                         ar:"لاموتريجين",                             so:"Lamotrigin" },
  pantoprazol:      { da:"Pantoprazol",                           en:"Pantoprazole",                        ar:"بانتوبرازول",                            so:"Pantoprazol" },
  quetiapin:        { da:"Quetiapin",                             en:"Quetiapine",                          ar:"كويتيابين",                              so:"Quetiapin" },
  sertralin:        { da:"Sertralin",                             en:"Sertraline",                          ar:"سيرترالين",                              so:"Sertralin" },
  ventoline:        { da:"Ventoline (Salbutamol)",                en:"Ventolin (Salbutamol)",               ar:"فنتولين (سالبوتامول)",                   so:"Ventoline (Salbutamol)" },
  morfin_injektion: { da:"Morfin (injektion)",                    en:"Morphine (injection)",                ar:"مورفين (حقن)",                           so:"Morfin (irbad)" },
  morfin_tablet:    { da:"Morfin (tablet)",                       en:"Morphine (tablet)",                   ar:"مورفين (قرص)",                           so:"Morfin (kiniin)" },
  // Hedder det samme på dansk, somalisk og engelsk — kun arabisk skrives anderledes.
  atorvastatin:     { ar:"أتورفاستاتين" },
  diclofenac:       { ar:"ديكلوفيناك" },
  eliquis:          { ar:"إليكويس (أبيكسابان)" },
  enalapril:        { ar:"إنالابريل" },
  ibuprofen:        { ar:"إيبوبروفين" },
  insulin:          { ar:"إنسولين" },
  losartan:         { ar:"لوسارتان" },
  marevan:          { ar:"ماريفان (وارفارين)" },
  melatonin:        { ar:"ميلاتونين" },
  metformin:        { ar:"ميتفورمين" },
  metoprolol:       { ar:"ميتوبرولول" },
  naproxen:         { ar:"نابروكسين" },
  paracetamol:      { ar:"باراسيتامول" },
  symbicort:        { ar:"سيمبيكورت (بوديزونيد/فورموتيرول)" },
  xarelto:          { ar:"زاريلتو (ريفاروكسابان)" },
};

export function getDisplayName(slug, language, fallback) {
  const t = SLUG_DISPLAY_NAMES[slug];
  if (!t) return fallback;
  return t[language] ?? t.so ?? fallback;
}

// Samme farve pr. medicin som bruges i "Vælg medicin"-listen på forsiden —
// genbruges her så fx PDF'er af "Min medicinliste" matcher appens eget farveskema.
export const SLUG_ACCENT_COLORS = {
  amlodipin: "#DC2626", enalapril: "#DC2626", losartan: "#DC2626",
  metoprolol: "#E11D48",
  eliquis: "#7C3AED", marevan: "#7C3AED", xarelto: "#7C3AED",
  hjertemagnyl: "#6D28D9",
  atorvastatin: "#D97706",
  metformin: "#0284C7", insulin: "#0284C7",
  ventoline: "#0D9488", symbicort: "#0D9488",
  sertralin: "#8B5CF6",
  quetiapin: "#A855F7",
  lamotrigin: "#7C3AED",
  melatonin: "#4F46E5",
  zopiclon: "#6366F1",
  paracetamol: "#F59E0B",
  ibuprofen: "#EF4444", diclofenac: "#EF4444", naproxen: "#EF4444",
  morfin_tablet: "#059669", morfin_injektion: "#059669",
  pantoprazol: "#10B981",
};

export function getAccentColor(slug) {
  return SLUG_ACCENT_COLORS[slug] || "#0D9488";
}

// Disse 7 lægemidler har INTET konkret tal i deres egen tekst — kun
// "individuel dosis" eller "som ordineret/aftalt med lægen". Skemaet foreslår
// derfor ingen tidspunkter. DOCTOR_DEPENDENT_NOTE nedenfor siger, at det er
// lægens ordination, der gælder.
const DOCTOR_DEPENDENT_SLUGS = new Set([
  "xarelto",
  "diclofenac",
  "lamotrigin",
  "quetiapin",
  "ventoline",
  "morfin_tablet",
  "morfin_injektion",
]);

export function hasDoctorDependentDoseNote(slug) {
  return DOCTOR_DEPENDENT_SLUGS.has(slug);
}

"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { useLanguageRouting } from "../hooks/use-language-routing";
import { useScrollReveal } from "../hooks/use-scroll-reveal";
import { applyLanguageToDocument } from "../lib/language";
import { getDisplayName, uiText, languages } from "../lib/site";
import { getIndexData } from "../lib/site-data-access";
import { mergeIntoMyList } from "../lib/my-list";
import { ModalShell, LANG_THEME } from "./modal-shell";
import { BadgeCheck, BookOpen, GraduationCap, HeartPulse, Languages, Pill, RefreshCw, Stethoscope, UserRound, HeartHandshake } from "lucide-react";
import { PharmacyFinderModal } from "./pharmacy-finder-modal";
import { PrayerReminderModal } from "./prayer-reminder-modal";
import { Icon } from "./icon";
import { EmergencyNumbers } from "./emergency-numbers";
import { downloadReminderICS } from "../lib/reminder-ics";
import { searchMedicines } from "../lib/medicine-search";

// Udskyder disse til første faktiske åbning, i stedet for at lægge deres
// kode (ud over selve medicin-databasen, som denne fil allerede bruger til
// søgning/forsidelisten) i forsidens oprindelige indlæsning.
const MyListModal = dynamic(() => import("./my-list-modal").then((m) => m.MyListModal), { ssr: false });
const CounterCardsModal = dynamic(() => import("./counter-cards-modal").then((m) => m.CounterCardsModal), { ssr: false });
const SeverityCheckModal = dynamic(() => import("./severity-check-modal").then((m) => m.SeverityCheckModal), { ssr: false });
import { FAQ_DATA } from "../data/faq-data";
import { VoiceSearchButton } from "./voice-search-button";
import { MedicinePhotoButton } from "./medicine-photo-button";
import { TestimonialWall } from "./testimonial-wall";

const indexData = getIndexData();

// Stregikoner til "Om"-boksene, i rækkefølge efter punkterne i teksten.
const ABOUT_BULLET_ICONS = {
  me:   [GraduationCap, Stethoscope, BookOpen, HeartHandshake],
  site: [Pill, Languages, BadgeCheck, RefreshCw],
};

// ── Nav labels ─────────────────────────────────────────────────────────────
const NAV_LABELS = {
  da: { aboutMe:"Om mig", aboutSite:"Om Somalimed", faq:"Ofte stillede spørgsmål", feedback:"Feedback", contact:"Kontakt", tpi:"Inhalationsteknik", findPharmacy:"Find apotek", close:"Luk" },
  en: { aboutMe:"About me", aboutSite:"About Somalimed", faq:"FAQ", feedback:"Feedback", contact:"Contact", tpi:"Inhaler technique", findPharmacy:"Find a pharmacy", close:"Close" },
  so: { aboutMe:"Ku saabsan aniga", aboutSite:"Ku saabsan Somalimed", faq:"Su'aalaha inta badan la isweydiiyo", feedback:"Faallo", contact:"Xiriir", tpi:"Farsamada buufinta", findPharmacy:"Raadi farmashiye", close:"Xir" },
  ar: { aboutMe:"نبذة عني", aboutSite:"حول Somalimed", faq:"الأسئلة الشائعة", feedback:"ملاحظات", contact:"تواصل", tpi:"تقنية الاستنشاق", findPharmacy:"ابحث عن صيدلية", close:"إغلاق" },
};

const FAQ_MODAL_TITLE = {
  da: "FAQ — Ofte stillede spørgsmål",
  en: "FAQ — Frequently Asked Questions",
  so: "Su'aalaha inta badan la isweydiiyo",
  ar: "الأسئلة الشائعة",
};
// Vises når man åbner et ?list=-link delt af en anden (fx en pårørende) —
// se shareList() i my-list-modal.jsx for hvordan linket bliver til.
const SHARED_LIST_TEXT = {
  da: {
    title: (n) => `En medicinliste med ${n} ${n === 1 ? "medicinnavn" : "medicinnavne"} er delt med dig`,
    body: "Vil du tilføje den til din egen liste? Den lægges oven i det, du allerede har — intet bliver overskrevet.",
    add: "Tilføj til min liste",
    dismiss: "Nej tak",
    added: "Tilføjet til din medicinliste!",
  },
  en: {
    title: (n) => `A medicine list with ${n} ${n === 1 ? "medicine" : "medicines"} has been shared with you`,
    body: "Add it to your own list? It's added on top of what you already have — nothing gets overwritten.",
    add: "Add to my list",
    dismiss: "No thanks",
    added: "Added to your medicine list!",
  },
  so: {
    title: (n) => `Liis daawooyin ah oo ${n} ${n === 1 ? "daawo" : "daawooyin"} ku jiraan ayaa lagula wadaagay`,
    body: "Ma rabtaa inaad ku darto liiskaaga gaarka ah? Waxay ku dari doontaa wixii aad hore u haysatay — waxba lama tirtiri doono.",
    add: "Ku dar liiskayga",
    dismiss: "Maya mahadsanid",
    added: "Waxaa lagu daray liiskaaga daawooyinka!",
  },
  ar: {
    title: (n) => `تمت مشاركة قائمة أدوية تحتوي على ${n} ${n === 1 ? "دواء" : "أدوية"} معك`,
    body: "هل تريد إضافتها إلى قائمتك الخاصة؟ ستُضاف إلى ما لديك بالفعل — لن يُحذف شيء.",
    add: "أضف إلى قائمتي",
    dismiss: "لا شكرًا",
    added: "تمت الإضافة إلى قائمة أدويتك!",
  },
};

const GLOSSARY_LINK_TEXT = {
  da: { label: "Forstå dit apoteksbesøg", desc: "En kort ordliste over apoteksord — recept, tilskud m.fl." },
  en: { label: "Understand your pharmacy visit", desc: "A short glossary of Danish pharmacy words — prescription, reimbursement and more." },
  so: { label: "Faham booqashadaada farmashiyaha", desc: "Liis kooban oo ku saabsan ereyada Deenishka ah ee farmashiyaha — warqadda daawada, kaalmada daawada, iwm." },
  ar: { label: "افهم زيارتك للصيدلية", desc: "قائمة موجزة بمصطلحات الصيدلية الدنماركية — الوصفة الطبية، الدعم المالي وغيرها." },
};
// Samme titler som Min medicinliste-modalen selv bruger (my-list-modal.jsx),
// genbrugt her til hero-forhåndsvisningen i stedet for at opfinde ny tekst.
const MYLIST_CARD_TEXT = {
  da: "Min medicinliste",
  en: "My medicine list",
  so: "Liiska daawooyinkayga",
  ar: "قائمة أدويتي",
};
const COUNTER_CARDS_LINK_TEXT = {
  da: { label: "Skranke-kort", desc: "Store, hurtige kort til at spørge og forklare direkte til kunden." },
  en: { label: "Counter cards", desc: "Big, quick cards to ask and explain things directly to the customer." },
  so: { label: "Kaararka Su'aalaha Farmashiyaha", desc: "Kaararo waaweyn oo degdeg ah, lagu weydiiyo oo lagu sharaxo si toos ah macmiilka." },
  ar: { label: "بطاقات الصيدلية", desc: "بطاقات كبيرة وسريعة لسؤال العميل وشرح الأمور له مباشرة." },
};
const PRAYER_CARD_TEXT = {
  da: { label: "Suhoor/Iftar-påmindelse", desc: "Få en kalenderpåmindelse om dine medicintider, tilpasset Suhoor og Iftar i din by." },
  en: { label: "Suhoor/Iftar reminder", desc: "Get a calendar reminder for your medicine times, matched to Suhoor and Iftar in your city." },
  so: { label: "Xasuusinta Sahuur/Iftar", desc: "Hel xasuusin kalandar ah oo ku saabsan wakhtiyada daawooyinkaaga, loo habeeyay Sahuur iyo Iftar magaaladaada." },
  ar: { label: "تذكير السحور/الإفطار", desc: "احصل على تذكير تقويمي لمواعيد أدويتك، متوافق مع السحور والإفطار في مدينتك." },
};
const SEVERITY_BANNER_TEXT = {
  da: { label: "Er dette alvorligt?", desc: "Skriv et symptom og se med det samme om det er en almindelig bivirkning eller en advarsel — plus hvornår du altid skal ringe 112." },
  en: { label: "Is this serious?", desc: "Type a symptom and instantly see whether it's a common side effect or a warning — plus when to always call 112." },
  so: { label: "Tani ma halis ah?", desc: "Qor calaamad oo isla markiiba ogow haddii ay tahay waxyeello caadi ah ama digniin — iyo goorta aad had iyo jeer wici lahayd 112." },
  ar: { label: "هل هذا خطير؟", desc: "اكتب عرضًا واعرف فورًا إن كان عرضًا جانبيًا شائعًا أو تحذيرًا — بالإضافة إلى متى يجب الاتصال بالرقم 112 دائمًا." },
};



// ── Contact data ───────────────────────────────────────────────────────────
const CONTACT_DATA = {
  da: {
    intro: "Har du spørgsmål om et lægemiddel eller feedback på siden? Du er altid velkommen til at skrive — jeg svarer typisk inden for 1–2 hverdage.",
    chatTitle: "Chat direkte med Ibrahim",
    chatDesc: "Du kan skrive via chat-ikonet nederst til højre.",
    emailLabel: "Eller skriv via e-mail",
    emailNote: "Svar inden for 1–2 hverdage",
    responseTitle: "Du kan f.eks. skrive om:",
    topics: ["Spørgsmål om et lægemiddel", "Forslag til nye emner", "Fejl eller mangler", "Generel feedback"],
  },
  en: {
    intro: "Do you have a question about a medicine or feedback on the site? Feel free to reach out — I usually respond within 1–2 working days.",
    chatTitle: "Chat directly with Ibrahim",
    chatDesc: "Use the chat icon in the bottom right corner.",
    emailLabel: "Or send an email",
    emailNote: "Response within 1–2 working days",
    responseTitle: "You can contact me about:",
    topics: ["Questions about a medicine", "Suggestions", "Errors", "General feedback"],
  },
  so: {
    intro: "Ma qabtaa su'aal ku saabsan daawo ama faallo ku saabsan bogga? Ii soo qor — waxaan kuugu jawaabi doonaa 1–2 maalmood gudahood.",
    chatTitle: "La xiriir Ibraahim",
    chatDesc: "Isticmaal chat-ka hoose ee midig.",
    emailLabel: "Ama ii soo dir email",
    emailNote: "Jawaab 1–2 maalmood gudahood",
    responseTitle: "Waxaad wax ka qori kartaa:",
    topics: ["Su'aalo ku saabsan daawo", "Talooyin", "Khaladaad", "Faallo"],
  },
  ar: {
    intro: "هل لديك سؤال حول دواء أو ملاحظة على الموقع؟ يمكنك التواصل معي — أجيب عادة خلال يوم أو يومين عمل.",
    chatTitle: "تواصل مع إبراهيم",
    chatDesc: "استخدم أيقونة المحادثة في أسفل يمين الصفحة.",
    emailLabel: "أو عبر البريد الإلكتروني",
    emailNote: "الرد خلال يوم أو يومين عمل",
    responseTitle: "يمكنك التواصل بشأن:",
    topics: ["أسئلة حول دواء", "اقتراحات", "أخطاء", "ملاحظات"],
  },
};

// ── About Me ───────────────────────────────────────────────────────────────
// Titlen er bevidst delt op med "|" i alle fire sprog (arabisk havde det
// allerede, de tre andre manglede det) — matcher opstillingen brugeren
// efterspurgte, i stedet for komma+"og"/"&".
const ABOUT_ME_META = {
  da: { name:"Ibrahim Dahir Hanaf", title:"Farmakonom | Data Science-studerende | Faglig formidler" },
  en: { name:"Ibrahim Dahir Hanaf", title:"Pharmaconomist | Data Science student | Science communicator" },
  so: { name:"Ibraahim Dahir Xanaf", title:"Farmashiiste | Ardayga Cilmiga Xogta | Gudbiye Macluumaad Caafimaad" },
  ar: { name:"إبراهيم ظاهر حنف", title:"فارماكونوم | طالب في علم البيانات | مُتخصّص في التثقيف والتواصل الصحي" },
};

// LinkedIn-profilens adresse er bevidst den SAMME på alle fire sprog —
// kun teksten ved siden af skal oversættes.
const LINKEDIN_URL = "https://www.linkedin.com/in/ibrahim-dahir-hanaf-44137044a/";
const LINKEDIN_TEXT = {
  da: "Læs mere om min faglige baggrund og erfaring på LinkedIn.",
  en: "Learn more about my professional background and experience on LinkedIn.",
  so: "Wax badan oo ku saabsan aqoontayda xirfadeed iyo waayo-aragnimadayda ka akhri LinkedIn.",
  ar: "تعرّف على المزيد عن خلفيتي المهنية وخبراتي عبر لينكدإن.",
};

// Samme adresse på alle fire sprog, ligesom LinkedIn-linket ovenfor — kun
// overskrift/beskrivelse/knap-tekst oversættes.
const IBRAHIMDH_URL = "https://ibrahimdh.dk/";
const IBRAHIMDH_SECTION = {
  da: {
    heading: "Også stifter af Ibrahimdh.dk",
    text: "Ved siden af mit arbejde med sundhedsformidling står jeg bag Ibrahimdh.dk, en selvstændig undervisningsplatform med fokus på matematik og naturvidenskabelige fag for folkeskoleelever og gymnasieelever.",
    button: "Besøg Ibrahimdh.dk",
  },
  en: {
    heading: "Also founder of Ibrahimdh.dk",
    text: "Alongside my work in health communication, I founded Ibrahimdh.dk, an independent tutoring platform focused on mathematics and natural sciences for primary and lower-secondary school students, as well as upper-secondary school students.",
    button: "Visit Ibrahimdh.dk",
  },
  so: {
    heading: "Sidoo kale waxaan aasaasay Ibrahimdh.dk",
    text: "Marka laga soo tago shaqadayda la xiriirta wacyigelinta caafimaadka, waxaan aasaasay Ibrahimdh.dk, oo ah madal waxbarasho oo madax-bannaan oo bixisa casharro gaar ah oo ku saabsan xisaabta iyo culuumta dabiiciga ah, looguna talagalay ardayda dugsiyada hoose iyo dhexe, iyo sidoo kale ardayda dugsiyada sare.",
    button: "Booqo Ibrahimdh.dk",
  },
  ar: {
    heading: "أيضًا مؤسس موقع Ibrahimdh.dk",
    text: "إلى جانب عملي في التوعية الصحية، أسستُ موقع Ibrahimdh.dk، وهو منصة تعليمية مستقلة تقدم دروسًا خصوصية في الرياضيات والعلوم الطبيعية لطلاب المرحلتين الابتدائية والثانوية بمستوياتهما المختلفة.",
    button: "زيارة Ibrahimdh.dk",
  },
};

const ENLARGE_PHOTO_LABEL = {
  da: "Se billedet i fuld størrelse",
  en: "View full-size photo",
  so: "Eeg sawirka oo buuxa",
  ar: "عرض الصورة بالحجم الكامل",
};

const ABOUT_ME_BULLETS = {
  da: [
    { icon:"education", text:"Jeg er uddannet farmakonom og læser desuden Data Science. Jeg har en stærk faglig interesse for matematik, fysik, kemi og biologi og er god til at forklare svære emner på en enkel og forståelig måde." },
    { icon:"work",      text:"Jeg arbejder både på privatapotek og vagtapotek. Gennem mit arbejde møder jeg mange forskellige kunder og oplever derfor på nært hold, hvor vigtigt det er, at information om medicin er klar, kort og nem at forstå." },
    { icon:"school",    text:"Jeg har erfaring med at undervise elever i folkeskolen, gymnasiet og på universitetet, især i fag der kan være svære. Jeg lægger vægt på at forklare ting roligt og enkelt, så det bliver lettere at forstå." },
    { icon:"pills",     text:"Jeg interesserer mig især for at gøre faglig viden mere forståelig og brugbar. For mig handler god formidling om at gøre det komplekse enkelt og give folk den information, de faktisk har brug for." },
  ],
  en: [
    { icon:"education", text:"I am a qualified pharmaconomist and a Data Science student. I have a strong interest in mathematics, physics, chemistry and biology, and I enjoy making difficult topics easier to understand." },
    { icon:"work",      text:"I work both at a private pharmacy and at an on-duty pharmacy with extended opening hours. Through my work, I meet many different customers and see first-hand how essential clear, concise and easy-to-understand medication information is." },
    { icon:"school",    text:"I have experience teaching students in primary and secondary school as well as at university, especially in subjects that can be challenging. I focus on explaining things calmly and clearly so they are easier to understand." },
    { icon:"pills",     text:"I am particularly interested in making professional knowledge more understandable and useful. To me, good communication is about making complex information simple and giving people the information they actually need." },
  ],
  so: [
    { icon:"education", text:"Waxaan ahay farmashiiste tababaran, haddana waxaan ahay arday dhigta Cilmiga Xogta. Waxaan aqoon fiican u leeyahay xisaabta, fiisigiska, kimistariga iyo bayoolajiga, waxaana si fudud oo la fahmi karo u sharxi karaa maaddooyinkan." },
    { icon:"work",      text:"Waxaan marba ka shaqeeyaa farmashiye caadi ah, marna farmashiye heegan oo furan saacado dheeraad ah. Shaqadayda waxaan si dhow ugu arkaa baahida ay dadku u qabaan macluumaad ku saabsan dawooyinka oo cad, kooban oo si fudud loo fahmi karo." },
    { icon:"school",    text:"Waxaan khibrad u leeyahay waxbaridda ardayda dugsiga hoose, dugsiga sare iyo jaamacadda, gaar ahaan maaddooyinka adag. Waxaan si fudud oo deggan ugu sharxaa si ay ardaydu si wanaagsan u fahmaan." },
    { icon:"pills",     text:"Waxaan si gaar ah u xiiseeyaa inaan aqoonta xirfadeed ka dhigo mid macno leh, la fahmi karo oo si fudud loo adeegsan karo. Waxaan jeclahay inaan isku xiro aqoonta iyo baahida dadka, si macluumaadku u noqdo mid waxtar leh oo nolosha dhabta ah lagu isticmaali karo." },
  ],
  ar: [
    { icon:"education", text:"أنا فارماكونوم مؤهَّل، وأدرس حاليًا علم البيانات. لدي معرفة جيدة بالرياضيات والفيزياء والكيمياء والأحياء، وأستطيع شرح هذه المواد بأسلوب مبسّط وواضح وسهل الفهم." },
    { icon:"work",      text:"أعمل بالتناوب بين صيدلية عادية وصيدلية مناوبة ذات ساعات عمل أطول، ومن خلال عملي أرى عن قرب حاجة الناس إلى معلومات واضحة ومختصرة وسهلة الفهم حول الأدوية." },
    { icon:"school",    text:"لدي خبرة في تدريس طلاب المرحلة الابتدائية والثانوية والجامعة، خاصة في المواد الصعبة. وأحرص على شرحها بطريقة هادئة ومبسّطة تساعد الطلاب على فهمها بصورة أفضل." },
    { icon:"pills",     text:"أهتم بشكل خاص بجعل المعرفة المتخصصة ذات معنى، واضحة وسهلة التطبيق. وأحرص على ربط المعرفة باحتياجات الناس، حتى تصبح المعلومات مفيدة وقابلة للاستخدام في الحياة العملية." },
  ],
};

const ABOUT_SITE_TAGLINE = {
  da: "Lægemiddelinformation på dit eget sprog",
  en: "Medicine information in your own language",
  so: "Macluumaadka daawooyinka oo ku qoran afkaaga hooyo",
  ar: "معلومات الأدوية بلغتك الأم",
};

const ABOUT_SITE_BULLETS = {
  da: [
    { icon:"pills",     text:"25 nøje udvalgte lægemidler – dem jeg oftest møder på apoteket og rådgiver om." },
    { icon:"school",    text:"Tilgængelig på somalisk, engelsk, dansk og arabisk." },
    { icon:"education", text:"Bygger på faglig og pålidelig viden og er formidlet klart, kortfattet og letforståeligt." },
    { icon:"work",      text:"Der tilføjes løbende nye lægemidler og emner i dialog med apotekspersonale samt patienter og kunder, så indholdet afspejler de reelle behov hos dem, der bruger det." },
  ],
  en: [
    { icon:"pills",     text:"25 carefully selected medicines – the ones I most often encounter and advise on in the pharmacy." },
    { icon:"school",    text:"Available in Somali, English, Danish and Arabic." },
    { icon:"education", text:"Based on reliable professional knowledge and presented in a clear, concise and easy-to-understand way." },
    { icon:"work",      text:"New medicines and topics are added regularly in dialogue with pharmacy staff, patients and customers, so the content reflects the real needs of the people who use it." },
  ],
  so: [
    { icon:"pills",     text:"25 dawo oo si taxaddar leh loo xulay — kuwa aan inta badan kula kulmo farmashiyaha oo aan dadka kala taliyo." },
    { icon:"school",    text:"Waxa lagu heli karaa Af-Soomaali, Af-Ingiriisi, Af-Daanish iyo Af-Carabi." },
    { icon:"education", text:"Waxay ku dhisan tahay aqoon xirfadeed oo lagu kalsoonaan karo, waxaana loo qoray si cad, kooban oo si fudud loo fahmi karo." },
    { icon:"work",      text:"Si joogto ah ayaa loogu daraa dawooyin iyo mawduucyo cusub, iyadoo lala tashanayo shaqaalaha farmashiyaha iyo bukaannada iyo macaamiisha, si waxa lagu darayo ay uga tarjumaan baahida dhabta ah ee dadka isticmaala." },
  ],
  ar: [
    { icon:"pills",     text:"٢٥ دواءً مختارًا بعناية، وهي من الأدوية التي أتعامل معها وأقدّم المشورة بشأنها بشكل متكرر في الصيدلية." },
    { icon:"school",    text:"المحتوى متاح باللغات الصومالية والإنجليزية والدنماركية والعربية." },
    { icon:"education", text:"يستند المحتوى إلى معرفة مهنية موثوقة، ويُقدَّم بأسلوب واضح ومختصر وسهل الفهم." },
    { icon:"work",      text:"تُضاف أدوية وموضوعات جديدة بصورة مستمرة، بالتشاور مع العاملين في الصيدليات والمرضى والعملاء، بحيث يعكس المحتوى الاحتياجات الفعلية للأشخاص الذين يستخدمونه." },
  ],
};

// ── Revision date ──────────────────────────────────────────────────────────

// ── Feedback data ──────────────────────────────────────────────────────────
const FEEDBACK_DATA = {
  da: { formTitle:"Send mig ris, ros eller forslag", subtitle:"Din mening betyder noget. Del gerne din oplevelse med Somalimed.", praise:"Ros 👍", criticism:"Ris 👎", suggestion:"Forslag 💡", placeholder:"Skriv din besked her...", send:"Send besked", sent:"Tak for din besked! 🙏", nameLabel:"Dit navn", cityLabel:"Din by", emailLabel:"Din e-mail (valgfri)", phoneLabel:"Telefonnummer (valgfri)", requiredHint:"* skal udfyldes" },
  en: { formTitle:"Send me praise, criticism or suggestions", subtitle:"Your opinion matters. Feel free to share your experience with Somalimed.", praise:"Praise 👍", criticism:"Criticism 👎", suggestion:"Suggestion 💡", placeholder:"Write your message here...", send:"Send message", sent:"Thank you for your message! 🙏", nameLabel:"Your name", cityLabel:"Your city", emailLabel:"Your email (optional)", phoneLabel:"Phone number (optional)", requiredHint:"* required" },
  so: { formTitle:"Ii dir amaano, dhaleeceyn ama talo", subtitle:"Ra'yaagaagu waa muhiim. Ila wadaag khibradaada Somalimed.", praise:"Amaano 👍", criticism:"Dhaleeceyn 👎", suggestion:"Talooyin 💡", placeholder:"Halkan ku qor fariintaada...", send:"Dir fariinta", sent:"Mahadsanid fariintaada! 🙏", nameLabel:"Magacaaga", cityLabel:"Magaalada aad ku nooshahay", emailLabel:"Emailkaaga (ikhtiyaari)", phoneLabel:"Lambarka taleefanka (ikhtiyaari)", requiredHint:"* waa lagama maarmaan" },
  ar: { formTitle:"أرسل لي إطراءً أو نقدًا أو اقتراحًا", subtitle:"رأيك يهمني. شاركني تجربتك مع Somalimed.", praise:"إطراء 👍", criticism:"نقد 👎", suggestion:"اقتراح 💡", placeholder:"اكتب رسالتك هنا...", send:"إرسال الرسالة", sent:"شكرا على رسالتك! 🙏", nameLabel:"اسمك", cityLabel:"مدينتك", emailLabel:"بريدك الإلكتروني (اختياري)", phoneLabel:"رقم الهاتف (اختياري)", requiredHint:"* مطلوب" },
};


// ── Medicine maps ──────────────────────────────────────────────────────────

function capitalize(s){if(!s)return s;return s.charAt(0).toUpperCase()+s.slice(1);}
function buildCategoryPills(language){const seen=new Set(),pills=[];for(const item of indexData.items){const label=indexData.subtitles[item.slug]?.[language]||indexData.subtitles[item.slug]?.so||"";if(!label||seen.has(label))continue;seen.add(label);pills.push({label,language});}return pills;}

// ── SVG Icons ──────────────────────────────────────────────────────────────

function MailIcon({size=18,color="currentColor"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>);}
function QuestionIcon({size=16,color="currentColor"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>);}
function ChatIcon({size=18,color="currentColor"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>);}

function LinkedinIcon({size=20,color="#fff"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="2" ry="2"/><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>);}


// ── Bullet row ─────────────────────────────────────────────────────────────
function BulletRow({text,Icon,color}){
  return(
    <li style={{display:"flex",alignItems:"flex-start",gap:"12px",background:"#fff",borderRadius:"16px",padding:"12px 14px",border:"1.5px solid #e2e8f0",boxShadow:"0 2px 8px rgba(15,23,42,0.05)"}}>
      <span style={{display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:"13px",flexShrink:0,background:`${color}14`,color,marginTop:"1px"}}>
        <Icon size={22} strokeWidth={1.9} aria-hidden="true"/>
      </span>
      <span style={{fontSize:"15px",color:"#1e293b",lineHeight:1.65,fontWeight:500,paddingTop:"3px"}}>{text}</span>
    </li>
  );
}

// ── About Modal ────────────────────────────────────────────────────────────
export function AboutModal({tab,language,onClose}){
  const [avatarEnlarged,setAvatarEnlarged]=useState(false);
  const lightboxCloseBtnRef=useRef(null);
  const isRtl=language==="ar";
  const navLabels=NAV_LABELS[language]??NAV_LABELS.so;
  const theme=LANG_THEME[language]??LANG_THEME.so;
  const meMeta=ABOUT_ME_META[language]??ABOUT_ME_META.so;
  const linkedinText=LINKEDIN_TEXT[language]??LINKEDIN_TEXT.so;
  const enlargeLabel=ENLARGE_PHOTO_LABEL[language]??ENLARGE_PHOTO_LABEL.so;
  const ibrahimdh=IBRAHIMDH_SECTION[language]??IBRAHIMDH_SECTION.so;
  const bullets=tab==="me"?(ABOUT_ME_BULLETS[language]??ABOUT_ME_BULLETS.so):(ABOUT_SITE_BULLETS[language]??ABOUT_SITE_BULLETS.so);
  const siteTagline=ABOUT_SITE_TAGLINE[language]??ABOUT_SITE_TAGLINE.so;
  const title=tab==="me"?navLabels.aboutMe:navLabels.aboutSite;
  const iconEl=tab==="me"?<UserRound size={24} strokeWidth={2} color="#fff" aria-hidden="true"/>:<HeartPulse size={24} strokeWidth={2} color="#fff" aria-hidden="true"/>;
  const icons=ABOUT_BULLET_ICONS[tab];

  useEffect(()=>{
    if(!avatarEnlarged) return undefined;
    // Gem hvad der havde fokus (knappen brugeren aktiverede billedet fra),
    // så det kan gives tilbage, når billedet lukkes igen — ellers mister en
    // tastaturbruger sin plads og skal starte forfra fra toppen af siden.
    const previouslyFocused=document.activeElement;
    lightboxCloseBtnRef.current?.focus();
    // ModalShell lytter selv efter Escape på document (bubble-fasen) for at
    // lukke HELE "Om mig"-vinduet. Uden stopPropagation HER, i capture-
    // fasen (som løber før document nås), ville ét Escape-tryk lukke både
    // det forstørrede billede OG vinduet bagved på én gang.
    // Tab/Shift+Tab fanges og holdes på luk-knappen — krydset er det eneste
    // fokuserbare element i billedvisningen, så uden dette ville Tab i
    // stedet hoppe videre ud i "Om mig"-vinduet bagved, som visuelt er
    // skjult bag den mørke baggrund.
    const onKey=(e)=>{
      if(e.key==="Escape"){
        e.stopPropagation();
        setAvatarEnlarged(false);
      } else if(e.key==="Tab"){
        e.preventDefault();
        lightboxCloseBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown",onKey,true);
    return ()=>{
      window.removeEventListener("keydown",onKey,true);
      previouslyFocused?.focus?.();
    };
  },[avatarEnlarged]);

  return(
    <>
    <ModalShell title={title} iconEl={iconEl} onClose={onClose} isRtl={isRtl} closeLabel={navLabels.close}>
      {tab==="me"&&(
        <div style={{marginBottom:"18px",background:"#fff",borderRadius:"20px",border:`1.5px solid ${theme.border}`,boxShadow:`0 4px 16px ${theme.primary}15`,overflow:"hidden"}}>
          <div style={{display:"flex",alignItems:"center",gap:"14px",padding:"14px 16px"}}>
            <button
              type="button"
              onClick={()=>setAvatarEnlarged(true)}
              aria-label={enlargeLabel}
              className="hover-lift sm-enlarge-trigger"
              style={{position:"relative",flexShrink:0,padding:0,border:"none",background:"none",cursor:"pointer",borderRadius:"50%"}}
            >
              <div style={{position:"absolute",inset:"-4px",borderRadius:"50%",background:"var(--sl-a)"}}/>
              <img src="/Ibrahim-avatar.jpg" alt={meMeta.name} style={{position:"relative",width:68,height:68,borderRadius:"50%",objectFit:"cover",border:"4px solid white",boxShadow:"0 4px 16px rgba(0,0,0,0.15)"}}/>
            </button>
            <div>
              <p style={{fontWeight:800,fontSize:"17px",color:"#0f172a",margin:0}}>{meMeta.name}</p>
              <p style={{fontSize:"13px",color:theme.primary,margin:"4px 0 0",fontWeight:600}}>{meMeta.title}</p>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap",padding:"13px 16px",borderTop:`1.5px solid ${theme.border}`,flexDirection:isRtl?"row-reverse":"row"}}>
            <p style={{fontSize:"13px",color:"#64748b",margin:0,flex:"1 1 170px",textAlign:isRtl?"right":"left",lineHeight:1.5}}>{linkedinText}</p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift"
              style={{display:"inline-flex",alignItems:"center",gap:"8px",padding:"10px 18px",borderRadius:"999px",background:theme.primary,color:"#fff",fontWeight:700,fontSize:"13px",textDecoration:"none",flexShrink:0,boxShadow:`0 4px 14px ${theme.primary}59`}}
            >
              <LinkedinIcon size={16} color="#fff"/>
              LinkedIn
            </a>
          </div>
        </div>
      )}
      {tab==="me"&&(
        <div style={{marginBottom:"18px",background:"#fff",borderRadius:"20px",border:"1.5px solid #e2e8f0",boxShadow:"0 2px 8px rgba(15,23,42,0.05)",padding:"16px"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"12px",flexDirection:isRtl?"row-reverse":"row"}}>
            <span style={{display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:"13px",flexShrink:0,background:"#1E304614",color:"#1E3046"}}>
              <BookOpen size={22} strokeWidth={1.9} aria-hidden="true"/>
            </span>
            <div style={{flex:1,minWidth:0}}>
              <p style={{fontWeight:800,fontSize:"15px",color:"#0f172a",margin:0,textAlign:isRtl?"right":"left"}}>{ibrahimdh.heading}</p>
              <p style={{fontSize:"13px",color:"#64748b",margin:"8px 0 0",lineHeight:1.6,textAlign:isRtl?"right":"left"}}>{ibrahimdh.text}</p>
            </div>
          </div>
          <div style={{marginTop:"14px",textAlign:isRtl?"right":"left"}}>
            <a
              href={IBRAHIMDH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift"
              style={{display:"inline-flex",alignItems:"center",gap:"8px",padding:"10px 18px",borderRadius:"999px",background:"#1E3046",color:"#fff",fontWeight:700,fontSize:"13px",textDecoration:"none",boxShadow:"0 4px 14px rgba(30,48,70,0.35)"}}
            >
              {ibrahimdh.button}
            </a>
          </div>
        </div>
      )}
      {tab==="site"&&(
        <div style={{background:theme.tagBg,borderRadius:"16px",padding:"14px 18px",marginBottom:"18px",border:`1.5px solid ${theme.border}`}}>
          <p style={{fontWeight:700,fontSize:"15px",color:theme.primary,margin:0,textAlign:isRtl?"right":"left"}}>{siteTagline}</p>
        </div>
      )}
      <ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:"10px"}}>
        {bullets.map((b,i)=><BulletRow key={i} text={b.text} Icon={icons[i%icons.length]} color={theme.primary}/>)}
      </ul>
    </ModalShell>
    {avatarEnlarged&&tab==="me"&&(
      <div
        onClick={()=>setAvatarEnlarged(false)}
        role="dialog"
        aria-modal="true"
        aria-label={meMeta.name}
        style={{position:"fixed",inset:0,zIndex:10000,display:"flex",alignItems:"center",justifyContent:"center",padding:"24px",background:"rgba(10,15,25,0.82)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",cursor:"zoom-out"}}
      >
        <button
          ref={lightboxCloseBtnRef}
          type="button"
          onClick={()=>setAvatarEnlarged(false)}
          aria-label={navLabels.close}
          style={{position:"absolute",top:"18px",insetInlineEnd:"18px",width:40,height:40,borderRadius:"50%",border:"none",background:"rgba(255,255,255,0.15)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}
        >
          <span aria-hidden="true" style={{fontSize:"18px",lineHeight:1}}>✕</span>
        </button>
        <img
          src="/Ibrahim-avatar-large.jpg"
          alt={meMeta.name}
          onClick={(e)=>e.stopPropagation()}
          style={{width:"min(78vw,420px)",height:"min(78vw,420px)",borderRadius:"50%",objectFit:"cover",border:"6px solid white",boxShadow:"0 20px 60px rgba(0,0,0,0.45)",cursor:"default"}}
        />
      </div>
    )}
    </>
  );
}

// ── Contact Modal ─────────────────────────────────────────────────────────
export function ContactModal({language,onClose}){
  const isRtl=language==="ar";
  const navLabels=NAV_LABELS[language]??NAV_LABELS.so;
  const data=CONTACT_DATA[language]??CONTACT_DATA.so;
  const fb=FEEDBACK_DATA[language]??FEEDBACK_DATA.so;
  const theme=LANG_THEME[language]??LANG_THEME.so;
  const iconEl=<MailIcon size={22} color="rgba(255,255,255,0.95)"/>;
  const nameId=useId();
  const cityId=useId();

  const[type,setType]=useState("praise");
  const[name,setName]=useState("");
  const[city,setCity]=useState("");
  const[email,setEmail]=useState("");
  const[phone,setPhone]=useState("");
  const[msg,setMsg]=useState("");
  const[sent,setSent]=useState(false);
  const[showErrors,setShowErrors]=useState(false);

  const nameMissing=!name.trim();
  const cityMissing=!city.trim();

  const handleSend=()=>{
    if(nameMissing||cityMissing||!msg.trim()){setShowErrors(true);return;}
    const subject=encodeURIComponent(`[Somalimed ${fb[type]||type}]`);
    const lines=[
      `${fb.nameLabel}: ${name}`,
      `${fb.cityLabel}: ${city}`,
      email?`${fb.emailLabel}: ${email}`:null,
      phone?`${fb.phoneLabel}: ${phone}`:null,
      "",
      msg,
    ].filter(Boolean);
    const body=encodeURIComponent(lines.join("\n"));
    window.open(`mailto:Ibrahim_skb@live.dk?subject=${subject}&body=${body}`);
    setSent(true);
  };

  const inputStyle=(missing)=>({
    padding:"12px 14px",borderRadius:"14px",fontSize:"16px",outline:"none",fontFamily:"inherit",
    border:`1.5px solid ${missing&&showErrors?"#ef4444":"#e2e8f0"}`,
    direction:isRtl?"rtl":"ltr",minHeight:"48px",width:"100%",boxSizing:"border-box",
  });

  return(
    <ModalShell title={navLabels.contact} iconEl={iconEl} onClose={onClose} isRtl={isRtl} closeLabel={navLabels.close}>
      <p style={{fontSize:"15px",color:"#475569",lineHeight:1.7,margin:"0 0 18px",textAlign:isRtl?"right":"left"}}>{data.intro}</p>
      <div style={{background:theme.tagBg,borderRadius:"18px",padding:"14px 18px",marginBottom:"14px",border:`1.5px solid ${theme.border}`,display:"flex",alignItems:"center",gap:"12px"}}>
        <span style={{display:"flex",alignItems:"center",justifyContent:"center",width:48,height:48,borderRadius:"14px",background:theme.primary,flexShrink:0}}>
          <ChatIcon size={22} color="#fff"/>
        </span>
        <div>
          <p style={{fontWeight:700,fontSize:"15px",color:theme.primary,margin:0}}>{data.chatTitle}</p>
          <p style={{fontSize:"13px",color:"#64748b",margin:"3px 0 0",lineHeight:1.5}}>{data.chatDesc}</p>
        </div>
      </div>
      <p style={{fontWeight:700,fontSize:"13px",color:"#5B6B80",textTransform:"uppercase",letterSpacing:"0.06em",margin:"0 0 10px",textAlign:isRtl?"right":"left"}}>{data.emailLabel}</p>
      <a href="mailto:Ibrahim_skb@live.dk" style={{display:"flex",alignItems:"center",gap:"12px",padding:"14px 16px",borderRadius:"16px",background:"#fff",border:`1.5px solid ${theme.border}`,textDecoration:"none",marginBottom:"18px",boxShadow:`0 2px 8px ${theme.primary}10`}}>
        <span style={{display:"flex",alignItems:"center",justifyContent:"center",width:40,height:40,borderRadius:"10px",background:theme.primary,flexShrink:0}}>
          <MailIcon size={18} color="#fff"/>
        </span>
        <div>
          <p style={{fontWeight:700,fontSize:"15px",color:theme.primary,margin:0}}>Ibrahim_skb@live.dk</p>
          <p style={{fontSize:"12px",color:"#5B6B80",margin:"2px 0 0"}}>{data.emailNote}</p>
        </div>
      </a>
      <p style={{fontWeight:700,fontSize:"14px",color:"#0f172a",margin:"0 0 10px",textAlign:isRtl?"right":"left"}}>{data.responseTitle}</p>
      <ul style={{listStyle:"none",padding:0,margin:"0 0 22px",display:"flex",flexDirection:"column",gap:"7px"}}>
        {data.topics.map((t,i)=>(
          <li key={i} style={{display:"flex",alignItems:"center",gap:"10px",padding:"11px 14px",background:"#fff",borderRadius:"12px",border:"1px solid #e5e7eb",fontSize:"14px",color:"#334155",fontWeight:500}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:theme.primary,flexShrink:0}}/>
            {t}
          </li>
        ))}
      </ul>

      {/* Feedback form (Ris/Ros/Forslag) */}
      <div style={{borderTop:"1.5px solid #e5e7eb",paddingTop:"20px"}}>
        {sent?(
          <div style={{textAlign:"center",padding:"24px 0"}}>
            <div style={{fontSize:"40px",marginBottom:"12px"}}>🙏</div>
            <p style={{fontWeight:700,fontSize:"16px",color:"#0f172a"}}>{fb.sent}</p>
          </div>
        ):(
          <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
            <p style={{fontWeight:700,fontSize:"14px",color:"#0f172a",margin:0,textAlign:isRtl?"right":"left"}}>{fb.formTitle}</p>
            <p style={{fontSize:"13px",color:"#64748b",margin:0,textAlign:isRtl?"right":"left"}}>{fb.subtitle}</p>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              {[["praise",fb.praise],["criticism",fb.criticism],["suggestion",fb.suggestion]].map(([key,label])=>(
                <button key={key} type="button" className="hover-lift" onClick={()=>setType(key)} aria-pressed={type===key} style={{padding:"10px 18px",borderRadius:"999px",border:"1.5px solid",fontWeight:600,fontSize:"14px",cursor:"pointer",transition:"all 0.2s",borderColor:type===key?theme.primary:"#e2e8f0",background:type===key?theme.primary:"#fff",color:type===key?"#fff":"#334155",minHeight:"44px"}}>{label}</button>
              ))}
            </div>
            <div>
              <label htmlFor={nameId} style={{display:"block",fontSize:"12.5px",fontWeight:600,color:"#475569",marginBottom:"5px",textAlign:isRtl?"right":"left"}}>
                {fb.nameLabel} <span style={{color:"#cb3a3a"}}>*</span>
              </label>
              <input id={nameId} value={name} onChange={(e)=>setName(e.target.value)} style={inputStyle(nameMissing)}/>
            </div>
            <div>
              <label htmlFor={cityId} style={{display:"block",fontSize:"12.5px",fontWeight:600,color:"#475569",marginBottom:"5px",textAlign:isRtl?"right":"left"}}>
                {fb.cityLabel} <span style={{color:"#cb3a3a"}}>*</span>
              </label>
              <input id={cityId} value={city} onChange={(e)=>setCity(e.target.value)} style={inputStyle(cityMissing)}/>
            </div>
            <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder={fb.emailLabel} aria-label={fb.emailLabel} type="email" style={{...inputStyle(false),flex:"1 1 160px"}}/>
              <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder={fb.phoneLabel} aria-label={fb.phoneLabel} type="tel" style={{...inputStyle(false),flex:"1 1 160px"}}/>
            </div>
            <textarea value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder={fb.placeholder} aria-label={fb.placeholder} aria-required="true" rows={4} style={{...inputStyle(showErrors&&!msg.trim()),resize:"vertical"}}/>
            {showErrors&&(nameMissing||cityMissing||!msg.trim())&&(
              <p style={{fontSize:"12.5px",color:"#cb3a3a",margin:0,textAlign:isRtl?"right":"left"}}>{fb.requiredHint}</p>
            )}
            <button type="button" className="hover-lift" onClick={handleSend} style={{padding:"15px",borderRadius:"14px",background:theme.primary,color:"#fff",fontWeight:700,fontSize:"16px",border:"none",cursor:"pointer",boxShadow:`0 4px 14px ${theme.primary}40`,minHeight:"52px"}}>{fb.send}</button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

// ── FAQ Modal ──────────────────────────────────────────────────────────────
export function FAQModal({language,onClose}){
  const[open,setOpen]=useState(null);
  const isRtl=language==="ar";
  const data=FAQ_DATA[language]??FAQ_DATA.so;
  const theme=LANG_THEME[language]??LANG_THEME.so;
  const faqTitle=FAQ_MODAL_TITLE[language]??FAQ_MODAL_TITLE.so;
  const navLabels=NAV_LABELS[language]??NAV_LABELS.so;
  const iconEl=<QuestionIcon size={22} color="rgba(255,255,255,0.95)"/>;
  return(
    <ModalShell title={faqTitle} iconEl={iconEl} onClose={onClose} isRtl={isRtl} wide closeLabel={navLabels.close}>
      <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
        {data.items.map((item,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:"16px",border:`1.5px solid ${open===i?theme.primary+"55":"#e5e7eb"}`,overflow:"hidden",boxShadow:open===i?`0 4px 16px ${theme.primary}15`:"0 1px 3px rgba(0,0,0,0.04)",transition:"all 0.2s"}}>
            <button type="button" className="hover-lift" onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i} style={{width:"100%",display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"10px",padding:"14px 16px",background:"none",border:"none",cursor:"pointer",textAlign:isRtl?"right":"left",minHeight:"52px"}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:"10px",flex:1}}>
                <span style={{flexShrink:0,width:26,height:26,borderRadius:"50%",background:open===i?theme.primary:`${theme.primary}15`,display:"flex",alignItems:"center",justifyContent:"center",color:open===i?"#fff":theme.primary,fontSize:"12px",fontWeight:800,marginTop:"2px",transition:"all 0.2s"}}>{i+1}</span>
                <span style={{fontWeight:700,fontSize:"14px",color:open===i?theme.primary:"#0f172a",lineHeight:1.45}}>{item.q}</span>
              </div>
              <span style={{flexShrink:0,width:28,height:28,borderRadius:"50%",background:open===i?theme.primary:"#f1f5f9",display:"flex",alignItems:"center",justifyContent:"center",color:open===i?"#fff":theme.primary,fontSize:"18px",fontWeight:700,transition:"all 0.2s",marginTop:"1px"}}>{open===i?"−":"+"}</span>
            </button>
            {open===i&&(
              <div style={{padding:"6px 12px 14px",borderTop:`1px solid ${theme.primary}20`}}>
                <ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:"7px"}}>
                  {item.bullets.map((b,bi)=>{
                    const iconStyles=[
                      {bg:"var(--sl-wash)",color:"var(--sl-a)",svg:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a9.9 9.9 0 0 0 2.121-.232"/><path d="M8 11h2l2 9 2.5-6.5L17 13h2"/><path d="M9 3.5A2 2 0 1 1 11 5.5"/><path d="M12 2a10 10 0 1 1 0 20"/></svg>},
                      {bg:"var(--sl-wash)",color:"var(--sl-a)",svg:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>},
                      {bg:"var(--sl-wash)",color:"var(--sl-a)",svg:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>},
                      {bg:"var(--sl-wash)",color:"var(--sl-a)",svg:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z"/><path d="M16 3 8 3"/><path d="m12 16 0 5"/></svg>},
                    ];
                    const s=iconStyles[bi%4];
                    return(
                      <li key={bi} style={{display:"flex",alignItems:"flex-start",gap:"12px",padding:"11px 12px",borderRadius:"12px",background:"#fff",border:"1px solid #f1f5f9",fontSize:"14px",color:"#334155",lineHeight:1.65,boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
                        <span style={{width:40,height:40,borderRadius:"50%",background:s.bg,color:s.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px",border:`1.5px solid ${s.color}30`}}>
                          {s.svg}
                        </span>
                        <span style={{paddingTop:"9px",fontWeight:500}}>{b}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <Link
        href={{ pathname: "/ordliste", query: { lang: language } }}
        className="hover-lift"
        style={{
          display: "flex", alignItems: "center", gap: "10px", marginTop: "14px",
          borderRadius: "14px", border: `1.5px solid ${theme.border}`, background: theme.soft,
          padding: "12px 14px", textDecoration: "none", textAlign: isRtl ? "right" : "left",
        }}
      >
        <span style={{ fontSize: "20px", flexShrink: 0 }} aria-hidden="true">📖</span>
        <span>
          <span style={{ display: "block", fontSize: "13px", fontWeight: 800, color: theme.primary }}>
            {(GLOSSARY_LINK_TEXT[language] ?? GLOSSARY_LINK_TEXT.so).label} ↗
          </span>
          <span style={{ display: "block", fontSize: "11.5px", color: "#64748b", marginTop: "2px", lineHeight: 1.5 }}>
            {(GLOSSARY_LINK_TEXT[language] ?? GLOSSARY_LINK_TEXT.so).desc}
          </span>
        </span>
      </Link>
    </ModalShell>
  );
}

// ── Video Guide Component ──────────────────────────────────────────────────
const PLAY_LABEL = { so: "Daawo fiidiyaha", da: "Afspil video", en: "Play video", ar: "شغّل الفيديو" };

function VideoPlayer({ src, language }) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef(null);

  // Nulstil ved sprogskift (nyt src) — IKKE sæt <video src> igen før brugeren
  // trykker play. Browsere henter/dekoder ofte videoens første billede som
  // forhåndsvisning, selv med preload="none" — og det billede er jo et
  // skærmbillede af selve siden (inkl. dens egen navbar), som så ligner en
  // dublet lige under den rigtige navbar. Uden src er der intet billede at
  // hente, kun play-knappen på en ensfarvet baggrund.
  useEffect(() => {
    setStarted(false);
  }, [src]);

  useEffect(() => {
    if (started && videoRef.current) {
      videoRef.current.play();
    }
  }, [started]);

  function handlePlay() {
    setStarted(true);
  }

  return (
    <div className="sl-player">
      <video
        ref={videoRef}
        src={started ? src : undefined}
        // VIGTIGT: controls må IKKE følge afspillerens play/pause-status.
        // Browserens egen spoling (trække i tidslinjen) sætter videoen på
        // pause internt, mens man trækker — det ville udløse onPause og
        // fjerne controls-attributten midt i træk-bevægelsen, hvis den
        // fulgte play-status. Når native controls forsvinder under en scrub,
        // ser det ud som om videoen "fryser". Controls skal blive stående,
        // så snart afspilning er startet — pause/play undervejs må ikke
        // rive dem væk igen.
        controls={started}
        playsInline
        preload="none"
      />
      {!started && (
        <button type="button" onClick={handlePlay} aria-label={PLAY_LABEL[language] ?? PLAY_LABEL.so}>
          <img src={`/images/guide-${src.slice(7, 9)}.jpg`} alt="" loading="lazy" />
          <i><Icon name="play" /></i>
        </button>
      )}
    </div>
  );
}

function VideoGuide({ chromeText, language }) {
  const [activeTab, setActiveTab] = useState(language);

  // Følg sprogvælgeren — en bruger, der ser siden på arabisk, skal ikke
  // først skulle klikke væk fra den somaliske video for at se sin egen.
  useEffect(() => {
    setActiveTab(language);
  }, [language]);

  const tabs = [
    { key:"so", label: chromeText.videoTabSo, src:"/guide-so.mp4" },
    { key:"da", label: chromeText.videoTabDa, src:"/guide-da.mp4" },
    { key:"en", label: chromeText.videoTabEn, src:"/guide-en.mp4" },
    { key:"ar", label: chromeText.videoTabAr, src:"/guide-ar.mp4" },
  ];

  const activeVideo = tabs.find(t => t.key === activeTab);

  return (
    <section className="sl-w sl-sec sl-vid">
      <div>
        <h2 className="sl-h2">{chromeText.videoTitle}</h2>
        <p>{chromeText.videoSubtitle}</p>
        <div className="sl-chips">
          {tabs.map(tab => (
            <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)} aria-pressed={activeTab === tab.key}>{tab.label}</button>
          ))}
        </div>
      </div>
      <VideoPlayer key={activeVideo.key} src={activeVideo.src} language={language} />
    </section>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
const SLUG_ICON={amlodipin:"blood-pressure.png",enalapril:"blood-pressure.png",losartan:"blood-pressure.png",metoprolol:"blood-pressure.png",eliquis:"line.png",marevan:"line.png",xarelto:"line.png",hjertemagnyl:"line.png",atorvastatin:"cholesterol.png",metformin:"blood-test.png",insulin:"blood-test.png",ventoline:"lungs.png",symbicort:"lungs.png",sertralin:"mental-health.png",quetiapin:"mental-health.png",lamotrigin:"brain.png",melatonin:"nighttime.png",zopiclon:"nighttime.png",paracetamol:"download.png",ibuprofen:"download.png",diclofenac:"download.png",naproxen:"download.png",morfin_tablet:"download.png",morfin_injektion:"download.png",pantoprazol:"stomach.png"};
function getSubtitle(slug,language){return indexData.subtitles[slug]?.[language]||indexData.subtitles[slug]?.so||"";}

function MedicineRows({items,language,columns=false}){
  return(
    <ul className={columns?"sl-list sm-med-grid":"sl-list"}>
      {items.map((item)=>(
        <li key={item.slug}>
          <Link href={{pathname:`/${item.href}`,query:{lang:language}}}>
            <img src={`/icons/${SLUG_ICON[item.slug]||"download.png"}`} alt="" width={36} height={36} loading="lazy"/>
            <span><b>{getDisplayName(item.slug,language,item.name)}</b><small>{capitalize(getSubtitle(item.slug,language))}</small></span>
            <Icon name="next" flip/>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteIndex({initialLang}){
  const{language}=useLanguageRouting({initialLanguage:initialLang});
  const router=useRouter();
  const[searchTerm,setSearchTerm]=useState("");
  // Feltet reagerer med det samme, men selve søgningen venter på en kort pause.
  const[searchDebounced,setSearchDebounced]=useState("");
  useEffect(()=>{
    const handle=setTimeout(()=>setSearchDebounced(searchTerm),200);
    return()=>clearTimeout(handle);
  },[searchTerm]);
  const[activeCategory,setActiveCategory]=useState("all");
  const[modalTab,setModalTab]=useState(null);
  const[prayerModalOpen,setPrayerModalOpen]=useState(false);
  const[severityModalOpen,setSeverityModalOpen]=useState(false);
  const[sharedListSlugs,setSharedListSlugs]=useState([]);
  const[sharedListAdded,setSharedListAdded]=useState(false);

  // Læs ?list=slug1,slug2 fra et delings-link (se shareList i
  // my-list-modal.jsx) — kun ÉN gang ved indlæsning, ikke ved hvert sprogskift.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("list");
    if (!raw) return;
    const validSlugs = raw.split(",").map((s) => s.trim()).filter((slug) =>
      indexData.items.some((item) => item.slug === slug)
    );
    if (validSlugs.length) setSharedListSlugs(validSlugs);
  }, []);

  function clearSharedListParam() {
    const params = new URLSearchParams(window.location.search);
    params.delete("list");
    const query = params.toString();
    router.replace(query ? `${window.location.pathname}?${query}` : window.location.pathname, { scroll: false });
  }

  function acceptSharedList() {
    mergeIntoMyList(sharedListSlugs);
    setSharedListSlugs([]);
    setSharedListAdded(true);
    clearSharedListParam();
    setTimeout(() => setSharedListAdded(false), 4000);
  }

  function dismissSharedList() {
    setSharedListSlugs([]);
    clearSharedListParam();
  }

  const text=useMemo(()=>indexData.translations[language]||indexData.translations.so,[language]);
  const chromeText=useMemo(()=>uiText[language]||uiText.so,[language]);
  const isRtl=language==="ar";
  const navLabels=useMemo(()=>NAV_LABELS[language]??NAV_LABELS.so,[language]);

  useEffect(()=>{applyLanguageToDocument(language,text.pageTitle);},[language,text.pageTitle]);
  useEffect(()=>{setActiveCategory("all");},[language]);

  useEffect(()=>{
    // AppNavbar regner selv sit toggle ud (fra sin egen activeTab-state) FØR
    // den sender eventet — derfor skal modalTab bare sættes direkte til det
    // den sender, ikke toggles igen her. En ekstra toggle gjorde at et
    // modal lukket via dets eget ✕ (som kun nulstiller modalTab lokalt, uden
    // at fortælle AppNavbar det) krævede to klik på navbar-knappen for at
    // åbne igen, fordi AppNavbars activeTab stod fast på den gamle fane.
    const handler=(e)=>setModalTab(e.detail);
    window.addEventListener("somalimed-tab",handler);
    const key=window.location.hash.slice(4);
    if(window.location.hash.startsWith("#sm-") && ["mylist","site","me","faq","contact","findPharmacy","counterCards"].includes(key)){
      setModalTab(key);
      window.history.replaceState(window.history.state,"",location.pathname+location.search);
    }
    return()=>window.removeEventListener("somalimed-tab",handler);
  },[]);

  // Sætter modalTab OG sender samme event videre, så AppBavbars egen
  // activeTab-state altid holdes i sync — uanset om modalen åbnes/lukkes
  // via navbaren, via dens eget ✕, eller via en genvej andre steder på
  // siden (fx et af hero-kortene).
  const changeModalTab=useCallback((tab)=>{
    setModalTab(tab);
    window.dispatchEvent(new CustomEvent("somalimed-tab",{detail:tab}));
  },[]);

  // Sidefodens kategorier: #cat-<slug> fra andre sider, event når man allerede er på forsiden.
  useEffect(()=>{
    const open=(slug)=>{
      const label=indexData.subtitles[slug]?.[language]||indexData.subtitles[slug]?.so;
      if(!label)return;
      setSearchTerm("");
      setActiveCategory(label);
      setTimeout(()=>document.getElementById("medCategories")?.scrollIntoView({block:"start"}),80);
    };
    const onCategory=(e)=>open(e.detail);
    window.addEventListener("somalimed-category",onCategory);
    if(window.location.hash.startsWith("#cat-")) open(window.location.hash.slice(5));
    return()=>window.removeEventListener("somalimed-category",onCategory);
  },[language]);

  const categoryPills=useMemo(()=>buildCategoryPills(language),[language]);
  const search=useMemo(()=>searchMedicines(searchDebounced),[searchDebounced]);
  const hits=useMemo(()=>search.slugs?indexData.items.filter((item)=>search.slugs.includes(item.slug)):[],[search]);
  const filteredItems=useMemo(()=>indexData.items.filter((item)=>activeCategory==="all"||getSubtitle(item.slug,language)===activeCategory),[activeCategory,language]);
  const severity=SEVERITY_BANNER_TEXT[language]??SEVERITY_BANNER_TEXT.so;
  const tools=[
    ["list",{label:MYLIST_CARD_TEXT[language]??MYLIST_CARD_TEXT.so},()=>changeModalTab("mylist")],
    ["pin",{label:navLabels.findPharmacy},()=>changeModalTab("findPharmacy")],
    ["book",GLOSSARY_LINK_TEXT[language]??GLOSSARY_LINK_TEXT.so,"/ordliste"],
    ["moon",PRAYER_CARD_TEXT[language]??PRAYER_CARD_TEXT.so,()=>setPrayerModalOpen(true)],
    ["chat",COUNTER_CARDS_LINK_TEXT[language]??COUNTER_CARDS_LINK_TEXT.so,()=>changeModalTab("counterCards")],
    ["question",{label:navLabels.faq},()=>changeModalTab("faq")],
  ];

  useScrollReveal([language]);

  // Count searches without sending the patient's free text to analytics.
  useEffect(() => {
    if (searchTerm.trim().length < 2) return;
    const handle = setTimeout(() => {
      if (typeof window.gtag !== "function") return;
      window.gtag("event", "site_search", {result_count:hits.length});
      if (!hits.length) window.gtag("event", "search_no_results", {result_count:0});
    },1200);
    return () => clearTimeout(handle);
  }, [searchTerm, hits.length]);

  return(
    <div className="min-h-screen">

      {/* ── Modals ─────────────────────────────────────────────────────── */}
      {(modalTab==="me"||modalTab==="site")&&<AboutModal tab={modalTab} language={language} onClose={()=>changeModalTab(null)}/>}
      {modalTab==="faq"      &&<FAQModal      language={language} onClose={()=>changeModalTab(null)}/>}
      {modalTab==="contact"  &&<ContactModal  language={language} onClose={()=>changeModalTab(null)}/>}
      {modalTab==="mylist"   &&<MyListModal   language={language} onClose={()=>changeModalTab(null)}/>}
      {modalTab==="findPharmacy" &&<PharmacyFinderModal language={language} onClose={()=>changeModalTab(null)}/>}
      {modalTab==="counterCards" &&<CounterCardsModal language={language} onClose={()=>changeModalTab(null)}/>}
      {prayerModalOpen && (
        <PrayerReminderModal
          language={language}
          isRtl={isRtl}
          onClose={()=>setPrayerModalOpen(false)}
          onConfirm={(times)=>{
            downloadReminderICS("", language, times);
            setPrayerModalOpen(false);
          }}
        />
      )}
      {severityModalOpen && (
        <SeverityCheckModal language={language} onClose={()=>setSeverityModalOpen(false)} />
      )}

      {/* ── Forsidens top: titel, søgning og resultater ─────────────────── */}
      <div className="sl-hero sl-page">
        <div className="sl-w">
          <div className="sl-tx">
            <h1 className="sl-h1">{language==="da"?"Lægemiddel\u00adinformation på dansk":text.hdrTitle.replaceAll("-","-\u2060")}</h1>
            <p>{language==="da"?"Find din medicin, læs om virkningen, og se, hvad du skal være opmærksom på.":text.hdrSubtitle}</p>
            <form role="search" className="sl-box" onSubmit={(e)=>{e.preventDefault();document.getElementById("medSearch")?.blur();}}>
              <Icon name="search"/>
              <input id="medSearch" type="text" aria-label={chromeText.searchLabel} autoComplete="off" enterKeyHint="search" onChange={(e)=>setSearchTerm(e.target.value)} placeholder={chromeText.searchPlaceholder} value={searchTerm}/>
              {searchTerm?(
                <button type="button" className="sl-clear" onClick={()=>{setSearchTerm("");document.getElementById("medSearch")?.focus();}}>{chromeText.clearFilters}</button>
              ):(
                <button type="submit">{chromeText.searchLabel}</button>
              )}
            </form>
            {/* Resultatet står lige under feltet, så det kan ses over tastaturet på mobil. */}
            <div role="status">
              {search.slugs&&(
                <div className="sl-hits">
                  {hits.length===0&&<p><strong>{chromeText.noResultsTitle}</strong><br/>{chromeText.noResultsBody}</p>}
                  {search.approximate&&hits.length>0&&<p>{chromeText.didYouMean}</p>}
                  {hits.length>0&&<MedicineRows items={hits} language={language}/>}
                </div>
              )}
            </div>
            <div className="sl-alt">
              <VoiceSearchButton language={language} onResult={setSearchTerm} text={chromeText} />
              <MedicinePhotoButton language={language} text={chromeText} />
            </div>
          </div>
          <button type="button" className="sl-by" onClick={()=>changeModalTab("me")}>
            <img src="/Ibrahim-avatar-large.jpg" alt="" width={640} height={640}/>
            <span>{text.footerStrong}<Icon name="next" flip/></span>
          </button>
        </div>
      </div>

      {/* ── Akut hjælp ───────────────────────────────────────────────────── */}
      <div className="sl-sos sl-page" data-sm-bubble-avoid="true">
        <div className="sl-w"><div className="sl-sosin">
          <button type="button" className="sl-ask" onClick={()=>setSeverityModalOpen(true)}>
            <Icon name="alert"/>
            <span><b>{severity.label}</b><span>{severity.desc}</span></span>
          </button>
          <EmergencyNumbers language={language}/>
        </div></div>
      </div>

      {/* ── Delt medicinliste (?list=-link, se my-list-modal.jsx) ─────────── */}
      {(sharedListSlugs.length > 0 || sharedListAdded) && (() => {
        const st = SHARED_LIST_TEXT[language] ?? SHARED_LIST_TEXT.so;
        const names = sharedListSlugs
          .map((slug) => indexData.items.find((i) => i.slug === slug))
          .filter(Boolean)
          .map((item) => getDisplayName(item.slug, language, item.name));
        return (
          <div className="mx-auto max-w-6xl px-4 pt-6" dir={isRtl ? "rtl" : "ltr"}>
            <div
              // Bevidst UDEN "reveal-on-scroll": det banner klassen styrer
              // bliver kun observeret, når useScrollReveal() kører på sine
              // egne dependencies (sprog/kategori/søgning) — men dette banner
              // monteres først senere, når ?list= er læst fra URL'en, så det
              // ville aldrig blive fundet af observeren og sidde fast usynligt.
              className="rounded-2xl border px-5 py-4 sm:px-6"
              style={{ background: "var(--soft, #ecfdf5)", borderColor: "var(--softBorder, #6ee7b7)" }}
            >
              {sharedListAdded ? (
                <p className="font-bold" style={{ color: "var(--accent)" }}>✓ {st.added}</p>
              ) : (
                <>
                  <p className="font-bold" style={{ color: "var(--text)" }}>{st.title(sharedListSlugs.length)}</p>
                  {names.length > 0 && (
                    <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>{names.join(", ")}</p>
                  )}
                  <p className="mt-1.5 text-sm" style={{ color: "var(--text-muted)" }}>{st.body}</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={acceptSharedList}
                      className="hover-lift rounded-full px-5 py-2 text-sm font-bold text-white"
                      style={{ background: "var(--accent)" }}
                    >
                      {st.add}
                    </button>
                    <button
                      type="button"
                      onClick={dismissSharedList}
                      className="hover-lift rounded-full px-5 py-2 text-sm font-semibold"
                      style={{ background: "#fff", color: "var(--text-muted)", border: "1.5px solid var(--border)" }}
                    >
                      {st.dismiss}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })()}

      <main className="sl-page">
        <section className="sl-w sl-sec">
          <div id="medResults" className="sl-hd">
            <h2 className="sl-h2">{text.pickTitle}</h2>
            <span>{filteredItems.length} {chromeText.medicinesStat.toLowerCase()}</span>
          </div>
          <div id="medCategories" tabIndex={-1} className="sl-chips" role="group" aria-label={chromeText.categoryLabel}>
            <button type="button" onClick={()=>setActiveCategory("all")} aria-pressed={activeCategory==="all"}>{capitalize(chromeText.allCategories)}</button>
            {categoryPills.map(({label})=>(
              <button key={label} type="button" onClick={()=>setActiveCategory(activeCategory===label?"all":label)} aria-pressed={activeCategory===label}>{capitalize(label)}</button>
            ))}
          </div>
          <MedicineRows items={filteredItems} language={language} columns/>
        </section>

        <section className="sl-tools sl-sec">
          <div className="sl-w sl-tg">
            {tools.map(([icon,item,action])=>{
              const inner=<><Icon name={icon}/><span><b>{item.label}</b>{item.desc&&<small>{item.desc}</small>}</span><Icon name="next" flip/></>;
              return typeof action==="string"
                ?<Link key={icon} href={{pathname:action,query:{lang:language}}}>{inner}</Link>
                :<button key={icon} type="button" onClick={action}>{inner}</button>;
            })}
          </div>
        </section>

        <VideoGuide chromeText={chromeText} language={language} />

        {/* ── Tak-væg: rigtige beskeder fra brugere ─────────────────────── */}
        <TestimonialWall language={language} isRtl={isRtl} />
      </main>

    </div>
  );
}

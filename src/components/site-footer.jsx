"use client";
import {useState,useEffect} from "react";
import Link from "next/link";
import { Globe, Play } from "lucide-react";
import {usePathname} from "next/navigation";
import {getStoredLanguage,subscribeToLanguageChange} from "../lib/language";
import {getSiteEditText} from "../lib/last-revised";
import {uiText} from "../lib/site";
import {getIndexData} from "../lib/site-data-access";
const IBRAHIMDH_URL="https://ibrahimdh.dk/";
const NAV_LABELS = {
  da: { aboutMe:"Om mig", aboutSite:"Om Somalimed", faq:"Ofte stillede spørgsmål", feedback:"Feedback", contact:"Kontakt", tpi:"Inhalationsteknik", findPharmacy:"Find apotek", close:"Luk" },
  en: { aboutMe:"About me", aboutSite:"About Somalimed", faq:"FAQ", feedback:"Feedback", contact:"Contact", tpi:"Inhaler technique", findPharmacy:"Find a pharmacy", close:"Close" },
  so: { aboutMe:"Ku saabsan aniga", aboutSite:"Ku saabsan Somalimed", faq:"Su'aalaha inta badan la isweydiiyo", feedback:"Faallo", contact:"Xiriir", tpi:"Farsamada buufinta", findPharmacy:"Raadi farmashiye", close:"Xir" },
  ar: { aboutMe:"نبذة عني", aboutSite:"حول Somalimed", faq:"الأسئلة الشائعة", feedback:"ملاحظات", contact:"تواصل", tpi:"تقنية الاستنشاق", findPharmacy:"ابحث عن صيدلية", close:"إغلاق" },
};
const MYLIST_CARD_TEXT = {
  da: "Min medicinliste",
  en: "My medicine list",
  so: "Liiska daawooyinkayga",
  ar: "قائمة أدويتي",
};
const HOYGA_AFKA_TEXT = {
  da: {
    eyebrow: "Fra samme afsender",
    heading: "Vil du lære somalisk eller blive bedre til det?",
    body: "Bag SomaliMed står en dansk farmakonom, der ved siden af også underviser i somalisk sammen med sit team, Hoyga Afka. Det er et helt separat projekt, men følger du dem, kan du øve dit somalisk, mens du bruger SomaliMed til dit helbred.",
    follow: "Følg",
    scan: "Scan koden",
    readMore: "Læs mere",
    collapse: "Luk",
    glossaryLink: "Prøv vores medicinske ordforråds-flashcards",
  },
  en: {
    eyebrow: "From the same person",
    heading: "Want to learn or improve your Somali?",
    body: "SomaliMed is built by a Danish pharmaconomist who also teaches Somali alongside their team, Hoyga Afka. It's a fully separate project, but if you follow them, you can practice your Somali while using SomaliMed for your health.",
    follow: "Follow",
    scan: "Scan the code",
    readMore: "Read more",
    collapse: "Close",
    glossaryLink: "Try our medical vocabulary flashcards",
  },
  so: {
    eyebrow: "Isla qofkii ayaa ka dambeeya",
    heading: "Ma rabtaa inaad barato Af-Soomaaliga ama aad sii horumariso?",
    body: "SomaliMed waxaa ka dambeeya farmakonom reer Danmark ah, kaas oo sidoo kale wax ku bara Af-Soomaaliga isagoo la kaashanaya kooxdiisa, Hoyga Afka. Waa mashruuc kale oo gebi ahaanba ka duwan, laakiin haddii aad la socoto, waxaad ku tababban kartaa Af-Soomaaligaaga, adigoo isla markaana isticmaalaya SomaliMed si aad caafimaadkaaga u fahanto.",
    follow: "La soco",
    scan: "Koodhka iskaan samee",
    readMore: "Sii akhri",
    collapse: "Xir",
    glossaryLink: "Isku day kaararka barashada ereyada caafimaadka",
  },
  ar: {
    eyebrow: "من نفس الشخص",
    heading: "هل تريد تعلّم أو تحسين لغتك الصومالية؟",
    body: "SomaliMed من إنشاء فني صيدلي دنماركي يقوم أيضًا بتدريس اللغة الصومالية مع فريقه، Hoyga Afka. إنه مشروع منفصل تمامًا، لكن إن تابعته يمكنك التدرب على الصومالية بينما تستخدم SomaliMed من أجل صحتك.",
    follow: "تابع",
    scan: "امسح الرمز",
    readMore: "اقرأ المزيد",
    collapse: "إغلاق",
    glossaryLink: "جرّب بطاقاتنا التعليمية للمفردات الطبية",
  },
};

const IDH_TEXT = {
  da: {
    eyebrow: "Fra samme afsender",
    heading: "Har du eller dit barn brug for hjælp i skolen?",
    body: "Ibrahim står også bag IDH Academy, som hjælper elever i folkeskolen og gymnasiet. Her kan du få undervisning i matematik, fysik, kemi og biologi samt i dansk og de humanistiske fag. Stoffet bliver forklaret roligt og trin for trin, til eleven selv kan løse opgaverne.",
    visit: "Besøg Ibrahimdh.dk",
    website: "Hjemmeside",
  },
  en: {
    eyebrow: "From the same person",
    heading: "Do you or your child need help with school?",
    body: "Ibrahim also runs IDH Academy, which helps pupils in Danish primary, lower secondary and upper secondary school. It offers tutoring in maths, physics, chemistry and biology, as well as Danish and the humanities. Everything is explained calmly, step by step, until students can solve the problems on their own.",
    visit: "Visit Ibrahimdh.dk",
    website: "Website",
  },
  so: {
    eyebrow: "Isla qofkii ayaa ka dambeeya",
    heading: "Adiga ama ilmahaagu ma u baahan tihiin caawimaad xagga waxbarashada ah?",
    body: "Ibraahim waxa uu sidoo kale leeyahay IDH Academy, oo caawisa ardayda dhigata dugsiga hoose dhexe (folkeskole) iyo dugsiga sare (gymnasium). Waxaa lagu bartaa xisaabta, fiisigiska, kimistariga iyo bayoolajiga, iyo sidoo kale af-Deenishka iyo maaddooyinka bulshada. Casharka si deggan ayaa tallaabo tallaabo loogu sharraxaa, ilaa uu ardaygu keligiis xallin karo su'aalaha.",
    visit: "Booqo Ibrahimdh.dk",
    website: "Bogga internetka",
  },
  ar: {
    eyebrow: "من نفس الشخص",
    heading: "هل تحتاج أنت أو طفلك إلى مساعدة في الدراسة؟",
    body: "يدير إبراهيم أيضًا IDH Academy التي تساعد تلاميذ المدرسة الأساسية وطلاب المرحلة الثانوية في الدنمارك. وهي تقدم دروسًا في الرياضيات والفيزياء والكيمياء والأحياء، وكذلك في اللغة الدنماركية والمواد الإنسانية. تُشرح المادة بهدوء خطوة بخطوة حتى يتمكن الطالب من حل التمارين بنفسه.",
    visit: "زيارة Ibrahimdh.dk",
    website: "الموقع الإلكتروني",
  },
};
const IDH_LINKS = [
  { key: "web", name: null, url: IBRAHIMDH_URL, handle: "ibrahimdh.dk", bg: "#0a2236" },
  { key: "youtube", name: "YouTube", url: "https://www.youtube.com/@LaerMedIbrahim", handle: "Lær med Ibrahim", bg: "#c4302b" },
  { key: "instagram", name: "Instagram", url: "https://www.instagram.com/laermedibrahim/", handle: "@laermedibrahim", bg: "linear-gradient(135deg,#F58529,#DD2A7B 45%,#8134AF)" },
  { key: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@laermedibrahim", handle: "@laermedibrahim", bg: "#111111" },
];
function IdhPanel({ language, isRtl }) {
  const t = IDH_TEXT[language] ?? IDH_TEXT.so;
  const icons = { web: Globe, youtube: Play, instagram: InstagramIcon, tiktok: TikTokIcon };
  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="smf-idh">
      <div className="smf-idh-text">
        <div className="smf-idh-top">
          <img src="/images/idh/logo.png" alt="IDH Academy" width={60} height={60} loading="lazy" />
          <span>{t.eyebrow}</span>
        </div>
        <h2>{t.heading}</h2>
        <p>{t.body}</p>
        <a className="smf-idh-cta" href={IBRAHIMDH_URL} target="_blank" rel="noopener noreferrer">
          {t.visit} <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
        </a>
      </div>
      <div className="smf-idh-links">
        {IDH_LINKS.map(({ key, name, url, handle, bg }) => {
          const Icon = icons[key];
          return (
            <a key={key} href={url} target="_blank" rel="noopener noreferrer" data-sm-bubble-avoid="true">
              <span className="smf-idh-icon" style={{ background: bg }}><Icon size={18} color="#fff" /></span>
              <img src={`/images/idh/qr-${key}.png`} alt="" width={64} height={64} loading="lazy" />
              <b>{name ?? t.website}</b>
              <small dir="ltr">{handle}</small>
            </a>
          );
        })}
      </div>
    </section>
  );
}

const HOYGA_AFKA_SOCIALS = [
  {
    key: "instagram",
    url: "https://www.instagram.com/hoyga_afka/",
    handle: "@hoyga_afka",
    qr: "/images/hoyga-afka/qr-instagram.png",
    color: "#C13584",
    bg: "linear-gradient(135deg,#F58529,#DD2A7B 45%,#8134AF)",
  },
  {
    key: "tiktok",
    url: "https://www.tiktok.com/@hoyga_afka",
    handle: "@hoyga_afka",
    qr: "/images/hoyga-afka/qr-tiktok.png",
    color: "#111111",
    bg: "linear-gradient(135deg,#111111,#25F4EE 130%)",
  },
  {
    key: "facebook",
    url: "https://www.facebook.com/HoygaAfka/",
    handle: "Hoyga Afka",
    qr: "/images/hoyga-afka/qr-facebook.png",
    color: "#1877F2",
    bg: "linear-gradient(135deg,#1877F2,#0C4EA8)",
  },
];
const QUALITY_NOTE = {
  da: "Denne side gennemgås og opdateres løbende for at rette fejl og mangler.",
  en: "This site is continuously reviewed and updated to correct errors and gaps.",
  so: "Boggan waa la dib-eegaa oo la cusboonaysiiyaa si joogto ah si loo saxo khaladaad iyo waxa maqan.",
  ar: "تتم مراجعة هذا الموقع وتحديثه باستمرار لتصحيح الأخطاء والنواقص.",
};

function ShieldCheckIcon({ size = 14, color = "#94a3b8" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
const LEGAL_LABELS = {
  da: { cookie: "Cookiepolitik", privacy: "Persondatapolitik" },
  en: { cookie: "Cookie Policy", privacy: "Privacy Policy" },
  so: { cookie: "Siyaasadda Cookies", privacy: "Siyaasadda Xogta Shakhsiga" },
  ar: { cookie: "سياسة ملفات تعريف الارتباط", privacy: "سياسة الخصوصية" },
};
function CardChevronIcon({size=16,color="currentColor"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>);}
function CardsIcon({size=16,color="currentColor"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="13" height="16" rx="2.5" transform="rotate(-8 9.5 13)"/><rect x="7" y="3" width="13" height="16" rx="2.5"/></svg>);}

function InstagramIcon({size=20,color="#fff"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.3 6.7h.01"/></svg>);}
function TikTokIcon({size=20,color="#fff"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 3v9.8a3.7 3.7 0 1 1-3.2-3.66"/><path d="M16.5 3c.3 2.4 1.9 4 4.5 4.2"/></svg>);}
function FacebookIcon({size=20,color="#fff"}){return(<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 8.5h2.5V5.2c-.44-.06-1.95-.2-3-.2-2.97 0-4.5 1.81-4.5 4.55V12H6.5v3.5H9V21h3.5v-5.5h3l.5-3.5h-3.5V9.9c0-.9.3-1.4 1.5-1.4Z"/></svg>);}
// Lys udgave af sprogets farve, så sidefoden skifter farve med sproget ligesom resten af siden.
const FOOTER_ACCENT={so:["#ffc2a6","#ffc2a6"],da:["#ffc2a6","#ffc2a6"],en:["#ffc2a6","#ffc2a6"],ar:["#ffc2a6","#ffc2a6"]};
function footerCategories(language){
 const {items,subtitles}=getIndexData(),seen=new Set(),out=[];
 for(const {slug} of items){
   const label=subtitles[slug]?.[language]||subtitles[slug]?.so;
   if(!label||seen.has(label))continue;
   seen.add(label);out.push({slug,label:label.charAt(0).toUpperCase()+label.slice(1)});
 }
 return out;
}
const labels={
 da:["Livsfare","Hovedstadsområdet og Bornholm","Ved mistanke om forgiftning","Til toppen","Sprog"],
 en:["Life-threatening emergency","Copenhagen area and Bornholm","Suspected poisoning","Back to top","Language"],
 so:["Haddii naftu khatar ku jirto","Copenhagen, agagaarkeeda iyo Bornholm","Haddii aad ka shakisan tahay sumow","Ku noqo korka bogga","Luqadda"],
 ar:["عند وجود خطر على الحياة","كوبنهاغن وما حولها وبورنهولم","عند الاشتباه بالتسمم","أعلى الصفحة","اللغة"]
};
export function SiteFooter(){
 const path=usePathname();
 const [lang,setLang]=useState("so");
 const [hoygaAfkaExpanded,setHoygaAfkaExpanded]=useState(false);
 useEffect(()=>{
   setLang(new URLSearchParams(location.search).get("lang")||getStoredLanguage()||"so");
   return subscribeToLanguageChange(setLang);
 },[path]);
 const language=Object.hasOwn(labels,lang)?lang:"so";
 const isRtl=language==="ar",navLabels=NAV_LABELS[language],chromeText=uiText[language],text=getIndexData().translations[language];
 const t=labels[language],home="/?lang="+language;
 function changeModalTab(tab){
   if(path==="/") window.dispatchEvent(new CustomEvent("somalimed-tab",{detail:tab}));
   else location.assign(home+"#sm-"+tab);
 }
 function switchLanguage(code){
   const url=new URL(location.href);
   url.searchParams.set("lang",code);
   location.assign(url.href);
 }
 const categories=footerCategories(language);
 function openCategory(event,slug){
   if(path!=="/")return;
   event.preventDefault();
   window.dispatchEvent(new CustomEvent("somalimed-category",{detail:slug}));
 }
 return <>
      <footer className="smf" dir={isRtl?"rtl":"ltr"} style={{"--smf-a":FOOTER_ACCENT[language][0],"--smf-b":FOOTER_ACCENT[language][1]}}>
        <div className="smf-wrap">
          <div className="smf-grid">
            <div>
              <div className="smf-logo"><img src="/somalimed-icon.svg" alt="" width={39} height={39}/>Somali<b>Med</b></div>
              <strong>{text.footerStrong}</strong>
              <p>{text.footer1}</p>
            </div>
            <nav aria-label={chromeText.libraryEyebrow}>
              <h2>{chromeText.libraryEyebrow}</h2>
              <a href={path==="/"? "#medSearch":home+"#medSearch"}>{chromeText.searchLabel}</a>
              <button onClick={()=>changeModalTab("mylist")}>{MYLIST_CARD_TEXT[language]}</button>
              <button onClick={()=>changeModalTab("findPharmacy")}>{navLabels.findPharmacy}</button>
              <Link href={"/ordliste?lang="+language+"&view=cards"}>{HOYGA_AFKA_TEXT[language].glossaryLink}</Link>
            </nav>
            <nav aria-label={navLabels.aboutSite}>
              <h2>SomaliMed</h2>
              {[["site","aboutSite"],["me","aboutMe"],["faq","faq"],["contact","contact"]].map(([key,label])=>
                <button key={key} onClick={()=>changeModalTab(key)}>{navLabels[label]}</button>)}
            </nav>
          </div>
          <nav className="smf-cats" aria-label={chromeText.categoryLabel}>
            <h2>{chromeText.categoryLabel}</h2>
            <div>{categories.map(({slug,label})=>
              <a key={slug} href={home+"#cat-"+slug} onClick={(e)=>openCategory(e,slug)}>{label}</a>)}</div>
          </nav>
          <div className="smf-help">
            <a href="tel:112"><b>112</b>{t[0]}</a>
            <a href="tel:1813"><b>1813</b>{t[1]}</a>
            <a href="tel:+4582121212"><b><bdi>Giftlinjen</bdi> <bdi dir="ltr" style={{whiteSpace:"nowrap"}}>82 12 12 12</bdi></b>{t[2]}</a>
          </div>
          <div className="smf-tools">
            <select value={language} aria-label={t[4]} onChange={e=>switchLanguage(e.target.value)}>
              <option value="so">Af-Soomaali</option><option value="da">Dansk</option>
              <option value="en">English</option><option value="ar">العربية</option>
            </select>
            <button onClick={()=>{window.scrollTo(0,0);document.querySelector("header a,nav a")?.focus({preventScroll:true})}}>{t[3]} ↑</button>
          </div>
          <div className="smf-projects">
            <p>{{
              da:"Farmakonom Ibrahim Dahir Hanaf har stiftet SomaliMed og",
              en:"Ibrahim Dahir Hanaf, a pharmaconomist, founded SomaliMed and",
              so:"Ibraahim Dahir Xanaf ayaa aasaasay SomaliMed iyo",
              ar:"أسس إبراهيم ظاهر حنف موقعَي SomaliMed و"
            }[language]} <a href={IBRAHIMDH_URL}>Ibrahimdh.dk</a>. {{
              da:"Sammen med tre andre har han også stiftet",
              en:"Together with three others, he also founded",
              so:"Isaga iyo saddex qof oo kale ayaa sidoo kale aasaasay",
              ar:"كما شارك مع ثلاثة آخرين في تأسيس"
            }[language]} <a href="https://hoygaafka.com/">Hoyga Afka</a>.</p>
            <details><summary>IDH Academy (Ibrahimdh.dk)</summary><IdhPanel language={language} isRtl={isRtl} /></details>
            <details><summary>Hoyga Afka</summary>
              <section
          dir={isRtl ? "rtl" : "ltr"}
          className="overflow-hidden rounded-[28px]"
          style={{
            background: "linear-gradient(135deg,#fdf4f0,#fff 55%,#fbeef0)",
            border: "1.5px solid #f3c9cf",
            boxShadow: "0 14px 40px rgba(122,31,43,0.16)",
          }}
        >
          <div className="flex flex-col gap-6 px-6 py-7 sm:px-9 sm:py-9 lg:flex-row lg:items-center lg:gap-10">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5"
                  style={{ border: "1.5px solid #f3c9cf", boxShadow: "0 4px 14px rgba(122,31,43,0.10)" }}
                >
                  <img src="/images/hoyga-afka/logo.png" alt="Hoyga Afka" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </span>
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest"
                  style={{
                    background: "linear-gradient(135deg,#fde3e7,#fbd0d7)",
                    border: "1px solid #f3b8c0",
                    color: "#7a1f2b",
                    boxShadow: "0 2px 8px rgba(122,31,43,0.10)",
                  }}
                >
                  {(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).eyebrow}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-extrabold leading-snug sm:text-2xl" style={{ color: "#5a1620" }}>
                {(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).heading}
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateRows: hoygaAfkaExpanded ? "1fr" : "0fr",
                  transition: "grid-template-rows 0.35s ease",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <p className="max-w-xl pt-2 text-sm leading-6 sm:text-[15px]" style={{ color: "#7a3f47", whiteSpace: "pre-line" }}>
                    {(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).body}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHoygaAfkaExpanded((v) => !v)}
                aria-expanded={hoygaAfkaExpanded}
                className="hover-lift mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[13px] font-bold transition hover:shadow-md"
                style={{
                  background: "linear-gradient(135deg,#fde3e7,#fbd0d7)",
                  border: "1px solid #f3b8c0",
                  color: "#7a1f2b",
                }}
              >
                {hoygaAfkaExpanded
                  ? (HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).collapse
                  : (HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).readMore}
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-flex",
                    transform: hoygaAfkaExpanded ? "rotate(180deg)" : "none",
                    transition: "transform 0.3s ease",
                  }}
                >
                  <CardChevronIcon size={13} color="#7a1f2b" />
                </span>
              </button>
            </div>

            <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[420px]">
              {HOYGA_AFKA_SOCIALS.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sm-bubble-avoid="true"
                  className="hover-lift flex flex-col items-center gap-2.5 rounded-2xl px-3 py-4 text-center transition hover:shadow-lg"
                  style={{ background: "#fff", border: "1.5px solid #f3c9cf", boxShadow: "0 4px 14px rgba(122,31,43,0.10)" }}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full"
                    style={{ background: social.bg, boxShadow: `0 3px 10px ${social.color}40` }}
                  >
                    {social.key === "instagram" && <InstagramIcon size={18} />}
                    {social.key === "tiktok" && <TikTokIcon size={18} />}
                    {social.key === "facebook" && <FacebookIcon size={18} />}
                  </span>
                  <img
                    src={social.qr}
                    alt={`${(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).scan}: ${social.handle}`}
                    className="h-16 w-16 rounded-lg"
                    style={{ border: "1px solid #f3c9cf" }}
                  />
                  <span className="text-[13px] font-bold" style={{ color: "#5a1620" }}>
                    {(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).follow}
                  </span>
                  <span className="text-[11px]" style={{ color: "#a3717a" }}>{social.handle}</span>
                </a>
              ))}
            </div>
          </div>

          <div
            className="border-t px-6 py-5 sm:px-9"
            style={{ borderColor: "#f3c9cf", background: "rgba(255,255,255,0.5)" }}
          >
            <Link
              href={{ pathname: "/ordliste", query: { lang: language, view: "cards" } }}
              className="hover-lift inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-[13.5px] font-extrabold transition hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg,#7a1f2b,#9d3a4a)",
                color: "#fff",
                boxShadow: "0 8px 22px rgba(122,31,43,0.35)",
              }}
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                style={{ background: "rgba(255,255,255,0.22)" }}
              >
                <CardsIcon size={15} color="#fff" />
              </span>
              {(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).glossaryLink}
              <span aria-hidden="true" style={{ fontSize: 16 }}>{isRtl ? "←" : "→"}</span>
            </Link>
          </div>
        </section>
            </details>
          </div>
          <div className="smf-legal">
            <span>© {new Date().getFullYear()} SomaliMed{text.footer2 ? ". "+text.footer2 : ""}</span>
            <a href={"/persondatapolitik?lang="+language}>{LEGAL_LABELS[language].privacy}</a>
            <a href={"/cookiepolitik?lang="+language}>{LEGAL_LABELS[language].cookie}</a>
          </div>
        </div>
        <style>{`
.smf{background:#0b3b33;color:white;border-top:4px solid var(--smf-a);margin-top:32px}
.smf-wrap{max-width:1152px;margin:auto;padding:52px 28px 28px}
.smf-grid{display:grid;grid-template-columns:1.55fr 1fr 1fr;gap:6%;padding-bottom:36px}
.smf-logo{font:700 32px/1.2 system-ui;letter-spacing:-1.3px;display:flex;align-items:center;margin-bottom:20px;direction:ltr;width:fit-content}
.smf-logo b,.smf-grid h2{color:var(--smf-b)}
.smf-grid h2{font-size:17px;font-weight:700;margin:7px 0 12px}
.smf-grid p,.smf-projects>p{margin:8px 0;color:#d0e3e7;line-height:1.7}
.smf-grid nav>*:not(h2){min-height:44px;display:block;color:white;text-align:start;padding:9px 0;background:none;border:0;font:inherit;cursor:pointer}
.smf a:hover,.smf button:hover,.smf summary:hover{text-decoration:underline;text-underline-offset:4px}
.smf :focus-visible{outline:3px solid #ffcc70;outline-offset:3px}
.smf-help{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
.smf-help a{padding:14px 18px;background:#154a40;color:white;border-radius:14px;font-size:15px}
.smf-help b{display:block;color:var(--smf-b);font-size:19px;margin-bottom:4px;text-align:inherit}
.smf-tools{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin:18px 0}
.smf-tools>*{border:1px solid #5d8f83;background:#0b3b33;color:white;border-radius:10px;font:inherit;min-height:44px;padding:8px 14px;cursor:pointer}
.smf-cats{border-top:1px solid #2c5d52;padding:22px 0 28px}
.smf-cats h2{color:var(--smf-b);font-size:17px;font-weight:700;margin:0 0 12px}
.smf-cats>div{display:flex;flex-wrap:wrap;gap:10px}
.smf-cats a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border:1px solid #5d8f83;border-radius:999px;color:white;font-size:15px}
.smf-cats a:hover{background:#154a40}
#medCategories{scroll-margin-top:155px}
.smf-projects{border-block:1px solid #2c5d52;padding:14px 0;font-size:14px}
.smf-projects>p a,.smf-legal a{text-decoration:underline;text-underline-offset:3px;color:white}
.smf summary{cursor:pointer;color:var(--smf-b);padding:12px 0}
.smf details section{margin-top:16px;color:#183346}
.smf details section.smf-idh{display:flex;flex-wrap:wrap;gap:28px 40px;align-items:center;margin-top:8px;margin-bottom:12px;padding:32px;border-radius:28px;border:1.5px solid #e3cfa4;background:#fbf7ee;color:#0a2236}
.smf-idh-text{flex:1 1 320px}
.smf-idh-top{display:flex;align-items:center;gap:12px}
.smf-idh-top span{padding:5px 12px;border-radius:999px;background:#f1e4c8;color:#5f4510;font-size:13px;font-weight:700}
.smf-idh h2{margin:16px 0 0;font-size:23px;line-height:1.3;font-weight:800;color:#0a2236}
.smf-idh p{margin:10px 0 18px;font-size:15px;line-height:1.7;color:#33475a}
.smf-idh-cta{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:10px 22px;border-radius:12px;background:#caa45d;color:#0a2236;font-weight:800;font-size:15px}
.smf-idh-links{flex:1 1 300px;max-width:440px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.smf-idh-links a{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border-radius:16px;border:1.5px solid #e3cfa4;background:#fff;color:#0a2236;text-align:center}
.smf-idh-links b{font-size:14px}.smf-idh-links small{font-size:12px;color:#5b6b7a}
.smf-idh-icon{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:999px}
@media(max-width:760px){.smf details section.smf-idh{padding:22px 18px}}
.smf-legal a{display:inline-flex;align-items:center;min-height:44px}
.smf-logo img{margin-right:10px;border-radius:11px}
.smf-legal{align-items:center;display:flex;flex-wrap:wrap;gap:16px;color:#c0d8dd;font-size:14px;padding-top:22px}
.smf-legal span{margin-inline-end:auto}
#medSearch{scroll-margin-top:155px;min-width:0}
@media(max-width:760px){.smf-grid{grid-template-columns:1fr 1fr;gap:20px}.smf-grid>div{grid-column:1/-1}.smf-wrap{padding:32px 20px 28px}.smf-legal span{width:100%}.smf-grid nav{min-width:0;overflow-wrap:anywhere}.smf-grid nav>*:not(h2){min-height:44px}}
        `}</style>
      </footer>

      {/* ── Revision date bar — bottom of entire page ── */}
      <div style={{
        width:"100%",
        background:"#082e28",
        borderTop:"1px solid #2c5d52",
        padding:"16px 24px 86px",
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",
      }}>
        <span style={{
          display:"inline-flex",alignItems:"center",gap:"8px",
          padding:"6px 20px",borderRadius:"999px",
          background:"#154a40",
          border:"1px solid #5d8f83",
          boxShadow:"0 1px 6px rgba(13,148,136,0.12)",
          fontSize:"14px",fontWeight:700,
          color:"#ffffff",letterSpacing:"0.02em",
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
          </svg>
          {getSiteEditText(language)}
        </span>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "9px 16px", borderRadius: "12px", maxWidth: "440px",
          background: "transparent",
          color: "#d0e3e7", fontSize: "14px", lineHeight: 1.6,
          textAlign: language === "ar" ? "right" : "left",
          direction: language === "ar" ? "rtl" : "ltr",
        }}>
          <ShieldCheckIcon size={18} color="#d0e3e7" />
          <span>{QUALITY_NOTE[language] ?? QUALITY_NOTE.so}</span>
        </div>
      </div>

 </>;
}

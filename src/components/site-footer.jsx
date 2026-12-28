"use client";
import {useState,useEffect} from "react";
import Link from "next/link";
import { Globe } from "lucide-react";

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
  { key: "facebook", name: "Facebook", url: "https://www.facebook.com/IDH.side", handle: "IDH.side", bg: "#0866ff" },
  { key: "youtube", name: "YouTube", url: "https://www.youtube.com/@LaerMedIbrahim", handle: "@LaerMedIbrahim", bg: "#ff0033" },
  { key: "instagram", name: "Instagram", url: "https://www.instagram.com/laermedibrahim/", handle: "@laermedibrahim", bg: "linear-gradient(135deg,#F58529,#DD2A7B 45%,#8134AF)" },
  { key: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@laermedibrahim", handle: "@laermedibrahim", bg: "#111111" },
];
function IdhPanel({ language, isRtl }) {
  const t = IDH_TEXT[language] ?? IDH_TEXT.so;
  const icons = { facebook: FacebookIcon, youtube: YouTubeIcon, instagram: InstagramIcon, tiktok: TikTokIcon };
  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="smf-idh">
      <div className="smf-idh-text">
        <div className="smf-idh-top">
          <img src="/images/idh/logo.png" alt="IDH Academy" width={60} height={60} loading="lazy" />
          <span>{t.eyebrow}</span>
        </div>
        <h2>{t.heading}</h2>
        <p>{t.body}</p>
        <div className="smf-visit"><img src="/images/idh/qr-web.png" width={68} height={68} alt="" loading="lazy"/>
        <a className="smf-idh-cta" href={IBRAHIMDH_URL} target="_blank" rel="noopener noreferrer">
          {t.visit} <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
        </a></div>
      </div>
      <div className="smf-idh-links">
        {IDH_LINKS.map(({ key, name, url, handle, bg }) => {
          const Icon = icons[key];
          return (
            <a key={key} href={url} target="_blank" rel="noopener noreferrer" data-sm-bubble-avoid="true">
              <span className="smf-idh-icon" style={{ background: bg }}><Icon size={22} color="#fff" /></span>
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
  { key:"web", url:"https://www.hoygaafka.com/", handle:"hoygaafka.com", qr:"/images/hoyga-afka/qr-web.png", color:"#7a1f2b", bg:"#7a1f2b" },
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

// Brand silhouettes from Simple Icons v13 (CC0).
function InstagramIcon({size=20,color="#fff"}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>}
function FacebookIcon({size=20,color="#fff"}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>}
function TikTokIcon({size=20,color="#fff"}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>}
function YouTubeIcon({size=20,color="#fff"}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>}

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

            <div className="grid shrink-0 grid-cols-2 gap-3 lg:w-[420px]">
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
                    {social.key === "web" && <Globe size={20} color="#fff" />}
                    {social.key === "instagram" && <InstagramIcon size={18} />}
                    {social.key === "tiktok" && <TikTokIcon size={18} />}
                    {social.key === "facebook" && <FacebookIcon size={18} />}
                  </span>
                  <img
                    src={social.qr}
                    alt={`${(HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).scan}: ${social.handle}`}
                    className="h-[78px] w-[78px] rounded-lg"
                    style={{ border: "1px solid #f3c9cf" }}
                  />
                  <span className="text-[13px] font-bold" style={{ color: "#5a1620" }}>
                    {social.key==="web" ? (IDH_TEXT[language] ?? IDH_TEXT.so).website : (HOYGA_AFKA_TEXT[language] ?? HOYGA_AFKA_TEXT.so).follow}
                  </span>
                  <span dir="ltr" className="text-[11px]" style={{ color: "#79454e", overflowWrap:"anywhere",maxWidth:"100%" }}>{social.handle}</span>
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
            <button type="button" aria-haspopup="dialog" className="smf-settings"
              onClick={()=>window.dispatchEvent(new Event("sm-cookie-settings"))}>
              {{da:"Cookieindstillinger",en:"Cookie settings",so:"Dejinta cookies-ka",ar:"إعدادات ملفات تعريف الارتباط"}[language]}
            </button>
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
.smf-visit{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.smf-idh-cta{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:10px 22px;border-radius:12px;background:#caa45d;color:#0a2236;font-weight:800;font-size:15px}
.smf-idh-links{flex:1 1 300px;max-width:440px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.smf-idh-links a{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border-radius:16px;border:1.5px solid #e3cfa4;background:#fff;color:#0a2236;text-align:center}
.smf-idh-links b{font-size:14px}.smf-idh-links small{font-size:12px;color:#455260;overflow-wrap:anywhere;max-width:100%}.smf-idh-links a:hover{border-color:#906826}.smf-idh-links img{image-rendering:pixelated;width:74px;height:74px}
.smf-idh-icon{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:999px}
@media(max-width:760px){.smf details section.smf-idh{padding:22px 18px}}
.smf-settings{color:white;text-decoration:underline;text-underline-offset:3px;cursor:pointer;min-height:44px}.smf-legal a{display:inline-flex;align-items:center;min-height:44px}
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

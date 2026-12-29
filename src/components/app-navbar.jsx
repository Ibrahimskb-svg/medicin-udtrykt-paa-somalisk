"use client";
import { collidesWithProtectedElement } from "../lib/floating-ui-avoid";
import TextZoomControl, { usePageZoom } from "./text-zoom-control";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Globe, HeartPulse, MessageCircleQuestion, Pill, UserRound } from "lucide-react";
import { getStoredLanguage, notifyLanguageChange, subscribeToLanguageChange } from "../lib/language";
import { nativeNames, languages, languageThemes, uiText, pickerAccent } from "../lib/site";

// Sørger for at labels matcher modal-titlerne i SiteIndex
const NAV_LABELS = {
  da: { aboutMe:"Om mig", aboutSite:"Om Somalimed", faq:"Ofte stillede spørgsmål", feedback:"Feedback", contact:"Kontakt", tpi:"Inhalationsteknik", mylist:"Min medicin", findPharmacy:"Find apotek", counterCards:"Skranke-kort" },
  en: { aboutMe:"About me", aboutSite:"About Somalimed", faq:"FAQ", feedback:"Feedback", contact:"Contact", tpi:"Inhaler technique", mylist:"My medicine", findPharmacy:"Find a pharmacy", counterCards:"Counter cards" },
  so: { aboutMe:"Ku saabsan aniga", aboutSite:"Ku saabsan Somalimed", faq:"Su'aalaha", feedback:"Faallo", contact:"Xiriir", tpi:"Farsamada buufinta", mylist:"Daawooyinkayga", findPharmacy:"Raadi farmashiye", counterCards:"Kaararka Su'aalaha Farmashiyaha" },
  ar: { aboutMe:"نبذة عني", aboutSite:"حول Somalimed", faq:"الأسئلة الشائعة", feedback:"ملاحظات", contact:"تواصل", tpi:"تقنية الاستنشاق", mylist:"أدويتي", findPharmacy:"ابحث عن صيدلية", counterCards:"بطاقات الصيدلية" },
};

// Kortere labels til mobil bottom-nav
const NAV_LABELS_SHORT = {
  da: { me:"Om mig",   site:"Om siden",   faq:"Spørgsmål", contact:"Kontakt",  mylist:"Medicin", findPharmacy:"Apotek", counterCards:"Kort" },
  en: { me:"Me",       site:"About",      faq:"FAQ",      contact:"Contact",  mylist:"My meds", findPharmacy:"Pharmacy", counterCards:"Cards" },
  so: { me:"Aniga",    site:"Somalimed",  faq:"Su'aalo",  contact:"Xiriir",   mylist:"Daawo", findPharmacy:"Farmashiye", counterCards:"Kaararka" },
  ar: { me:"عني",      site:"حول",        faq:"الأسئلة",  contact:"تواصل",    mylist:"أدويتي", findPharmacy:"صيدلية", counterCards:"البطاقات" },
};


const NAV_ICON_COLORS = { so: { contact: "currentColor", findPharmacy: "currentColor", counterCards: "currentColor" } };

// Ikoner (Ligesom i SiteIndex for visuel sammenhæng)
function MailIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  );
}

function StarIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
    </svg>
  );
}

function LungsIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v4"/><path d="M6 8c-1.5 0-4 1.5-4 6 0 3 2 5 4 5 1.3 0 2.4-.5 3.2-1.4"/><path d="M18 8c1.5 0 4 1.5 4 6 0 3-2 5-4 5-1.3 0-2.4-.5-3.2-1.4"/><path d="M12 8c-2 0-3 1-3 3v6"/><path d="M12 8c2 0 3 1 3 3v6"/>
    </svg>
  );
}

function PinIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function CardsIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 6V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>
    </svg>
  );
}

function ChevronDownIcon({ size=13, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}

function CheckIcon({ size=15, color="currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  );
}

function CookieSettings({language}) {
  const ref = useRef(null);
  useEffect(()=>{
    let timer;
    function check(){
      const el=ref.current;
      if(el) el.dataset.covered=String(collidesWithProtectedElement(el));
    }
    function schedule(){ clearTimeout(timer); timer=setTimeout(check,100); }
    check();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    const observer=new MutationObserver(schedule);
    observer.observe(document.body,{childList:true,subtree:true});
    return ()=>{
      observer.disconnect();
      clearTimeout(timer);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
    };
  },[]);
  const title = {da:"Cookieindstillinger",en:"Cookie settings",so:"Dejinta cookies-ka",ar:"إعدادات ملفات تعريف الارتباط"}[language];
  return (
    <button ref={ref} type="button" className="sm-cookie-control" aria-label={title}
      aria-haspopup="dialog" onClick={()=>window.dispatchEvent(new Event("sm-cookie-settings"))}>
      <Image className="sm-biscuit" src="/somalimed-cookie.webp" alt="" width={44} height={44} unoptimized />
      <Image className="sm-cookie-badge" src="/somalimed-icon.svg" alt="" width={20} height={20} unoptimized />
      <span className="sm-cookie-tip" aria-hidden="true" dir="auto">{title}</span>
    </button>
  );
}

export function AppNavbar() {
  const zoom = usePageZoom();
  const router = useRouter();
  const pathname = usePathname();
  const [language, setLanguage] = useState("so");
  const [activeTab, setActiveTab] = useState(null);
  const [contactMenuOpen, setContactMenuOpen] = useState(false);
  const contactMenuRef = useRef(null);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef(null);
  const [mobileLanguageMenuOpen, setMobileLanguageMenuOpen] = useState(false);
  const mobileLanguageMenuRef = useRef(null);
  const bottomNavRef = useRef(null);

  // Mobil bottom-nav'ens faktiske højde varierer med sprog (labels af
  // forskellig længde kan ombryde til 2 linjer) og enhedens safe-area — så
  // andre fixed-positionerede elementer (chat-boblen, cookie-genåbn-knappen)
  // skal måle den rigtige højde i stedet for at gætte på en fast pixel-værdi,
  // ellers overlapper de bottom-nav'en når en label ombrydes.
  useEffect(() => {
    const nav = bottomNavRef.current;
    if (!nav) return undefined;
    const setHeightVar = () => {
      document.documentElement.style.setProperty("--sm-bottom-nav-h", `${nav.offsetHeight}px`);
    };
    setHeightVar();
    const observer = new ResizeObserver(setHeightVar);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [language]);

  // Lyt efter om modaler lukkes udefra (så knappen i navbaren ikke lyser når modalen er lukket)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setLanguage(params.get("lang") || getStoredLanguage() || "so");

    // Hvis man klikker på krydset i SiteIndex, skal Navbaren vide det
    const handleTabEvent = (e) => setActiveTab(e.detail);
    window.addEventListener("somalimed-tab", handleTabEvent);

    const unsubscribeLanguage = subscribeToLanguageChange(setLanguage);

    return () => {
      window.removeEventListener("somalimed-tab", handleTabEvent);
      unsubscribeLanguage();
    };
  }, []);

  // Luk Kontakt/Apotek-dropdown ved klik udenfor eller Escape
  useEffect(() => {
    if (!contactMenuOpen) return;
    const handleClickOutside = (e) => {
      if (contactMenuRef.current && !contactMenuRef.current.contains(e.target)) {
        setContactMenuOpen(false);
      }
    };
    const handleEscape = (e) => { if (e.key === "Escape") setContactMenuOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [contactMenuOpen]);

  // Luk sprog-dropdown ved klik udenfor eller Escape
  useEffect(() => {
    if (!languageMenuOpen) return;
    const handleClickOutside = (e) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(e.target)) {
        setLanguageMenuOpen(false);
      }
    };
    const handleEscape = (e) => { if (e.key === "Escape") setLanguageMenuOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [languageMenuOpen]);

  // Samme, for mobilens sprog-dropdown
  useEffect(() => {
    if (!mobileLanguageMenuOpen) return;
    const handleClickOutside = (e) => {
      if (mobileLanguageMenuRef.current && !mobileLanguageMenuRef.current.contains(e.target)) {
        setMobileLanguageMenuOpen(false);
      }
    };
    const handleEscape = (e) => { if (e.key === "Escape") setMobileLanguageMenuOpen(false); };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileLanguageMenuOpen]);

  const isRtl = language === "ar";
  const text = uiText[language] || uiText.so;
  const navLabels = NAV_LABELS[language] ?? NAV_LABELS.so;
  const navLabelsShort = NAV_LABELS_SHORT[language] ?? NAV_LABELS_SHORT.so;
  const iconColors = NAV_ICON_COLORS[language] ?? NAV_ICON_COLORS.so;
  const activeAccent = pickerAccent(language, languageThemes[language] ?? languageThemes.so);

  const navTabs = [
    { key: "me", iconEl: <UserRound size={16} strokeWidth={2} aria-hidden="true"/>, label: navLabels.aboutMe },
    { key: "site", iconEl: <HeartPulse size={16} strokeWidth={2} aria-hidden="true"/>, label: navLabels.aboutSite },
    { 
      key: "faq", 
      iconEl: <MessageCircleQuestion size={16} strokeWidth={2} aria-hidden="true"/>,
      label: navLabels.faq 
    },
    
    { key: "contact", iconEl: <MailIcon size={16} color={iconColors.contact}/>, label: navLabels.contact },
    { key: "mylist", iconEl: <Pill size={16} strokeWidth={2} aria-hidden="true"/>, label: navLabels.mylist },
    { key: "findPharmacy", iconEl: <PinIcon size={16} color={iconColors.findPharmacy}/>, label: navLabels.findPharmacy },
    { key: "counterCards", iconEl: <CardsIcon size={16} color={iconColors.counterCards}/>, label: navLabels.counterCards },
  ];

  const handleTabClick = (key) => {
    // Kun forsiden og medicinsiderne lytter efter fanerne. Andre sider sender videre til forsiden.
    if (/^\/(ordliste|persondatapolitik|cookiepolitik)\b/.test(pathname || "")) {
      window.location.assign(`/?lang=${language}#sm-${key}`);
      return;
    }
    const newTab = activeTab === key ? null : key;
    setActiveTab(newTab);
    setContactMenuOpen(false);
    // Dette sender signalet til SiteIndex filen:
    window.dispatchEvent(new CustomEvent("somalimed-tab", { detail: newTab }));
  };

  // Desktop: Xiriir + Raadi farmashiye samles i 1 dropdown for at give plads i toppen
  const desktopNavTabs = navTabs.filter(({ key }) => key !== "contact" && key !== "findPharmacy" && key !== "counterCards");
  // Mobilens bundmenu viser kun det, man bruger mest. Resten står på forsiden og i sidefoden.
  const mobileNavTabs = ["mylist", "findPharmacy", "faq", "contact", "me"].map((key) => navTabs.find((tab) => tab.key === key));

  const handleLanguageSelect = (code) => {
    if (code === language) return;
    setLanguage(code);
    const params = new URLSearchParams(window.location.search);
    params.set("lang", code);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    notifyLanguageChange(code);
  };

  return (
    <>
      <CookieSettings language={language}/>
      <style>{`
        .sm-cookie-control{position:fixed;left:calc(12px + env(safe-area-inset-left,0px));bottom:calc(12px + max(var(--sm-bottom-nav-h,0px),env(safe-area-inset-bottom,0px)));z-index:490;display:grid;place-items:center;width:52px;height:52px;padding:0;cursor:pointer;border-radius:50%;border:1px solid #ffffffeb;background:linear-gradient(145deg,#ffffffb8,#fff9e54d);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 3px 10px #38281924,inset 0 1px 3px #fff9}
        .sm-biscuit{width:44px;filter:drop-shadow(0 1.5px 1.2px #4e250644)}
        .sm-cookie-badge{position:absolute;width:20px;right:-2px;bottom:-1px;border-radius:7px;box-shadow:0 1px 3px #15372833;background:white;padding:1.5px}
        .sm-cookie-tip{position:absolute;left:calc(100% + 13px);padding:9px 14px;border-radius:12px;background:white;color:#103c33;font-size:14px;font-weight:700;box-shadow:0 3px 12px #163c3620;opacity:0;pointer-events:none;width:max-content;max-width:calc(100vw - 100px)}
        .sm-cookie-control[data-covered=true],body:has([role=dialog]) .sm-cookie-control{visibility:hidden}
        .sm-cookie-control:focus-visible{outline:3px solid #086854;outline-offset:3px}
        .sm-cookie-control:focus-visible .sm-cookie-tip{opacity:1}
        @media(hover:hover){.sm-cookie-control:hover .sm-cookie-tip{opacity:1}}
        @media(max-width:600px){.sm-cookie-control{left:calc(8px + env(safe-area-inset-left,0px));width:46px;height:46px}.sm-biscuit{width:39px}.sm-cookie-badge{width:18px}}
        @media(prefers-reduced-motion:no-preference){
          .sm-cookie-control:not([data-covered=true]){animation:sm-cookie-in .38s ease-out}
          body:has([role=dialog]) .sm-cookie-control{animation:none}
          .sm-biscuit,.sm-cookie-tip{transition:.22s}
          .sm-cookie-control:hover .sm-biscuit{transform:rotate(-10deg) scale(1.05)}
          .sm-cookie-control:active .sm-biscuit{transform:scale(.94)}
          @keyframes sm-cookie-in{from{opacity:0;transform:translateY(5px)}}
        }
      `}</style>
      <header className="fp-top sticky top-0 z-[110] hidden lg:block">
        <nav
          className="mx-auto max-w-6xl px-4"
          dir={isRtl ? "rtl" : "ltr"}
        >
          <div className="flex items-center justify-between gap-4 py-3">
            <Link className="hover-lift flex shrink-0 items-center gap-2.5" href={{ pathname: "/", query: { lang: language } }}>
              <Image src="/somalimed-icon.svg" alt="" width={36} height={36} className="rounded-xl" priority />
              <span className="text-[23px] font-bold" dir="ltr" style={{ color: "#17252b", letterSpacing: "-0.02em" }}>Somali<span style={{ color: activeAccent }}>Med</span></span>
            </Link>

            <div className="flex items-center gap-1.5 xl:gap-2">
              {desktopNavTabs.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => handleTabClick(key)}
                  aria-pressed={activeTab === key}
                  className="fp-navlink"
                  style={{ "--c": activeAccent }}
                >
                  {label}
                </button>
              ))}

              {/* Sprognavne vises på deres eget sprog. */}
              <TextZoomControl language={language} {...zoom}/>
              <div className="relative" ref={languageMenuRef}>
                <button
                  type="button"
                  onClick={() => setLanguageMenuOpen((open) => !open)}
                  aria-expanded={languageMenuOpen}
                  className="fp-navbtn"
                  style={{
                    background: "#ffffff",
                    color: activeAccent,
                    borderColor: activeAccent,
                  }}
                >
                  <Globe size={16} aria-hidden="true"/> {nativeNames[language]}
                  <ChevronDownIcon size={13} color={activeAccent} />
                </button>

                {languageMenuOpen && (
                  <div
                    className="absolute mt-2 w-48 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden z-[500]"
                    style={isRtl ? { left: 0 } : { right: 0 }}
                    dir={isRtl ? "rtl" : "ltr"}
                  >
                    {languages.map((code, i) => {
                      const isActive = code === language;
                      const theme = languageThemes[code] ?? languageThemes.so;
                      const accent = pickerAccent(code, theme);
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            handleLanguageSelect(code);
                            setLanguageMenuOpen(false);
                          }}
                          aria-pressed={isActive}
                          className={`hover-lift flex w-full items-center justify-between gap-2.5 px-4 py-3 text-sm font-semibold transition-colors ${i > 0 ? "border-t border-slate-100" : ""}`}
                          style={{ background: isActive ? "#dcf2eb" : undefined, color: accent, fontWeight: isActive ? 800 : 600 }}
                        >
                          <bdi lang={code} dir={code==="ar"?"rtl":"ltr"}>{nativeNames[code]}</bdi>
                          {isActive && <CheckIcon size={15} color={accent} />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Kontakt + Raadi farmashiye samlet i 1 dropdown */}
              <div className="relative" ref={contactMenuRef}>
                <button
                  type="button"
                  onClick={() => setContactMenuOpen((open) => !open)}
                  aria-expanded={contactMenuOpen}
                  className="fp-navbtn"
                  style={{
                    background: "#ffffff",
                    color: activeAccent,
                    borderColor: activeAccent,
                  }}
                >
                  <MailIcon size={16} color={activeAccent} />
                  {navLabels.contact}
                  <ChevronDownIcon size={13} color={activeAccent} />
                </button>

                {contactMenuOpen && (
                  <div
                    className="absolute mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden z-[500]"
                    style={isRtl ? { left: 0 } : { right: 0 }}
                    dir={isRtl ? "rtl" : "ltr"}
                  >
                    <button
                      onClick={() => handleTabClick("contact")}
                      className={`hover-lift flex w-full items-center gap-2.5 px-4 py-3 text-sm font-semibold transition-colors ${
                        activeTab === "contact" ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <MailIcon size={15} color={iconColors.contact} /> {navLabels.contact}
                    </button>
                    <button
                      onClick={() => handleTabClick("findPharmacy")}
                      className={`hover-lift flex w-full items-center gap-2.5 px-4 py-3 text-sm font-semibold transition-colors border-t border-slate-100 ${
                        activeTab === "findPharmacy" ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <PinIcon size={15} color={iconColors.findPharmacy} /> {navLabels.findPharmacy}
                    </button>
                    <button
                      onClick={() => handleTabClick("counterCards")}
                      className={`hover-lift flex w-full items-center gap-2.5 px-4 py-3 text-sm font-semibold transition-colors border-t border-slate-100 ${
                        activeTab === "counterCards" ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <CardsIcon size={15} color={iconColors.counterCards} /> {navLabels.counterCards}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Top Bar */}
      <header className="sm-mobile-top sticky top-0 z-[110] block lg:hidden bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center justify-between px-4 h-14" dir={isRtl ? "rtl" : "ltr"}>
          <Link className="flex items-center gap-2" href={{ pathname: "/", query: { lang: language } }}>
            <Image src="/somalimed-icon.svg" alt="" width={36} height={36} className="rounded-xl" priority />
              <span className="text-[23px] font-bold" dir="ltr" style={{ color: "#17252b", letterSpacing: "-0.02em" }}>Somali<span style={{ color: activeAccent }}>Med</span></span>
          </Link>

          {/* Sprognavne vises på deres eget sprog. */}
          <TextZoomControl language={language} {...zoom}/>
          <div className="relative" ref={mobileLanguageMenuRef}>
            <button
              type="button"
              onClick={() => setMobileLanguageMenuOpen((open) => !open)}
              aria-expanded={mobileLanguageMenuOpen}
              className="hover-lift flex items-center gap-1 rounded-full transition-all"
              style={{
                padding: "11px 13px",
                fontSize: "14px",
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: "nowrap",
                background: "#ffffff",
                border: `1px solid ${activeAccent}50`,
                color: activeAccent,
              }}
            >
              <Globe size={16} aria-hidden="true"/> {nativeNames[language]}
              <ChevronDownIcon size={11} color={activeAccent} />
            </button>

            {mobileLanguageMenuOpen && (
              <div
                className="absolute mt-2 w-44 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden z-[500]"
                style={isRtl ? { left: 0 } : { right: 0 }}
                dir={isRtl ? "rtl" : "ltr"}
              >
                {languages.map((code, i) => {
                  const isActive = code === language;
                  const theme = languageThemes[code] ?? languageThemes.so;
                  const accent = pickerAccent(code, theme);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        handleLanguageSelect(code);
                        setMobileLanguageMenuOpen(false);
                      }}
                      aria-pressed={isActive}
                      className={`hover-lift flex w-full items-center justify-between gap-2.5 px-4 py-2.5 text-sm font-semibold transition-colors ${i > 0 ? "border-t border-slate-100" : ""}`}
                      style={{ background: isActive ? "#dcf2eb" : undefined, color: accent, fontWeight: isActive ? 800 : 600 }}
                    >
                      <bdi lang={code} dir={code==="ar"?"rtl":"ltr"}>{nativeNames[code]}</bdi>
                      {isActive && <CheckIcon size={14} color={accent} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav
        ref={bottomNavRef}
        className="block lg:hidden fixed bottom-0 inset-x-0 z-[110] bg-white/95 backdrop-blur-md border-t border-slate-100"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="flex">
          {mobileNavTabs.map(({ key, iconEl }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => handleTabClick(key)}
                aria-pressed={isActive}
                className="hover-lift flex-1 flex flex-col items-center justify-center gap-0.5 py-2 transition-colors"
                style={{
                  minHeight: 56,
                  color: isActive ? "var(--accent)" : "#5B6B80",
                  background: isActive ? "var(--flash)" : "transparent",
                }}
              >
                <span style={{ transform: "scale(1.25)", display: "flex", alignItems: "center" }}>
                  {iconEl}
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2, textAlign: "center" }}>
                  {navLabelsShort[key]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { applyLanguageToDocument, getStoredLanguage, isValidLanguage, notifyLanguageChange, subscribeToLanguageChange } from "../lib/language";
import { uiText } from "../lib/site";
import TextZoomControl from "./text-zoom-control";
import { Icon, LogoMark } from "./weave";

// Labels skal matche modal-titlerne i SiteIndex
const NAV_LABELS = {
  da: { aboutMe:"Om mig", aboutSite:"Om Somalimed", faq:"Ofte stillede spørgsmål", contact:"Kontakt", mylist:"Min medicin", findPharmacy:"Find apotek", counterCards:"Skranke-kort", menu:"Menu", close:"Luk" },
  en: { aboutMe:"About me", aboutSite:"About Somalimed", faq:"FAQ", contact:"Contact", mylist:"My medicine", findPharmacy:"Find a pharmacy", counterCards:"Counter cards", menu:"Menu", close:"Close" },
  so: { aboutMe:"Ku saabsan aniga", aboutSite:"Ku saabsan Somalimed", faq:"Su'aalaha", contact:"Xiriir", mylist:"Daawooyinkayga", findPharmacy:"Raadi farmashiye", counterCards:"Kaararka Su'aalaha Farmashiyaha", menu:"Menu", close:"Xir" },
  ar: { aboutMe:"نبذة عني", aboutSite:"حول Somalimed", faq:"الأسئلة الشائعة", contact:"تواصل", mylist:"أدويتي", findPharmacy:"ابحث عن صيدلية", counterCards:"بطاقات الصيدلية", menu:"القائمة", close:"إغلاق" },
};

// Sprogene står med deres eget navn, så man kan finde sit sprog uanset, hvad
// siden vises på. Ingen flag: arabisk tales i over 20 lande.
const LANGUAGE_BUTTONS = [["so", "Soomaali"], ["ar", "العربية"], ["da", "Dansk"], ["en", "English"]];

// Undersider uden egne vinduer (ordliste, cookie- og persondatapolitik) skal
// sende videre til forsiden, som åbner vinduet via #sm-<navn>.
const PAGES_WITHOUT_MODALS = new Set(["/ordliste", "/cookiepolitik", "/persondatapolitik"]);

export function AppNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [language, setLanguage] = useState("so");
  const [activeTab, setActiveTab] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomNavRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Bundmenuens højde varierer med sprog og safe-area. Chat-boblen og menuen
  // læser den målte højde i stedet for et gæt.
  useEffect(() => {
    const nav = bottomNavRef.current;
    if (!nav) return undefined;
    const setHeightVar = () => document.documentElement.style.setProperty("--sm-bottom-nav-h", `${nav.offsetHeight}px`);
    setHeightVar();
    const observer = new ResizeObserver(setHeightVar);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const current = isValidLanguage(fromUrl) ? fromUrl : getStoredLanguage() || "so";
    setLanguage(current);
    applyLanguageToDocument(current);
    // Lukkes et vindue på dets eget ✕, skal menuen også vide det
    const handleTabEvent = (e) => setActiveTab(e.detail);
    window.addEventListener("somalimed-tab", handleTabEvent);
    const unsubscribeLanguage = subscribeToLanguageChange(setLanguage);
    return () => {
      window.removeEventListener("somalimed-tab", handleTabEvent);
      unsubscribeLanguage();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const dir = language === "ar" ? "rtl" : "ltr";
  const text = uiText[language] || uiText.so;
  const t = NAV_LABELS[language] ?? NAV_LABELS.so;
  const homeHref = { pathname: "/", query: { lang: language } };

  function openTab(key) {
    setMenuOpen(false);
    if (PAGES_WITHOUT_MODALS.has(pathname)) {
      window.location.assign(`/?lang=${language}#sm-${key}`);
      return;
    }
    const next = activeTab === key ? null : key;
    setActiveTab(next);
    window.dispatchEvent(new CustomEvent("somalimed-tab", { detail: next }));
  }

  function goToMedicines(event) {
    setMenuOpen(false);
    if (activeTab) openTab(activeTab);
    if (pathname !== "/") return;
    event.preventDefault();
    document.getElementById("medResults")?.scrollIntoView({ block: "start" });
  }

  function selectLanguage(code) {
    if (code === language) return;
    setLanguage(code);
    const params = new URLSearchParams(window.location.search);
    params.set("lang", code);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    notifyLanguageChange(code);
  }

  const medicinesHref = { ...homeHref, hash: "medResults" };
  const menuItems = [["site", "heart", t.aboutSite], ["me", "person", t.aboutMe], ["faq", "question", t.faq], ["contact", "mail", t.contact], ["counterCards", "chat", t.counterCards]];

  return (
    <>
      <header className="sl-top" dir={dir}>
        <div className="sl-w">
          <Link className="sl-logo" href={homeHref} dir="ltr"><LogoMark />{text.navbarTitle}</Link>
          <nav className="sl-links" aria-label={t.menu}>
            <Link href={medicinesHref} onClick={goToMedicines}>{text.medicinePill}</Link>
            <button type="button" onClick={() => openTab("mylist")}>{t.mylist}</button>
            <button type="button" onClick={() => openTab("findPharmacy")}>{t.findPharmacy}</button>
            <button type="button" onClick={() => openTab("faq")}>{language === "da" ? "FAQ" : t.faq}</button>
            <button type="button" className="sl-far" onClick={() => openTab("contact")}>{t.contact}</button>
          </nav>
          <TextZoomControl language={language} />
          <div className="sl-lang" role="group" aria-label="Luqad · اللغة · Sprog · Language">
            {LANGUAGE_BUTTONS.map(([code, name]) => (
              <button key={code} type="button" lang={code} aria-pressed={code === language} onClick={() => selectLanguage(code)}>{name}</button>
            ))}
          </div>
        </div>
      </header>

      {menuOpen && (
        <>
          <button type="button" className="sl-scrim lg:hidden" aria-label={t.close} onClick={() => setMenuOpen(false)} />
          <div id="sl-menu" className="sl-menu lg:hidden" dir={dir}>
            {menuItems.map(([key, icon, label]) => (
              <button key={key} type="button" onClick={() => openTab(key)}><Icon name={icon} />{label}</button>
            ))}
          </div>
        </>
      )}
      <nav ref={bottomNavRef} className="sl-bn" dir={dir} aria-label={t.menu}>
        <Link href={medicinesHref} onClick={goToMedicines} className={!activeTab && !menuOpen ? "sl-on" : ""}><Icon name="pill" />{text.medicinePill}</Link>
        <button type="button" onClick={() => openTab("mylist")} aria-pressed={activeTab === "mylist"} className={activeTab === "mylist" ? "sl-on" : ""}><Icon name="list" />{t.mylist}</button>
        <button type="button" onClick={() => openTab("findPharmacy")} aria-pressed={activeTab === "findPharmacy"} className={activeTab === "findPharmacy" ? "sl-on" : ""}><Icon name="pin" />{t.findPharmacy}</button>
        <button ref={menuButtonRef} type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="sl-menu" className={menuOpen ? "sl-on" : ""}><Icon name={menuOpen ? "close" : "menu"} />{menuOpen ? t.close : t.menu}</button>
      </nav>
    </>
  );
}

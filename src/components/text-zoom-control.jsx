"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveInitialLanguage, subscribeToLanguageChange } from "../lib/language";
import { LANG_THEME } from "./modal-shell";

// Forstørrer/formindsker HELE siden (ikke kun tekst) via CSS "zoom" — samme
// effekt som browserens egen indbyggede zoom, så layout, billeder og
// afstande skalerer proportionalt i stedet for kun skriftstørrelsen.
// Uafhængig af navbar/faner, virker ens på alle sider, og husker valget i
// browseren. Trin på 10 procentpoint, fra 50% til 500%.
const MIN_ZOOM = 50;
const MAX_ZOOM = 500;
const STEP = 10;
const DEFAULT_ZOOM = 100;
const STORAGE_KEY = "somalimed-zoom-level";

// theme.primary (so/ar) er for lys til at bruges som selve tekstfarven eller
// som baggrund under hvid tekst — kun 3.74:1 / 3.19:1 mod hvid, under WCAG AA's
// krav på 4.5:1 for normal tekststørrelse. Disse mørkere nuancer bruges kun her,
// hvor farven bærer tekst — kanter/skygger andre steder i komponenten beholder
// den lysere theme.primary, som er fin til dekorative formål.
const TEXT_SAFE_PRIMARY = { so: "#0F766E", da: "#2563EB", en: "#92400E", ar: "#B45309" };

const LABELS = {
  da: { caption: "Forstør / formindsk siden", short: "Forstør/Formindsk", zoomOut: "Formindsk siden", zoomIn: "Forstør siden", reset: "Nulstil til 100%" },
  en: { caption: "Enlarge / shrink page", short: "Enlarge/Shrink", zoomOut: "Shrink page", zoomIn: "Enlarge page", reset: "Reset to 100%" },
  so: { caption: "Weynee / Yaree bogga", short: "Weynee/Yaree", zoomOut: "Yaree bogga", zoomIn: "Weynee bogga", reset: "Dib ugu celi 100%" },
  ar: { caption: "تكبير / تصغير الصفحة", short: "تكبير/تصغير", zoomOut: "تصغير الصفحة", zoomIn: "تكبير الصفحة", reset: "إعادة الضبط إلى 100%" },
};

function clamp(v) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v));
}

export default function TextZoomControl() {
  const pathname = usePathname();
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [language, setLanguage] = useState("so");
  // Placering: på navbarens egen linje (til højre for pillen), hvor der er
  // plads; kompakt uden tekst hvis pladsen er knap; ellers lige under navbaren.
  const [place, setPlace] = useState(null);
  const widgetRef = useRef(null);
  const labelRef = useRef(null);
  const labelWidth = useRef(0);
  const compactRef = useRef(false);
  // På mobil er widgeten fastgjort til et fast punkt uanset scroll-position
  // (se top:64px nedenfor) — uden dette ville den permanent dække over, hvad
  // end der tilfældigvis scroller forbi det bånd (bekræftet: tilbage-knapper,
  // badges, brødtekst). I stedet for at "spørge DOM'en om der er noget
  // under" (prøvet og droppet andre steder i koden — ramte for bredt, se
  // floating-ui-avoid.js) skjules den blot ved nedscroll og vises igen ved
  // opscroll eller nær toppen — simpelt, uden DOM-kollisionstjek.
  const [hiddenByScroll, setHiddenByScroll] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      if (y < 80) setHiddenByScroll(false);
      else if (y > lastScrollY.current + 4) setHiddenByScroll(true);
      else if (y < lastScrollY.current - 4) setHiddenByScroll(false);
      lastScrollY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Samme kilde til sandhed som resten af sitet (useLanguageRouting): URL'ens
    // "?lang="-parameter vinder, med gemt sprog/"so" som fallback — ikke kun
    // det gemte sprog alene, ellers matcher knappen ikke den sprogversion man
    // rent faktisk kigger på.
    const params = new URLSearchParams(window.location.search);
    setLanguage(resolveInitialLanguage(null, params.get("lang")));
    const unsubscribe = subscribeToLanguageChange(setLanguage);
    try {
      const stored = Number(window.localStorage.getItem(STORAGE_KEY));
      if (stored >= MIN_ZOOM && stored <= MAX_ZOOM) setZoom(stored);
    } catch (e) {}
    return unsubscribe;
  }, []);

  // Zoom-effekten holdes i sync med React-state via useEffect i stedet for at
  // sætte den direkte inde i klik-handlerne — det sikrer at DOM'en og den
  // viste procent aldrig kan komme ud af trit, uanset hvor hurtigt der klikkes.
  useEffect(() => {
    // Sættes som CSS-variabel i stedet for direkte på <html> — layout-shell
    // bruger den kun omkring selve sideindholdet, så navbaren (uden for den
    // zoomede wrapper) altid forbliver i fast, uskaleret størrelse.
    document.documentElement.style.setProperty("--page-zoom", `${zoom}%`);
    try { window.localStorage.setItem(STORAGE_KEY, String(zoom)); } catch (e) {}
  }, [zoom]);

  useEffect(() => {
    const GAP = 12;
    function measure() {
      const widget = widgetRef.current;
      if (!widget) return;
      if (labelRef.current && labelRef.current.offsetWidth) labelWidth.current = labelRef.current.offsetWidth;
      const nav = document.querySelector("header nav");
      const rect = nav?.getBoundingClientRect();
      if (!rect || rect.width === 0) {
        setPlace({ mode: "mobile" });
        return;
      }
      const labelExtra = labelWidth.current ? labelWidth.current + 3 : 0;
      const fullW = widget.offsetWidth + (compactRef.current ? labelExtra : 0);
      const compactW = fullW - labelExtra;
      const free = language === "ar" ? rect.left : window.innerWidth - rect.right;
      const top = rect.top + (rect.height - widget.offsetHeight) / 2;
      let next;
      if (free >= fullW + 2 * GAP) next = { mode: "line", compact: false, top, side: 16 };
      else if (free >= compactW + 2 * GAP) next = { mode: "line", compact: true, top, side: Math.max(8, Math.min(16, (free - compactW) / 2)) };
      else next = { mode: "below", compact: false, top: rect.bottom + 6, side: 6 };
      compactRef.current = next.compact;
      setPlace((prev) => (prev && prev.mode === next.mode && prev.compact === next.compact && Math.round(prev.top) === Math.round(next.top) && prev.side === next.side ? prev : next));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    const nav = document.querySelector("header nav");
    if (nav) observer.observe(nav);
    window.addEventListener("resize", measure);
    const retry = window.setTimeout(measure, 400);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(retry);
    };
  }, [language, pathname]);

  function zoomOut() {
    // Funktionel opdatering (prev => ...) i stedet for at læse zoom fra
    // closure — ellers ville hurtige gentagne klik (før React når at
    // re-rendere) alle regne ud fra det samme, forældede niveau.
    setZoom((prev) => clamp(prev - STEP));
  }
  function zoomIn() {
    setZoom((prev) => clamp(prev + STEP));
  }
  function reset() {
    setZoom(DEFAULT_ZOOM);
  }

  const t = LABELS[language] ?? LABELS.so;
  const isRtl = language === "ar";
  const active = zoom !== DEFAULT_ZOOM;
  const theme = LANG_THEME[language] ?? LANG_THEME.so;
  const textSafe = TEXT_SAFE_PRIMARY[language] ?? TEXT_SAFE_PRIMARY.so;

  if (pathname?.startsWith("/dashboard")) return null;

  return (
    <div
      ref={widgetRef}
      className={`sm-zoom-widget hover-lift${hiddenByScroll ? " sm-zoom-widget--hidden" : ""}`}
      role="group"
      aria-label={t.caption}
      title={t.caption}
      style={{
        position: "fixed",
        top: place ? `${place.mode === "mobile" ? 64 : place.top}px` : "92px",
        [isRtl ? "left" : "right"]: place && place.mode !== "mobile" ? `${place.side}px` : "6px",
        opacity: place ? 1 : 0,
        transition: "opacity 0.2s ease",
        // Under header'ens egen z-[110]: header'en er "sticky" og skaber
        // dermed sin egen stacking context — en højere z-index her (fx 400)
        // ville derfor altid ligge OVEN PÅ hele header'en, inklusive dens
        // sprog-dropdown (z-[500] inde i den), fordi stacking contexts
        // sammenlignes som en helhed ud fra forælderens egen z-index, ikke
        // efterkommerens. Lavere end 110 sikrer at dropdownen altid vinder.
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        gap: "2px",
        padding: "3px 5px 3px 8px",
        borderRadius: "999px",
        background: "#ffffff",
        border: `1.5px solid ${active ? theme.primary : theme.border}`,
        boxShadow: active ? `0 4px 14px ${theme.primary}40` : "0 3px 12px rgba(15,23,42,0.20)",
        direction: "ltr",
      }}
    >
      {/* Under lg (1024px) er heroen én kolonne: badge/overskrift ligger i
          samme bane som denne fixed-widget. Navbaren er kun 56px høj der
          (mod ca. 72px på desktop-pillen), og badget starter først ved
          ~109px — så 64px rammer det ledige mellemrum præcist. */}
      <style>{`
        @media (max-width: 1023px) {
          .sm-zoom-widget { top: 64px !important; }
          .sm-zoom-widget--hidden { opacity: 0 !important; pointer-events: none; }
        }
      `}</style>
      <span ref={labelRef} style={{ display: place?.compact ? "none" : "inline", fontSize: "9.5px", fontWeight: 700, color: textSafe, whiteSpace: "nowrap", direction: isRtl ? "rtl" : "ltr", marginInlineEnd: "3px" }}>
        {t.short}
      </span>

      <button
        type="button"
        onClick={zoomOut}
        disabled={zoom <= MIN_ZOOM}
        aria-label={t.zoomOut}
        title={t.zoomOut}
        className="hover-lift"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: "36px", height: "36px", borderRadius: "50%", border: "none",
          background: "transparent", color: zoom <= MIN_ZOOM ? "#cbd5e1" : textSafe,
          fontSize: "13px", fontWeight: 700, cursor: zoom <= MIN_ZOOM ? "default" : "pointer",
        }}
      >
        −
      </button>

      <button
        type="button"
        onClick={reset}
        aria-label={`${t.caption} — ${t.reset}`}
        title={t.reset}
        className="hover-lift"
        style={{
          minWidth: "30px",
          padding: "2px 1px",
          borderRadius: "999px",
          border: "none",
          background: active ? textSafe : "transparent",
          color: active ? "#ffffff" : "#64748b",
          fontWeight: 700,
          fontSize: "10px",
          cursor: "pointer",
        }}
      >
        {zoom}%
      </button>

      <button
        type="button"
        onClick={zoomIn}
        disabled={zoom >= MAX_ZOOM}
        aria-label={t.zoomIn}
        title={t.zoomIn}
        className="hover-lift"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: "36px", height: "36px", borderRadius: "50%", border: "none",
          background: "transparent", color: zoom >= MAX_ZOOM ? "#cbd5e1" : textSafe,
          fontSize: "13px", fontWeight: 700, cursor: zoom >= MAX_ZOOM ? "default" : "pointer",
        }}
      >
        +
      </button>
    </div>
  );
}

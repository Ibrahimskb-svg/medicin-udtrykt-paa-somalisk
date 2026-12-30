"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { resolveInitialLanguage, subscribeToLanguageChange } from "../lib/language";
import { collidesWithProtectedElement, debounce } from "../lib/floating-ui-avoid";

// Tidligere version var en rå JavaScript-streng i app/layout.jsx, der selv
// skulle gætte sig til sprogskift (ved at polle localStorage under et forkert
// nøglenavn og forsøge at opsnappe Next.js' router udefra) og selv regne sig
// frem til om cookiebanneret var i vejen. Begge dele gik galt i praksis. Som
// almindelig React-komponent får den i stedet sproget direkte fra appens egen
// kilde til sandhed (samme metode som TextZoomControl bruger) og genrenderer
// automatisk, når det ændrer sig — uden polling, uden DOM-gæt.
const DISMISS_KEY = "sm_bubble_dismissed_until";
const DISMISS_DAYS = 14;
const SHOW_DELAY_MS = 3000;
const AUTO_HIDE_MS = 12000;
const COOKIE_BANNER_RETRY_MS = 1500;

const MESSAGES = {
  so: "Su'aal ma qabtaa? La qor Ibraahim.",
  da: "Har du et spørgsmål? Chat med Ibrahim.",
  en: "Do you have a question? Chat with Ibrahim.",
  ar: "هل لديك سؤال؟ تحدث مع إبراهيم.",
};
const NAMES = { so: "Ibraahim", da: "Ibrahim", en: "Ibrahim", ar: "إبراهيم" };
const CLOSE_LABELS = { so: "Xir", da: "Luk", en: "Close", ar: "إغلاق" };
const COLORS = {
  so: { bg: "linear-gradient(135deg,#0D9488,#0F766E)", tail: "#0F766E", shadow: "rgba(13,148,136,0.45)" },
  da: { bg: "linear-gradient(135deg,#2563EB,#1D4ED8)", tail: "#1D4ED8", shadow: "rgba(37,99,235,0.45)" },
  en: { bg: "linear-gradient(135deg,#92400E,#B45309)", tail: "#B45309", shadow: "rgba(146,64,14,0.45)" },
  ar: { bg: "linear-gradient(135deg,#D97706,#B45309)", tail: "#B45309", shadow: "rgba(217,119,6,0.45)" },
};

function isDismissed() {
  try {
    const until = parseInt(window.localStorage.getItem(DISMISS_KEY) || "0", 10);
    return Date.now() < until;
  } catch (e) {
    return false;
  }
}

function markDismissed() {
  try {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000));
  } catch (e) {}
}

// ConsentManager (consent-manager.jsx) skriver selv denne nøgle, så snart
// besøgende har taget stilling til cookiebanneret — den er den autoritative
// kilde til om banneret er synligt, i stedet for at lede efter det i DOM'en.
function cookieConsentDecided() {
  try {
    return window.localStorage.getItem("cookieConsent") !== null;
  } catch (e) {
    return true;
  }
}

function crispWidgetPresent() {
  try {
    return !!document.querySelector(
      '.crisp-client, [class*="crisp-client"], #crisp-chatbox, iframe[src*="crisp"], crisp-chat-app, crisp-client'
    );
  } catch (e) {
    return false;
  }
}

function openCrispChat() {
  try {
    if (window.$crisp) {
      window.$crisp.push(["do", "chat:open"]);
      return true;
    }
  } catch (e) {}
  return false;
}

export default function ChatBubble() {
  const pathname = usePathname();
  const [language, setLanguage] = useState("so");
  // Det sprog, der faktisk VISES i boblen lige nu — med vilje en anelse
  // bagud for `language`. Et rent sprogskift skal ikke bare teleportere
  // teksten om øjeblikkeligt (det så ud som om boblen "stod helt stille" og
  // bare sprang til ny tekst for hurtigt) — se effekten nedenfor, der lader
  // den toner kort ud og ind igen, så skiftet er synligt og føles bevidst.
  const [displayLanguage, setDisplayLanguage] = useState("so");
  const [langSwitching, setLangSwitching] = useState(false);
  const [visible, setVisible] = useState(false);
  const [avoidingCollision, setAvoidingCollision] = useState(false);
  const [avatarOk, setAvatarOk] = useState(null);
  const timers = useRef([]);
  const bubbleRef = useRef(null);
  const didMountLang = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = resolveInitialLanguage(null, params.get("lang"));
    setLanguage(initial);
    setDisplayLanguage(initial);
    const unsubscribe = subscribeToLanguageChange(setLanguage);
    // Nem måde at se boblen igen uden udviklerværktøjer: tilføj ?showbubble=1
    // til adressen, så glemmer browseren, at den tidligere er lukket.
    try {
      if (params.get("showbubble") === "1") window.localStorage.removeItem(DISMISS_KEY);
    } catch (e) {}
    return unsubscribe;
  }, []);

  // Korte, bevidste sprogskift: ton ud (~180ms), skift så teksten/farven,
  // og ton ind igen (smPop-animationen kører forfra). Hverken øjeblikkeligt
  // (føltes som ingenting skete) eller de gamle 3 sekunders forsvinden
  // (føltes som en fejl) — bare en kort, synlig, "passende" overgang.
  useEffect(() => {
    if (!didMountLang.current) {
      didMountLang.current = true;
      return undefined;
    }
    if (language === displayLanguage) return undefined;
    setLangSwitching(true);
    const t = setTimeout(() => {
      setDisplayLanguage(language);
      setLangSwitching(false);
    }, 180);
    return () => clearTimeout(t);
  }, [language, displayLanguage]);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setAvatarOk(true);
    img.onerror = () => setAvatarOk(false);
    img.src = "/ibrahim-skranke-profil.webp";
  }, []);

  // Bliver først sat til true, når den indledende 3-sekunders-ventetid
  // RENT FAKTISK er gået for den nuværende side — bruges af sprogskift-
  // effekten nedenfor, så den ikke forveksler appens egen opstarts-
  // sprogopløsning (som også ændrer `language` lige ved mount, før
  // ventetiden er gået) med et ægte, brugerstyret sprogskift.
  const initialShowDone = useRef(false);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setVisible(false);
    setAvoidingCollision(false);
    initialShowDone.current = false;

    if (pathname?.startsWith("/dashboard")) return undefined;
    if (isDismissed()) return undefined;

    function attemptShow() {
      if (isDismissed()) return;
      if (!cookieConsentDecided()) {
        timers.current.push(setTimeout(attemptShow, COOKIE_BANNER_RETRY_MS));
        return;
      }
      setVisible(true);
      timers.current.push(setTimeout(() => setVisible(false), AUTO_HIDE_MS));
    }
    timers.current.push(setTimeout(() => {
      initialShowDone.current = true;
      attemptShow();
    }, SHOW_DELAY_MS));

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    // Kører kun igen ved sideskift (ny url = frisk 3s-tæller/auto-hide-
    // vindue). Sprogskift skal IKKE nulstille og vente 3 sekunder igen —
    // det håndteres af den separate effekt nedenfor i stedet. Da denne
    // effekt tidligere også kørte ved sprogskift, forsvandt boblen i ca. 3
    // sekunder hver gang man skiftede sprog, før den dukkede op igen — det
    // oplevedes som at den "ikke skiftede hurtigt" mellem sprogene.
  }, [pathname]);

  // Et sprogskift er en bevidst handling fra brugeren og skal kunne hente
  // boblen tilbage, selv hvis AUTO_HIDE_MS allerede har skjult den igen —
  // uden at vente de samme 3 sekunder som ved sideindlæsning. Men hvis
  // boblen allerede ER synlig, skal DENNE effekt ikke blande sig —  så er
  // det den bløde ton-ud/ton-ind-overgang ovenfor, der skal styre skiftet.
  // Eneste undtagelse: har brugeren selv lukket den med krydset, skal det
  // respekteres uanset sprogskift (isDismissed()).
  useEffect(() => {
    if (!initialShowDone.current) return undefined;
    if (visible) return undefined;
    if (pathname?.startsWith("/dashboard")) return undefined;
    if (isDismissed()) return undefined;
    if (!cookieConsentDecided()) return undefined;

    timers.current.forEach(clearTimeout);
    timers.current = [];
    setDisplayLanguage(language);
    setLangSwitching(false);
    setVisible(true);
    timers.current.push(setTimeout(() => setVisible(false), AUTO_HIDE_MS));
    // Skal KUN reagere på sprogskift, ikke på sideskift (det styres af
    // effekten ovenfor) — pathname læses stadig korrekt via closure.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // Tjekker løbende for overlap mens boblen kan vises — ikke kun ved scroll/
  // resize, da lydafspilleren kan udvide sig uden at nogen af dem udløses.
  // I modsætning til en permanent "skjul for evigt"-tilstand bruges opacity
  // (som cookie-genåbn-knappen): på medicin-sider er der ofte en tæt stak
  // knapper lige dér hvor boblen vil vise sig, så hvis den forblev skjult
  // resten af besøget ville den stort set aldrig dukke op — nu kommer den
  // frem igen, så snart man scroller til et sted hvor den ikke er i vejen,
  // inden for det samme visningsvindue.
  useEffect(() => {
    if (!visible) return undefined;
    const check = () => {
      setAvoidingCollision(collidesWithProtectedElement(bubbleRef.current));
    };
    // Scroll kan fyre af mange gange i sekundet under selve bevægelsen —
    // kørte det tunge tjek direkte på hvert event gav mærkbart lag ved
    // scroll på mobil. Debounce venter til scrollingen er stoppet, så der
    // aldrig sker noget tungt midt i selve scroll-bevægelsen.
    const debouncedCheck = debounce(check, 150);
    check();
    const interval = window.setInterval(check, 700);
    window.addEventListener("scroll", debouncedCheck, { passive: true });
    window.addEventListener("resize", debouncedCheck);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("scroll", debouncedCheck);
      window.removeEventListener("resize", debouncedCheck);
    };
  }, [visible]);

  if (!visible) return null;

  const lang = MESSAGES[displayLanguage] ? displayLanguage : "so";
  const isRtl = lang === "ar";
  const color = COLORS[lang];

  function handleClose(e) {
    e.stopPropagation();
    markDismissed();
    setVisible(false);
  }

  function handleBubbleClick() {
    markDismissed();
    const opened = openCrispChat();
    if (!opened) {
      // Crisp er ikke indlæst (fx cookies ikke accepteret endnu) — gå direkte til mailto.
      window.location.href = "mailto:Ibrahim_skb@live.dk";
      return;
    }
    // Crisp er indlæst, men widget'en kan stadig fejle at vise sig (fx pga.
    // konto-opsætning) — fald tilbage til mailto hvis den aldrig dukker op.
    setTimeout(() => {
      if (!crispWidgetPresent()) {
        window.location.href = "mailto:Ibrahim_skb@live.dk";
      }
    }, 2500);
  }

  return (
    <>
      <style>{`
        #sm-bubble {
          position: fixed;
          bottom: 86px;
          right: 16px;
          z-index: 500;
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          padding: 12px 14px 12px 12px;
          border-radius: 18px 18px 4px 18px;
          max-width: 220px;
          line-height: 1.45;
          cursor: pointer;
          animation: smPop 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards;
          border: none;
          /* Fælles transition, så både avoid- og sprogskift-klassen tonér
             pænt UD i begge retninger — ellers snapper den tilbage til
             opacity:1 uden overgang, når klassen fjernes igen. */
          transition: opacity 0.18s ease, transform 0.18s ease;
        }
        #sm-bubble::after {
          content: "";
          position: absolute;
          bottom: -7px;
          right: 22px;
          width: 0;
          height: 0;
          border-left: 7px solid transparent;
          border-right: 0 solid transparent;
          border-top: 7px solid ${color.tail};
        }
        #sm-bubble-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(255,255,255,0.5);
          flex-shrink: 0;
          margin-top: 1px;
        }
        #sm-bubble-avatar-fallback {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 14px;
        }
        #sm-bubble-text { flex: 1; }
        #sm-bubble-name {
          font-size: 11px;
          font-weight: 700;
          opacity: 0.85;
          margin-bottom: 2px;
          letter-spacing: 0.02em;
        }
        #sm-bubble-msg {
          font-size: 13px;
          font-weight: 600;
          line-height: 1.4;
        }
        #sm-bubble-close {
          position: absolute;
          top: -7px;
          right: -7px;
          width: 20px;
          height: 20px;
          background: #475569;
          border-radius: 50%;
          color: #fff;
          font-size: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 2px solid #fff;
          line-height: 1;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        @keyframes smPop {
          from { opacity: 0; transform: scale(0.6) translateY(12px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @media (max-width: 1023px) {
          /* --sm-bottom-nav-h sættes af AppNavbar fra dens egen målte højde
             (den varierer med sprog og safe-area) — så boblen aldrig
             overlapper bottom-nav'en, uanset om en label ombryder. */
          #sm-bubble { right: 12px; bottom: calc(var(--sm-bottom-nav-h, 68px) + 12px); max-width: 195px; font-size: 12px; padding: 10px 12px 10px 10px; }
        }
        /* !important slår smPop-animationens "forwards"-fastholdte opacity:1
           ihjel, som ellers ville vinde over en almindelig inline-opacity. */
        #sm-bubble.sm-bubble-avoiding { opacity: 0 !important; pointer-events: none !important; transition: opacity 0.15s ease; }
        /* Kort, synlig "ton ud / ton ind"-overgang ved sprogskift (se
           langSwitching-effekten ovenfor) — samme !important-teknik, men
           lidt hurtigere og med et let skaleringsdyk, så det læses som et
           bevidst skift og ikke bare endnu en avoid-tilstand. */
        #sm-bubble.sm-bubble-lang-switching { opacity: 0 !important; transform: scale(0.94) !important; transition: opacity 0.18s ease, transform 0.18s ease; }
      `}</style>
      <div
        id="sm-bubble"
        className={[avoidingCollision && "sm-bubble-avoiding", langSwitching && "sm-bubble-lang-switching"].filter(Boolean).join(" ") || undefined}
        ref={bubbleRef}
        dir={isRtl ? "rtl" : "ltr"}
        style={{ background: color.bg, boxShadow: `0 8px 28px ${color.shadow}, 0 2px 8px rgba(0,0,0,0.12)` }}
        onClick={handleBubbleClick}
        role="button"
        tabIndex={0}
        aria-label={`${NAMES[lang]}: ${MESSAGES[lang]}`}
        onKeyDown={(e) => {
          // Kun selve krydset var et rigtigt <button> og dermed
          // tastatur-nået — resten af boblen (den reelle "åbn chat"-knap)
          // kunne hverken få fokus eller aktiveres uden mus.
          // e.target === e.currentTarget udelukker keydown, der bobler op
          // fra krydset (ellers ville Enter på krydset BÅDE lukke boblen
          // OG åbne chatten, fordi keydown-events bobler, i modsætning til
          // krydsets egen onClick, der har stopPropagation).
          if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
            e.preventDefault();
            handleBubbleClick();
          }
        }}
      >
        <button id="sm-bubble-close" aria-label={CLOSE_LABELS[lang]} onClick={handleClose}>
          ✕
        </button>
        {avatarOk ? (
          <img id="sm-bubble-avatar" src="/ibrahim-skranke-profil.webp" alt={NAMES[lang]} />
        ) : (
          <div id="sm-bubble-avatar-fallback">💬</div>
        )}
        <div id="sm-bubble-text">
          <div id="sm-bubble-name">{NAMES[lang]}</div>
          <div id="sm-bubble-msg">{MESSAGES[lang]}</div>
        </div>
      </div>
    </>
  );
}

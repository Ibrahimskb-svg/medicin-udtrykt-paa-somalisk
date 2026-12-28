"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { Cookie } from "lucide-react";
import { LANG_THEME } from "./modal-shell";
import { collidesWithProtectedElement, debounce } from "../lib/floating-ui-avoid";

const BANNER_LANG_KEY = "cookieBannerLang";
const LANG_NAMES = { da: "Dansk", so: "Soomaali", en: "English", ar: "العربية" };
const LANG_ORDER = ["da", "so", "en", "ar"];

const TEXTS = {
  da: {
    title: "Jeg bruger cookies",
    body: "Jeg bruger Google Analytics til at forstå, hvordan siden bruges, og Crisp Chat til at besvare dine spørgsmål. Dine data deles ikke med tredjeparter til kommercielle formål.",
    accept: "Accepter alle",
    reject: "Kun nødvendige",
    policy: "Cookiepolitik",
    settings: "Cookie- og sprogindstillinger",
  },
  en: {
    title: "I use cookies",
    body: "I use Google Analytics to understand how the site is used, and Crisp Chat to answer your questions. Your data is not shared with third parties for commercial purposes.",
    accept: "Accept all",
    reject: "Essential only",
    policy: "Cookie policy",
    settings: "Cookie and language settings",
  },
  so: {
    title: "Waxaan isticmaalaa cookies",
    body: "Waxaan isticmaalaa Google Analytics si aan u fahmo sida bogga loo adeegsado, iyo Crisp Chat si aan su'aalahaaga uga jawaabo. Xogta kuma wadaago cid saddexaad ujeedooyin ganacsiga ah.",
    accept: "Aqbal oo dhan",
    reject: "Kuwa lagama maarmaanka ah oo keliya",
    policy: "Siyaasadda cookies",
    settings: "Dejinta cookies iyo luuqadda",
  },
  ar: {
    title: "أستخدم ملفات تعريف الارتباط",
    body: "أستخدم Google Analytics لفهم كيفية استخدام الموقع، وCrisp Chat للرد على أسئلتك. لا تُشارك بياناتك مع أطراف ثالثة لأغراض تجارية.",
    accept: "قبول الكل",
    reject: "الضرورية فقط",
    policy: "سياسة الكوكيز",
    settings: "إعدادات الكوكيز واللغة",
  },
};

export function ConsentManager() {
  const pathname = usePathname();
  const [consent, setConsent] = useState(null);
  const [checked, setChecked] = useState(false);
  const [lang, setLang] = useState("da");
  const [reopened, setReopened] = useState(false);
  const [isAutomatedTraffic, setIsAutomatedTraffic] = useState(false);
  const [avoidingCollision, setAvoidingCollision] = useState(false);
  const reopenBtnRef = useRef(null);

  useEffect(() => {
    // Udelukker automatiserede test-browsere (bruges til at verificere ændringer
    // før udgivelse) fra at blive talt med i Google Analytics. To tegn på det:
    // user-agenten ("Claude"/"Electron", som en almindelig besøgendes browser
    // aldrig har) — og navigator.webdriver, som browser-automation (Playwright,
    // Selenium, Puppeteer m.fl.) sætter til true, uanset hvilken rigtig browser
    // de kører oven på.
    const ua = navigator.userAgent || "";
    setIsAutomatedTraffic(/Claude\/|Electron\//.test(ua) || navigator.webdriver === true);

    // localStorage kan kaste (Safari "Bloker alle cookies", nogle
    // administrerede browsere, fuld storage-kvote) — dette kører i en
    // useEffect uden fejlgrænse omkring sig, så en ufanget fejl her ville
    // gøre hele siden hvid for den besøgende.
    try {
      const stored = localStorage.getItem("cookieConsent");
      if (stored) setConsent(stored);
      // Banneret vælger bevidst sit eget sprog (default dansk) i stedet for
      // sitets indholdssprog ("selectedLanguage") — besøgende der ikke forstår
      // somalisk skal ikke mødes af et somalisk cookie-banner.
      const l = localStorage.getItem(BANNER_LANG_KEY);
      setLang(TEXTS[l] ? l : "da");
    } catch (e) {}
    setChecked(true);
  }, []);

  // Genåbn-knappen (🍪) er fast placeret i nederste venstre hjørne og kan
  // derfor havne oven på den udvidede lydafspiller (<audio>) eller et banner
  // markeret med data-sm-bubble-avoid — i modsætning til chatboblen er dette
  // en permanent nytteknap, så den skal tjekke løbende og dukke op igen, så
  // snart den ikke længere er i vejen, i stedet for at forblive skjult.
  const showReopenBtn = checked && consent !== null && !reopened;
  useEffect(() => {
    if (!showReopenBtn) return undefined;
    const check = () => {
      setAvoidingCollision(collidesWithProtectedElement(reopenBtnRef.current));
    };
    // Samme debounce som chatboblen — det tunge tjek må ikke køre midt i
    // selve scroll-bevægelsen, det gav mærkbart lag på mobil.
    const debouncedCheck = debounce(check, 150);
    check();
    // showReopenBtn er sandt for stort set hele besøget for enhver
    // tilbagevendende besøgende (ikke bare et par sekunder som chatboblen),
    // så dette interval kører kontinuerligt på hver eneste side — 700ms gav
    // et tungt DOM-gennemsyn ~1,4 gange i sekundet, hele tiden. 2500ms er
    // stadig hurtigt nok til at opdage en kollision (fx lydafspilleren der
    // udvides uden scroll/resize), men skærer den løbende belastning ned.
    const interval = window.setInterval(check, 2500);
    window.addEventListener("scroll", debouncedCheck, { passive: true });
    window.addEventListener("resize", debouncedCheck);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("scroll", debouncedCheck);
      window.removeEventListener("resize", debouncedCheck);
    };
  }, [showReopenBtn]);

  function changeLang(l) {
    setLang(l);
    try { localStorage.setItem(BANNER_LANG_KEY, l); } catch (e) {}
  }

  function accept() {
    try { localStorage.setItem("cookieConsent", "accepted"); } catch (e) {}
    setConsent("accepted");
    setReopened(false);
  }

  function reject() {
    try { localStorage.setItem("cookieConsent", "rejected"); } catch (e) {}
    // Trækker man et tidligere ja tilbage: stop måling, slet cookies og genindlæs uden scripts.
    if (consent === "accepted") {
      window["ga-disable-G-D69NS55FP0"] = true;
      const parent = location.hostname.replace(/^www\./, "");
      for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
        if (!/^(_ga|_gid|_gat|crisp-client)/.test(name)) continue;
        for (const domain of ["", `;domain=${location.hostname}`, `;domain=.${parent}`]) {
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
        }
      }
      location.reload();
      return;
    }
    setConsent("rejected");
    setReopened(false);
  }

  const t = TEXTS[lang] ?? TEXTS.da;
  const isRtl = lang === "ar";
  const theme = LANG_THEME[lang] ?? LANG_THEME.da;

  if (pathname?.startsWith("/dashboard")) return null;

  return (
    <>
      {consent === "accepted" && !isAutomatedTraffic && (
        <>
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-D69NS55FP0"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D69NS55FP0');
          `}</Script>
          <Script id="crisp-chat" strategy="afterInteractive">{`
            window.$crisp = window.$crisp || [];
            window.CRISP_WEBSITE_ID = "7e751734-efef-40ed-9087-aaca70200a7e";
            (function(){
              var d=document, s=d.createElement("script");
              s.src="https://client.crisp.chat/l.js";
              s.async=1;
              d.head.appendChild(s);
            })();
          `}</Script>
        </>
      )}

      {showReopenBtn && (
        <button
          ref={reopenBtnRef}
          onClick={() => setReopened(true)}
          aria-label={t.settings}
          title={t.settings}
          className="hover-lift"
          style={{
            position: "fixed", bottom: "calc(var(--sm-bottom-nav-h, 68px) + 12px)", left: 16, zIndex: 500,
            opacity: avoidingCollision ? 0 : 1, pointerEvents: avoidingCollision ? "none" : "auto",
            transition: "opacity 0.15s ease",
            width: 40, height: 40, borderRadius: "50%",
            background: "#ffffff", border: "1.5px solid #e2e8f0",
            boxShadow: "0 2px 10px rgba(0,0,0,0.14)",
            fontSize: "18px", lineHeight: 1, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <Cookie size={19} color="#475569" aria-hidden="true" />
        </button>
      )}

      {checked && (consent === null || reopened) && (
        <div
          role="dialog"
          aria-label={t.title}
          style={{
            position: "fixed",
            bottom: "calc(var(--sm-bottom-nav-h, 0px) + 16px + env(safe-area-inset-bottom, 0px))",
            left: "16px", right: "16px", zIndex: 99999,
            maxWidth: "920px", margin: "0 auto",
            background: "#ffffff", border: `2px solid ${theme.primary}`,
            borderRadius: "20px",
            padding: "18px 22px",
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
            boxShadow: "0 12px 36px rgba(15,23,42,0.16)",
            direction: isRtl ? "rtl" : "ltr",
          }}
        >
          <div style={{ flex: 1, minWidth: "260px", maxWidth: "680px" }}>
            <p style={{ fontWeight: 700, margin: "0 0 4px 0", color: theme.primary, fontSize: "14px" }}>
              {t.title}
            </p>
            <p style={{ margin: 0, fontSize: "13px", color: "#334155", lineHeight: 1.6 }}>
              {t.body}{" "}
              <a href={`/cookiepolitik?lang=${lang}`} style={{ color: theme.primary, textDecoration: "underline", fontWeight: 600 }}>
                {t.policy}
              </a>
            </p>
            <div style={{ display: "flex", gap: "6px", marginTop: "10px", flexWrap: "wrap" }}>
              {LANG_ORDER.map((l) => {
                const btnTheme = LANG_THEME[l] ?? LANG_THEME.da;
                return (
                  <button
                    key={l}
                    onClick={() => changeLang(l)}
                    aria-pressed={l === lang}
                    className="hover-lift"
                    style={{
                      padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 600,
                      border: l === lang ? `1.5px solid ${btnTheme.primary}` : "1.5px solid #e2e8f0",
                      background: l === lang ? `${btnTheme.primary}15` : "#fff",
                      color: l === lang ? btnTheme.primary : "#64748b",
                      cursor: "pointer",
                    }}
                  >
                    {LANG_NAMES[l]}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <button
              onClick={reject}
              className="hover-lift"
              style={{
                padding: "9px 16px", borderRadius: "8px",
                border: "1.5px solid #cbd5e1", background: "#f8fafc",
                color: "#475569", fontWeight: 600, cursor: "pointer",
                fontSize: "13px", whiteSpace: "nowrap",
              }}
            >
              {t.reject}
            </button>
            <button
              onClick={accept}
              className="hover-lift"
              style={{
                padding: "9px 20px", borderRadius: "8px",
                border: "none", background: theme.primary,
                color: "#ffffff", fontWeight: 700, cursor: "pointer",
                fontSize: "13px", whiteSpace: "nowrap",
              }}
            >
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

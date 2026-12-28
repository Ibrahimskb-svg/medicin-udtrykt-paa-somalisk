"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { LANG_THEME } from "./modal-shell";

function pageLanguage() {
  const language = document.documentElement.lang;
  return LANG_ORDER.includes(language) ? language : "da";
}
const LANG_NAMES = { da: "Dansk", so: "Soomaali", en: "English", ar: "العربية" };
const LANG_ORDER = ["da", "so", "en", "ar"];

const TEXTS = {
  da: {
    title: "Jeg bruger cookies",
    body: "Jeg bruger Google Analytics til at forstå, hvordan siden bruges, og Crisp Chat til at besvare dine spørgsmål. Dine data deles ikke med tredjeparter til kommercielle formål.",
    accept: "Accepter alle",
    reject: "Kun nødvendige",
    policy: "Cookiepolitik",
  },
  en: {
    title: "I use cookies",
    body: "I use Google Analytics to understand how the site is used, and Crisp Chat to answer your questions. Your data is not shared with third parties for commercial purposes.",
    accept: "Accept all",
    reject: "Essential only",
    policy: "Cookie policy",
  },
  so: {
    title: "Waxaan isticmaalaa cookies",
    body: "Waxaan isticmaalaa Google Analytics si aan u fahmo sida bogga loo adeegsado, iyo Crisp Chat si aan su'aalahaaga uga jawaabo. Xogta kuma wadaago cid saddexaad ujeedooyin ganacsiga ah.",
    accept: "Aqbal oo dhan",
    reject: "Kuwa lagama maarmaanka ah oo keliya",
    policy: "Siyaasadda cookies",
  },
  ar: {
    title: "أستخدم ملفات تعريف الارتباط",
    body: "أستخدم Google Analytics لفهم كيفية استخدام الموقع، وCrisp Chat للرد على أسئلتك. لا تُشارك بياناتك مع أطراف ثالثة لأغراض تجارية.",
    accept: "قبول الكل",
    reject: "الضرورية فقط",
    policy: "سياسة الكوكيز",
  },
};

export function ConsentManager() {
  const pathname = usePathname();
  const [consent, setConsent] = useState(null);
  const [checked, setChecked] = useState(false);
  const [lang, setLang] = useState("da");
  const [reopened, setReopened] = useState(false);
  const [isAutomatedTraffic, setIsAutomatedTraffic] = useState(false);
  const dialogRef = useRef(null);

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
      if (stored === "accepted" || stored === "rejected") setConsent(stored);
    } catch (e) {}
    const syncLanguage = () => setLang(pageLanguage());
    syncLanguage();
    const observer = new MutationObserver(syncLanguage);
    observer.observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    setChecked(true);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reopen = () => {
      setLang(pageLanguage());
      setReopened(true);
      requestAnimationFrame(() => dialogRef.current?.focus({preventScroll:true}));
    };
    window.addEventListener("sm-cookie-settings", reopen);
    return () => window.removeEventListener("sm-cookie-settings", reopen);
  }, []);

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

      {checked && (consent === null || reopened) && (
        <div
          role="dialog"
          ref={dialogRef}
          tabIndex={-1}
          id="sm-consent" lang={lang} dir={isRtl ? "rtl" : "ltr"}
          aria-label={t.title}
          style={{
            position: "fixed",
            bottom: "calc(var(--sm-bottom-nav-h, 0px) + 16px + env(safe-area-inset-bottom, 0px))",
            left: "16px", right: "16px", zIndex: 99999,
            maxWidth: "920px", maxHeight:"calc(100dvh - var(--sm-bottom-nav-h, 0px) - 36px)", overflowY:"auto", margin: "0 auto",
            background: "#ffffff", border: `2px solid ${theme.primary}`,
            borderRadius: "20px",
            padding: "18px 22px",
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
            boxShadow: "0 12px 36px rgba(15,23,42,0.16)",
            direction: isRtl ? "rtl" : "ltr",
          }}
        >
          <div style={{ flex: 1, minWidth: "min(260px,100%)", maxWidth: "680px" }}>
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
                    lang={l} dir={l==="ar"?"rtl":"ltr"} onClick={() => setLang(l)}
                    aria-pressed={l === lang}
                    className="hover-lift"
                    style={{
                      minHeight: 36, padding: "5px 10px", borderRadius: "999px", fontSize: "13px", fontWeight: 600,
                      border: l === lang ? `1.5px solid ${btnTheme.primary}` : "1.5px solid #e2e8f0",
                      background: l === lang ? `${btnTheme.primary}15` : "#fff",
                      color: l === lang ? btnTheme.primary : "#475569",
                      cursor: "pointer",
                    }}
                  >
                    {LANG_NAMES[l]}
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap:"wrap", maxWidth:"100%" }}>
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

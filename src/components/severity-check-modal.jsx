"use client";
import { useMemo, useState } from "react";
import { getIndexData } from "../lib/site-data-access";
import { getMedicine } from "../lib/medicine-data-access";
import { getDisplayName } from "../lib/site";
import { ModalShell, LANG_THEME } from "./modal-shell";
import { LEVEL_COLORS } from "./level-badge";
import { URGENT_LINES } from "../data/urgent-lines";
import { normalizeSearch } from "../lib/medicine-search";

// Ord for livsfarlige symptomer. Rammes ét af dem, vises 112 øverst.
const EMERGENCY_TERMS = [
  "ondt i brystet", "brystsmerte", "smerter i brystet", "tryk i brystet", "tryk for brystet", "trykken for brystet",
  "åndenød", "få vejret", "trække vejret", "vejrtrækning", "bevidstløs", "besvim", "kramper", "kraftig blødning", "bløder kraftigt",
  "hævet ansigt", "hævet tunge", "hævet hals", "hævede læber", "hævelse i ansigt", "hævelse i halsen",
  "chest pain", "pain in my chest", "pain in the chest", "chest pressure", "breathe", "breathing", "shortness of breath",
  "unconscious", "faint", "passed out", "seizure", "heavy bleeding", "swollen face", "swollen tongue", "swollen throat", "swollen lips",
  "laab xanuun", "laabta xanuun", "xabad xanuun", "xabadka", "neefta", "neefsa", "neef qabatin", "neef yari", "miyir", "suux", "dhiig bax badan",
  "wejiga barar", "carrabka barar", "wejigu barar", "dhuunta barar",
  "الم في الصدر", "الم الصدر", "ضيق تنفس", "ضيق في التنفس", "ضيق التنفس", "صعوبة في التنفس", "فقدان الوعي", "اغماء", "تشنج", "نزيف شديد", "تورم الوجه", "تورم اللسان",
].map(normalizeSearch);

const indexData = getIndexData();

const stripTags = (text) => String(text).replace(/<[^>]+>/g, "");

const TEXTS = {
  da: {
    title: "Er dette alvorligt?",
    intro: "Skriv det du mærker, så viser jeg om det står nævnt som en kendt bivirkning eller en advarsel for nogle af de 25 lægemidler på sitet, uanset om du har tilføjet dem til din liste.",
    introScoped: (name) => `Skriv det du mærker, så viser jeg om det står nævnt som en kendt bivirkning eller en advarsel for ${name}.`,
    placeholder: "Skriv et symptom",
    emergencyTitle: "Ring 112 med det samme hvis du oplever:",
    emergencyItems: [
      "Åndenød eller svær vejrtrækning",
      "Smerter eller tryk i brystet",
      "Pludselig hævelse i ansigt, læber, tunge eller hals",
      "Bevidstløshed eller besvimelse",
      "Kraftig blødning der ikke stopper",
    ],
    redLabel: "Kan være alvorligt. Ring til lægen eller lægevagten med det samme. Ring 112, hvis det er livsfarligt.",
    call112: "Ring 112",
    call1813: "Ring 1813 (Hovedstadsområdet og Bornholm)",
    otherRegions: "Bor du et andet sted i landet, så ring til lægevagten i din region.",
    sideLabel: "Kendt bivirkning. Spørg lægen eller apoteket, hvis den generer dig.",
    warnLabel: "Advarsel: kontakt læge/apotek",
    noMatch: "Ikke fundet i vores tekster. Det betyder IKKE at det er ufarligt. Kontakt altid apoteket eller lægen, hvis du er bekymret.",
    disclaimer: "Dette er ikke en diagnose eller en akut-vurdering. Brug det som udgangspunkt for en samtale med apoteket eller lægen. Ved tvivl om noget akut: ring altid 112.",
    close: "Luk",
  },
  en: {
    title: "Is this serious?",
    intro: "Type what you're feeling, and I'll show whether it's mentioned as a known side effect or a warning for any of the 25 medicines on the site, whether or not you've added them to your list.",
    introScoped: (name) => `Type what you're feeling, and I'll show whether it's mentioned as a known side effect or a warning for ${name}.`,
    placeholder: "Type a symptom",
    emergencyTitle: "Call 112 immediately if you experience:",
    emergencyItems: [
      "Shortness of breath or severe difficulty breathing",
      "Pain or pressure in the chest",
      "Sudden swelling of the face, lips, tongue, or throat",
      "Loss of consciousness or fainting",
      "Heavy bleeding that won't stop",
    ],
    redLabel: "This can be serious. Call your doctor or the out-of-hours doctor right away. Call 112 if it is life-threatening.",
    call112: "Call 112",
    call1813: "Call 1813 (Copenhagen area and Bornholm)",
    otherRegions: "If you live elsewhere in Denmark, call the out-of-hours doctor in your region.",
    sideLabel: "Known side effect. Ask your doctor or pharmacist if it bothers you.",
    warnLabel: "Warning: contact doctor/pharmacy",
    noMatch: "Not found in our texts. This does NOT mean it's harmless. Always contact the pharmacy or doctor if you're worried.",
    disclaimer: "This is not a diagnosis or an emergency assessment. Use it as a starting point for a conversation with the pharmacy or doctor. If in doubt about an emergency: always call 112.",
    close: "Close",
  },
  so: {
    title: "Tani ma halis ah?",
    intro: "Qor waxa aad dareemayso, waxaan ku tusi doonaa haddii ay ku qoran tahay sidii waxyeello la yaqaan ama digniin la xiriirta mid ka mid ah 25-ka daawo ee bogga, xitaa haddii aanad liiskaaga ku darin.",
    introScoped: (name) => `Qor waxa aad dareemayso, waxaan ku tusi doonaa haddii ay ku qoran tahay sidii waxyeello la yaqaan ama digniin la xiriirta ${name}.`,
    placeholder: "Qor calaamad",
    emergencyTitle: "Isla markiiba wac 112 haddii aad qabto:",
    emergencyItems: [
      "Neefta oo ku adkaata ama aan si fiican u neefsan karin",
      "Xanuun ama cadaadis laabta ah",
      "Barar kedis ah oo ka yimaada wejiga, bushimaha, carrabka ama cunaha",
      "Miyir-beel ama suuxid",
      "Dhiig-bax xoog leh oo aan joogsan",
    ],
    redLabel: "Tani halis bay noqon kartaa. Isla markiiba wac dhakhtarkaaga ama dhakhtarka heeganka ah (lægevagten). Wac 112 haddii naftu khatar ku jirto.",
    call112: "Wac 112",
    call1813: "Wac 1813 (Copenhagen iyo agagaarkeeda, iyo Bornholm)",
    otherRegions: "Haddii aad degan tahay meel kale oo Danmark ah, wac lægevagten-ka gobolkaaga.",
    sideLabel: "Waxyeello la yaqaan. Weydii dhakhtarka ama farmashiyaha haddii ay ku dhibayso.",
    warnLabel: "Digniin: la xiriir dhakhtar/farmashiye",
    noMatch: "Kuma qorna qoraalladayada. Taasi ma micnayneyso inaanay khatar lahayn. Had iyo jeer la xiriir farmashiyaha ama dhakhtarka haddii aad walaacsan tahay.",
    disclaimer: "Tani ma aha ogaanshaha cudur ama qiimayn degdeg ah. U isticmaal sidii bilow wax looga hadlayo farmashiyaha ama dhakhtarka. Haddii aad shaki qabto in ay tahay xaalad degdeg ah: had iyo jeer wac 112.",
    close: "Xir",
  },
  ar: {
    title: "هل هذا خطير؟",
    intro: "اكتب ما تشعر به، وسأوضح لك إن كان مذكورًا كأثر جانبي معروف أو تحذير لأي من الأدوية الـ25 على الموقع، سواء أضفتها إلى قائمتك أم لا.",
    introScoped: (name) => `اكتب ما تشعر به، وسأوضح لك إن كان مذكورًا كأثر جانبي معروف أو تحذير لـ${name}.`,
    placeholder: "اكتب عرضًا",
    emergencyTitle: "اتصل بالرقم 112 فورًا إذا شعرت بـ:",
    emergencyItems: [
      "ضيق في التنفس أو صعوبة شديدة في التنفس",
      "ألم أو ضغط في الصدر",
      "تورم مفاجئ في الوجه أو الشفتين أو اللسان أو الحلق",
      "فقدان الوعي أو الإغماء",
      "نزيف شديد لا يتوقف",
    ],
    redLabel: "قد يكون هذا خطيرًا. اتصل فورًا بطبيبك أو بالطبيب المناوب (lægevagten). اتصل بالرقم 112 إذا كانت الحياة في خطر.",
    call112: "اتصل بالرقم 112",
    call1813: "اتصل بالرقم 1813 (كوبنهاغن وما حولها وبورنهولم)",
    otherRegions: "إذا كنت تسكن في منطقة أخرى من الدنمارك، فاتصل بالطبيب المناوب في منطقتك.",
    sideLabel: "أثر جانبي معروف. اسأل الطبيب أو الصيدلي إذا كان يزعجك.",
    warnLabel: "تحذير: تواصل مع الطبيب/الصيدلية",
    noMatch: "لم يُذكر في نصوصنا. هذا لا يعني أنه غير خطير. تواصل دائمًا مع الصيدلية أو الطبيب إذا كنت قلقًا.",
    disclaimer: "هذا ليس تشخيصًا ولا تقييمًا للطوارئ. استخدمه كنقطة بداية للحديث مع الصيدلية أو الطبيب. عند الشك في وجود حالة طارئة: اتصل دائمًا بالرقم 112.",
    close: "إغلاق",
  },
};

// Tre visuelt forskellige ikon-former (ikke bare tre farver på samme form) —
// så niveauet kan genkendes selv uden farve: hak (grøn), trekant (orange),
// cirkel (rød) — samme streg-ikon-stil (stroke, rundede hjørner) som resten
// af sitets ikoner (PinIcon, MailIcon m.fl.), i stedet for et fladt tegn.
function LevelIconShape({ level, size }) {
  const inner = size * 0.56;
  if (level === "green") {
    return (
      <svg width={inner} height={inner} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  }
  if (level === "orange") {
    return (
      <svg width={inner} height={inner} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5 22 20H2Z" />
        <line x1="12" y1="10" x2="12" y2="14.5" />
        <circle cx="12" cy="17.3" r="0.15" fill="#fff" stroke="#fff" strokeWidth="2.6" />
      </svg>
    );
  }
  return (
    <svg width={inner} height={inner} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <line x1="12" y1="7.5" x2="12" y2="13" />
      <circle cx="12" cy="16.3" r="0.15" fill="#fff" stroke="#fff" strokeWidth="2.6" />
    </svg>
  );
}

export function LevelBadge({ level, size = 34 }) {
  const c = LEVEL_COLORS[level];
  return (
    <span
      aria-hidden="true"
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: size, height: size, borderRadius: "50%", flexShrink: 0,
        background: c.ring, boxShadow: `0 2px 8px ${c.ring}66`,
      }}
    >
      <LevelIconShape level={level} size={size} />
    </span>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7.5" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

function EmergencyLinks({ t }) {
  const base = { display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "8px 16px", borderRadius: "10px", fontSize: "14px", fontWeight: 800, textDecoration: "none" };
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <a href="tel:112" style={{ ...base, background: "#b91c1c", color: "#fff" }}>{t.call112}</a>
        <a href="tel:1813" style={{ ...base, background: "#fff", color: "#991b1b", border: "1.5px solid #b91c1c" }}>{t.call1813}</a>
      </div>
      <p style={{ margin: "8px 0 0", fontSize: "13px", lineHeight: 1.5, color: "#7f1d1d" }}>{t.otherRegions}</p>
    </>
  );
}

function isUrgent(slug, danishLine) {
  if (!danishLine) return false;
  const plain = stripTags(danishLine);
  return (URGENT_LINES[slug] || []).some((start) => plain.startsWith(start));
}

export function SeverityCheckModal({ language, onClose, scopeSlug, scopeName }) {
  const isRtl = language === "ar";
  const theme = LANG_THEME[language] ?? LANG_THEME.so;
  const t = TEXTS[language] ?? TEXTS.so;
  const [query, setQuery] = useState("");

  const severityIndex = useMemo(() => {
    const items = scopeSlug ? indexData.items.filter((i) => i.slug === scopeSlug) : indexData.items;
    return items.map((item) => {
      const medicine = getMedicine(item.slug);
      const data = medicine?.translations?.[language] || medicine?.translations?.so;
      const bulletsFor = (variant) =>
        (medicine?.sections || [])
          .filter((s) => s.variant === variant)
          .flatMap((s) => (data?.[s.listKey] || []).map((line, i) => ({
            text: stripTags(line),
            // Den danske linje afgør, om linjen er et faresignal. Listerne har
            // samme rækkefølge på alle fire sprog (tjekkes af check-translations).
            urgent: isUrgent(item.slug, medicine.translations.da?.[s.listKey]?.[i]),
          })));
      return {
        slug: item.slug,
        name: getDisplayName(item.slug, language, item.name),
        side: bulletsFor("side"),
        warn: bulletsFor("warn"),
      };
    });
  }, [language, scopeSlug]);

  const results = useMemo(() => {
    const q = normalizeSearch(query);
    if (!q) return null;
    return severityIndex
      .map(({ slug, name, side, warn }) => {
        const hits = (list) => list.filter((b) => normalizeSearch(b.text).includes(q));
        const all = [...hits(warn), ...hits(side)];
        return {
          slug,
          name,
          redHits: all.filter((b) => b.urgent),
          warnHits: hits(warn).filter((b) => !b.urgent),
          sideHits: hits(side).filter((b) => !b.urgent),
        };
      })
      .filter((r) => r.redHits.length + r.warnHits.length + r.sideHits.length > 0)
      .sort((a, b) => (b.redHits.length > 0) - (a.redHits.length > 0));
  }, [query, severityIndex]);

  const isEmergency = useMemo(() => {
    const q = normalizeSearch(query);
    return q.length > 2 && EMERGENCY_TERMS.some((term) => q.includes(term));
  }, [query]);

  const iconEl = <LevelBadge level="red" size={26} />;

  return (
    <ModalShell title={t.title} iconEl={iconEl} onClose={onClose} isRtl={isRtl} closeLabel={t.close}>
      <p style={{ fontSize: "15px", color: "#475569", lineHeight: 1.7, margin: "0 0 18px", textAlign: isRtl ? "right" : "left" }}>
        {scopeName ? t.introScoped(scopeName) : t.intro}
      </p>

      {/* Altid synlig, uafhængig af søgning — ikke et forsøg på at klassificere
          brugerens tekst (upålideligt), men en fast, universel sikkerhedsregel. */}
      <div
        style={{
          borderRadius: "16px", border: `1.5px solid ${LEVEL_COLORS.red.border}`, background: LEVEL_COLORS.red.bg,
          padding: "14px 16px", marginBottom: "20px", textAlign: isRtl ? "right" : "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexDirection: isRtl ? "row-reverse" : "row" }}>
          <LevelBadge level="red" size={30} />
          <p style={{ fontWeight: 800, fontSize: "14px", color: LEVEL_COLORS.red.text, margin: 0 }}>{t.emergencyTitle}</p>
        </div>
        <ul style={{ margin: 0, padding: isRtl ? 0 : "0 0 0 20px", paddingRight: isRtl ? "20px" : 0, display: "flex", flexDirection: "column", gap: "4px" }}>
          {t.emergencyItems.map((line, i) => (
            <li key={i} style={{ fontSize: "13px", color: LEVEL_COLORS.red.text, lineHeight: 1.6, fontWeight: 600 }}>{line}</li>
          ))}
        </ul>
        <div style={{ marginTop: "12px" }}><EmergencyLinks t={t} /></div>
      </div>

      <div
        style={{
          display: "flex", alignItems: "center", gap: "10px",
          borderRadius: "14px", border: "1.5px solid #e2e8f0", background: "#fff",
          padding: "11px 14px", marginBottom: "14px",
        }}
      >
        <span style={{ color: "#5B6B80", display: "flex" }}><SearchIcon /></span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          style={{ flex: 1, border: "none", outline: "none", fontSize: "15px", background: "transparent", color: "#0f172a" }}
          dir={isRtl ? "rtl" : "ltr"}
        />
      </div>

      {results !== null && (
        <div aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "8px" }}>
          {isEmergency && (
            <div role="alert" style={{ borderRadius: "14px", background: LEVEL_COLORS.red.bg, border: `2px solid ${LEVEL_COLORS.red.ring}`, padding: "14px" }}>
              <p style={{ fontSize: "16px", lineHeight: 1.5, fontWeight: 800, color: LEVEL_COLORS.red.text, margin: "0 0 10px" }}>{t.emergencyTitle} {query.trim()}</p>
              <EmergencyLinks t={t} />
            </div>
          )}
          {isEmergency && results.length === 0 ? null : results.length === 0 ? (
            <p style={{ fontSize: "13.5px", color: "#64748b", fontWeight: 600, margin: 0, textAlign: isRtl ? "right" : "left" }}>{t.noMatch}</p>
          ) : (
            results.map(({ slug, name, redHits, warnHits, sideHits }) => (
              <div
                key={slug}
                style={{ borderRadius: "14px", border: `1.5px solid ${theme.border}`, background: "#fff", padding: "12px 14px", textAlign: isRtl ? "right" : "left" }}
              >
                <p style={{ fontWeight: 800, fontSize: "14px", color: "#0f172a", margin: "0 0 8px" }}>{name}</p>

                {redHits.length > 0 && (
                  <div style={{ borderRadius: "10px", background: LEVEL_COLORS.red.bg, border: `2px solid ${LEVEL_COLORS.red.ring}`, padding: "12px", marginBottom: warnHits.length + sideHits.length > 0 ? "8px" : 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "9px", marginBottom: "8px" }}>
                      <LevelBadge level="red" size={26} />
                      <p style={{ fontSize: "14px", lineHeight: 1.5, fontWeight: 800, color: LEVEL_COLORS.red.text, margin: 0 }}>{t.redLabel}</p>
                    </div>
                    <ul style={{ margin: "0 0 10px", paddingInlineStart: "18px", listStyle: "disc", display: "flex", flexDirection: "column", gap: "4px" }}>
                      {redHits.map((b, i) => (
                        <li key={i} style={{ fontSize: "14px", color: "#334155", lineHeight: 1.55 }}>{b.text}</li>
                      ))}
                    </ul>
                    <EmergencyLinks t={t} />
                  </div>
                )}

                {warnHits.length > 0 && (
                  <div style={{ borderRadius: "10px", background: LEVEL_COLORS.orange.bg, border: `1px solid ${LEVEL_COLORS.orange.border}`, padding: "8px 10px", marginBottom: sideHits.length > 0 ? "8px" : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "4px", flexDirection: isRtl ? "row-reverse" : "row" }}>
                      <LevelBadge level="orange" size={20} />
                      <p style={{ fontSize: "13px", fontWeight: 800, color: LEVEL_COLORS.orange.text, margin: 0 }}>{t.warnLabel}</p>
                    </div>
                    <ul style={{ margin: 0, padding: isRtl ? 0 : "0 0 0 16px", paddingRight: isRtl ? "16px" : 0, display: "flex", flexDirection: "column", gap: "3px" }}>
                      {warnHits.map((bullet, i) => (
                        <li key={i} style={{ fontSize: "14px", color: "#334155", lineHeight: 1.5 }}>{bullet.text}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {sideHits.length > 0 && (
                  <div style={{ borderRadius: "10px", background: "#f8fafc", border: "1px solid #cbd5e1", padding: "8px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "4px", flexDirection: isRtl ? "row-reverse" : "row" }}>
                      <p style={{ fontSize: "13px", fontWeight: 800, color: "#334155", margin: 0 }}>{t.sideLabel}</p>
                    </div>
                    <ul style={{ margin: 0, padding: isRtl ? 0 : "0 0 0 16px", paddingRight: isRtl ? "16px" : 0, display: "flex", flexDirection: "column", gap: "3px" }}>
                      {sideHits.map((bullet, i) => (
                        <li key={i} style={{ fontSize: "14px", color: "#334155", lineHeight: 1.5 }}>{bullet.text}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      <p style={{ fontSize: "11px", color: "#5B6B80", lineHeight: 1.6, margin: "10px 0 0", textAlign: isRtl ? "right" : "left" }}>
        {t.disclaimer}
      </p>
    </ModalShell>
  );
}

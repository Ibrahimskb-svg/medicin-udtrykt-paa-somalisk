"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import QRCode from "qrcode";

import { InhalerGuide } from "./inhaler-guide";
import { PharmacyFinderModal } from "./pharmacy-finder-modal";
import { PrayerReminderModal } from "./prayer-reminder-modal";
import { ReminderTimeModal } from "./reminder-time-modal";
import { LevelBadge } from "./level-badge";

// Disse modaler importerer (direkte eller via site-index.jsx) den tunge
// medicin-database (../lib/site-data-access, ~490KB) — men vises kun, når
// brugeren rent faktisk åbner dem (se modalTab/severityCheckOpen nedenfor).
// Dynamisk import udskyder den byte-tunge kode til første klik i stedet for
// at lægge den i sidens oprindelige indlæsning, som alle besøgende betaler
// for uanset om de nogensinde åbner disse modaler.
const MyListModal = dynamic(() => import("./my-list-modal").then((m) => m.MyListModal), { ssr: false });
const CounterCardsModal = dynamic(() => import("./counter-cards-modal").then((m) => m.CounterCardsModal), { ssr: false });
const SeverityCheckModal = dynamic(() => import("./severity-check-modal").then((m) => m.SeverityCheckModal), { ssr: false });
const AboutModal = dynamic(() => import("./site-index").then((m) => m.AboutModal), { ssr: false });
const ContactModal = dynamic(() => import("./site-index").then((m) => m.ContactModal), { ssr: false });
const FAQModal = dynamic(() => import("./site-index").then((m) => m.FAQModal), { ssr: false });
import { useLanguageRouting } from "../hooks/use-language-routing";
import { useScrollReveal } from "../hooks/use-scroll-reveal";
import { applyLanguageToDocument } from "../lib/language";
import { getMyList, toggleMyList, subscribeMyList } from "../lib/my-list";
import { downloadReminderICS } from "../lib/reminder-ics";
import { getSiteEditText } from "../lib/last-revised";
import { saveHtmlAsPdf } from "../lib/save-pdf";
import {
  arabicAudioLabel,
  getAccentColor,
  sectionIcons,
  sectionStyles,
  uiText,
} from "../lib/site";

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ── 1. KONSTANTER ─────────────────────────────────────────────────────────────

const SECTION_ICON_COLORS = {
  use:      { bg: "#bbf7d0", color: "#065f46", border: "#16a34a" },
  dose:     { bg: "#bae6fd", color: "#0369a1", border: "#0284c7" },
  side:     { bg: "#fde68a", color: "#92400e", border: "#d97706" },
  interact: { bg: "#ddd6fe", color: "#5b21b6", border: "#7c3aed" },
  warn:     { bg: "#fecaca", color: "#991b1b", border: "#dc2626" },
  ramadan:  { bg: "#e9d5ff", color: "#6b21a8", border: "#9333ea" },
  food:     { bg: "#bbf7d0", color: "#166534", border: "#16a34a" },
  store:    { bg: "#cbd5e1", color: "#1e293b", border: "#475569" },
};

const overviewLabel = {
  da: "Overblik",
  en: "Overview",
  so: "Guudmar",
  ar: "نظرة عامة",
};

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

const EMERGENCY = {
  da: { label: "Nødsituationer", poison: "Giftlinjen, ring ved mistanke om forgiftning", emergency: "Akut nødsituation" },
  en: { label: "Emergencies", poison: "Poison Helpline, call if you suspect poisoning", emergency: "Emergency" },
  so: { label: "Xaaladaha degdegga ah", poison: "Khadka Sunta, wac haddii qof sun ku sumoobay", emergency: "Xaalad degdeg ah" },
  ar: { label: "حالات الطوارئ", poison: "خط السموم، اتصل عند الاشتباه بالتسمم", emergency: "طوارئ" },
};

// Skal tælles op, når lydfilerne laves om. Ellers afspiller telefoner, der har
// besøgt siden før, den gamle oplæsning fra deres egen hukommelse (sw.js).
const AUDIO_VERSION = 3;

const SHARE_LABELS = {
  da: { whatsapp: "Del på WhatsApp", print: "Udskriv siden", pdf: "Gem som PDF", qr: "QR-kode", addToList: "Tilføj til min liste", onList: "På din liste", remind: "Påmind mig", reminded: "Påmindelse hentet", alignPrayer: "Bønnetider", counterCards: "Skranke-kort til denne medicin", checkSeverity: "Er dette alvorligt?", checkSeverityDesc: "Skriv et symptom og se om det er en almindelig bivirkning eller en advarsel for denne medicin, plus hvornår du altid skal ringe 112." },
  en: { whatsapp: "Share on WhatsApp", print: "Print page", pdf: "Save as PDF", qr: "QR code", addToList: "Add to my list", onList: "On your list", remind: "Remind me", reminded: "Reminder downloaded", alignPrayer: "Prayer times", counterCards: "Counter cards for this medicine", checkSeverity: "Is this serious?", checkSeverityDesc: "Type a symptom and see whether it's a common side effect or a warning for this medicine, plus when to always call 112." },
  so: { whatsapp: "La wadaag WhatsApp", print: "Daabac bogga", pdf: "Keyd sida PDF", qr: "Koodhka QR", addToList: "Ku dar liiskaaga", onList: "Wuxuu ku jiraa liiskaaga", remind: "I xasuusi", reminded: "Xasuusintii waa la soo dejiyay", alignPrayer: "Waqtiyada salaadda", counterCards: "Kaararka daawadan", checkSeverity: "Tani ma halis ah?", checkSeverityDesc: "Qor calaamad oo ogow haddii ay tahay waxyeello caadi ah ama digniin la xiriirta daawadan, iyo goorta aad had iyo jeer wici lahayd 112." },
  ar: { whatsapp: "مشاركة عبر واتساب", print: "طباعة الصفحة", pdf: "احفظ كملف PDF", qr: "رمز QR", addToList: "أضف إلى قائمتي", onList: "في قائمتك", remind: "ذكّرني", reminded: "تم تنزيل التذكير", alignPrayer: "أوقات الصلاة", counterCards: "بطاقات هذا الدواء", checkSeverity: "هل هذا خطير؟", checkSeverityDesc: "اكتب عرضًا واعرف إن كان عرضًا جانبيًا شائعًا أو تحذيرًا لهذا الدواء، بالإضافة إلى متى يجب الاتصال بالرقم 112 دائمًا." },
};

const QR_LABELS = {
  da: {
    title: "QR-kode",
    instructions: "Udskriv denne kode og sæt den på medicinæsken, eller kopiér billedet ind i jeres eget system.",
    print: "Udskriv etiket",
    pdf: "Gem som PDF",
    copy: "Kopiér billede",
    copied: "Kopieret!",
    sms: "Send via sms",
    close: "Luk",
  },
  en: {
    title: "QR code",
    instructions: "Print this code and attach it to the medicine box, or copy the image into your own system.",
    print: "Print label",
    pdf: "Save as PDF",
    copy: "Copy image",
    copied: "Copied!",
    sms: "Send via SMS",
    close: "Close",
  },
  so: {
    title: "Koodhka QR",
    instructions: "Daabac koodhkan oo ku dhig sanduuqa daawada, ama koobiyee sawirka oo geli nidaamkiinna.",
    print: "Daabac summad",
    pdf: "Keyd sida PDF",
    copy: "Koobiyee sawirka",
    copied: "Waa la koobiyeeyay!",
    sms: "U dir qoraal",
    close: "Xir",
  },
  ar: {
    title: "رمز QR",
    instructions: "اطبع هذا الرمز وضعه على علبة الدواء، أو انسخ الصورة إلى نظامكم الخاص.",
    print: "طباعة الملصق",
    pdf: "احفظ كملف PDF",
    copy: "نسخ الصورة",
    copied: "تم النسخ!",
    sms: "إرسال كرسالة نصية",
    close: "إغلاق",
  },
};

// ── 2. IKONER ──────────────────────────────────────────────────────────────────

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  );
}

function BackIcon({ isRtl }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: isRtl ? "scaleX(-1)" : undefined }}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

// Samme streg-ikon-stil (Lucide, 18px, stroke-width 2) som sectionIcons i lib/site.js —
// piktogram-chips genbruger nogle af de eksisterende ikoner samt tre nye (sol, sprøjte, stigende kurve).
const PICTOGRAM_ICON_STYLE = {
  amount:    { bg: "#dcfce7", color: "#166534", border: "#16a34a", svg: sectionIcons.use },
  frequency: { bg: "#dbeafe", color: "#1e40af", border: "#3b82f6", svg: sectionIcons.dose },
  morning:   { bg: "#fef3c7", color: "#92400e", border: "#f59e0b", svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>` },
  evening:   { bg: "#ede9fe", color: "#5b21b6", border: "#8b5cf6", svg: sectionIcons.ramadan },
  food:      { bg: "#ffedd5", color: "#9a3412", border: "#f97316", svg: sectionIcons.food },
  repeat:    { bg: "#e0e7ff", color: "#3730a3", border: "#6366f1", svg: sectionIcons.interact },
  warn:      { bg: "#fee2e2", color: "#991b1b", border: "#ef4444", svg: sectionIcons.warn },
  injection: { bg: "#ccfbf1", color: "#0f766e", border: "#14b8a6", svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>` },
  trending:  { bg: "#fce7f3", color: "#9d174d", border: "#ec4899", svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>` },
};

function DosagePictogram({ chips, isRtl }) {
  return (
    <div
      className="mb-4 flex flex-wrap gap-2"
      style={{ direction: isRtl ? "rtl" : "ltr" }}
    >
      {chips.map((chip, i) => {
        const style = PICTOGRAM_ICON_STYLE[chip.type] || PICTOGRAM_ICON_STYLE.frequency;
        return (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 rounded-full border-2 py-1.5 ps-1.5 pe-4 text-[14px] font-bold shadow-sm"
            style={{ background: style.bg, borderColor: style.border, color: style.color }}
          >
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center justify-center rounded-full"
              style={{ width: 27, height: 27, background: style.border, color: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.15)" }}
              dangerouslySetInnerHTML={{ __html: style.svg.replace(/width="18"/, 'width="15"').replace(/height="18"/, 'height="15"') }}
            />
            {chip.text}
          </span>
        );
      })}
    </div>
  );
}

// ── 3. LYDFIL-KNAP ────────────────────────────────────────────────────────────

// Afspilningshastighed på den eksisterende lydoplæsning — løser "jeg gider
// ikke lytte til hele filen i normal tempo" uden at bygge en ny funktion:
// samme mønster som YouTube/podcasts, ingen ny lyd genereret.
const SPEED_PRESETS = [
  { key: "normal", value: 1 },
  { key: "fast", value: 1.5 },
  { key: "fastest", value: 2 },
];
const SPEED_LABELS = {
  da: { caption: "Hastighed", normal: "Normal", fast: "Hurtigere", fastest: "Hurtigst" },
  en: { caption: "Speed", normal: "Normal", fast: "Faster", fastest: "Fastest" },
  so: { caption: "Xawaare", normal: "Caadi", fast: "Dhakhso", fastest: "Ugu dhakhsaha badan" },
  ar: { caption: "السرعة", normal: "عادي", fast: "سريع", fastest: "الأسرع" },
};

function PlaybackSpeedControl({ audioRef, language, accentColor }) {
  const [rate, setRate] = useState(1);
  const t = SPEED_LABELS[language] ?? SPEED_LABELS.so;
  const isRtl = language === "ar";

  function applyRate(value) {
    setRate(value);
    if (audioRef.current) audioRef.current.playbackRate = value;
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2" dir={isRtl ? "rtl" : "ltr"}>
      <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>{t.caption}:</span>
      {SPEED_PRESETS.map(({ key, value }) => (
        <button
          key={key}
          type="button"
          onClick={() => applyRate(value)}
          aria-pressed={rate === value}
          className="hover-lift rounded-full px-3 py-1 text-xs font-semibold transition"
          style={{
            border: `1.5px solid ${rate === value ? accentColor : "var(--border)"}`,
            background: rate === value ? accentColor : "#fff",
            color: rate === value ? "#fff" : "var(--text)",
          }}
        >
          {t[key]}
        </button>
      ))}
    </div>
  );
}

function AudioButton({ label, tone = "primary", onClick }) {
  const isPrimary = tone === "primary";
  const color = isPrimary ? "var(--accent1)" : "var(--accent2)";
  return (
    <button
      type="button"
      onClick={onClick}
      className="hover-lift inline-flex items-center gap-3 rounded-xl border-2 bg-white px-5 py-3 text-sm font-semibold shadow-sm transition duration-200 hover:shadow-md"
      style={{ borderColor: color, color: "var(--accent1)" }}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ background: color }}>
        <PlayIcon />
      </span>
      {label}
    </button>
  );
}

// ── 5. HOVED-KOMPONENT ────────────────────────────────────────────────────────

export function MedicinePage({ medicine, initialLang }) {
  const [modalTab, setModalTab] = useState(null);
  const [showSomaliAudio, setShowSomaliAudio] = useState(false);
  const [showArabicAudio, setShowArabicAudio] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [qrCopied, setQrCopied] = useState(false);
  const [inMyList, setInMyList] = useState(false);
  const [reminded, setReminded] = useState(false);
  const [prayerModalOpen, setPrayerModalOpen] = useState(false);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [severityCheckOpen, setSeverityCheckOpen] = useState(false);
  const somaliAudioRef = useRef(null);
  const arabicAudioRef = useRef(null);

  const { language } = useLanguageRouting({ initialLanguage: initialLang });
  const data = useMemo(() => medicine.translations[language] || medicine.translations.so, [language, medicine]);
  const chromeText = useMemo(() => uiText[language] || uiText.so, [language]);
  const isRtl = language === "ar";
  const hasFoodTiming = useMemo(
    () => (medicine.dosagePictogram?.[language] || []).some((chip) => chip.type === "food"),
    [medicine, language]
  );
  const qrText = QR_LABELS[language] ?? QR_LABELS.so;
  const shareText = SHARE_LABELS[language] ?? SHARE_LABELS.so;
  const pageUrl = `https://www.somalimed.dk/${medicine.slug}?lang=${language}`;

  useEffect(() => {
    setInMyList(getMyList().includes(medicine.slug));
    return subscribeMyList((list) => setInMyList(list.includes(medicine.slug)));
  }, [medicine.slug]);

  async function openQr() {
    setQrOpen(true);
    setQrCopied(false);
    const dataUrl = await QRCode.toDataURL(pageUrl, { width: 320, margin: 2 });
    setQrDataUrl(dataUrl);
  }

  function printQr() {
    const win = window.open("", "_blank", "width=380,height=520");
    if (!win) return;
    win.document.write(`
      <html><head><title>${data.drugName}</title>
      <style>
        body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center;padding:24px;}
        img{width:220px;height:220px;}
        h1{font-size:16px;margin:14px 0 4px;}
        p{font-size:11px;color:#64748b;margin:0;}
      </style>
      </head><body>
        <img src="${qrDataUrl}" alt="QR: ${data.drugName}" />
        <h1>${data.drugName}</h1>
        <p>Somalimed.dk</p>
        <script>window.onload=function(){window.print();};</script>
      </body></html>
    `);
    win.document.close();
  }

  async function saveQrPdf() {
    if (!qrDataUrl) return;
    // Bygget direkte med jsPDF (ikke html2canvas) — html2canvas kan ikke altid
    // rasterisere billeder sat via en base64 data-URL, så QR-koden endte som
    // en tom hvid boks. Native tegning giver også et skarpere resultat.
    const { default: jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();

    pdf.setFillColor(13, 148, 136);
    pdf.rect(0, 0, pageWidth, 110, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text(data.drugName, pageWidth / 2, 60, { align: "center" });

    const boxSize = 220;
    const boxX = (pageWidth - boxSize) / 2;
    const boxY = 150;
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(1.5);
    pdf.roundedRect(boxX - 16, boxY - 16, boxSize + 32, boxSize + 32, 14, 14, "S");
    pdf.addImage(qrDataUrl, "PNG", boxX, boxY, boxSize, boxSize);

    pdf.setTextColor(148, 163, 184);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.text("Somalimed.dk", pageWidth / 2, boxY + boxSize + 40, { align: "center" });

    pdf.save(`Somalimed-QR-${medicine.slug}.pdf`);
  }

  async function saveMedicinePagePdf() {
    const isRtlDoc = language === "ar";
    const dir = isRtlDoc ? "rtl" : "ltr";
    const align = isRtlDoc ? "right" : "left";
    const padSide = isRtlDoc ? "padding-right" : "padding-left";
    const borderSide = isRtlDoc ? "border-right" : "border-left";

    const pictogramHtml = (medicine.dosagePictogram?.[language] || [])
      .map((chip) => {
        const style = PICTOGRAM_ICON_STYLE[chip.type] || PICTOGRAM_ICON_STYLE.frequency;
        return `<span style="display:inline-flex;align-items:center;gap:6px;border-radius:999px;border:1.5px solid ${style.border};background:${style.bg};color:${style.color};padding:4px 12px;font-size:12px;font-weight:600;margin:${isRtlDoc ? "0 0 6px 6px" : "0 6px 6px 0"};">${escapeHtml(chip.text)}</span>`;
      })
      .join("");

    const sectionsHtml = medicine.sections
      .map((section) => {
        const list = data[section.listKey] || [];
        const title = data[section.titleKey] || "";
        const colors = SECTION_ICON_COLORS[section.variant] || { bg: "#f1f5f9", color: "#334155", border: "#475569" };
        const items = list
          .map(
            (item) => `
              <li style="display:flex;gap:9px;align-items:flex-start;margin-bottom:8px;">
                <span style="flex-shrink:0;margin-top:7px;width:7px;height:7px;border-radius:50%;background:${colors.border};display:inline-block;"></span>
                <span>${item}</span>
              </li>
            `
          )
          .join("");
        const pictogram = section.variant === "dose" && pictogramHtml
          ? `<div style="margin-bottom:10px;">${pictogramHtml}</div>`
          : "";
        return `
          <div class="pdf-block" style="margin-bottom:16px;padding:16px 20px;border-radius:14px;background:${colors.bg}55;${borderSide}:5px solid ${colors.border};">
            <h3 style="font-size:15px;font-weight:700;color:${colors.color};margin:0 0 10px;">${escapeHtml(title)}</h3>
            ${pictogram}
            <ul style="margin:0;padding:0;list-style:none;font-size:13px;color:#293241;line-height:1.55;">${items}</ul>
          </div>
        `;
      })
      .join("");

    const sourcesHtml = (data.sourcesList || [])
      .map((item) => `<li style="margin-bottom:4px;">${escapeHtml(item.text)}</li>`)
      .join("");

    const emergency = EMERGENCY[language] ?? EMERGENCY.so;

    const html = `
      <div dir="${dir}" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;text-align:${align};color:#0f172a;">
        <div style="background:linear-gradient(135deg,#0A7A73 0%,#0D9488 50%,#0E7FC0 100%);padding:32px 36px;">
          <h1 style="font-size:24px;font-weight:800;margin:0 0 4px;color:#ffffff;">${escapeHtml(data.drugName)}</h1>
          <p style="font-size:13px;color:rgba(255,255,255,0.85);margin:0;">${escapeHtml(data.drugForm || "")}</p>
        </div>
        <div style="padding:28px 36px 36px;">
          <div class="pdf-block" style="display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:16px;">
            <div style="padding:16px 20px;border-radius:14px;background:var(--soft, #ecfdf5);border:1.5px solid var(--softBorder, #6ee7b7);">
              <p style="font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--text-muted, #64748b);margin:0 0 6px;">${escapeHtml(overviewLabel[language] || overviewLabel.so)}</p>
              <p style="font-size:14px;line-height:1.6;margin:0;color:var(--text, #0f172a);">${data.introBox || ""}</p>
            </div>
            <div style="padding:16px 20px;border-radius:14px;background:#FFFBF0;border:1.5px solid #E8C96A;">
              <p style="font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#92671B;margin:0 0 6px;">${escapeHtml(data.ibrahimTitle || "")}</p>
              <p style="font-size:14px;line-height:1.6;margin:0;color:#5C3D0A;">${escapeHtml(data.ibrahimText || "")}</p>
            </div>
          </div>
          ${sectionsHtml}
          <div class="pdf-block" style="margin-top:10px;padding:16px 20px;border-radius:14px;background:#f8fafc;${borderSide}:4px solid #0D9488;">
            <h3 style="font-size:14px;font-weight:700;margin:0 0 8px;color:#0f172a;">${escapeHtml(data.sourcesTitle || "")}</h3>
            <ul style="margin:0;${padSide}:20px;font-size:12px;color:#64748b;">${sourcesHtml}</ul>
          </div>
          <p class="pdf-block" style="margin-top:22px;font-size:12px;color:#64748b;line-height:1.6;text-align:center;">${escapeHtml(data.footerNote || "")}</p>
          <div class="pdf-block" style="margin-top:16px;padding:14px 18px;border-radius:10px;background:#fff5f5;border:1.5px solid #fca5a5;">
            <p style="margin:0 0 6px;font-weight:700;font-size:13px;color:#991b1b;">${escapeHtml(emergency.label)}</p>
            <p style="margin:0;font-size:13px;color:#7f1d1d;line-height:1.7;">${escapeHtml(emergency.poison)}: 82 12 12 12<br>${escapeHtml(emergency.emergency)}: 112</p>
          </div>
          <p class="pdf-block" style="margin-top:22px;font-size:11px;color:#5B6B80;text-align:center;">${escapeHtml(getSiteEditText(language))} | Somalimed.dk</p>
        </div>
      </div>
    `;

    await saveHtmlAsPdf(html, `Somalimed-${medicine.slug}-${language}.pdf`);
  }

  async function copyQrImage() {
    try {
      const res = await fetch(qrDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
      setQrCopied(true);
      setTimeout(() => setQrCopied(false), 2000);
    } catch (e) {
      // Clipboard-API for billeder er ikke understøttet i alle browsere —
      // brugeren kan i stedet højreklikke billedet og vælge "Kopiér billede".
    }
  }

  // Lyt efter navbar-events (TPI-modal)
  useEffect(() => {
    const handler = (e) => {
      setModalTab(e.detail);
    };
    window.addEventListener("somalimed-tab", handler);
    return () => window.removeEventListener("somalimed-tab", handler);
  }, []);

  // Sætter modalTab OG sender samme event videre, så AppNavbars egen
  // activeTab-state altid holdes i sync — ellers krævede det 2 klik på
  // navbar-knappen for at åbne et modal igen efter det var lukket via dets
  // eget ✕ (AppNavbar vidste ikke modalen var lukket, og regnede derfor
  // forkert ud fra sin gamle, forældede fane).
  const changeModalTab = useCallback((tab) => {
    setModalTab(tab);
    window.dispatchEvent(new CustomEvent("somalimed-tab", { detail: tab }));
  }, []);

  // Luk QR-modal med Escape (tastaturtilgængelighed)
  useEffect(() => {
    if (!qrOpen) return;
    const onKey = (e) => { if (e.key === "Escape") setQrOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [qrOpen]);

  // Nulstil lyd og side-titel ved sprogskift
  useEffect(() => {
    applyLanguageToDocument(language, data.pageTitle || data.hdrTitle);
    setShowSomaliAudio(false);
    setShowArabicAudio(false);
    if (somaliAudioRef.current) {
      somaliAudioRef.current.pause();
      somaliAudioRef.current.currentTime = 0;
    }
    if (arabicAudioRef.current) {
      arabicAudioRef.current.pause();
      arabicAudioRef.current.currentTime = 0;
    }
  }, [data, language]);

  useScrollReveal([language, medicine.slug, modalTab, showSomaliAudio, showArabicAudio]);

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)" }} className="min-h-screen">

      {/* ── QR-KODE MODAL ── */}
      {qrOpen && (
        <div
          onClick={() => setQrOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={qrText.title}
          style={{ position:"fixed", inset:0, zIndex:9999, display:"flex", alignItems:"flex-end", justifyContent:"center", background:"rgba(0,0,0,0.6)", backdropFilter:"blur(10px)", WebkitBackdropFilter:"blur(10px)" }}
          className="sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background:"#f8fafc", borderRadius:"28px 28px 0 0", width:"100%", maxWidth:"420px", direction: isRtl ? "rtl" : "ltr", overflow:"hidden" }}
            className="sm:rounded-[28px] shadow-2xl"
          >
            <div style={{ background:"linear-gradient(135deg,#0D9488,#0284C7)", padding:"20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ color:"white", fontWeight:800, fontSize:"18px" }}>{qrText.title}</span>
              <button onClick={() => setQrOpen(false)} aria-label={qrText.close} className="hover-lift" style={{ color:"white", background:"rgba(255,255,255,0.2)", border:"none", width:36, height:36, borderRadius:"50%", cursor:"pointer", fontWeight:"bold" }}>✕</button>
            </div>

            <div style={{ padding:"28px 24px", textAlign:"center" }}>
              <div style={{
                display:"inline-block", padding:"16px", borderRadius:"20px",
                background:"#fff", border:"2px solid #e2e8f0",
                boxShadow:"0 8px 24px rgba(13,148,136,0.15)",
              }}>
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt={`QR: ${data.drugName}`} width={220} height={220} style={{ display:"block", width:220, height:220 }} />
                ) : (
                  <div style={{ width:220, height:220, display:"flex", alignItems:"center", justifyContent:"center", color:"#5B6B80", fontSize:"13px" }} aria-live="polite">…</div>
                )}
              </div>

              <p style={{ fontWeight:800, fontSize:"16px", margin:"16px 0 2px", color:"var(--text)" }}>{data.drugName}</p>
              <p style={{ fontSize:"12px", color:"#5B6B80", margin:"0 0 18px" }}>Somalimed.dk</p>
              <p style={{ fontSize:"13px", color:"#64748b", lineHeight:1.6, margin:"0 0 20px" }}>{qrText.instructions}</p>

              <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
                <button
                  onClick={printQr}
                  disabled={!qrDataUrl}
                  className="hover-lift"
                  style={{
                    display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
                    padding:"12px", borderRadius:"12px", border:"none",
                    background:"#0D9488", color:"#fff", fontWeight:700, fontSize:"14px",
                    cursor: qrDataUrl ? "pointer" : "default", opacity: qrDataUrl ? 1 : 0.6,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
                  </svg>
                  {qrText.print}
                </button>

                <button
                  onClick={saveQrPdf}
                  disabled={!qrDataUrl}
                  className="hover-lift"
                  style={{
                    display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
                    padding:"12px", borderRadius:"12px",
                    background:"#fff", color:"#0b7e74", fontWeight:700, fontSize:"14px",
                    border:"1.5px solid #0b7e74",
                    cursor: qrDataUrl ? "pointer" : "default", opacity: qrDataUrl ? 1 : 0.6,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  {qrText.pdf}
                </button>

                <button
                  onClick={copyQrImage}
                  disabled={!qrDataUrl}
                  className="hover-lift"
                  style={{
                    display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
                    padding:"12px", borderRadius:"12px",
                    border:"1.5px solid var(--border)", background:"var(--surface)", color:"var(--text)",
                    fontWeight:700, fontSize:"14px", cursor: qrDataUrl ? "pointer" : "default",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                  </svg>
                  {qrCopied ? qrText.copied : qrText.copy}
                </button>

                <a
                  href={`sms:?body=${encodeURIComponent(`${data.drugName} | Somalimed\n${pageUrl}`)}`}
                  className="hover-lift"
                  style={{
                    display:"flex", alignItems:"center", justifyContent:"center", gap:"8px",
                    padding:"12px", borderRadius:"12px",
                    border:"1.5px solid var(--border)", background:"var(--surface)", color:"var(--text)",
                    fontWeight:700, fontSize:"14px", textDecoration:"none",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  {qrText.sms}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── BØNNETIDS-MODAL (Suhoor/Iftar-tilpasset påmindelse) ── */}
      {prayerModalOpen && (
        <PrayerReminderModal
          language={language}
          isRtl={isRtl}
          onClose={() => setPrayerModalOpen(false)}
          onConfirm={(times) => {
            downloadReminderICS(data.drugName || medicine.slug, language, times);
            setReminded(true);
            setPrayerModalOpen(false);
          }}
        />
      )}
      {reminderModalOpen && (
        <ReminderTimeModal
          language={language}
          isRtl={isRtl}
          medicineName={data.drugName || medicine.slug}
          onClose={() => setReminderModalOpen(false)}
          onConfirm={(times) => {
            downloadReminderICS(data.drugName || medicine.slug, language, times);
            setReminded(true);
            setReminderModalOpen(false);
          }}
        />
      )}

      {modalTab === "mylist" && <MyListModal language={language} onClose={() => changeModalTab(null)} />}
      {modalTab === "findPharmacy" && <PharmacyFinderModal language={language} onClose={() => changeModalTab(null)} />}
      {(modalTab === "me" || modalTab === "site") && <AboutModal tab={modalTab} language={language} onClose={() => changeModalTab(null)} />}
      {modalTab === "faq" && <FAQModal language={language} onClose={() => changeModalTab(null)} />}
      {modalTab === "contact" && <ContactModal language={language} onClose={() => changeModalTab(null)} />}
      {modalTab === "counterCards" && (
        <CounterCardsModal
          language={language}
          onClose={() => changeModalTab(null)}
          medicineSlug={medicine.slug}
          medicineName={data.drugName}
        />
      )}
      {severityCheckOpen && (
        <SeverityCheckModal
          language={language}
          onClose={() => setSeverityCheckOpen(false)}
          scopeSlug={medicine.slug}
          scopeName={data.drugName}
        />
      )}

      {/* ── HERO BANNER ── */}
      <div className="sm-drug-hero" style={{ background: "var(--heroBg)" }}>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
          <Link
            className="no-print mb-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white/90 transition hover:bg-white/25"
            href={{ pathname: "/", query: { lang: language } }}
          >
            <BackIcon isRtl={isRtl} />
            {data.backLabel}
          </Link>

          <div className="flex items-start gap-4">
            <div
              className="hidden shrink-0 items-center justify-center rounded-2xl border p-3 sm:flex"
              style={{ background: "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.25)", width: 64, height: 64 }}
            >
              <div
                className="h-10 w-10 [&>svg]:h-10 [&>svg]:w-10 [&>svg]:text-white [&>svg_path]:stroke-white [&>svg_circle]:stroke-white"
                dangerouslySetInnerHTML={{ __html: medicine.iconSvg }}
              />
            </div>

            <div>
              <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold text-white/90">
                {chromeText.medicinePill}
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl" style={{ lineHeight: 1.1 }}>
                {data.drugName}
              </h1>
              <p className="mt-1.5 text-base font-medium text-white/95">{data.drugForm}</p>
              <p className="mt-3 max-w-xl text-base leading-7 text-white/95">{data.hdrSubtitle}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold text-white">{data.badgeText}</span>
                <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold text-white">{chromeText.heroFormatValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8">
        <nav className="sm-contents no-print" aria-label={data.drugName}>
          {medicine.sections.map(section=>(
            <a key={section.listKey} href={"#med-"+section.listKey}>{data[section.titleKey]}</a>
          ))}
          <a href="#med-sources">{data.sourcesTitle}</a>
        </nav>
        {/* ── SHARE + PRINT ── */}
        <div className="no-print" style={{
          display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px",
          justifyContent: isRtl ? "flex-end" : "flex-start",
          direction: isRtl ? "rtl" : "ltr",
        }}>
          <a
            href={"https://wa.me/?text=" + encodeURIComponent((data.drugName || medicine.slug) + " | Somalimed\nhttps://www.somalimed.dk/" + medicine.slug + "?lang=" + language)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: "#167f3d", color: "#fff",
              fontWeight: 700, fontSize: "13px", textDecoration: "none",
              border: "none", cursor: "pointer",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.886a.75.75 0 0 0 .918.919l6.086-1.453A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.116-1.41l-.367-.217-3.793.906.924-3.7-.239-.381A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            {(SHARE_LABELS[language] ?? SHARE_LABELS.so).whatsapp}
          </a>
          <button
            onClick={() => window.print()}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: "var(--surface)", color: "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: "1.5px solid var(--border)", cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
            {(SHARE_LABELS[language] ?? SHARE_LABELS.so).print}
          </button>
          <button
            onClick={saveMedicinePagePdf}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: "var(--surface)", color: "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: "1.5px solid var(--border)", cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            {(SHARE_LABELS[language] ?? SHARE_LABELS.so).pdf}
          </button>
          <button
            onClick={openQr}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: "var(--surface)", color: "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: "1.5px solid var(--border)", cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              <line x1="14" y1="14" x2="14" y2="17"/><line x1="14" y1="20" x2="14" y2="21"/><line x1="17" y1="14" x2="21" y2="14"/><line x1="17" y1="17" x2="21" y2="17"/><line x1="17" y1="20" x2="21" y2="20"/><line x1="20" y1="17" x2="20" y2="21"/>
            </svg>
            {(SHARE_LABELS[language] ?? SHARE_LABELS.so).qr}
          </button>
          <button
            onClick={() => toggleMyList(medicine.slug)}
            aria-pressed={inMyList}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: inMyList ? "#0D9488" : "var(--surface)",
              color: inMyList ? "#fff" : "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: inMyList ? "1.5px solid #0D9488" : "1.5px solid var(--border)",
              cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {inMyList ? <path d="M20 6 9 17l-5-5" /> : <><path d="M9 6h11" /><path d="M9 12h11" /><path d="M9 18h11" /><path d="M4.5 6h.01" /><path d="M4.5 12h.01" /><path d="M4.5 18h.01" /></>}
            </svg>
            {inMyList ? shareText.onList : shareText.addToList}
          </button>
          <button
            onClick={() => setReminderModalOpen(true)}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: reminded ? "#0D9488" : "var(--surface)",
              color: reminded ? "#fff" : "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: reminded ? "1.5px solid #0D9488" : "1.5px solid var(--border)",
              cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {reminded ? shareText.reminded : shareText.remind}
          </button>
          {/* Insulin under faste kræver en plan fra lægen, ikke en færdig påmindelse. */}
          {hasFoodTiming && medicine.slug !== "insulin" && (
            <button
              onClick={() => setPrayerModalOpen(true)}
              className="hover-lift"
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                padding: "7px 14px", borderRadius: "8px",
                background: "var(--surface)", color: "var(--text)",
                fontWeight: 600, fontSize: "13px",
                border: "1.5px solid var(--border)",
                cursor: "pointer",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              {shareText.alignPrayer}
            </button>
          )}
          <button
            onClick={() => changeModalTab("counterCards")}
            className="hover-lift"
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "7px 14px", borderRadius: "8px",
              background: "var(--surface)", color: "var(--text)",
              fontWeight: 600, fontSize: "13px",
              border: "1.5px solid var(--border)",
              cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            {shareText.counterCards}
          </button>
        </div>

        {/* ── SOMALI LYDFIL ── */}
        {medicine.audio.so && language === "so" ? (
          <div className="mb-6">
            {!showSomaliAudio ? (
              <AudioButton label={data.audioLabel || "Dhageyso codkan"} onClick={() => setShowSomaliAudio(true)} />
            ) : (
              <div className="reveal-on-scroll rounded-2xl border bg-white p-4" style={{ borderColor: "var(--border)" }}>
                <audio className="w-full" controls preload="none" ref={somaliAudioRef} src={`/${medicine.audio.so}?v=${AUDIO_VERSION}`} />
                <PlaybackSpeedControl audioRef={somaliAudioRef} language={language} accentColor={getAccentColor(medicine.slug)} />
              </div>
            )}
          </div>
        ) : null}

        {/* ── ARABISK LYDFIL ── */}
        {medicine.audio.ar && language === "ar" ? (
          <div className="mb-6">
            {!showArabicAudio ? (
              <AudioButton label={arabicAudioLabel} tone="secondary" onClick={() => setShowArabicAudio(true)} />
            ) : (
              <div className="reveal-on-scroll rounded-2xl border bg-white p-4" style={{ borderColor: "var(--border)" }}>
                <audio className="w-full" controls preload="none" ref={arabicAudioRef} src={`/${medicine.audio.ar}?v=${AUDIO_VERSION}`} />
                <PlaybackSpeedControl audioRef={arabicAudioRef} language={language} accentColor={getAccentColor(medicine.slug)} />
              </div>
            )}
          </div>
        ) : null}

        {/* ── OVERBLIK + IBRAHIM ── */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr]">
          <section
            className="reveal-on-scroll rounded-2xl border px-6 py-5 text-[15px] leading-7"
            style={{ background: "var(--soft)", borderColor: "var(--softBorder)", color: "var(--text)" }}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
              {overviewLabel[language] || overviewLabel.so}
            </p>
            {data.introBox}
          </section>

          <section
            className="reveal-on-scroll rounded-2xl border px-6 py-5"
            style={{ background: "#FFFBF0", borderColor: "#E8C96A" }}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "#92671B" }}>
              {data.ibrahimTitle}
            </p>
            <p className="text-[15px] leading-7" style={{ color: "#5C3D0A" }}>
              {data.ibrahimText}
            </p>
          </section>
        </div>

        {/* ── INHALATIONSTEKNIK (kun Ventoline + Symbicort) ── */}
        {(medicine.slug === "ventoline" || medicine.slug === "symbicort") && (
          <InhalerGuide slug={medicine.slug} language={language} />
        )}

        {/* ── SEKTIONSKORT (Brug, Dosis, Bivirkninger osv.) ── */}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {medicine.sections.map((section) => {
            const list = data[section.listKey] || [];
            const iconSvg = sectionIcons[section.variant];
            const iconColor = SECTION_ICON_COLORS[section.variant] || { bg: "#f1f5f9", color: "#334155", border: "#475569" };

            return (
              <section
                className={`reveal-on-scroll rounded-2xl border border-transparent px-6 py-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${sectionStyles[section.variant] || "bg-slate-50"}`}
                key={section.listKey} id={"med-"+section.listKey} tabIndex={-1}
              >
                <div className="mb-5 flex items-center gap-4">
                  <span
                    className="inline-flex shrink-0 items-center justify-center rounded-full"
                    style={{ width: 52, height: 52, background: iconColor.bg, border: `2px solid ${iconColor.border}` }}
                  >
                    {iconSvg ? (
                      <span
                        style={{ color: iconColor.color, display: "flex", alignItems: "center", justifyContent: "center" }}
                        dangerouslySetInnerHTML={{
                          __html: iconSvg
                            .replace('width="18"', 'width="24"')
                            .replace('height="18"', 'height="24"')
                            .replace('stroke-width="2"', 'stroke-width="2.2"'),
                        }}
                      />
                    ) : (
                      <span style={{ color: iconColor.color, fontSize: 20, fontWeight: 900 }}>{section.icon || "•"}</span>
                    )}
                  </span>
                  <h2 className="text-lg font-bold leading-tight" style={{ color: "var(--text)" }}>
                    {data[section.titleKey]}
                  </h2>
                </div>

                {section.variant === "dose" && medicine.dosagePictogram?.[language] && (
                  <DosagePictogram chips={medicine.dosagePictogram[language]} isRtl={isRtl} />
                )}

                <ul className="space-y-3 pl-1 text-base leading-7" style={{ color: "var(--text)" }}>
                  {list.map((item, index) => (
                    <li key={`${section.listKey}-${index}`} className="flex items-start gap-3">
                      <span
                        className="mt-[10px] shrink-0 rounded-full"
                        style={{ width: 9, height: 9, background: iconColor.border, flexShrink: 0 }}
                      />
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* ── ALVORLIGHEDS-TJEK — egen tydelig plads lige efter bivirknings-/
             advarselskortene, i stedet for klemt ind blandt del/print/PDF-
             knapperne, hvor den stod skævt alene på sin egen linje. ── */}
        <button
          type="button"
          onClick={() => setSeverityCheckOpen(true)}
          className="reveal-on-scroll hover-lift mt-4 flex w-full items-center gap-4 rounded-2xl border px-6 py-5 text-left transition duration-300 hover:shadow-md"
          style={{ background: "#fef2f2", borderColor: "#fecaca" }}
          dir={isRtl ? "rtl" : "ltr"}
        >
          <LevelBadge level="red" size={44} />
          <span className="flex-1">
            <span className="block text-lg font-bold" style={{ color: "#991b1b" }}>{shareText.checkSeverity}</span>
            <span className="mt-1 block text-sm leading-6" style={{ color: "#b91c1c" }}>{shareText.checkSeverityDesc}</span>
          </span>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-bold"
            style={{ background: "#fecaca", color: "#991b1b" }}
          >
            {isRtl ? "←" : "→"}
          </span>
        </button>

        {/* ── KILDER ── */}
        <section
          id="med-sources" tabIndex={-1} className="reveal-on-scroll mt-6 rounded-2xl border bg-white px-6 py-5"
          style={{ borderColor: "var(--border)", borderLeft: "4px solid var(--sourceBorderAccent)" }}
        >
          <h2 className="mb-1.5 text-base font-bold" style={{ color: "var(--text)" }}>
            {data.sourcesTitle}
          </h2>
          <p className="mb-4 text-sm leading-6" style={{ color: "var(--text-muted)" }}>
            {data.sourcesText}
          </p>
          <ul className="space-y-2.5 pl-5 text-sm">
            {(data.sourcesList || []).map((item, i) => (
              <li key={`${item.href}-${i}`}>
                <a
                  className="font-semibold hover:underline"
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  style={{ color: "var(--link)" }}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ── FOOTER-NOTE ── */}
        <footer
          className="mt-8 border-t px-2 pt-6 text-center text-sm leading-6"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          {data.footerNote}

          {/* Emergency numbers */}
          <div style={{
            marginTop: "20px", padding: "14px 18px", borderRadius: "10px",
            background: "#fff5f5", border: "1.5px solid #fca5a5",
            display: "flex", alignItems: "flex-start", gap: "10px",
            textAlign: language === "ar" ? "right" : "left",
            direction: language === "ar" ? "rtl" : "ltr",
          }}>
            <AlertTriangle size={20} color="#b91c1c" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <p style={{ margin: "0 0 6px", fontWeight: 700, fontSize: "13px", color: "#991b1b" }}>
                {(EMERGENCY[language] ?? EMERGENCY.so).label}
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "#7f1d1d", lineHeight: 1.7 }}>
                {(EMERGENCY[language] ?? EMERGENCY.so).poison}:{" "}
                <a href="tel:82121212" style={{ fontWeight: 700, color: "#dc2626", textDecoration: "none" }}>82 12 12 12</a>
                <br />
                {(EMERGENCY[language] ?? EMERGENCY.so).emergency}:{" "}
                <a href="tel:112" style={{ fontWeight: 700, color: "#dc2626", textDecoration: "none" }}>112</a>
              </p>
            </div>
          </div>

          {/* Quality-assurance note */}
          <div style={{ marginTop: "10px", display: "flex", justifyContent: "center" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "9px 16px", borderRadius: "12px", maxWidth: "440px",
              background: "#f8fafc", border: "1px solid #e2e8f0",
              color: "#64748b", fontSize: "12px", lineHeight: 1.6,
              textAlign: language === "ar" ? "right" : "left",
              direction: language === "ar" ? "rtl" : "ltr",
            }}>
              <ShieldCheckIcon size={15} color="#94a3b8" />
              <span>{QUALITY_NOTE[language] ?? QUALITY_NOTE.so}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

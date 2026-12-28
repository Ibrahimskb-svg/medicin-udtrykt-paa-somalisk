"use client";
import { useEffect, useMemo, useState } from "react";
import { DANISH_CITIES, RAMADAN_DAYS, addDays, danishToday, getFastingDays, ramadanStart } from "../lib/prayer-times";

const LABELS = {
  da: {
    title: "Bønnetider",
    subtitle: "Vælg din by for at tilpasse påmindelsen til Suhoor og Iftar",
    whenTitle: "Hvornår skal du tage din medicin?",
    onlySuhoor: "Kun ved suhoor",
    onlyIftar: "Kun ved iftar",
    both: "Ved både suhoor og iftar",
    whenNote: "Vælg det, du har aftalt med lægen eller apoteket. Skift ikke selv tidspunkt.",
    insulinNote: "Bruger du insulin, så tal altid med lægen eller diabetesteamet, før du faster.",
    startLabel: "Første dag, du faster",
    startNote: "Datoen er beregnet. Ramadan kan begynde en dag før eller efter. Ret datoen, hvis din moské siger noget andet.",
    firstDay: "Første dag",
    lastDay: "Sidste dag",
    period: "Periode",
    planNote: "Påmindelsen følger de rigtige tider hver dag. Ved suhoor kommer den 30 minutter før Fajr, så du kan nå at tage medicinen, før fasten begynder.",
    cityLabel: "By",
    suhoorLabel: "Suhoor (før Fajr)",
    suhoorDesc: "Sidste tidspunkt for morgenmad før fasten begynder",
    iftarLabel: "Iftar (Maghrib)",
    iftarDesc: "Tidspunkt for at bryde fasten",
    confirm: "Brug disse tidspunkter",
    cancel: "Annuller",
    disclaimer:
      "Beregnet ud fra solens position for den valgte by (Muslim World League-metoden) — ikke en specifik moskés officielle skema.",
    close: "Luk",
  },
  en: {
    title: "Prayer times",
    subtitle: "Choose your city to align the reminder with Suhoor and Iftar",
    whenTitle: "When should you take your medicine?",
    onlySuhoor: "Only at suhoor",
    onlyIftar: "Only at iftar",
    both: "At both suhoor and iftar",
    whenNote: "Choose what you have agreed with your doctor or pharmacy. Do not change the time yourself.",
    insulinNote: "If you use insulin, always talk to your doctor or diabetes team before you fast.",
    startLabel: "First day you fast",
    startNote: "This date is calculated. Ramadan may begin a day earlier or later. Change the date if your mosque says otherwise.",
    firstDay: "First day",
    lastDay: "Last day",
    period: "Period",
    planNote: "The reminder follows the correct times each day. At suhoor it comes 30 minutes before Fajr, so you have time to take your medicine before the fast begins.",
    cityLabel: "City",
    suhoorLabel: "Suhoor (before Fajr)",
    suhoorDesc: "Last time to eat before the fast begins",
    iftarLabel: "Iftar (Maghrib)",
    iftarDesc: "Time to break the fast",
    confirm: "Use these times",
    cancel: "Cancel",
    disclaimer:
      "Calculated from the sun's position for the chosen city (Muslim World League method) — not a specific mosque's official schedule.",
    close: "Close",
  },
  so: {
    title: "Waqtiyada salaadda",
    subtitle: "Dooro magaaladaada si aad ugu habayso xasuusinta Sahuur iyo Iftar",
    whenTitle: "Goorma ayaad daawadaada qaadanaysaa?",
    onlySuhoor: "Sahuur oo keliya",
    onlyIftar: "Iftar oo keliya",
    both: "Sahuur iyo iftar labadaba",
    whenNote: "Dooro waqtiga aad kula heshiisay dhakhtarka ama farmashiyaha. Ha beddelin waqtiga adigoon la tashan.",
    insulinNote: "Haddii aad isticmaasho insulin, had iyo jeer la hadal dhakhtarka ama kooxda sonkorowga ka hor intaadan soomin.",
    startLabel: "Maalinta ugu horreysa ee aad soomayso",
    startNote: "Taariikhdan waa la xisaabiyay. Bisha Ramadaan waxay bilaaban kartaa maalin ka hor ama maalin ka dib. Beddel taariikhda haddii masaajidkaagu taariikh kale sheego.",
    firstDay: "Maalinta ugu horreysa",
    lastDay: "Maalinta ugu dambeysa",
    period: "Muddada",
    planNote: "Xasuusintu waxay raacaysaa waqtiyada saxda ah maalin kasta. Xilliga sahuurta waxay imanaysaa 30 daqiiqo ka hor Subax, si aad daawada u qaadato ka hor inta soonku bilaabmin.",
    cityLabel: "Magaalada",
    suhoorLabel: "Sahuur (ka hor Subax)",
    suhoorDesc: "Waqtiga ugu dambeeya ee wax lagu cuni karo ka hor inta soonku bilaabmin",
    iftarLabel: "Iftar (Maghrib)",
    iftarDesc: "Waqtiga soonka lagu furo",
    confirm: "Isticmaal waqtiyadan",
    cancel: "Jooji",
    disclaimer:
      "Waxaa lagu xisaabiyay meesha qorraxdu ka muuqato ee magaalada la doortay (habka Muslim World League) — mana aha jadwalka rasmiga ah ee masaajid gaar ah.",
    close: "Xir",
  },
  ar: {
    title: "أوقات الصلاة",
    subtitle: "اختر مدينتك لمواءمة التذكير مع السحور والإفطار",
    whenTitle: "متى يجب أن تتناول دواءك؟",
    onlySuhoor: "عند السحور فقط",
    onlyIftar: "عند الإفطار فقط",
    both: "عند السحور والإفطار معًا",
    whenNote: "اختر ما اتفقت عليه مع الطبيب أو الصيدلي. لا تغيّر الوقت من تلقاء نفسك.",
    insulinNote: "إذا كنت تستخدم الإنسولين، فتحدث دائمًا مع الطبيب أو فريق السكري قبل الصيام.",
    startLabel: "أول يوم تصومه",
    startNote: "هذا التاريخ محسوب. قد يبدأ رمضان قبله بيوم أو بعده بيوم. غيّر التاريخ إذا أعلن مسجدك تاريخًا آخر.",
    firstDay: "اليوم الأول",
    lastDay: "اليوم الأخير",
    period: "المدة",
    planNote: "يتبع التذكير الأوقات الصحيحة لكل يوم. وعند السحور يأتي قبل الفجر بـ 30 دقيقة، لتتمكن من تناول دوائك قبل بدء الصيام.",
    cityLabel: "المدينة",
    suhoorLabel: "السحور (قبل الفجر)",
    suhoorDesc: "آخر وقت للأكل قبل بدء الصيام",
    iftarLabel: "الإفطار (المغرب)",
    iftarDesc: "وقت كسر الصيام",
    confirm: "استخدم هذه الأوقات",
    cancel: "إلغاء",
    disclaimer:
      "محسوبة بناءً على موضع الشمس للمدينة المختارة (طريقة رابطة العالم الإسلامي) — وليست الجدول الرسمي لمسجد معين.",
    close: "إغلاق",
  },
};

const LAST_CITY_KEY = "somalimed-prayer-city";

function DayTimes({ t, first, last, color }) {
  return (
    <span style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", color, marginTop: "10px" }}>
      {[[t.firstDay, first], [t.lastDay, last]].map(([label, time]) => (
        <span key={label} style={{ display: "block", fontSize: "12px", fontWeight: 600, lineHeight: 1.35 }}>
          {label}
          <b style={{ display: "block", fontSize: "20px", fontWeight: 800, lineHeight: 1.2 }}>{time}</b>
        </span>
      ))}
    </span>
  );
}

export function PrayerReminderModal({ language, isRtl, onClose, onConfirm }) {
  const t = LABELS[language] || LABELS.so;
  const [cityId, setCityId] = useState(DANISH_CITIES[0].id);
  // Intet er valgt på forhånd: nogle tager medicinen 1 gang i døgnet, andre 2.
  const [when, setWhen] = useState(null);

  useEffect(() => {
    try {
      const stored = typeof window !== "undefined" ? window.localStorage.getItem(LAST_CITY_KEY) : null;
      if (stored && DANISH_CITIES.some((c) => c.id === stored)) setCityId(stored);
    } catch (e) {}
  }, []);

  const city = useMemo(() => DANISH_CITIES.find((c) => c.id === cityId) || DANISH_CITIES[0], [cityId]);
  const [today] = useState(danishToday);
  const [ramadan] = useState(() => ramadanStart(today));
  const [startDate, setStartDate] = useState(() => (ramadan && ramadan > today ? ramadan : today));
  const validDate = Boolean(startDate) && startDate >= today;
  const start = validDate ? startDate : today;
  const ready = Boolean(when) && validDate;
  const days = useMemo(() => {
    // Er Ramadan allerede i gang, dækker påmindelsen kun de dage, der er tilbage.
    const lastDay = ramadan ? addDays(ramadan, RAMADAN_DAYS - 1) : null;
    const underway = ramadan && ramadan < start && start <= lastDay && ramadan <= today;
    const left = underway ? Math.round((Date.parse(lastDay) - Date.parse(start)) / 86400000) + 1 : RAMADAN_DAYS;
    return getFastingDays(start, left, city);
  }, [city, ramadan, start, today]);
  const first = days[0];
  const last = days[days.length - 1];
  const shortDate = (iso) => iso.split("-").reverse().join(".");

  function handleConfirm() {
    if (!ready) return;
    try { window.localStorage.setItem(LAST_CITY_KEY, cityId); } catch (e) {}
    const now = new Date();
    onConfirm(
      days
        .flatMap((day) => [
          ...(when !== "iftar" ? [{ at: day.suhoorReminder, period: "suhoor" }] : []),
          ...(when !== "suhoor" ? [{ at: day.iftarReminder, period: "iftar" }] : []),
        ])
        .filter((entry) => entry.at > now),
    );
  }

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "flex-end", justifyContent: "center", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      className="sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#f8fafc", borderRadius: "28px 28px 0 0", width: "100%", maxWidth: "440px", maxHeight: "92dvh", overflowY: "auto", direction: isRtl ? "rtl" : "ltr" }}
        className="sm:rounded-[28px] shadow-2xl"
      >
        <div style={{ background: "linear-gradient(135deg,#166534,#16a34a)", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "white", fontWeight: 800, fontSize: "18px" }}>{t.title}</span>
          <button onClick={onClose} aria-label={t.close} className="hover-lift" style={{ color: "white", background: "rgba(255,255,255,0.2)", border: "none", width: 36, height: 36, borderRadius: "50%", cursor: "pointer", fontWeight: "bold", flexShrink: 0 }}>✕</button>
        </div>

        <div style={{ padding: "24px" }}>
          <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6, margin: "0 0 18px" }}>{t.subtitle}</p>

          <label className="block" style={{ marginBottom: "18px" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b", marginBottom: "6px" }}>{t.cityLabel}</span>
            <select
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              style={{ width: "100%", padding: "12px 14px", borderRadius: "12px", border: "1.5px solid #e2e8f0", background: "#fff", fontSize: "15px", fontWeight: 600, color: "#0f172a" }}
            >
              {DANISH_CITIES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>

          <label className="block" style={{ marginBottom: "18px" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: isRtl ? 0 : "0.05em", color: "#64748b", marginBottom: "6px" }}>{t.startLabel}</span>
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => setStartDate(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box", minHeight: "48px", padding: "12px 14px", borderRadius: "12px", border: "1.5px solid #e2e8f0", background: "#fff", fontSize: "16px", fontWeight: 600, color: "#0f172a" }}
            />
            <span style={{ display: "block", fontSize: "13px", color: "#475569", lineHeight: 1.6, marginTop: "6px" }}>{t.startNote}</span>
          </label>

          <p style={{ fontSize: "14px", color: "#0f172a", fontWeight: 700, margin: "0 0 8px" }}>
            {t.period}: <bdi dir="ltr">{shortDate(first.date)} – {shortDate(last.date)}</bdi>
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "18px" }}>
            <div style={{ padding: "14px 16px", borderRadius: "14px", background: "#f0fdf4", border: "1.5px solid #bbf7d0" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#166534" }}>{t.suhoorLabel}</p>
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#4d7c0f" }}>{t.suhoorDesc}</p>
              </div>
              <DayTimes t={t} first={first.fajr} last={last.fajr} color="#166534" />
            </div>
            <div style={{ padding: "14px 16px", borderRadius: "14px", background: "#fff7ed", border: "1.5px solid #fed7aa" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#9a3412" }}>{t.iftarLabel}</p>
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#c2410c" }}>{t.iftarDesc}</p>
              </div>
              <DayTimes t={t} first={first.maghrib} last={last.maghrib} color="#9a3412" />
            </div>
          </div>

          <p style={{ fontSize: "14px", color: "#334155", lineHeight: 1.6, margin: "0 0 18px" }}>{t.planNote}</p>

          <fieldset style={{ border: "none", padding: 0, margin: "0 0 14px" }}>
            <legend style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a", padding: 0, marginBottom: "8px" }}>{t.whenTitle}</legend>
            {[["suhoor", t.onlySuhoor], ["iftar", t.onlyIftar], ["both", t.both]].map(([value, label]) => (
              <label key={value} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "48px", padding: "8px 14px", marginBottom: "8px", borderRadius: "12px", border: when === value ? "2px solid #15803d" : "1.5px solid #cbd5e1", background: when === value ? "#f0fdf4" : "#fff", fontSize: "15px", fontWeight: 700, color: "#0f172a", cursor: "pointer" }}>
                <input type="radio" name="sm-prayer-when" value={value} checked={when === value} onChange={() => setWhen(value)} style={{ width: 20, height: 20, accentColor: "#15803d", flexShrink: 0 }} />
                {label}
              </label>
            ))}
          </fieldset>
          <p style={{ fontSize: "14px", color: "#334155", lineHeight: 1.6, margin: "0 0 8px" }}>{t.whenNote}</p>
          <p style={{ fontSize: "14px", color: "#7f1d1d", fontWeight: 600, lineHeight: 1.6, margin: "0 0 14px" }}>{t.insulinNote}</p>

          <p style={{ fontSize: "11px", color: "#5B6B80", lineHeight: 1.6, margin: "0 0 20px" }}>{t.disclaimer}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <button
              onClick={handleConfirm}
              disabled={!ready}
              className="hover-lift"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "13px", borderRadius: "12px", border: "none", background: ready ? "#15803d" : "#cbd5e1", color: ready ? "#fff" : "#475569", fontWeight: 700, fontSize: "14px", cursor: ready ? "pointer" : "not-allowed" }}
            >
              {t.confirm}
            </button>
            <button
              onClick={onClose}
              className="hover-lift"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "12px", borderRadius: "12px", border: "1.5px solid var(--border)", background: "var(--surface)", color: "var(--text)", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}
            >
              {t.cancel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

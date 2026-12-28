"use client";
import { useState } from "react";
import { ModalShell, LANG_THEME } from "./modal-shell";

const TEXTS = {
  da: {
    title: "Påmind mig",
    question: "Hvornår tager du din medicin?",
    help: "Skriv det tidspunkt, du har fået af lægen eller apoteket. Du kan også se på æsken.",
    asNeeded: "Tager du kun medicinen ved behov, så brug ikke påmindelsen.",
    time: "Tidspunkt",
    add: "Tilføj et tidspunkt mere",
    remove: "Fjern",
    save: "Hent påmindelse",
    close: "Luk",
  },
  en: {
    title: "Remind me",
    question: "When do you take your medicine?",
    help: "Enter the time your doctor or pharmacy gave you. You can also check the label on the box.",
    asNeeded: "If you only take the medicine when needed, do not use the reminder.",
    time: "Time",
    add: "Add another time",
    remove: "Remove",
    save: "Download reminder",
    close: "Close",
  },
  so: {
    title: "I xasuusi",
    question: "Goorma ayaad daawadaada qaadataa?",
    help: "Geli waqtiga dhakhtarka ama farmashiyuhu kuu sheegay. Waxaad sidoo kale eegi kartaa baakadka daawada.",
    asNeeded: "Haddii aad daawada qaadato oo keliya marka aad u baahato, ha isticmaalin xasuusinta.",
    time: "Waqtiga",
    add: "Ku dar waqti kale",
    remove: "Ka saar",
    save: "Soo deji xasuusinta",
    close: "Xir",
  },
  ar: {
    title: "ذكّرني",
    question: "متى تتناول دواءك؟",
    help: "أدخل الوقت الذي حدده لك الطبيب أو الصيدلي. يمكنك أيضًا الاطلاع على علبة الدواء.",
    asNeeded: "إذا كنت تتناول الدواء عند الحاجة فقط، فلا تستخدم التذكير.",
    time: "الوقت",
    add: "أضف وقتًا آخر",
    remove: "إزالة",
    save: "تنزيل التذكير",
    close: "إغلاق",
  },
};

const MAX_TIMES = 6;

// Intet tidspunkt er valgt på forhånd: siden må ikke gætte, hvornår eller hvor
// tit medicinen skal tages.
export function ReminderTimeModal({ language, isRtl, medicineName, onClose, onConfirm }) {
  const t = TEXTS[language] ?? TEXTS.so;
  const theme = LANG_THEME[language] ?? LANG_THEME.so;
  const [times, setTimes] = useState([""]);
  const chosen = [...new Set(times.filter(Boolean))].sort();

  function handleSave() {
    onConfirm(chosen.map((v) => {
      const [hour, minute] = v.split(":").map(Number);
      return { hour, minute, period: null };
    }));
  }

  const button = { minHeight: "48px", borderRadius: "12px", fontWeight: 700, fontSize: "15px", cursor: "pointer", padding: "10px 16px" };
  return (
    <ModalShell title={t.title} onClose={onClose} isRtl={isRtl} closeLabel={t.close}>
      <p style={{ fontSize: "14px", fontWeight: 700, color: theme.primary, margin: "0 0 4px" }}>{medicineName}</p>
      <p style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a", margin: "0 0 8px" }}>{t.question}</p>
      <p style={{ fontSize: "15px", color: "#475569", lineHeight: 1.6, margin: "0 0 16px" }}>{t.help}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {times.map((value, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <input
              type="time"
              value={value}
              aria-label={`${t.time} ${i + 1}`}
              onChange={(e) => setTimes(times.map((x, j) => (j === i ? e.target.value : x)))}
              style={{ flex: 1, minWidth: 0, minHeight: "48px", padding: "10px 14px", borderRadius: "12px", border: "1.5px solid #cbd5e1", background: "#fff", fontSize: "18px", fontWeight: 700, color: "#0f172a" }}
            />
            {times.length > 1 && (
              <button type="button" onClick={() => setTimes(times.filter((_, j) => j !== i))} style={{ ...button, border: "1.5px solid #cbd5e1", background: "#fff", color: "#334155" }}>{t.remove}</button>
            )}
          </div>
        ))}
      </div>
      {times.length < MAX_TIMES && (
        <button type="button" onClick={() => setTimes([...times, ""])} style={{ ...button, width: "100%", marginTop: "10px", border: `1.5px dashed ${theme.primary}`, background: "transparent", color: theme.primary }}>+ {t.add}</button>
      )}
      <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.6, margin: "16px 0" }}>{t.asNeeded}</p>
      <button
        type="button"
        onClick={handleSave}
        disabled={chosen.length === 0}
        style={{ ...button, width: "100%", border: "none", background: chosen.length ? theme.primary : "#cbd5e1", color: chosen.length ? "#fff" : "#475569", cursor: chosen.length ? "pointer" : "not-allowed" }}
      >
        {t.save}
      </button>
    </ModalShell>
  );
}

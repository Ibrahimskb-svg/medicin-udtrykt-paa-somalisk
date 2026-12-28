// Delt mellem medicine-page.jsx (medicin-specifik påmindelse) og site-index.jsx
// (generel Suhoor/Iftar-påmindelse fra forsidens hero) — samme .ics-generator,
// oprindeligt kun i medicine-page.jsx, udtrukket hertil for at undgå to kopier.
const PRAYER_PERIOD_LABEL = {
  suhoor: { da: "Sahur", en: "Suhoor", so: "Sahuur", ar: "السحور" },
  iftar: { da: "Iftar", en: "Iftar", so: "Iftar", ar: "الإفطار" },
};

const escapeText = (s) => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");

// Kalenderfiler må højst have 75 bytes pr. linje; resten fortsætter på en ny linje med mellemrum.
function foldLine(line) {
  const encoder = new TextEncoder();
  let out = "";
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (bytes + size > 74) {
      out += "\r\n ";
      bytes = 1;
    }
    out += char;
    bytes += size;
  }
  return out;
}

// times er enten [{hour, minute, period: null}] — en fast tid, der gentages hver dag — eller
// [{at: Date, period: "suhoor"|"iftar"}] med én post pr. dag, fordi tiderne flytter sig.
// Tidspunktet vælges altid af brugeren.
// Der er intet standardtidspunkt, så siden aldrig gætter på dosis eller tid.
// medicineName må være tom (den generelle påmindelse på forsiden).
export function downloadReminderICS(medicineName, language, times) {
  if (!times?.length) return;
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const todayStr = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const stampStr =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const summaryByLang = {
    da: `Tag din medicin: ${medicineName}`,
    en: `Take your medicine: ${medicineName}`,
    so: `Qaado daawadaada: ${medicineName}`,
    ar: `تناول دواءك: ${medicineName}`,
  };
  const descByLang = {
    da: "Daglig påmindelse fra Somalimed.dk. Du kan ændre klokkeslættet i din kalender-app.",
    en: "Daily reminder from Somalimed.dk. You can change the time in your calendar app.",
    so: "Xasuusin maalinle ah oo ka timid Somalimed.dk. Waxaad ka bedeli kartaa saacadda app-kaaga jadwalka.",
    ar: "تذكير يومي من Somalimed.dk. يمكنك تغيير الوقت في تطبيق التقويم الخاص بك.",
  };
  const baseSummary = (summaryByLang[language] || summaryByLang.da).replace(/: $/, "");
  const description = descByLang[language] || descByLang.da;

  // Én begivenhed pr. dag med alarm. Tiden står i UTC, så alle kalendere viser den ens.
  const utc = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const datedEvent = (entry, i) => {
    const summary = escapeText(`${PRAYER_PERIOD_LABEL[entry.period][language] || PRAYER_PERIOD_LABEL[entry.period].da}: ${baseSummary}`);
    return [
      "BEGIN:VEVENT",
      `UID:somalimed-${Date.now()}-${i}@somalimed.dk`,
      `DTSTAMP:${stampStr}`,
      `DTSTART:${utc(entry.at)}`,
      "DURATION:PT15M",
      `SUMMARY:${summary}`,
      `DESCRIPTION:${escapeText(description)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "TRIGGER:PT0M",
      `DESCRIPTION:${summary}`,
      "END:VALARM",
      "END:VEVENT",
    ].map(foldLine).join("\r\n");
  };

  const events = times.map((entry, i) => {
    if (entry.at) return datedEvent(entry, i);
    const start = `${pad(entry.hour)}${pad(entry.minute)}00`;
    const periodLabel = entry.period ? PRAYER_PERIOD_LABEL[entry.period]?.[language] : null;
    const summary = periodLabel ? `${periodLabel}: ${baseSummary}` : baseSummary;
    return [
      "BEGIN:VEVENT",
      `UID:somalimed-${Date.now()}-${i}@somalimed.dk`,
      `DTSTAMP:${stampStr}`,
      `DTSTART;TZID=Europe/Copenhagen:${todayStr}T${start}`,
      "DURATION:PT15M",
      "RRULE:FREQ=DAILY",
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      "END:VEVENT",
    ].join("\r\n");
  });

  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Somalimed//Medicine Reminder//DA", ...events, "END:VCALENDAR"].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Somalimed-paamindelse${medicineName ? `-${medicineName.replace(/[:/,]/g, "").replace(/\s+/g, "-")}` : ""}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

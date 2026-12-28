export const EMERGENCY_LABELS = {
  da: ["Livsfare", "Kun i Region Hovedstaden", "Ved mistanke om forgiftning"],
  en: ["Life-threatening emergency", "Capital Region only", "Suspected poisoning"],
  so: ["Haddii naftu khatar ku jirto", "Kaliya Region Hovedstaden", "Haddii aad ka shakisan tahay sumow"],
  ar: ["عند وجود خطر على الحياة", "فقط في منطقة العاصمة", "عند الاشتباه بالتسمم"],
};
const NUMBERS = [["112", "112"], ["1813", "1813"], ["82 12 12 12", "+4582121212"]];

export function EmergencyNumbers({ language }) {
  const labels = EMERGENCY_LABELS[language] ?? EMERGENCY_LABELS.so;
  return (
    <div className="sl-tel">
      {NUMBERS.map(([number, tel], i) => (
        <a key={tel} href={`tel:${tel}`}><b><bdi dir="ltr">{number}</bdi></b>{labels[i]}</a>
      ))}
    </div>
  );
}

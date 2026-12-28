// Sidens kendetegn: et vævet, ternet mønster inspireret af somalisk bomuldsstof
// (alindi). Farverne kommer fra sprogets palet i app/look.css, så stoffet
// skifter farve sammen med resten af siden.
const WARP = [[0, 34, "t1"], [44, 8, "t3"], [60, 8, "t3"], [92, 54, "deep"], [160, 14, "t2"], [186, 5, "t3"], [212, 64, "t1"], [290, 6, "t3"], [304, 6, "t3"], [330, 40, "deep"], [384, 10, "t2"]];
const WEFT = [[10, 30, "t1"], [52, 6, "t3"], [66, 6, "t3"], [100, 58, "deep"], [172, 12, "t2"], [204, 52, "t1"], [272, 6, "t3"], [300, 44, "deep"], [356, 10, "t2"], [380, 16, "t1"]];
const fill = (key) => ({ fill: `var(--sl-${key})` });

export function Weave({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="400" style={fill("a")} />
      <g className="sl-warp">{WARP.map(([x, w, k]) => <rect key={x} x={x} width={w} height="400" style={fill(k)} />)}</g>
      <g className="sl-weft" opacity=".62">{WEFT.map(([y, h, k]) => <rect key={y} y={y} height={h} width="400" style={fill(k)} />)}</g>
    </svg>
  );
}

export function WeaveEdge() {
  return (
    <svg className="sl-edge" viewBox="0 0 400 8" preserveAspectRatio="none" aria-hidden="true">
      <rect width="400" height="8" style={fill("a")} />
      {WARP.map(([x, w, k]) => <rect key={x} x={x} width={w} height="8" style={fill(k)} />)}
    </svg>
  );
}

const PATHS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-5-5",
  next: "M9 5l7 7-7 7",
  back: "M15 5l-7 7 7 7",
  alert: "M12 3l9.5 17h-19zM12 10v4M12 17h.01",
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  check: "M20 6 9 17l-5-5",
  pin: "M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12M12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
  book: "M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z",
  chat: "M4 5h16v11H11l-5 4v-4H4z",
  question: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.7M12 16.5h.01",
  moon: "M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  pill: "M8 20a5 5 0 0 1-4-8l8-8a5 5 0 0 1 8 8l-8 8a5 5 0 0 1-4 0M8 8l8 8",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2",
  food: "M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 3c-2 1-3 4-3 7h3zM17 10v11",
  swap: "M4 8h13l-3-3M20 16H7l3 3",
  repeat: "M4 11a5 5 0 0 1 5-5h9l-3-3M20 13a5 5 0 0 1-5 5H6l3 3",
  rise: "M3 17l6-6 4 4 8-8M15 7h6v6",
  syringe: "M18 2l4 4M17 7l3-3M19 9 8.7 19.3a2 2 0 0 1-2.8 0l-1.2-1.2a2 2 0 0 1 0-2.8L15 5zM9 11l4 4M5 19l-3 3M14 4l6 6",
  box: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  download: "M12 4v11M8 11l4 4 4-4M5 20h14",
  print: "M7 9V3h10v6M7 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z",
  play: "M8 5l11 7-11 7z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21a8 8 0 0 1 16 0",
  heart: "M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
};

export function Icon({ name, flip = false, className = "" }) {
  return (
    <svg className={`sl-i ${flip ? "sl-flip" : ""} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name] ?? PATHS.pill} />
    </svg>
  );
}

// Samme logo som før (kors med hjerte), men på hvid flise, så det står klart på alle fire sprogfarver.
export function LogoMark() {
  return (
    <svg className="sl-mark" viewBox="0 0 34 34" aria-hidden="true">
      <rect width="34" height="34" rx="9" fill="#fff" />
      <path d="M13 7h8v6h6v8h-6v6h-8v-6H7v-8h6z" style={fill("a")} />
      <path d="M17 21s-4-2.4-4-5.1a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3C21 18.600 17 21 17 21z" fill="#fff" />
    </svg>
  );
}

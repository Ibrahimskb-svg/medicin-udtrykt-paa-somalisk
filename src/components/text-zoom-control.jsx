"use client";
import { useEffect, useState } from "react";

// Forstørrer/formindsker HELE siden via CSS "zoom", så layout, billeder og
// tekst følges ad. Ligger i topmenuen, så den aldrig dækker for indholdet, og
// husker valget i browseren.
const MIN_ZOOM = 50;
const MAX_ZOOM = 500;
const STEP = 10;
const DEFAULT_ZOOM = 100;
const STORAGE_KEY = "somalimed-zoom-level";

const LABELS = {
  da: { caption: "Forstør / formindsk siden", zoomOut: "Formindsk siden", zoomIn: "Forstør siden", reset: "Nulstil til 100%" },
  en: { caption: "Enlarge / shrink page", zoomOut: "Shrink page", zoomIn: "Enlarge page", reset: "Reset to 100%" },
  so: { caption: "Weynee / Yaree bogga", zoomOut: "Yaree bogga", zoomIn: "Weynee bogga", reset: "Dib ugu celi 100%" },
  ar: { caption: "تكبير / تصغير الصفحة", zoomOut: "تصغير الصفحة", zoomIn: "تكبير الصفحة", reset: "إعادة الضبط إلى 100%" },
};

const clamp = (v) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v));

export default function TextZoomControl({ language }) {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem(STORAGE_KEY));
      if (stored >= MIN_ZOOM && stored <= MAX_ZOOM) setZoom(stored);
    } catch (e) {}
    setLoaded(true);
  }, []);

  // Sættes som CSS-variabel: layout-shell bruger den kun omkring sidens
  // indhold, så topmenuen beholder sin størrelse uanset zoom-niveau.
  useEffect(() => {
    if (!loaded) return;
    document.documentElement.style.setProperty("--page-zoom", `${zoom}%`);
    try { window.localStorage.setItem(STORAGE_KEY, String(zoom)); } catch (e) {}
  }, [zoom, loaded]);

  const t = LABELS[language] ?? LABELS.so;
  return (
    <div className="sl-zoom" role="group" aria-label={t.caption}>
      <button type="button" onClick={() => setZoom((prev) => clamp(prev - STEP))} disabled={zoom <= MIN_ZOOM} aria-label={t.zoomOut} title={t.zoomOut}>A−</button>
      {zoom !== DEFAULT_ZOOM && (
        <button type="button" className="sl-zp" onClick={() => setZoom(DEFAULT_ZOOM)} aria-label={`${zoom}% — ${t.reset}`} title={t.reset}>{zoom}%</button>
      )}
      <button type="button" onClick={() => setZoom((prev) => clamp(prev + STEP))} disabled={zoom >= MAX_ZOOM} aria-label={t.zoomIn} title={t.zoomIn} style={{ fontSize: "1.2rem" }}>A+</button>
    </div>
  );
}

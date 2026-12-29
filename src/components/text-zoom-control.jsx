"use client";
import { useEffect, useRef, useState, useId } from "react";

const MIN_ZOOM = 50;
const MAX_ZOOM = 500;
const STEP = 10;
const DEFAULT_ZOOM = 100;
const STORAGE_KEY = "somalimed-zoom-level";

const LABELS = {
  da: { caption: "Forstør / formindsk siden", short: "Forstør/Formindsk", zoomOut: "Formindsk siden", zoomIn: "Forstør siden", reset: "Nulstil til 100%" },
  en: { caption: "Enlarge / shrink page", short: "Enlarge/Shrink", zoomOut: "Shrink page", zoomIn: "Enlarge page", reset: "Reset to 100%" },
  so: { caption: "Weynee / Yaree bogga", short: "Weynee/Yaree", zoomOut: "Yaree bogga", zoomIn: "Weynee bogga", reset: "Dib ugu celi 100%" },
  ar: { caption: "تكبير / تصغير الصفحة", short: "تكبير/تصغير", zoomOut: "تصغير الصفحة", zoomIn: "تكبير الصفحة", reset: "إعادة الضبط إلى 100%" },
};

function clamp(v) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v));
}

export function usePageZoom() {
  const [zoom,setZoom] = useState(DEFAULT_ZOOM);
  useEffect(()=>{
    try {
      const stored = Number(localStorage.getItem(STORAGE_KEY));
      if (stored >= MIN_ZOOM && stored <= MAX_ZOOM) setZoom(stored);
    } catch {}
  },[]);
  useEffect(()=>{
    document.documentElement.style.setProperty("--page-zoom",zoom+"%");
    return ()=>document.documentElement.style.removeProperty("--page-zoom");
  },[zoom]);
  function update(value){
    const level=clamp(value);
    setZoom(level);
    try { localStorage.setItem(STORAGE_KEY,String(level)); } catch {}
  }
  return {zoom,update};
}

export default function TextZoomControl({language,zoom,update}) {
  const [open,setOpen]=useState(false);
  const root=useRef(null),trigger=useRef(null);
  const id=useId();
  const t=LABELS[language]??LABELS.so;
  useEffect(()=>{
    if(!open)return;
    const dismiss=e=>{if(!root.current?.contains(e.target))setOpen(false)};
    const escape=e=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus()}};
    const close=()=>setOpen(false);
    const media=window.matchMedia("(min-width:1024px)");
    media.addEventListener("change",close);
    document.addEventListener("pointerdown",dismiss);
    document.addEventListener("focusin",dismiss);
    document.addEventListener("keydown",escape);
    return ()=>{
      media.removeEventListener("change",close);
      document.removeEventListener("pointerdown",dismiss);
      document.removeEventListener("focusin",dismiss);
      document.removeEventListener("keydown",escape);
    };
  },[open]);
  return <div ref={root} className="sm-size">
    <button ref={trigger} type="button" className="sm-aa" aria-label={t.caption}
      aria-expanded={open} aria-controls={id} onClick={()=>setOpen(!open)} dir="ltr">
      A<span>a</span>
    </button>
    {open&&<div id={id} className="sm-size-menu" role="group" aria-label={t.caption}>
      <strong>{t.caption}</strong>
      <output dir="ltr" aria-live="polite">{zoom}%</output>
      <button type="button" onClick={()=>update(zoom-STEP)} disabled={zoom<=MIN_ZOOM}>
        <b dir="ltr" aria-hidden="true">A−</b>{t.zoomOut}
      </button>
      <button type="button" onClick={()=>update(DEFAULT_ZOOM)}><b aria-hidden="true">↺</b>{t.reset}</button>
      <button type="button" onClick={()=>update(zoom+STEP)} disabled={zoom>=MAX_ZOOM}>
        <b dir="ltr" aria-hidden="true">A+</b>{t.zoomIn}
      </button>
    </div>}
  </div>;
}

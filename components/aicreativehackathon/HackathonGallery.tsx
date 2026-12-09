"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import DomeGallery from "@/components/magazine/DomeGallery";
import { useSiteLanguage, type SiteLanguage } from "@/components/site-language";
import { hackathonGalleryPhotos } from "@/src/content/hackathon-gallery";
import { useAsciiGallery } from "./useAsciiGallery";
import styles from "./HackathonGallery.module.css";

const copy = {
  en: { dome: "Dome", grid: "All 10 photos", hint: "Drag to explore · Select a photo to enlarge · Esc to close", open: "Open original on Grove ↗", close: "Close photograph", fullscreen: "Full screen", exit: "Exit full screen" },
  es: { dome: "Domo", grid: "Las 10 fotos", hint: "Arrastra para explorar · Selecciona para ampliar · Esc para cerrar", open: "Abrir original en Grove ↗", close: "Cerrar fotografía", fullscreen: "Pantalla completa", exit: "Salir de pantalla completa" },
  zh: { dome: "穹顶", grid: "全部10张", hint: "拖动探索 · 选择照片放大 · Esc关闭", open: "在Grove查看原图 ↗", close: "关闭照片", fullscreen: "全屏", exit: "退出全屏" },
};

/** React Bits Dome Gallery, reusing the repository's existing adapted component. */
export default function HackathonGallery() {
  const rootRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { language, setLanguage } = useSiteLanguage();
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [grid, setGrid] = useState(false);
  const [selected, setSelected] = useState(0);
  const [deckScale, setDeckScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const text = copy[language === "zh-Hant" ? "zh" : language];
  const showGrid = grid || reducedMotion;
  useAsciiGallery(rootRef, active && !reducedMotion);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    setCanFullscreen(document.fullscreenEnabled);
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreen);
    const embedded = window.parent !== window;
    setActive(!embedded);
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (!event.data || typeof event.data !== "object") return;
      const data = event.data as Record<string, unknown>;
      if (data.type === "axis:gallery-visibility") {
        setActive(data.active === true);
        if (typeof data.scale === "number" && Number.isFinite(data.scale)) setDeckScale(Math.max(.2, data.scale));
      }
      if (data.type === "axis:language" && typeof data.language === "string" && ["en", "es", "zh"].includes(data.language)) {
        setLanguage(data.language as SiteLanguage);
      }
    };
    const keyboard = (event: KeyboardEvent) => {
      if (!embedded || document.fullscreenElement || dialogRef.current?.open || rootRef.current?.querySelector('[data-enlarging="true"]')) return;
      if (["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        window.parent.postMessage({ type: "axis:gallery-navigate", direction: ["ArrowRight", "PageDown"].includes(event.key) ? 1 : -1 }, window.location.origin);
      }
    };
    window.addEventListener("message", receive);
    window.addEventListener("keydown", keyboard);
    if (embedded) window.parent.postMessage({ type: "axis:gallery-ready" }, window.location.origin);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("fullscreenchange", onFullscreen);
      window.removeEventListener("message", receive);
      window.removeEventListener("keydown", keyboard);
    };
  }, [setLanguage]);

  useEffect(() => {
    const root = rootRef.current;
    if (!active || !root || window.parent === window) return;
    let sent = false;
    const ready = () => {
      if (sent || !Array.from(galleryRef.current?.querySelectorAll("img") ?? []).some(image => image.complete && image.naturalWidth > 0)) return;
      sent = true;
      window.parent.postMessage({ type: "axis:gallery-rendered" }, window.location.origin);
    };
    root.addEventListener("load", ready, true);
    ready();
    return () => root.removeEventListener("load", ready, true);
  }, [active, showGrid]);

  return (
    <div ref={rootRef} className={styles.root} style={{ "--gallery-ui-scale": fullscreen ? 1 : Math.min(4, Math.max(1, 1 / deckScale)) } as CSSProperties}>
      <div className={styles.controls} role="group" aria-label="Gallery view">
        <button type="button" aria-pressed={!showGrid} disabled={reducedMotion} onClick={() => setGrid(false)}>{text.dome}</button>
        <button type="button" aria-pressed={showGrid} onClick={() => setGrid(true)}>{text.grid}</button>
        {canFullscreen && <button type="button" aria-pressed={fullscreen} onClick={() => {
          const request = document.fullscreenElement ? document.exitFullscreen() : rootRef.current?.requestFullscreen();
          request?.catch(() => setCanFullscreen(false));
        }}>{fullscreen ? text.exit : text.fullscreen}</button>}
      </div>
      <div ref={galleryRef} className={styles.gallery} onKeyDownCapture={event => {
        const target = event.target as HTMLElement;
        if (!showGrid && target.getAttribute("role") === "button" && ["Enter", " "].includes(event.key)) {
          event.preventDefault();
          event.stopPropagation();
          target.click();
        }
      }}>
        {active && (showGrid ? (
          <div className={styles.grid}>
            {hackathonGalleryPhotos.map((photo, index) => (
              <button key={photo.src} type="button" aria-label={photo.alt} onClick={() => { setSelected(index); dialogRef.current?.showModal(); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </button>
            ))}
          </div>
        ) : (
          <DomeGallery images={hackathonGalleryPhotos} overlayBlurColor="#ffffff" fit={.72} fitBasis="width" minRadius={120} segments={32} maxVerticalRotationDeg={14} dragSensitivity={24} dragDampening={.55} grayscale={false} imageBorderRadius="12px" openedImageBorderRadius="12px" openedImageWidth="min(82vw, 1000px)" openedImageHeight="min(72vh, 700px)" />
        ))}
      </div>
      <p className={styles.hint}>{text.hint}</p>
      <dialog ref={dialogRef} className={styles.dialog} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()}>{text.close} ×</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={hackathonGalleryPhotos[selected].src} src={hackathonGalleryPhotos[selected].src} alt={hackathonGalleryPhotos[selected].alt} />
        <a href={hackathonGalleryPhotos[selected].src} target="_blank" rel="noopener noreferrer">{text.open}</a>
      </dialog>
    </div>
  );
}

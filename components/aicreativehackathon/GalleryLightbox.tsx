"use client";

import { useEffect, useRef } from "react";
import { useSiteLanguage } from "@/components/site-language";
import { hackathonGalleryPhotos } from "@/src/content/hackathon-gallery";
import styles from "./GalleryLightbox.module.css";

const labels = {
  en: { title: "Event photos", previous: "Previous photo", next: "Next photo", close: "Close photograph", browse: "Browse all photographs", open: "Open original on Grove ↗", hint: "Scroll, swipe or use ← → to browse · Esc to close" },
  es: { title: "Fotos del evento", previous: "Foto anterior", next: "Foto siguiente", close: "Cerrar fotografía", browse: "Ver todas las fotografías", open: "Abrir original en Grove ↗", hint: "Desplázate, desliza o usa ← → para navegar · Esc para cerrar" },
  zh: { title: "活动照片", previous: "上一张", next: "下一张", close: "关闭照片", browse: "浏览全部照片", open: "在Grove查看原图 ↗", hint: "滚动、滑动或使用 ← → 浏览 · Esc关闭" },
};

type Props = {
  index: number | null;
  onChange: (index: number | null) => void;
  reducedMotion: boolean;
};

export default function GalleryLightbox({ index, onChange, reducedMotion }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbnailsRef = useRef<HTMLElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const wheelRef = useRef({ delta: 0, last: 0 });
  const { language } = useSiteLanguage();
  const text = labels[language === "zh-Hant" ? "zh" : language];
  const open = index !== null;
  const selected = index ?? 0;
  const photo = hackathonGalleryPhotos[selected];
  const total = hackathonGalleryPhotos.length;
  const move = (direction: number) => onChange((selected + direction + total) % total);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (window.parent !== window) {
      window.parent.postMessage({ type: "axis:gallery-viewer", open }, window.location.origin);
    }
    return () => {
      if (open && window.parent !== window) {
        window.parent.postMessage({ type: "axis:gallery-viewer", open: false }, window.location.origin);
      }
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const strip = thumbnailsRef.current;
    const button = strip?.querySelector<HTMLElement>(`[data-photo-index="${index}"]`);
    if (strip && button) {
      strip.scrollTo({ left: button.offsetLeft - strip.clientWidth / 2 + button.clientWidth / 2, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [index, reducedMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || index === null) return;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("[data-viewer-thumbnails]")) {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          thumbnailsRef.current?.scrollBy({ left: event.deltaY });
        }
        return;
      }
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const amount = delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? dialog.clientHeight : 1);
      wheelRef.current.delta += amount;
      const now = performance.now();
      if (Math.abs(wheelRef.current.delta) < 45 || now - wheelRef.current.last < 320) return;
      onChange((index + (wheelRef.current.delta > 0 ? 1 : -1) + total) % total);
      wheelRef.current = { delta: 0, last: now };
    };
    dialog.addEventListener("wheel", wheel, { passive: false });
    return () => dialog.removeEventListener("wheel", wheel);
  }, [index, onChange, total]);

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="gallery-viewer-title" onClose={() => { wheelRef.current.delta = 0; onChange(null); }} onClick={event => {
      if (event.target === event.currentTarget) onChange(null);
    }} onKeyDown={event => {
      event.stopPropagation();
      if (["ArrowRight", "ArrowDown", "PageDown"].includes(event.key)) { event.preventDefault(); move(1); }
      else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) { event.preventDefault(); move(-1); }
      else if (event.key === "Home") { event.preventDefault(); onChange(0); }
      else if (event.key === "End") { event.preventDefault(); onChange(total - 1); }
    }}>
      <header className={styles.header}>
        <h2 id="gallery-viewer-title">{text.title}</h2>
        <output className={styles.counter} aria-live="polite" aria-atomic="true">{selected + 1} / {total}</output>
        <button type="button" className={styles.close} aria-label={text.close} title={text.close} onClick={() => onChange(null)}>×</button>
      </header>
      <figure className={styles.stage} onTouchStart={event => {
        const touch = event.touches.length === 1 ? event.touches[0] : null;
        touchRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
      }} onTouchEnd={event => {
        const start = touchRef.current;
        touchRef.current = null;
        const touch = event.changedTouches[0];
        if (!start || !touch) return;
        const x = touch.clientX - start.x;
        const y = touch.clientY - start.y;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.2) move(x < 0 ? 1 : -1);
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={photo.src} src={photo.src} alt={photo.alt} draggable={false} />
        <button type="button" className={`${styles.arrow} ${styles.previous}`} aria-label={text.previous} title={text.previous} onClick={() => move(-1)}>‹</button>
        <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label={text.next} title={text.next} onClick={() => move(1)}>›</button>
      </figure>
      <a className={styles.original} href={photo.src} target="_blank" rel="noopener noreferrer">{text.open}</a>
      <nav ref={thumbnailsRef} className={styles.thumbnails} data-viewer-thumbnails aria-label={text.browse}>
        {hackathonGalleryPhotos.map((item, position) => (
          <button key={item.src} type="button" data-photo-index={position} aria-label={`${position + 1} / ${total}: ${item.alt}`} aria-current={position === selected ? "true" : undefined} onClick={() => onChange(position)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt="" loading="lazy" />
            <span>{position + 1}</span>
          </button>
        ))}
      </nav>
      <p className={styles.hint}>{text.hint}</p>
    </dialog>
  );
}

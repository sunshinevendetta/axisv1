"use client";

import { useEffect, type RefObject } from "react";

/** Reveal only visible gallery photographs; limit concurrent canvas work. */
export function useAsciiGallery(rootRef: RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled) return;
    let disposed = false;
    let active = 0;
    const seen = new WeakSet<HTMLImageElement>();
    const queued = new WeakSet<HTMLImageElement>();
    const queue: HTMLImageElement[] = [];
    const frames = new Set<number>();
    const canvases = new Set<HTMLCanvasElement>();
    const ramp = " .:-=+*#%@";

    const drain = () => {
      while (!disposed && active < 4 && queue.length) {
        const image = queue.shift()!;
        const host = image.parentElement;
        if (!host || !image.isConnected || !image.naturalWidth) continue;
        const width = Math.round(host.clientWidth);
        const height = Math.round(host.clientHeight);
        if (width < 8 || height < 8) continue;
        active += 1;
        const canvas = document.createElement("canvas");
        canvas.className = "hackathon-ascii";
        canvas.setAttribute("aria-hidden", "true");
        canvas.width = Math.min(width, 900);
        canvas.height = Math.round(height * canvas.width / width);
        host.appendChild(canvas);
        canvases.add(canvas);
        const context = canvas.getContext("2d");
        const source = new Image();
        source.crossOrigin = "anonymous";
        const finish = () => {
          canvas.remove();
          canvases.delete(canvas);
          active -= 1;
          drain();
        };
        source.onerror = finish;
        source.onload = () => {
          if (disposed || !context) { finish(); return; }
          const cols = Math.min(54, Math.max(16, Math.round(canvas.width / 10)));
          const rows = Math.max(10, Math.round(canvas.height / (canvas.width / cols * 1.4)));
          const sampler = document.createElement("canvas");
          sampler.width = cols;
          sampler.height = rows;
          const sample = sampler.getContext("2d", { willReadFrequently: true });
          if (!sample) { finish(); return; }
          const scale = Math.max(cols / source.width, rows / source.height);
          sample.drawImage(source, (cols - source.width * scale) / 2, (rows - source.height * scale) / 2, source.width * scale, source.height * scale);
          let pixels: Uint8ClampedArray;
          try { pixels = sample.getImageData(0, 0, cols, rows).data; }
          catch { finish(); return; }
          const started = performance.now();
          let last = 0;
          const draw = (now: number) => {
            if (disposed || !canvas.isConnected) { finish(); return; }
            const progress = Math.min(1, (now - started) / 550);
            if (progress === 1) { finish(); return; }
            if (now - last >= 32) {
              last = now;
              const frontier = progress * (rows + 2);
              context.clearRect(0, 0, canvas.width, canvas.height);
              context.fillStyle = "#ffffff";
              context.fillRect(0, frontier * canvas.height / rows, canvas.width, canvas.height);
              context.font = `${Math.max(7, canvas.height / rows * .85)}px monospace`;
              context.textAlign = "center";
              context.textBaseline = "middle";
              context.fillStyle = "#1845b8";
              for (let y = Math.floor(frontier); y < rows; y += 1) {
                for (let x = 0; x < cols; x += 1) {
                  const i = (y * cols + x) * 4;
                  const darkness = 1 - (pixels[i] * .299 + pixels[i + 1] * .587 + pixels[i + 2] * .114) / 255;
                  context.fillText(ramp[Math.min(ramp.length - 1, Math.floor(darkness * ramp.length))], (x + .5) * canvas.width / cols, (y + .5) * canvas.height / rows);
                }
              }
            }
            const id = requestAnimationFrame(time => { frames.delete(id); draw(time); });
            frames.add(id);
          };
          draw(started);
        };
        source.src = image.currentSrc || image.src;
      }
    };

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const image = entry.target as HTMLImageElement;
        if (!entry.isIntersecting || !image.complete || !image.naturalWidth || queued.has(image)) continue;
        queued.add(image);
        queue.push(image);
        observer.unobserve(image);
      }
      drain();
    }, { root, threshold: .15 });

    const scan = () => root.querySelectorAll<HTMLImageElement>("img").forEach(image => {
      if (seen.has(image) || !image.complete || !image.naturalWidth) return;
      seen.add(image);
      observer.observe(image);
    });
    const mutations = new MutationObserver(scan);
    mutations.observe(root, { childList: true, subtree: true });
    root.addEventListener("load", scan, true);
    scan();
    return () => {
      disposed = true;
      mutations.disconnect();
      observer.disconnect();
      root.removeEventListener("load", scan, true);
      frames.forEach(cancelAnimationFrame);
      canvases.forEach(canvas => canvas.remove());
      queue.length = 0;
    };
  }, [enabled, rootRef]);
}

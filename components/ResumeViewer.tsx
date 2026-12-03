"use client";

import { useEffect, useRef, useState } from "react";

type PageLink = { href: string; left: number; top: number; width: number; height: number };
type RenderedPage = { src: string; ratio: number; links: PageLink[] };

// Renders the PDF to images with pdf.js, so the resume shows inside the page on every
// browser, including phones that would otherwise download the file. Links in the PDF
// stay clickable as positioned anchors over each page.
export function ResumeViewer({ src, label }: { src: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => Promise<void>) | undefined;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const task = pdfjs.getDocument({ url: src });
        destroy = () => task.destroy();
        const doc = await task.promise;

        const cssWidth = box.current?.clientWidth || 800;
        const target = Math.max(cssWidth * Math.min(window.devicePixelRatio || 1, 3), 1600);
        const out: RenderedPage[] = [];

        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: target / base.width });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          await page.render({ canvas, viewport }).promise;

          const links: PageLink[] = [];
          for (const a of await page.getAnnotations()) {
            if (a.subtype !== "Link" || typeof a.url !== "string") continue;
            const [x1, y1] = base.convertToViewportPoint(a.rect[0], a.rect[1]) as number[];
            const [x2, y2] = base.convertToViewportPoint(a.rect[2], a.rect[3]) as number[];
            links.push({
              href: a.url,
              left: (Math.min(x1, x2) / base.width) * 100,
              top: (Math.min(y1, y2) / base.height) * 100,
              width: (Math.abs(x2 - x1) / base.width) * 100,
              height: (Math.abs(y2 - y1) / base.height) * 100,
            });
          }

          out.push({ src: canvas.toDataURL("image/png"), ratio: base.width / base.height, links });
          page.cleanup();
        }

        if (!cancelled) setPages(out);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      void destroy?.();
    };
  }, [src]);

  if (failed) {
    return (
      <p className="sheet sheet-loading quiet">
        <span>
          The preview did not load. <a href={src}>Open the PDF</a> instead.
        </span>
      </p>
    );
  }

  return (
    <div ref={box}>
      {pages.length === 0 ? (
        <div className="sheet sheet-loading meta" role="status">
          loading the resume…
        </div>
      ) : (
        pages.map((p, i) => (
          <div key={p.src.slice(-32) + i} className="sheet" style={{ aspectRatio: p.ratio }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- generated in the browser */}
            <img
              src={p.src}
              alt={pages.length > 1 ? `${label}, page ${i + 1}` : label}
              className="sheet-img"
            />
            {p.links.map((l) => (
              <a
                key={`${l.href}-${l.top}-${l.left}`}
                href={l.href}
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="pdf-link"
                style={{
                  left: `${l.left}%`,
                  top: `${l.top}%`,
                  width: `${l.width}%`,
                  height: `${l.height}%`,
                }}
              >
                <span className="sr-only">{l.href}</span>
              </a>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { getPanelGallery, panelImagePath } from "@/features/public/content/panel-galleries";

export function ProjectPanelGallery({ slug }: { slug: string }) {
  const gallery = getPanelGallery(slug);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(0);
  if (!gallery) return null;

  const items = gallery.items;
  const [imageId, caption] = items[active];
  function move(delta: number) {
    setActive((index) => (index + delta + items.length) % items.length);
  }

  return (
    <section id="yonetim-paneli" className="scroll-mt-24 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-8" aria-labelledby="panel-gallery-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="panel-gallery-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Yönetim paneli</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-base">{gallery.description}</p>
        </div>
        <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]">{items.length} ekran</span>
      </div>
      <p className="mt-3 text-xs leading-6 text-[var(--muted)]">Gerçek panelden alınan ekran görüntüleri. Görselleri büyütmek için seçin; yönetici hesabı gerekmez.</p>
      <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
        {items.map(([id, label], index) => (
          <button key={id} type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setActive(index); dialogRef.current?.showModal(); }} className="group min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] text-left transition hover:border-[var(--accent-dim)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
            <span className="relative block aspect-[16/10] overflow-hidden bg-black/20">
              <Image src={panelImagePath(slug, id)} alt={label} fill unoptimized sizes="(max-width: 419px) 90vw, (max-width: 1023px) 45vw, 320px" className="object-contain transition duration-200 group-hover:scale-[1.02]" />
            </span>
            <span className="flex min-h-14 items-center justify-between gap-2 px-3 py-3 text-sm font-medium">
              <span className="break-words">{label}</span>
              <span aria-hidden="true" className="shrink-0 text-[var(--accent)]">↗</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialogRef} aria-label="Yönetim paneli görselleri" onClose={() => triggerRef.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }} className="fixed inset-0 m-auto max-h-[92dvh] w-[min(96vw,1200px)] max-w-none overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-inherit backdrop:bg-black/80 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-[var(--muted)]" aria-live="polite">{active + 1} / {items.length}</p>
            <h3 className="mt-1 break-words text-base font-semibold sm:text-lg">{caption}</h3>
          </div>
          <button type="button" autoFocus onClick={() => dialogRef.current?.close()} className="shrink-0 rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-semibold" aria-label="Galeriyi kapat">Kapat ×</button>
        </div>
        <div className="relative mt-4 h-[min(61dvh,740px)] min-h-40 w-full rounded-lg bg-black/30">
          <Image src={panelImagePath(slug, imageId)} alt={caption} fill unoptimized sizes="96vw" className="object-contain" />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => move(-1)} className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-semibold">← Önceki</button>
          <a href={panelImagePath(slug, imageId)} target="_blank" rel="noopener noreferrer" className="text-center text-xs font-medium text-[var(--accent)] sm:text-sm">Tam boy aç ↗</a>
          <button type="button" onClick={() => move(1)} className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-semibold">Sonraki →</button>
        </div>
      </dialog>
    </section>
  );
}

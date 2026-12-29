"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X, Image as ImageIcon, Film } from "lucide-react";
import type { MediaItem } from "../data/projects";

function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1) || null;
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
  } catch {
    return null;
  }
  return null;
}

function getThumb(item: MediaItem): string {
  if (item.thumbnail) return item.thumbnail;
  if (item.type === "youtube") {
    const id = getYouTubeId(item.src);
    if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }
  return item.src;
}

export function MediaGallery({ items, title }: { items: MediaItem[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === null ? null : (i + 1) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, prev, next]);

  const current = index !== null ? items[index] : null;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[#6F6A82]">
          {items.length} média{items.length > 1 ? "s" : ""} — cliquez pour agrandir
        </p>
        <div className="flex items-center gap-3 text-xs text-[#6F6A82]">
          <span className="inline-flex items-center gap-1"><ImageIcon size={14} className="text-[#8B6BD6]" /> Photos</span>
          <span className="inline-flex items-center gap-1"><Film size={14} className="text-[#3E639F]" /> Vidéos</span>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {items.map((item, i) => {
          const isVideo = item.type === "video" || item.type === "youtube";
          const thumb = getThumb(item);
          const isLocalVideoThumb = isVideo && thumb.endsWith(".png");
          return (
            <button
              key={`${item.src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative overflow-hidden rounded-2xl border border-[#DDD5EC] bg-white text-left shadow-[0_6px_18px_rgba(66,103,168,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(66,103,168,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6BD6]"
              aria-label={`Ouvrir le média : ${item.alt}`}
            >
              <div className="relative aspect-[4/3] bg-[#F3EEFA]">
                {item.type === "youtube" && !isLocalVideoThumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb} alt={item.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                ) : (
                  <Image
                    src={thumb}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#262235]/35 via-transparent to-transparent opacity-60" />
                {isVideo && (
                  <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#8B6BD6] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play size={26} fill="currentColor" className="ml-1" />
                  </span>
                )}
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#5A4E86] shadow-sm backdrop-blur">
                  {item.type === "image" ? "Photo" : item.type === "youtube" ? "YouTube" : "Vidéo"}
                </span>
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-[#262235]">{item.alt}</p>
                {item.caption && <p className="mt-1 text-xs leading-6 text-[#6F6A82]">{item.caption}</p>}
              </div>
            </button>
          );
        })}
      </div>

      {current && index !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#262235]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu média - ${title}`}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <div className="relative w-full max-w-5xl rounded-3xl bg-white p-3 shadow-2xl sm:p-4">
            <div className="flex items-center justify-between gap-4 px-2 pb-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#262235]">{current.alt}</p>
                <p className="text-xs text-[#6F6A82]">{index + 1} / {items.length}</p>
              </div>
              <button type="button" onClick={close} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD5EC] bg-[#F6F4FA] text-[#5E5A70] hover:bg-[#EBE4F7] hover:text-[#8B6BD6]" aria-label="Fermer">
                <X size={20} />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-[#F6F3FB]">
              <div className="relative aspect-[16/10] w-full">
                {current.type === "image" && (
                  <Image src={current.src} alt={current.alt} fill preload className="object-contain" sizes="100vw" />
                )}
                {current.type === "video" && (
                  <video
                    key={current.src}
                    controls
                    className="absolute inset-0 h-full w-full bg-[#1f1b2b]"
                    poster={current.thumbnail}
                  >
                    <source src={current.src} />
                    Votre navigateur ne prend pas en charge la lecture vidéo.
                  </video>
                )}
                {current.type === "youtube" && (() => {
                  const id = getYouTubeId(current.src);
                  return id ? (
                    <iframe
                      key={id}
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                      title={current.alt}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-[#6F6A82]">Lien YouTube invalide. Vérifiez l&apos;URL dans les données du projet.</div>
                  );
                })()}
              </div>
            </div>

            {current.caption && <p className="px-2 pt-3 text-sm leading-7 text-[#5E5A70]">{current.caption}</p>}

            {items.length > 1 && (
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <button type="button" onClick={prev} className="inline-flex items-center gap-2 rounded-full border border-[#DCD0F2] bg-white px-4 py-2.5 text-sm font-medium text-[#3E639F] hover:bg-[#F7F3FF]">
                  <ChevronLeft size={18} /> Précédent
                </button>
                <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full border border-[#DCD0F2] bg-white px-4 py-2.5 text-sm font-medium text-[#3E639F] hover:bg-[#F7F3FF]">
                  Suivant <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

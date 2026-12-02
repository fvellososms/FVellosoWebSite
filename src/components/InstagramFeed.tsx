"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, InstagramIcon, PlayCircleIcon } from "@/components/icons";
import type { InstagramFeedItem } from "@/lib/site-content";

const PERFIL = "https://www.instagram.com/fvelloso.sms/";

export default function InstagramFeed({ items }: { items: InstagramFeedItem[] }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open, close]);

  if (items.length === 0) return null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="btn btn-outline w-full px-4 py-3 text-sm"
      >
        <InstagramIcon className="h-4 w-4" />
        Ver últimas publicações
      </button>

      {/* Portal: o card fica dentro de um Reveal, que prenderia o `fixed` ao card */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="instagram-feed-titulo"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/80 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <div
              className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-brand-100/70 px-5 py-4">
                <div className="min-w-0">
                  <h2 id="instagram-feed-titulo" className="text-lg font-bold">
                    Últimas publicações
                  </h2>
                  <p className="text-xs text-ink/80">@fvelloso.sms no Instagram</p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Fechar"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-navy transition hover:bg-brand-50"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <ul className="grid grid-cols-3 gap-1 overflow-y-auto p-1 sm:grid-cols-4">
                {items.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.alt} (abre no Instagram)`}
                      className="group relative block aspect-[4/5] overflow-hidden bg-brand-50"
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 640px) 186px, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105 group-hover:opacity-90"
                      />
                      {item.url.includes("/reel/") && (
                        <span className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-navy-deep/60 text-white">
                          <PlayCircleIcon className="h-4 w-4" />
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="border-t border-brand-100/70 px-5 py-3 text-center">
                <a
                  href={PERFIL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-brand-700 hover:underline"
                >
                  Ver perfil completo ↗
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

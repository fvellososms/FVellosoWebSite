"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import InstagramFeed from "./InstagramFeed";
import type { InstagramFeedItem } from "@/lib/site-content";
import logoFvelloso from "@/assets/images/fvellosologosemtitulo.png";

type Props = {
  posts: InstagramFeedItem[];
  feed: InstagramFeedItem[];
};

export default function InstagramCarousel({ posts, feed }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextPost = () => {
    setCurrentIndex((prev) => (prev < posts.length - 1 ? prev + 1 : prev));
  };

  const prevPost = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  // Arrastar com o dedo no celular
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) nextPost();
    else prevPost();
  };

  return (
    <div className="card overflow-hidden border border-brand-100/90 bg-white shadow-card relative group">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-brand-100/70 bg-surface px-5 py-3.5 gap-4 sm:gap-0">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
            <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
              <Image
                src={logoFvelloso}
                alt="Logo FVelloso"
                className="h-full w-full object-contain p-0.5"
              />
            </span>
          </span>
          <div>
            <a
              href="https://www.instagram.com/fvelloso.sms/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-navy hover:underline"
            >
              fvelloso.sms
            </a>
            <span className="block text-xs text-ink/75">
              Publicações Oficiais no Instagram
            </span>
          </div>
        </div>

        <a
          href={posts[currentIndex].url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-brand-200 bg-white px-3 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
        >
          Ver publicação ↗
        </a>
      </div>

      <div
        className="relative flex justify-center bg-white p-3 sm:p-4"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Todas as imagens ficam carregadas e empilhadas, para a troca ser instantânea */}
        <div className="relative aspect-square w-full max-w-[540px] sm:aspect-[4/5] overflow-hidden rounded-xl border border-brand-100 bg-brand-50 shadow-sm">
          {posts.map((post, index) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              title="Ver publicação no Instagram"
              className={`group/post absolute inset-0 block ${
                index === currentIndex ? "" : "invisible"
              }`}
            >
              <Image
                src={post.image}
                alt={post.alt}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover transition-opacity duration-200 group-hover/post:opacity-90"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-navy-deep/0 transition-colors duration-200 group-hover/post:bg-navy-deep/20">
                <span className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-600 opacity-0 shadow-lg transition-opacity duration-200 group-hover/post:opacity-100">
                  Abrir no Instagram ↗
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Setas Laterais */}
        <button
          onClick={prevPost}
          className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 disabled:!opacity-0 disabled:cursor-not-allowed"
          disabled={currentIndex === 0}
          aria-label="Publicação anterior"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        <button
          onClick={nextPost}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 disabled:!opacity-0 disabled:cursor-not-allowed"
          disabled={currentIndex === posts.length - 1}
          aria-label="Próxima publicação"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>

      <div className="bg-white py-1 flex justify-center border-t border-brand-50">
        {posts.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className="flex h-11 items-center px-1.5"
            aria-label={`Ir para a publicação ${index + 1}`}
            aria-current={index === currentIndex}
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                index === currentIndex ? "w-6 bg-brand-600" : "w-2 bg-brand-200 hover:bg-brand-400"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="bg-white px-5 pb-4">
        <InstagramFeed items={feed} />
      </div>
    </div>
  );
}

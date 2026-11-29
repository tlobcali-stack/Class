"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface GalleryLightboxContextValue {
  openImage: (img: LightboxImage) => void;
}

const GalleryLightboxContext = createContext<GalleryLightboxContextValue | null>(null);

export function useGalleryLightbox() {
  return useContext(GalleryLightboxContext);
}

export function GalleryLightboxProvider({
  images,
  children,
}: {
  images: LightboxImage[];
  children: React.ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [fallbackImage, setFallbackImage] = useState<LightboxImage | null>(null);

  const openImage = useCallback(
    (img: LightboxImage) => {
      const idx = images.findIndex((item) => item.src === img.src);
      if (idx >= 0) {
        setActiveIndex(idx);
        setFallbackImage(null);
      } else {
        setActiveIndex(null);
        setFallbackImage(img);
      }
    },
    [images],
  );

  const close = useCallback(() => {
    setActiveIndex(null);
    setFallbackImage(null);
  }, []);

  const currentImage = activeIndex !== null ? images[activeIndex] ?? null : fallbackImage;

  const showPrev = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length]);

  const showNext = useCallback(() => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length]);

  useEffect(() => {
    if (!currentImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentImage, close, showPrev, showNext]);

  return (
    <GalleryLightboxContext.Provider value={{ openImage }}>
      {children}
      {currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.alt || "Full image view"}
          onClick={close}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close full image"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-2xl font-bold text-white transition hover:border-marigold hover:text-marigold"
          >
            ×
          </button>

          {activeIndex !== null && images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-xl font-bold text-white transition hover:border-marigold hover:text-marigold sm:left-6"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-xl font-bold text-white transition hover:border-marigold hover:text-marigold sm:right-6"
              >
                ›
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] max-w-[92vw] flex-col items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-h-[80vh] w-auto max-w-[92vw] rounded-xl object-contain shadow-2xl"
            />
            {currentImage.alt && (
              <p className="mt-3 max-w-2xl text-center text-sm font-medium text-[#f5f0e8]/90">
                {currentImage.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </GalleryLightboxContext.Provider>
  );
}

export function LightboxTrigger({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: React.ReactNode;
}) {
  const ctx = useGalleryLightbox();
  if (!ctx) return <>{children}</>;
  return (
    <button
      type="button"
      onClick={() => ctx.openImage({ src, alt })}
      aria-label={`View full image: ${alt}`}
      className="relative block h-full w-full cursor-zoom-in text-left"
    >
      {children}
    </button>
  );
}

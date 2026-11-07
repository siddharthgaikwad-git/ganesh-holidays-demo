
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

export default function TourGallery({ images = [], title = "Tour" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const galleryImages = images.filter(Boolean);

  const hasMultipleImages = galleryImages.length > 1;
  const activeImage = galleryImages[activeIndex];

  const openGallery = (index = 0) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  }, [galleryImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  }, [galleryImages.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowLeft" && hasMultipleImages) showPrevious();
      if (event.key === "ArrowRight" && hasMultipleImages) showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, hasMultipleImages, showPrevious, showNext]);

  if (!galleryImages.length) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-slate-100 text-sm text-slate-500">
        No photos available
      </div>
    );
  }

  return (
    <>
      <section aria-label={`${title} photo gallery`} className="space-y-3">
        {/* Main image */}
        <button
          type="button"
          onClick={() => openGallery(0)}
          aria-label="Open tour photo gallery"
          className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2 sm:aspect-[16/9]"
        >
          <Image
            src={galleryImages[0]}
            alt={`${title} photo 1`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg bg-black/65 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm transition group-hover:bg-black/80">
            <Images size={15} />
            View photos
          </span>
        </button>

        {/* Thumbnail row */}
        {galleryImages.length > 1 && (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {galleryImages.slice(1, 5).map((image, index) => {
              const imageIndex = index + 1;

              return (
                <button
                  key={`${image}-${imageIndex}`}
                  type="button"
                  onClick={() => openGallery(imageIndex)}
                  aria-label={`Open photo ${imageIndex + 1}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2"
                >
                  <Image
                    src={image}
                    alt={`${title} photo ${imageIndex + 1}`}
                    fill
                    sizes="(max-width: 768px) 25vw, 15vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {imageIndex === 4 && galleryImages.length > 5 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-bold text-white">
                      +{galleryImages.length - 5} photos
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Full-screen lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-[#080B12]/95 text-white backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo viewer`}
          onClick={() => setIsOpen(false)}
        >
          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="text-sm font-semibold sm:text-base">
              {title}
            </p>

            <div className="flex items-center gap-3">
              <span className="text-xs tabular-nums text-white/70 sm:text-sm">
                {activeIndex + 1} / {galleryImages.length}
              </span>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close photo viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X size={21} />
              </button>
            </div>
          </div>

          {/* Image area */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-4 sm:px-16">
            {hasMultipleImages && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous photo"
                className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={26} />
              </button>
            )}

            <div
              className="relative h-full w-full max-w-6xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                key={activeImage}
                src={activeImage}
                alt={`${title} photo ${activeIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {hasMultipleImages && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight size={26} />
              </button>
            )}
          </div>

          {/* Bottom thumbnail strip */}
          {hasMultipleImages && (
            <div
              className="relative z-10 flex justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2"
              onClick={(event) => event.stopPropagation()}
            >
              {galleryImages.map((image, index) => (
                <button
                  key={`${image}-lightbox-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition sm:h-16 sm:w-24 ${
                    activeIndex === index
                      ? "ring-2 ring-white ring-offset-2 ring-offset-[#080B12]"
                      : "opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image}
                    alt="gallery thumbnail"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

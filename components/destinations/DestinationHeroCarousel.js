
"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

export default function DestinationHeroCarousel({
  slides = [],
  ariaLabel = "Destination Highlights Showcase",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((curr) => (curr + 1) % slides.length);
  }, [slides.length]);

  const previousSlide = useCallback(() => {
    setActiveIndex((curr) => (curr - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [nextSlide, isPaused, activeIndex, slides.length]);

  if (!slides.length) return null;

  return (
    <div
      className="group relative mx-auto w-full max-w-[620px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label={ariaLabel}
    >
      {/* Decorative ambient backdrop */}
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#FF8500]/20 to-[#5141C8]/15 blur-xl transition-all duration-500 group-hover:scale-105" />

      {/* Main Image Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#101936] shadow-2xl ring-1 ring-black/5">
        {slides.map((slide, idx) => {
          const isActive = activeIndex === idx;

          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 620px"
                className={`object-cover transition-transform duration-1000 ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/90 via-[#101936]/25 to-transparent" />

              {/* Slide Content */}
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white sm:bottom-8 sm:left-8">
                <span className="inline-block rounded-md bg-[#FF8500]/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {slide.tag}
                </span>

                <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {slide.title}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-300 sm:text-sm">
                  <svg
                    className="h-4 w-4 text-[#FF8500]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {slide.location}
                </p>
              </div>
            </div>
          );
        })}

        {/* Previous Button */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/50 active:scale-95 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/50 active:scale-95 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-8 bg-[#FF8500]"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

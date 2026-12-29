"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectImageCarouselProps {
  images: readonly string[];
  alt: string;
}

export function ProjectImageCarousel({
  images,
  alt,
}: ProjectImageCarouselProps) {
  const t = useTranslations("projects.detail");
  const carouselRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const scrollEndTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;

  useEffect(
    () => () => {
      if (scrollEndTimeoutRef.current) {
        clearTimeout(scrollEndTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const container = thumbnailsRef.current;
    if (!container || total < 2) return;

    const thumb = container.querySelector<HTMLElement>(
      `[data-thumbnail="${activeIndex}"]`,
    );
    if (!thumb) return;

    const containerRect = container.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const targetLeft =
      thumbRect.left -
      containerRect.left +
      container.scrollLeft -
      (container.clientWidth - thumbRect.width) / 2;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    container.scrollTo({
      left: targetLeft,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }, [activeIndex, total]);

  function goToSlide(index: number) {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const clamped = ((index % total) + total) % total;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";

    carousel.scrollTo({
      left: clamped * carousel.clientWidth,
      behavior,
    });
    setActiveIndex(clamped);
  }

  function handleScroll() {
    const carousel = carouselRef.current;
    if (!carousel) return;

    if (scrollEndTimeoutRef.current) {
      clearTimeout(scrollEndTimeoutRef.current);
    }

    scrollEndTimeoutRef.current = setTimeout(() => {
      const index = Math.round(carousel.scrollLeft / carousel.clientWidth);
      setActiveIndex(Math.max(0, Math.min(total - 1, index)));
      scrollEndTimeoutRef.current = null;
    }, 150);
  }

  return (
    <div
      role="region"
      aria-label={t("gallery")}
      aria-roledescription="carousel"
      className="mt-10"
    >
      <div className="relative">
        <div
          ref={carouselRef}
          className="carousel carousel-center aspect-video w-full overflow-x-auto rounded-2xl border border-base-content/10"
          onScroll={handleScroll}
        >
          {images.map((image, index) => (
            <div
              key={image}
              aria-label={t("gallerySlide", {
                index: index + 1,
                total,
              })}
              aria-roledescription="slide"
              aria-hidden={activeIndex !== index}
              className="carousel-item relative aspect-video w-full overflow-hidden bg-base-300/40"
            >
              <Image
                src={image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="scale-110 object-cover blur-lg"
              />
              <Image
                src={image}
                alt={alt}
                fill
                priority={index === 0}
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label={t("galleryPrev")}
              onClick={() => goToSlide(activeIndex - 1)}
              className="btn btn-circle btn-sm sm:btn-md absolute left-3 top-1/2 z-10 -translate-y-1/2 border-base-content/10 bg-base-100/65 text-base-content shadow-sm backdrop-blur-sm transition-colors hover:bg-base-100 focus-visible:bg-base-100"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("galleryNext")}
              onClick={() => goToSlide(activeIndex + 1)}
              className="btn btn-circle btn-sm sm:btn-md absolute right-3 top-1/2 z-10 -translate-y-1/2 border-base-content/10 bg-base-100/65 text-base-content shadow-sm backdrop-blur-sm transition-colors hover:bg-base-100 focus-visible:bg-base-100"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div
          ref={thumbnailsRef}
          role="group"
          aria-label={t("galleryIndicators")}
          className="flex overflow-x-auto px-0.5 py-1"
        >
          <div className="mx-auto flex w-max gap-3">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                data-thumbnail={index}
                aria-label={t("showGallerySlide", {
                  index: index + 1,
                  total,
                })}
                aria-pressed={activeIndex === index}
                onClick={() => goToSlide(index)}
                className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-base-300/40 transition-opacity sm:h-16 sm:w-28 ${
                  activeIndex === index
                    ? "border-primary opacity-100"
                    : "border-base-content/20 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="112px"
                  className="scale-125 object-cover blur-sm"
                />
                <Image
                  src={image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

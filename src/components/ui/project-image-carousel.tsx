"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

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
  const scrollEndTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(
    () => () => {
      if (scrollEndTimeoutRef.current) {
        clearTimeout(scrollEndTimeoutRef.current);
      }
    },
    [],
  );

  function goToSlide(index: number) {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";

    carousel.scrollTo({
      left: index * carousel.clientWidth,
      behavior,
    });
    setActiveIndex(index);
  }

  function handleScroll() {
    const carousel = carouselRef.current;
    if (!carousel) return;

    if (scrollEndTimeoutRef.current) {
      clearTimeout(scrollEndTimeoutRef.current);
    }

    scrollEndTimeoutRef.current = setTimeout(() => {
      setActiveIndex(Math.round(carousel.scrollLeft / carousel.clientWidth));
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
              total: images.length,
            })}
            aria-roledescription="slide"
            aria-hidden={activeIndex !== index}
            className="carousel-item relative aspect-video w-full"
          >
            <Image
              src={image}
              alt={alt}
              fill
              priority={index === 0}
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <div
          role="group"
          aria-label={t("galleryIndicators")}
          className="mt-4 flex justify-center gap-3 overflow-x-auto py-1"
        >
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={t("showGallerySlide", {
                index: index + 1,
                total: images.length,
              })}
              aria-pressed={activeIndex === index}
              onClick={() => goToSlide(index)}
              className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity sm:h-16 sm:w-28 ${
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
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

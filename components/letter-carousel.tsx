"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

// Each photograph has different open space for its headline.
// On narrow screens the headline gets its own row above the photo.
const slides = [
  {
    title: "Skill Assessment",
    image: "Drivers License.jpg",
    position: "md:left-[6%] md:top-[10%] md:w-[38%] md:text-left",
  },
  {
    title: "Quiz Excellence",
    image: "Pick - Laptop.webp",
    position: "md:left-[6%] md:top-[9%] md:w-[36%] md:text-left",
  },
  {
    title: "Learning Journey",
    image: "Secure Center.webp",
    position: "md:inset-x-0 md:top-[9%]",
  },
  {
    title: "The World’s Largest Skill Assessment Library",
    image: "Skill Library.webp",
    position: "md:left-[30%] md:top-[15%] md:w-[39%]",
  },
];

const arrowStyle =
  "grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-[#00418d] shadow-sm hover:bg-blue-50 md:absolute md:top-1/2 md:-translate-y-1/2";

export default function LetterCarousel() {
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPlaying(!motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (!carousel) return;
    const syncSlide = () => setCurrentSlide(carousel.selectedScrollSnap());
    syncSlide();
    carousel.on("select", syncSlide).on("reInit", syncSlide);
    return () => {
      carousel.off("select", syncSlide).off("reInit", syncSlide);
    };
  }, [carousel]);

  useEffect(() => {
    if (!carousel || !playing) return;
    const timer = window.setTimeout(() => carousel.scrollNext(), 5000);
    return () => window.clearTimeout(timer);
  }, [carousel, playing, currentSlide]);

  return (
    <section
      aria-label="SkillKwiz highlights"
      aria-roledescription="carousel"
      className="relative mx-auto max-w-[1440px] bg-white px-3 pb-4 pt-4 md:px-16"
    >
      <div ref={viewportRef} className="overflow-hidden">
        <div
          className="flex touch-pan-y"
          aria-live={playing ? "off" : "polite"}
        >
          {slides.map(({ title, image, position }, index) => (
            <div
              key={image}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== currentSlide}
              className="relative min-w-0 flex-[0_0_100%]"
            >
              <div className="relative mt-24 h-[min(73vw,24rem)] md:mt-0 md:h-[min(45vw,40rem)]">
                <Image
                  src={`/images/homepage/Carousel/${image}`}
                  alt=""
                  fill
                  priority={index === 0}
                  loading={index === 0 ? undefined : "eager"}
                  className={`object-contain ${index === 0 ? "md:object-right" : ""}`}
                />
              </div>
              <h2
                className={`absolute top-0 grid min-h-24 w-full place-content-center text-balance px-2 text-center font-serif text-[clamp(1.5rem,6vw,2rem)] font-bold leading-tight text-[#772f2f] md:min-h-0 md:px-0 md:text-[clamp(1.65rem,3.4vw,3.25rem)] ${position}`}
              >
                {title}
              </h2>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1 md:gap-2">
        <button
          type="button"
          aria-label="Previous slide"
          className={`${arrowStyle} md:left-3`}
          onClick={() => carousel?.scrollPrev()}
        >
          <ChevronLeft />
        </button>
        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? "true" : undefined}
            className="grid h-11 w-8 place-items-center rounded-lg"
            onClick={() => carousel?.scrollTo(index)}
          >
            <span
              className={`h-2.5 rounded-full motion-safe:transition-[width] ${
                index === currentSlide ? "w-7 bg-[#f73e5d]" : "w-2.5 bg-slate-400"
              }`}
            />
          </button>
        ))}
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="grid size-11 place-items-center rounded-full text-[#00418d] hover:bg-blue-50"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className={`${arrowStyle} md:right-3`}
          onClick={() => carousel?.scrollNext()}
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

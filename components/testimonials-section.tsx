"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleTestimonials = [-1, 0, 1].map(
    (offset) => testimonials[(activeIndex + offset + testimonials.length) % testimonials.length]
  );

  // A single timer resets on navigation and stops for reduced motion.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const resetTimer = () => {
      window.clearTimeout(timer);
      if (!motion.matches) {
        timer = window.setTimeout(
          () => setActiveIndex((prev) => (prev + 1) % testimonials.length),
          5000
        );
      }
    };
    resetTimer();
    motion.addEventListener("change", resetTimer);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", resetTimer);
    };
  }, [activeIndex]);

  const goToPrev = () =>
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const goToNext = () =>
    setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-7">
          What Our Clients Say
        </h2>

        <div className="relative">
          {/* Navigation buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus:outline-none hidden md:block"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          {/* Testimonial carousel */}
          <div className="flex justify-center items-center gap-4 mb-6 md:px-10">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`
                  bg-[#00418d] rounded-lg text-white motion-safe:transition-colors flex-col justify-start
                  ${
                    index === 1
                      ? "flex w-full lg:w-1/2 p-5 sm:p-6 z-20 shadow-lg"
                      : "hidden lg:flex lg:w-1/4 p-3 opacity-70 z-10 shadow-md"
                  }
                `}
              >
                <div className="flex flex-col items-center text-center mb-4">
                  <div
                    className={`rounded-full overflow-hidden mb-3 border-2 border-white
                      ${index === 1 ? "w-20 h-20" : "w-12 h-12"}
                    `}
                  >
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={index === 1 ? 80 : 48}
                      height={index === 1 ? 80 : 48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3
                    className={`font-bold ${
                      index === 1 ? "text-lg" : "text-sm"
                    }`}
                  >
                    {testimonial.name}
                  </h3>
                  <p
                    className={`${
                      index === 1 ? "min-h-10 text-sm min-[375px]:min-h-0" : "text-xs"
                    } text-gray-200`}
                  >
                    {testimonial.title}
                  </p>
                  <div className="flex mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`fill-[#f6c648] text-[#f6c648] ${
                          index === 1 ? "w-4 h-4" : "w-3 h-3"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {index === 1 ? (
                  // One grid cell reserves space for the longest quote at each width.
                  <div className="grid text-center text-sm">
                    {testimonials.map(({ id, quote }) => (
                      <p
                        key={id}
                        aria-hidden={id !== testimonial.id}
                        className="col-start-1 row-start-1 aria-hidden:invisible"
                      >
                        &ldquo;{quote}&rdquo;
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="line-clamp-4 text-center text-xs">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === activeIndex ? "bg-[#00418d]" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";
import { BannerVideo, MotionImage } from "@/components/motion-media";

export default function HomePage() {
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // Layout and visibility never depend on the observer. Only animate entry once.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("enter-section");
        observer.unobserve(entry.target);
      }
    });
    content.current?.querySelectorAll("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white" ref={content}>
      <LetterCarousel />

      <section className="relative isolate bg-[#002b65] text-white">
        <BannerVideo />
        <div className="relative mx-auto grid max-w-6xl items-center gap-4 px-6 pt-8 text-center md:grid-cols-2 md:gap-8 md:text-left">
          <div>
            <h1 className="mb-6 text-balance text-3xl font-bold md:text-5xl">
              Assessments in Secure Centers
            </h1>
            <Link
              href="/services"
              className="inline-flex rounded-full bg-[#f73e5d] px-8 py-3 font-medium hover:bg-rose-600"
            >
              Get Started
            </Link>
          </div>
          <div data-reveal>
            <MotionImage
              src="/images/homepage/home_globe"
              className="mx-auto h-auto w-48 md:w-full md:max-w-xs"
            />
          </div>
        </div>

        <div className="relative bg-gradient-to-b from-transparent to-white to-80%">
          <Image
            data-reveal
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1280}
            height={636}
            className="mx-auto h-auto w-full max-w-3xl"
          />
        </div>
      </section>

      <div className="overflow-x-clip pt-4">
        <h2 className="-ml-4 inline-block skew-x-12 bg-[#f6c648] px-10 py-4 text-xl font-bold text-[#00418d]">
          <span className="block -skew-x-12">
            SkillKwiz – Verified Skills, Simplified Hiring
          </span>
        </h2>
      </div>
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}

import Link from "next/link";
import { MotionImage } from "@/components/motion-media";

const benefits = [
  {
    title: "Skill Library",
    icon: "books",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    icon: "guard",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    title: "Flexible Pricing",
    icon: "dollar",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative bg-[#002157] bg-[url('/images/homepage/why_choose_banner_2.png')] bg-cover bg-center py-10 text-center text-white md:py-12">
      <div className="absolute inset-x-0 bottom-0 flex justify-center opacity-30">
        <MotionImage
          src="/images/homepage/home_globe"
          className="h-auto w-60 max-w-full"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-5">
        <h2 className="mb-2 text-3xl font-bold">
          Why Choose Skill<span className="text-[#f73e5d]">Kwiz</span> ?
        </h2>
        <p className="mx-auto mb-8 max-w-3xl text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>
        <div className="mx-auto grid max-w-md gap-5 md:max-w-none md:grid-cols-3">
          {benefits.map(({ title, icon, description }) => (
            <article
              key={icon}
              data-reveal
              className="rounded-xl bg-white p-5 shadow-lg motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-2 lg:p-7"
            >
              <MotionImage
                src={`/images/homepage/${icon}`}
                className="mx-auto mb-4 size-20 rounded-full bg-[#c3dfff] object-contain"
              />
              <h3 className="mb-3 text-xl font-bold text-[#00418d]">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-700">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="mb-3 text-2xl font-bold">
            Join the Talent Revolution
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex rounded-md bg-[#f7d03e] px-8 py-3 font-medium text-black hover:bg-yellow-300"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

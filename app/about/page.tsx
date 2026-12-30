import Image from "next/image";
import { AboutVideo, BannerVideo, MotionImage } from "@/components/motion-media";

const features = [
  { title: "OUR VISION", icon: "eye" },
  { title: "OUR MISSION", icon: "mission" },
  { title: "OUR PURPOSE", icon: "purpose" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#00418d] text-white">
        <BannerVideo />
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <button className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all">
              Sign Up
            </button>
          </div>
        </div>
        <div className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-end opacity-20">
          <MotionImage
            src="/images/homepage/home_globe"
            className="h-auto max-h-80 w-full object-contain"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pt-8 md:grid-cols-3">
        {features.map(({ title, icon }) => (
          <article
            key={icon}
            className="rounded-lg p-5 text-center shadow-lg hover:bg-[#00418d] hover:text-white motion-safe:transition-colors motion-safe:duration-300"
          >
            <MotionImage
              src={`/images/aboutpage/${icon}`}
              className="mx-auto mb-3 size-24 object-contain"
            />
            <h3 className="mb-2 font-bold">{title}</h3>
            <p className="text-sm">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </article>
        ))}
      </section>

      {/* About Section */}
      <section className="w-full bg-white pt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-6">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] mb-4">
                "SkillKwiz has a single purpose and that is to create
                stakeholder value..."
              </p>
              <p className="text-sm text-[#272727]">
                -Venugopal B A<br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="grid w-full max-w-sm grid-cols-3 items-center gap-3 self-center md:mx-auto md:w-1/2">
              {[[171, 463], [179, 527], [179, 469]].map(([width, height], index) => (
                <Image
                  key={index}
                  src={`/images/aboutpage/about_who_we_are-${index}.png`}
                  alt={index === 1 ? "Team members joining hands" : ""}
                  width={width}
                  height={height}
                  className={`h-auto w-full rounded-lg ${
                    index === 1 ? "motion-safe:animate-float-delay-1" : "motion-safe:animate-float-delay-2"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png?height=300&width=300"
                    alt="CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-6">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727]">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-10" aria-label="SkillKwiz introduction">
        <AboutVideo />
      </section>
    </>
  );
}

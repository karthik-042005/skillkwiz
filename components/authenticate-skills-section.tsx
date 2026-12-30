import Image from "next/image";

const photos = [
  "Professional working at night",
  "Professional in a tech environment",
  "Professional at a workstation",
  "Business professional using a digital interface",
];

function SkillPhotos({ start }: { start: 0 | 2 }) {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-2">
      {photos.slice(start, start + 2).map((alt, index) => (
        <div key={alt} data-reveal className={index === 1 ? "mt-6" : ""}>
          <Image
            src={`/images/homepage/skills_${start + index + 1}.png`}
            alt={alt}
            width={350}
            height={start === 0 ? 521 : 520}
            className="h-auto w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-2"
          />
        </div>
      ))}
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="mx-auto grid max-w-7xl items-center justify-items-center gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:py-14">
      <SkillPhotos start={0} />
      <div className="max-w-xl text-center sm:col-span-2 sm:row-start-1 lg:col-span-1 lg:col-start-2">
        <h2 className="mb-4 text-3xl font-bold text-[#00418d]">
          Authenticate Skills,
          <br />
          Simplify Hiring
        </h2>
        <p className="text-gray-700">
          SkillKwiz ensures professionals are evaluated accurately in their
          chosen fields. Our secure testing centers provide authenticated
          skill assessments, giving you instant access to verified
          reports—eliminating the need for lengthy technical interviews.
        </p>
      </div>
      <SkillPhotos start={2} />
    </section>
  );
}

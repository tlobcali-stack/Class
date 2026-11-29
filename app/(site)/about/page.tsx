import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bio } from "@/lib/content";
import { loadSettings } from "@/lib/settings-source";
import { site } from "@/lib/site";

const globalRecognitionItems = [
  {
    src: "/images/recognition/cda-logo.jpg",
    alt: "Cine Dancers' Association (ESTD. 1955)",
  },
  {
    src: "/images/recognition/cid-unesco.jpg",
    alt: "CID at UNESCO — The United Nations Of Dance",
  },
  {
    src: "/images/recognition/cintaa-logo.png",
    alt: "CINTAA — Cine & TV Artistes' Association",
  },
] as const;

const careerTimeline = [
  {
    year: "2005",
    title: "Lead dancer, international musicals",
    body: "Headlining productions in front of live audiences abroad.",
    current: false,
  },
  {
    year: "2008",
    title: "Cine Dancers Association of Indian Film Industry",
    body: "A recognised member of Bollywood's professional dancers' body.",
    current: false,
  },
  {
    year: "2014",
    title: "Began teaching in the USA",
    body: "Since then, more than 5,000 students have learned with her.",
    current: false,
  },
  {
    year: "2015",
    title: "UNESCO / CID Paris certified",
    body: "Certified through the International Dance Council in Paris.",
    current: false,
  },
  {
    year: "Today",
    title: "Teaching you",
    body: "Bringing film-set technique and expression into every class.",
    current: true,
  },
] as const;

export const metadata: Metadata = {
  title: "About Toolieka",
  description: "Toolieka Prakash Nikam is a Bollywood film-industry performer and a UNESCO / CID Paris certified dance educator, teaching across the USA.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const s = await loadSettings();
  return (
    <>
      <section data-surface="cream">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="kicker rise">About</p>
            <h1 className="display rise rise-2 mt-3 text-[clamp(2.4rem,6.5vw,5rem)]">Toolieka Prakash Nikam.</h1>
            <p className="rise rise-3 mt-6 text-xl leading-relaxed">{bio.lead}</p>
            <div className="rise rise-3 mt-6 space-y-5 text-lg leading-relaxed">
              {bio.body.map((para) => <p key={para}>{para}</p>)}
            </div>
          </div>
          <div className="rise rise-2 relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-full w-full rounded-[1.75rem] bg-marigold shadow-[0_0_50px_rgba(245,168,0,0.35)]" />
            <div className="relative aspect-square w-full overflow-hidden rounded-[1.75rem] border-4 border-plum shadow-2xl">
              <Image
                src="/images/about-portrait.jpg"
                alt="Toolieka Prakash Nikam"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 38vw, 92vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section data-surface="cream" aria-labelledby="global-recognition" className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-20">
          <h2 id="global-recognition" className="display text-[clamp(1.8rem,4vw,2.8rem)]">Global Recognition</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-plum/80">
            Her International Dance Council (CID) membership and the associations she belongs to.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {globalRecognitionItems.map((item) => (
              <li
                key={item.src}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-marigold/60 bg-[#07070a] p-4 shadow-xl"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain p-3"
                  sizes="(min-width: 640px) 30vw, 90vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#11132a] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-24">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            A thriving Creative Journey and the Rising Artistic Arc....
          </h2>

          <div className="relative mt-10 pt-2">
            {/* Connecting Horizontal Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[1.05rem] left-2 right-0 hidden h-px bg-[#f2b631]/35 lg:block"
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {careerTimeline.map((item) => (
                <div key={item.year} className="relative">
                  <div
                    className={`relative z-10 mb-4 h-4 w-4 rounded-full ${
                      item.current
                        ? "bg-[#f2b631] shadow-md shadow-[#f2b631]/40"
                        : "border-2 border-[#f2b631] bg-[#11132a]"
                    }`}
                  />
                  <p
                    className={`text-3xl sm:text-[2rem] font-black tracking-tight ${
                      item.current ? "text-white" : "text-[#f2b631]"
                    }`}
                  >
                    {item.year}
                  </p>
                  <p className="mt-2 text-sm sm:text-[0.95rem] font-bold leading-snug text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs sm:text-[0.82rem] leading-relaxed text-white/70">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-surface="cream" aria-labelledby="contact-info" className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Contact Information</p>
              <h2 id="contact-info" className="display mt-2 text-[clamp(1.8rem,4vw,2.8rem)]">Get in touch.</h2>
            </div>
            <Link href="/contact" className="btn btn-primary">Book a trial class</Link>
          </div>

          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#2a241b] bg-[#14120e] p-6">
              <dt className="kicker !text-marigold">Call</dt>
              <dd className="mt-2">
                <a href={`tel:${s.phone}`} className="display text-2xl text-[#f5f0e8] hover:text-marigold">
                  {s.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="rounded-2xl border border-[#2a241b] bg-[#14120e] p-6">
              <dt className="kicker !text-marigold">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${s.email}`} className="break-all font-bold text-[#f5f0e8] underline underline-offset-4 hover:text-marigold">
                  {s.email}
                </a>
              </dd>
            </div>
            <div className="rounded-2xl border border-[#2a241b] bg-[#14120e] p-6">
              <dt className="kicker !text-marigold">Where</dt>
              <dd className="mt-2 font-bold text-[#f5f0e8]">Across the USA</dd>
            </div>
            <div className="rounded-2xl border border-[#2a241b] bg-[#14120e] p-6">
              <dt className="kicker !text-marigold">Social Media</dt>
              <dd className="mt-2">
                <ul className="space-y-2 text-sm">
                  {site.socialHandles.map((sItem) => (
                    <li key={sItem.platform} className="text-[#f5f0e8]">
                      <span className="font-semibold text-[#f5f0e8]/70">{sItem.platform}: </span>
                      {sItem.url ? (
                        <a
                          href={sItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold underline underline-offset-4 hover:text-marigold"
                        >
                          {sItem.handle}
                        </a>
                      ) : (
                        <span className="font-bold">{sItem.handle}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

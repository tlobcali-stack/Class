import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/contentsathi/format.ts";
import { excerpt, listPublished } from "@/lib/contentsathi/posts.ts";
import { loadSettings } from "@/lib/settings-source";
import HeroVideo from "@/components/HeroVideo";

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

export default async function Home() {
  const [posts, s] = await Promise.all([listPublished().then((all) => all.slice(0, 3)), loadSettings()]);

  return (
    <>
      {/* ══ HERO: Unified Card matching format with original video ══ */}
      <section data-surface="cream" className="overflow-hidden pt-4 pb-14 sm:pt-6 sm:pb-20">
        <div className="mx-auto max-w-[940px] px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#14120e] p-5 sm:p-8 md:p-10 shadow-2xl border border-[#2a241b]">
            {/* Ambient golden glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 h-44 w-96 -translate-x-1/2 rounded-full bg-[#f9daac]/15 blur-3xl"
            />

            {/* 1. Card Top Kicker (Bold & Big) */}
            <p className="relative z-10 text-center text-sm sm:text-lg md:text-xl font-extrabold tracking-[0.25em] uppercase text-[#d3bb8f] mb-4 sm:mb-6">
              THE LEGENDS OF BOLLYWOOD
            </p>

            {/* 2. Original Video Container (keeps native MP4 video) */}
            <div className="relative z-10">
              <HeroVideo posterSrc="/images/nataraja-hero.jpg" alt="The Legends of Bollywood dance reel" />
            </div>

            {/* 3. Title, Description & CTA (Bold & Big) */}
            <div className="relative z-10 mt-6 sm:mt-8 text-center">
              <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold tracking-tight text-[#f9daac] leading-[1.15]">
                Come and Feel the Difference
              </h1>
              <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-base sm:text-xl md:text-2xl font-medium sm:font-semibold leading-relaxed text-[#f0ece4] drop-shadow-sm">
                Where every step tells a story, every rhythm celebrates culture, and every dancer discovers their own magic.
              </p>
              <div className="mt-6 sm:mt-8">
                <Link
                  href="/contact"
                  className="inline-block font-extrabold text-sm sm:text-lg md:text-xl tracking-[0.22em] uppercase text-[#d3bb8f] hover:text-[#f9daac] transition-all py-2 px-5 hover:underline underline-offset-8 hover:scale-105"
                >
                  BOOK A TRIAL CLASS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ YOUR TEACHER: MEET TOOLIEKA (Mockup Layout) ══ */}
      <section className="bg-[#11132a] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1140px] px-5 py-20 sm:px-8 md:py-28">
          {/* Top 2-Column Split: Arched Photo + Bio/Stats */}
          <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16">
            {/* Left: Arched Performance Photo Frame + 13+ Badge */}
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle Gold Arch Outline Offset */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 right-3 bottom-2 rounded-t-[12rem] rounded-b-lg border border-[#f2b631]/45"
              />
              {/* Main Arched Photo */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[12rem] rounded-b-lg bg-[#191c3a] shadow-2xl">
                <Image
                  src="/images/nataraja-hero.jpg"
                  alt="Toolieka Prakash Nikam performing on stage"
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 390px, 85vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11132a]/60 via-transparent to-transparent" />
              </div>

              {/* Floating 13+ Years Badge */}
              <div className="absolute -bottom-3 -right-2 sm:bottom-3 sm:-right-5 z-20 rounded-2xl bg-[#f2b631] px-5 py-4 text-left text-[#11132a] shadow-2xl">
                <p className="text-3xl sm:text-4xl font-black leading-none tracking-tight">13+</p>
                <p className="mt-1 text-[0.7rem] sm:text-xs font-bold leading-tight">
                  years in
                  <br />
                  film &amp; stage
                </p>
              </div>
            </div>

            {/* Right: Your teacher / Meet Toolieka */}
            <div>
              <p className="font-serif italic text-lg sm:text-xl text-[#f2b631]">Your teacher</p>
              <h2 className="mt-2 text-[clamp(2.8rem,5.5vw,4.5rem)] font-black tracking-tight text-white leading-[0.95]">
                Meet
                <br />
                Toolieka.
              </h2>
              <p className="mt-6 text-lg sm:text-xl font-bold leading-snug text-white">
                Learn Bollywood dance from someone who has performed it for the camera — and on international stages.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                Toolieka is an accomplished Bollywood film-industry performer, known for her grace, striking movement, and winsome nuance. In her classes, you learn the same expression and stage presence she brings to set.
              </p>

              {/* 5,000+ Stat Bar */}
              <div className="mt-7 flex items-center gap-5 border-y border-white/15 py-5">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#f2b631]">5,000+</span>
                <span className="text-xs sm:text-sm font-bold leading-snug text-white">
                  students taught across the USA
                  <br />
                  since 2014
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/classes"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f2b631] px-7 py-3 text-sm font-extrabold text-[#11132a] shadow-lg transition-transform hover:scale-105"
                >
                  Join a class →
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-white/60 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  Read her story
                </Link>
              </div>
            </div>
          </div>

          {/* Middle: A career built on stage and screen (Horizontal Timeline) */}
          <div className="mt-20 sm:mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                A career built on stage and screen
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-[#f2b631]">
                the credentials behind every class
              </p>
            </div>

            <div className="relative mt-8 pt-2">
              {/* Connecting Horizontal Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[1.05rem] left-2 right-0 hidden h-px bg-[#f2b631]/35 lg:block"
              />
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                {careerTimeline.map((item) => (
                  <div key={item.year} className="relative">
                    {/* Timeline Node Circle */}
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

          {/* Bottom: Yellow Spotlight Banner */}
          <div className="mt-16 sm:mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#f2b631] p-7 text-[#11132a] shadow-2xl sm:p-10 md:flex-row md:items-center md:px-12">
            <div>
              <p className="font-serif italic text-xs sm:text-sm font-medium text-[#11132a]/85">
                Your spotlight moment starts here
              </p>
              <h3 className="mt-1.5 max-w-2xl text-2xl sm:text-3xl font-black tracking-tight leading-tight text-[#11132a]">
                Dance like the movies. Learn from someone who&apos;s been in them.
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#11132a] px-7 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg transition-transform hover:scale-105"
            >
              Book your first class →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ JOURNAL (only when there is something in it) ══ */}
      {posts.length > 0 && (
        <section data-surface="warm">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-24">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="kicker">Journal</p>
                <h2 className="display mt-3 text-[clamp(2rem,5vw,3.2rem)]">Latest from the studio.</h2>
              </div>
              <Link href="/blog" className="font-extrabold text-magenta underline underline-offset-4">All articles</Link>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="card block h-full p-6 hover:-translate-y-1 hover:shadow-lg">
                    <p className="kicker">{p.category}</p>
                    <p className="display mt-3 text-2xl !leading-tight">{p.title}</p>
                    <p className="mt-3 leading-relaxed text-plum/80">{excerpt(p, 120)}</p>
                    <p className="mt-4 text-sm font-bold text-plum/60">{formatDate(p.publishedAt)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ══ FINAL CTA ══ */}
      <section data-surface="sun">
        <div className="mx-auto max-w-[1280px] px-5 py-20 text-center sm:px-8 md:py-28">
          <h2 className="display mx-auto max-w-3xl text-[clamp(2.2rem,6vw,4.4rem)]">Ready to try a class?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed">Tell us who is dancing and what they would like to try. Toolieka will get back to you.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">Book a trial class</Link>
            <a href={`tel:${s.phone}`} className="btn btn-ghost">{s.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}

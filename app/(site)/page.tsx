import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/contentsathi/format.ts";
import { excerpt, listPublished } from "@/lib/contentsathi/posts.ts";
import HeroVideo from "@/components/HeroVideo";

export default async function Home() {
  const posts = (await listPublished()).slice(0, 3);

  return (
    <>
      {/* ══ HERO: Unified Card matching format with original video ══ */}
      <section data-surface="cream" className="overflow-hidden pt-4 pb-8 sm:pt-6 sm:pb-10">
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
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:py-14">
          {/* Top Left Heading */}
          <div className="mb-6 sm:mb-8 text-left">
            <p className="font-serif italic text-lg sm:text-xl text-[#f2b631]">Meet your dance guru</p>
            <h2 className="mt-1 text-[clamp(2.4rem,4.5vw,3.6rem)] font-black tracking-tight text-white leading-[0.95]">
              Ms. Toolieka
            </h2>
          </div>

          {/* 2-Column Split: Centered Arched Photo (Left) & Bio/Stats (Right) */}
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
            {/* Left: Centered Arched Performance Photo Frame + 13+ Badge */}
            <div className="mx-auto w-full max-w-[440px]">

              <div className="relative w-full">
                {/* Subtle Gold Arch Outline Offset */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 -left-2.5 right-3 bottom-2 rounded-t-[14rem] rounded-b-xl border border-[#f2b631]/45"
                />
                {/* Main Arched Photo */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[14rem] rounded-b-xl bg-[#191c3a] shadow-2xl">
                  <Image
                    src="/images/nataraja-hero.jpg"
                    alt="Toolieka Prakash Nikam performing on stage"
                    fill
                    quality={95}
                    className="object-cover object-top"
                    sizes="(min-width: 1024px) 440px, 88vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11132a]/60 via-transparent to-transparent" />
                </div>

                {/* Floating 13+ Years Badge */}
                <div className="absolute -bottom-3 -right-2 sm:bottom-4 sm:-right-4 z-20 rounded-2xl bg-[#f2b631] px-5 py-4 text-left text-[#11132a] shadow-2xl">
                  <p className="text-3xl sm:text-4xl font-black leading-none tracking-tight">13+</p>
                  <p className="mt-1 text-[0.7rem] sm:text-xs font-bold leading-tight">
                    years in
                    <br />
                    film &amp; stage
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Bio, Stat Bar & Action Button */}
            <div>
              <p className="text-lg sm:text-xl font-bold leading-snug text-white">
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

              {/* Action Button */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-white/60 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  Read her story
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom: Yellow Spotlight Banner */}
          <div className="mt-10 sm:mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#f2b631] p-7 text-[#11132a] shadow-2xl sm:p-10 md:flex-row md:items-center md:px-12">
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

      {/* ══ CONTACT INFORMATION ══ */}
      <section data-surface="sun">
        <div className="mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-8 md:py-20">
          <h2 className="display mx-auto max-w-3xl text-[clamp(2rem,5vw,3.4rem)]">Contact Information</h2>
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center space-y-3 text-base sm:text-lg font-bold">
            <p>
              Email:{" "}
              <a href="mailto:tlobcali@gmail.com" className="underline underline-offset-4 hover:opacity-80">
                tlobcali@gmail.com
              </a>
            </p>
            <p>
              WhatsApp Chat:{" "}
              <a
                href="https://wa.me/12242583880"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-80"
              >
                224.258.3880
              </a>
            </p>
            <p>Ohio, United States</p>
            <p>Hours of enquiry: Mon - Sun 10 am to 10 pm</p>
          </div>
        </div>
      </section>
    </>
  );
}

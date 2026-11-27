import Link from "next/link";
import { AUDIENCES, classesFor } from "@/lib/classes";
import { beyondClass, bio, credentials, styles } from "@/lib/content";
import { formatDate } from "@/lib/contentsathi/format.ts";
import { excerpt, listPublished } from "@/lib/contentsathi/posts.ts";
import { firstImage, loadSection } from "@/lib/media-source";
import { loadSettings } from "@/lib/settings-source";
import MediaFrame from "@/components/MediaFrame";
import HeroVideo from "@/components/HeroVideo";
import { loadSchedule } from "@/lib/schedule-source";
import { site } from "@/lib/site";
import WeekFinder, { type FinderGroup } from "@/components/WeekFinder";

export default async function Home() {
  const posts = (await listPublished()).slice(0, 3);
  const { entries, confirmed, note } = await loadSchedule();
  const [s, hero, aboutPhoto, onStage] = await Promise.all([loadSettings(), firstImage("home_hero"), firstImage("about"), loadSection("home_on_stage")]);
  const stageText = s.childrenPhotosCleared
    ? { heading: "Costumes, lights, and trophy days.", line: "Competition season — students bringing home trophies." }
    : { heading: "Costumes, lights, and stage days.", line: "Performance teams on stage and in costume." };
  const groups: FinderGroup[] = AUDIENCES.map((a) => ({ id: a.id, label: a.label, blurb: a.blurb, classes: classesFor(a.id, entries) })).filter(
    (g) => g.classes.length > 0,
  );

  return (
    <>
      {/* ══ HERO: Unified Card matching format with original video ══ */}
      <section data-surface="cream" className="overflow-hidden pt-4 pb-10 sm:pt-6 sm:pb-14">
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

      {/* ══ LOCATIONS & SCHEDULE HEADER (Rudra style) ══ */}
      <section data-surface="cream">
        <div className="mx-auto max-w-[1280px] px-5 pt-6 pb-4 text-center sm:px-8 sm:pt-8">
          <div className="inline-block rounded-2xl border-2 border-marigold/30 bg-marigold/10 px-6 py-3.5 backdrop-blur-md">
            <p className="kicker !text-marigold">USA Class Centers & Schedule</p>
            <h2 className="display mt-1 text-[clamp(1.4rem,3.2vw,2.4rem)] text-cream">
              LOCATIONS & SCHEDULE FALL 2026–27 / CALL OR TEXT {s.phoneDisplay}
            </h2>
          </div>
        </div>

        <div className="mx-auto max-w-[1280px] px-3 pb-20 sm:px-8 md:pb-28">
          <WeekFinder groups={groups} confirmed={confirmed} note={note} phone={s.phone} phoneDisplay={s.phoneDisplay} />
        </div>
      </section>

      {/* ══ STYLES ══ */}
      <section data-surface="sun">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-28">
          <p className="kicker !text-plum">Styles</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">Four ways to move.</h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {styles.map((s) => (
              <li key={s.name} className="card p-6">
                <p className="display text-2xl">{s.name}</p>
                <p className="mt-3 leading-relaxed text-plum/85">{s.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══ MEET TOOLIEKA ══ */}
      <section data-surface="warm">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-md overflow-hidden rounded-[1.75rem] border-4 border-plum">
            <MediaFrame m={aboutPhoto} sizes="(min-width: 1024px) 34vw, 92vw" />
          </div>
          <div>
            <p className="kicker">Your teacher</p>
            <h2 className="display mt-3 text-[clamp(2rem,5vw,3.4rem)]">Meet Toolieka.</h2>
            <p className="mt-6 text-lg leading-relaxed">{bio.lead}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t-2 border-plum pt-8">
              {credentials.map((c) => (
                <div key={c.label}>
                  <dt className="display text-4xl text-magenta">{c.value}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{c.label}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="btn btn-ghost mt-9">Read her story</Link>
          </div>
        </div>
      </section>

      {/* ══ ON STAGE ══ */}
      <section data-surface="plum">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-28">
          <p className="kicker">On stage</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">{stageText.heading}</h2>
          <p className="mt-5 max-w-xl text-cream/80">{stageText.line}</p>
          <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {onStage.map((m) => (
              <li key={m.key} className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-marigold">
                <MediaFrame m={m} sizes="(min-width: 768px) 25vw, 46vw" />
              </li>
            ))}
          </ul>
          <Link href="/gallery" className="btn btn-ghost mt-10">See the gallery</Link>
        </div>
      </section>

      {/* ══ BEYOND THE CLASSROOM ══ */}
      <section data-surface="cream">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 md:py-24">
          <p className="kicker">Beyond the classroom</p>
          <p className="display mt-4 max-w-3xl text-[clamp(1.6rem,3.6vw,2.6rem)] !leading-[1.1]">{beyondClass}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Ask about an event</Link>
            {site.weddingsUrl && (
              <a href={site.weddingsUrl} className="btn btn-ghost">Wedding choreography</a>
            )}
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

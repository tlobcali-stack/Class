import type { Metadata } from "next";
import Link from "next/link";
import { loadSettings } from "@/lib/settings-source";
import { beyondClass } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events & Performances",
  description: "Workshops, annual showcases, competitions, wedding choreography, and community stage performances by The Legends of Bollywood.",
  alternates: { canonical: "/events" },
};

const upcomingEvents = [
  {
    title: "Annual Bollywood Dance Showcase 2026–27",
    category: "Recital & Stage Show",
    date: "Spring Season 2027",
    location: "Bay Area / California Main Stage",
    description:
      "A grand theatrical celebration featuring students of all age groups, dazzling costumes, classical & fusion choreography, and special celebrity guest appearances.",
  },
  {
    title: "Bollywood & Semi-Classical Masterclass Series",
    category: "Intensive Workshop",
    date: "Monthly Sessions",
    location: "Studio Locations & Online Live Stream",
    description:
      "Deep dive into cinematic expressions (Abhinaya), intricate footwork, and fluid Bollywood choreography taught by Toolieka Prakash Nikam.",
  },
  {
    title: "Competition Team Auditions",
    category: "Competitive Team",
    date: "Fall 2026",
    location: "Selected Class Centers",
    description:
      "Auditions for national and regional dance championships. Represent The Legends of Bollywood on prestigious stages across the USA.",
  },
  {
    title: "Wedding Choreography, Sangeet & Private Events",
    category: "Bespoke Performance",
    date: "Year-Round Bookings",
    location: "On-site across USA & Virtual Coaching",
    description:
      "Custom concept choreography for brides, grooms, family groups, corporate galas, and community festivals. Tailored to your music choices.",
  },
];

export default async function EventsPage() {
  const s = await loadSettings();

  return (
    <>
      <section data-surface="cream" className="pb-8 pt-8 sm:pb-10 sm:pt-10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="kicker !text-marigold rise">Performances &amp; Gatherings</p>
          <h1 className="display rise rise-2 mt-2 text-[clamp(2rem,4.5vw,3.2rem)] font-black text-[#f5f0e8]">
            Events &amp; Showcases
          </h1>
          <p className="rise rise-3 mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-[#e6dfd3]">
            From vibrant annual showcases and competition stage lights to intensive masterclasses and bespoke sangeet celebrations.
          </p>
        </div>
      </section>

      <section data-surface="warm" className="border-t-2 border-plum py-10 sm:py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.title}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#3a3022] bg-[#14120e] p-5 sm:p-6 shadow-xl transition-all hover:-translate-y-0.5 hover:border-marigold/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="chip border-marigold/50 bg-marigold/15 !text-marigold text-xs font-bold uppercase tracking-wider">
                      {evt.category}
                    </span>
                    <span className="text-xs font-semibold text-[#d3bb8f] tracking-wide">{evt.date}</span>
                  </div>
                  <h2 className="display mt-3 text-xl sm:text-2xl font-extrabold text-[#f9daac]">{evt.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#d3bb8f]/90">📍 {evt.location}</p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#f5f0e8]">{evt.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#2a241b]">
                  <Link
                    href="/contact"
                    className="inline-block text-xs sm:text-sm font-extrabold tracking-wider uppercase text-marigold hover:underline underline-offset-4"
                  >
                    Inquire or Register →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ══ BEYOND THE CLASSROOM ══ */}
          <div className="mt-8 sm:mt-10 rounded-2xl border border-[#3a3022] bg-[#14120e] p-6 sm:p-8 shadow-2xl">
            <p className="kicker !text-marigold">Beyond the Classroom</p>
            <p className="display mt-2 text-[clamp(1.4rem,3vw,2.1rem)] !leading-[1.2] text-[#f9daac]">{beyondClass}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary !px-6">
                Ask about an event
              </Link>
              {site.weddingsUrl && (
                <a href={site.weddingsUrl} className="btn btn-ghost !px-6 border-[#f5f0e8]/35 !text-[#f5f0e8] hover:bg-white/10">
                  Wedding choreography
                </a>
              )}
            </div>
          </div>

          <div className="mt-8 sm:mt-10 text-center rounded-2xl border-2 border-marigold/35 bg-[#17140f] p-6 sm:p-8">
            <h3 className="display text-xl sm:text-2xl font-extrabold text-marigold">Have an upcoming event or celebration?</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm sm:text-base text-[#f5f0e8]">
              Contact us for custom wedding choreography, corporate performances, or private workshop bookings.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-primary !px-7">
                Book Event Consultation
              </Link>
              <a href={`tel:${s.phone}`} className="btn btn-ghost !px-6 border-[#f5f0e8]/35 !text-[#f5f0e8] hover:bg-white/10">
                Call {s.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

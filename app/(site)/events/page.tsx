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
      <section data-surface="cream" className="pb-16 pt-12 sm:pt-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="kicker !text-marigold rise">Performances & Gatherings</p>
          <h1 className="display rise rise-2 mt-3 text-[clamp(2.4rem,6vw,4.5rem)] text-cream">
            Events & Showcases
          </h1>
          <p className="rise rise-3 mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-cream/80">
            From vibrant annual showcases and competition stage lights to intensive masterclasses and bespoke sangeet celebrations.
          </p>
        </div>
      </section>

      <section data-surface="warm" className="border-t-2 border-plum py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.title}
                className="relative overflow-hidden rounded-[2rem] border border-[#2a241b] bg-[#14120e] p-7 sm:p-9 shadow-xl transition-transform hover:-translate-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chip border-marigold/40 bg-marigold/10 !text-marigold text-xs font-bold uppercase tracking-wider">
                    {evt.category}
                  </span>
                  <span className="text-xs font-semibold text-cream/70 tracking-wide">{evt.date}</span>
                </div>
                <h2 className="display mt-4 text-2xl sm:text-3xl text-[#f9daac]">{evt.title}</h2>
                <p className="mt-1 text-sm font-medium text-cream/60">📍 {evt.location}</p>
                <p className="mt-4 leading-relaxed text-cream/85">{evt.description}</p>
                <div className="mt-6 pt-4 border-t border-[#2a241b]">
                  <Link
                    href="/contact"
                    className="inline-block text-sm font-extrabold tracking-wider uppercase text-marigold hover:underline underline-offset-4"
                  >
                    Inquire or Register →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ══ BEYOND THE CLASSROOM ══ */}
          <div className="mt-16 rounded-[2rem] border border-[#2a241b] bg-[#14120e] p-8 sm:p-12 shadow-2xl">
            <p className="kicker !text-marigold">Beyond the Classroom</p>
            <p className="display mt-4 text-[clamp(1.6rem,3.5vw,2.5rem)] !leading-[1.2] text-[#f9daac]">{beyondClass}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary !px-7">
                Ask about an event
              </Link>
              {site.weddingsUrl && (
                <a href={site.weddingsUrl} className="btn btn-ghost !px-6 border-cream/30 text-cream">
                  Wedding choreography
                </a>
              )}
            </div>
          </div>

          <div className="mt-16 text-center rounded-[2rem] border-2 border-marigold/30 bg-[#17140f] p-8 sm:p-12">
            <h3 className="display text-2xl sm:text-3xl text-marigold">Have an upcoming event or celebration?</h3>
            <p className="mx-auto mt-3 max-w-xl text-base text-cream/85">
              Contact us for custom wedding choreography, corporate performances, or private workshop bookings.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn btn-primary !px-8">
                Book Event Consultation
              </Link>
              <a href={`tel:${s.phone}`} className="btn btn-ghost !px-6 border-cream/30 text-cream">
                Call {s.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

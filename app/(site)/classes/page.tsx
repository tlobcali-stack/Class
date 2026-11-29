import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AUDIENCES, DAY_NAMES, classesFor } from "@/lib/classes";
import { loadSchedule } from "@/lib/schedule-source";
import { loadSettings } from "@/lib/settings-source";

const classSections = [
  {
    id: "kids",
    title: "KIDS",
    image: "/images/kids-gold-stage.jpg",
    alt: "Young dancers in gold, orange and blue costumes on stage",
    groups: [
      {
        times: ["TUE - 5:30 PM - 6:30 PM", "THU - 5:30 PM - 6:30 PM"],
        location: "11435 Reed Hartman Hwy, Cincinnati, OH 45241",
      },
      {
        times: ["SAT - 11:00 AM - 12:00 PM", "SUN - 11:00 AM - 12:00 PM"],
        location: "7379 Squire Ct, West Chester, OH 45069",
      },
    ],
  },
  {
    id: "teens",
    title: "TEEN",
    image: "/images/team-white-jackets.jpg",
    alt: "Teen performance team in white jackets",
    groups: [
      {
        times: ["TUE - 6:30 PM - 7:30 PM", "THU - 6:30 PM - 7:30 PM"],
        location: "11435 Reed Hartman Hwy, Cincinnati, OH 45241",
      },
      {
        times: ["SAT - 12:00 PM - 1:00 PM", "SUN - 12:00 PM - 1:00 PM"],
        location: "7379 Squire Ct, West Chester, OH 45069",
      },
    ],
  },
  {
    id: "adults",
    title: "ADULTS",
    image: "/images/magenta-saree-team.jpg",
    alt: "Adult dancers in magenta sarees",
    groups: [
      {
        times: ["TUE - 7:30 PM - 8:30 PM", "THU - 7:30 PM - 8:30 PM"],
        location: "11435 Reed Hartman Hwy, Cincinnati, OH 45241",
      },
      {
        times: ["SAT - 1:00 PM - 2:00 PM", "SUN - 1:00 PM - 2:00 PM"],
        location: "7379 Squire Ct, West Chester, OH 45069",
      },
    ],
  },
] as const;

const danceStyles = [
  {
    name: "Semi Classical",
    description:
      "Semi-classical dance is a form of expression that requires your body to move widely while still retaining grace, speed, and expression. It’s interesting how this dance style deviates from what is referred to as a stylized structure in classical dance. Semi-classical dance styles don’t have as intricate or complex steps as pure classical styles. Students can easily learn these simpler semi-classical dances while maintaining the authenticity of the Indian dance form. It’s a unique combination of kathak, Bollywood & Indian Classical. An essential part of the semi-classical dance form is Mudras hand movements, Facial Expression, Footwork & understanding of Taal musical beats.",
  },
  {
    name: "Bollywood",
    description:
      "This Indian dance style has emerged from the Hindi Film industry, which is known as Bollywood. It is a mixture of different dance styles. This style includes Indian Folk, Kathak, and modern dancing. Indian classical dance, as well as many other dance styles, are incorporated into the modern Bollywood dance style. The dance features numerous formations, beautiful natural settings or elaborates architectural settings, a sizable number of background dancers, and vibrant costumes. The Bollywood dance style is one of the most popular dance styles incorporating a fusion of almost dance styles in it.",
  },
  {
    name: "Indian Folk - (Lavani, Garba-Raas, Ghoomar, Bhangra)",
    description:
      "The artistic gestures and postures of Indian folk dance are creating work that is accompanied by the rhythmic beats of vocal or instrumental music. Indian folk dance is simple without being naive and has a long history. The history of Indian folk dance goes back in history with many traditional dance forms accustomed to it. It is natural and novel to think of folk dance as expressing emotion. The overall impact of the overwhelming buoyancy of spirit and the eloquent, effortless prose outweighs the grace of the individual dancer or the virtuosity of the isolated prose.",
  },
  {
    name: "Indo Fusion",
    description:
      "One of the most admired art forms in the nation is Indian Fusion Dance, which is a very intricate form of expression. To be adaptable to various genres of music, themes, and moods, the fusion dance style was developed. Fashion gradually began to provide more room for personal experimentation, spontaneity, and creativity. As a result, Indian Fusion Dance has gained popularity across the nation since its inception. The idea of Indian Fusion Dance is relatively new, and it has influenced several other performing arts disciplines, including music and theater.",
  },
] as const;

export const metadata: Metadata = {
  title: "Classes",
  description: "Bollywood, semi-classical, Indo-fusion and hip-hop classes for kids, teens and adults — listed by who they are for.",
  alternates: { canonical: "/classes" },
};

export default async function Classes() {
  const s = await loadSettings();
  const { entries, confirmed, note } = await loadSchedule();
  const audiences = AUDIENCES.filter((a) => a.id !== "open" && classesFor(a.id, entries).length > 0);
  return (
    <>
      <section data-surface="cream">
        <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-8 sm:px-8 md:pb-10 md:pt-10">
          <h1 className="display rise text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-marigold">
            Classes
          </h1>
          <p className="rise rise-2 mt-1.5 text-base sm:text-lg font-medium text-plum/80">
            Find the right class.
          </p>

          {!confirmed && (
            <div role="note" className="rise rise-3 mt-5 max-w-2xl rounded-2xl border-2 border-plum bg-cream-warm p-4 sm:p-5">
              <p className="font-extrabold">Call to confirm days and times.</p>
              <p className="mt-1 leading-relaxed">
                This is the programme as it has been listed, and it can change. For the full schedule and class locations, call{" "}
                <a href={`tel:${s.phone}`} className="font-extrabold text-magenta underline underline-offset-4">{s.phoneDisplay}</a>.
              </p>
            </div>
          )}

          {note && (
            <p role="note" className="rise rise-3 mt-4 max-w-2xl rounded-2xl border-2 border-plum bg-marigold px-5 py-3 font-bold">
              {note}
            </p>
          )}

          <nav aria-label="Jump to" className="rise rise-3 mt-5 flex flex-wrap gap-2">
            {audiences.map((a) => (
              <a key={a.id} href={`#${a.id}`} className="chip hover:bg-plum hover:text-cream">{a.label}</a>
            ))}
          </nav>
        </div>
      </section>

      {/* ══ DANCE STYLES ══ */}
      <section data-surface="warm" className="border-t-2 border-plum">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:py-12">
          <h2 className="display text-[clamp(1.75rem,3.5vw,2.5rem)] font-black tracking-tight text-marigold">
            Dance Styles
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {danceStyles.map((st) => (
              <li
                key={st.name}
                className="relative overflow-hidden rounded-2xl border border-[#2a241b] bg-[#14120e] p-6 sm:p-8 shadow-xl transition-all hover:border-marigold/50"
              >
                <h3 className="display text-2xl sm:text-3xl font-extrabold text-[#f9daac]">{st.name}</h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#f5f0e8]">{st.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══ KIDS, TEEN, ADULTS SCHEDULE SECTIONS ══ */}
      {classSections.map((sec, idx) => (
        <section
          key={sec.id}
          id={sec.id}
          data-surface={idx % 2 === 0 ? "cream" : "warm"}
          className="scroll-mt-20 border-t border-white/10"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 md:py-16">
            <div className="grid overflow-hidden rounded-2xl border border-[#2a241b] bg-white text-[#14120e] shadow-2xl md:grid-cols-2">
              <div className="relative min-h-[280px] md:min-h-[420px]">
                <Image
                  src={sec.image}
                  alt={sec.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 95vw"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#5c5346]">
                  Weekly Classes
                </p>
                <h2 className="display mt-2 text-3xl sm:text-4xl font-black tracking-tight text-[#14120e]">
                  {sec.title}
                </h2>
                <div className="mt-6 space-y-6">
                  {sec.groups.map((grp) => (
                    <div key={grp.location} className="space-y-1.5 border-l-4 border-marigold pl-4">
                      {grp.times.map((t) => (
                        <p key={t} className="text-sm sm:text-base font-extrabold tracking-wide text-[#14120e]">
                          {t}
                        </p>
                      ))}
                      <p className="pt-1 text-sm font-medium text-[#4a4236]">
                        <span className="font-bold text-[#14120e]">Location - </span>
                        {grp.location}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-marigold px-7 py-3 text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#14120e] shadow-md transition hover:brightness-95"
                  >
                    REGISTER NOW
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {audiences.filter((a) => a.id === "team").map((a) => (
        <section key={a.id} id={a.id} data-surface="warm" className="scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 md:py-20">
            <h2 className="display text-[clamp(1.8rem,4vw,3rem)]">{a.label}</h2>
            <p className="mt-2 max-w-xl text-plum/80">{a.blurb}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {classesFor(a.id, entries).map((c) => (
                <li key={`${c.day}-${c.name}`} className="card p-5">
                  <p className="kicker">{DAY_NAMES[c.day]} · {c.time}{c.clock ? ` · ${c.clock}` : ""}</p>
                  <p className="display mt-2 text-2xl !leading-tight">{c.name}</p>
                  <p className="mt-2 font-bold text-plum/80">{c.level}</p>
                  {c.location && <p className="mt-1 text-sm text-plum/70">{c.location}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section data-surface="sun">
        <div className="mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-8 md:py-24">
          <h2 className="display mx-auto max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">Not sure which one?</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">Say who is dancing and what they have done before. Toolieka will point you to the right class.</p>
          <Link href="/contact" className="btn btn-primary mt-8">Book a trial class</Link>
        </div>
      </section>
    </>
  );
}

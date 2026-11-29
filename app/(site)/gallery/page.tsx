import type { Metadata } from "next";
import MediaGrid from "@/components/MediaGrid";
import MediaFrame from "@/components/MediaFrame";
import { GalleryLightboxProvider, LightboxTrigger } from "@/components/GalleryLightbox";
import { loadSection } from "@/lib/media-source";
import { loadSettings } from "@/lib/settings-source";
import { onScreenPhotos } from "@/lib/photos";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs from class, stage and competition season.",
  alternates: { canonical: "/gallery" },
};

/** What the gallery shows and in what order is set in the admin panel (Layout → each gallery section). */
export default async function Gallery() {
  const [main, onStage, s] = await Promise.all([
    loadSection("gallery"),
    loadSection("home_on_stage"),
    loadSettings(),
  ]);
  const stageText = s.childrenPhotosCleared
    ? { heading: "Costumes, lights, and trophy days.", line: "Competition season — students bringing home trophies." }
    : { heading: "Costumes, lights, and stage days.", line: "Performance teams on stage and in costume." };
  const allLightboxImages = [
    ...onStage.filter((m) => m.kind === "image").map((m) => ({ src: m.url, alt: m.alt })),
    ...main.filter((m) => m.kind === "image").map((m) => ({ src: m.url, alt: m.alt })),
    ...onScreenPhotos.map((ph) => ({ src: ph.src, alt: ph.alt })),
  ];
  return (
    <GalleryLightboxProvider images={allLightboxImages}>
      <section data-surface="cream">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 sm:px-8 md:pb-24 md:pt-10">
          <h1 className="display rise text-[clamp(2.2rem,4.5vw,3.4rem)] font-black tracking-tight text-marigold">
            Gallery
          </h1>
          <p className="rise rise-2 mt-2 text-lg sm:text-xl font-semibold text-plum/85">
            This is how beautiful we look together.
          </p>

          {/* ══ ON STAGE HIGHLIGHTS ══ */}
          {onStage.length > 0 && (
            <div className="mt-14 rounded-[2rem] border border-[#2a241b] bg-[#14120e] p-6 sm:p-10 shadow-2xl">
              <p className="kicker !text-marigold">On Stage</p>
              <h2 className="display mt-2 text-[clamp(1.8rem,4vw,3.2rem)] text-[#f9daac]">{stageText.heading}</h2>
              <p className="mt-3 max-w-xl text-cream/80">{stageText.line}</p>
              <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {onStage.map((m) => (
                  <li
                    key={m.key}
                    className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-marigold/60 bg-[#07070a] shadow-xl transition-all hover:scale-[1.02] hover:border-marigold"
                  >
                    {m.kind === "image" ? (
                      <LightboxTrigger src={m.url} alt={m.alt}>
                        <MediaFrame m={m} sizes="(min-width: 768px) 25vw, 46vw" />
                      </LightboxTrigger>
                    ) : (
                      <MediaFrame m={m} sizes="(min-width: 768px) 25vw, 46vw" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-14">
            <MediaGrid items={main} />
          </div>

          <section aria-labelledby="on-screen" className="mt-20 border-t-2 border-plum pt-12">
            <h2 id="on-screen" className="display text-[clamp(1.8rem,4vw,2.8rem)]">ON SCREEN &amp; ON STAGE</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-plum/80">
              Moments from films, television and live performances that have shaped Toolieka&apos;s journey in the Indian Film Industry &amp; beyond.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {onScreenPhotos.map((ph) => (
                <li
                  key={ph.src}
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-marigold/60 bg-[#07070a] shadow-xl transition-all hover:scale-[1.02] hover:border-marigold"
                >
                  <LightboxTrigger src={ph.src} alt={ph.alt}>
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      className="object-cover object-top"
                      sizes="(min-width: 768px) 25vw, 46vw"
                    />
                  </LightboxTrigger>
                </li>
              ))}
              <li className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-marigold/60 bg-[#07070a] shadow-xl">
                <video
                  src="/videos/on-screen-clip.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </li>
            </ul>
          </section>
        </div>
      </section>
    </GalleryLightboxProvider>
  );
}

"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings-builtin";

export default function Footer({ showJournal: _showJournal = false, settings: _s }: { showJournal?: boolean; settings: SiteSettings }) {
  const pathname = usePathname();
  const isEventsPage = pathname === "/events" || pathname.startsWith("/events/");
  const isGalleryPage = pathname === "/gallery" || pathname.startsWith("/gallery/");
  const isContactPage = pathname === "/contact" || pathname.startsWith("/contact/");
  const isAboutPage = pathname === "/about" || pathname.startsWith("/about/");

  const image = isEventsPage
    ? {
        src: "/images/wedding-choreographer-events.jpg",
        alt: "Your Wedding Choreographer Ms. Toolieka",
        width: 1024,
        height: 682,
      }
    : isGalleryPage
      ? {
          src: "/images/lavani-gallery-bottom.jpg",
          alt: "Toolieka performing Lavani on stage in traditional nauvari saree",
          width: 640,
          height: 427,
        }
      : isContactPage
        ? {
            src: "/images/flags-contact-bottom.jpg",
            alt: "Grand stage performance with colourful flags and The Legends of Bollywood backdrop",
            width: 1024,
            height: 640,
          }
        : isAboutPage
          ? {
              src: "/images/about-bottom.jpg",
              alt: "Toolieka smiling in traditional Maharashtrian nauvari saree",
              width: 414,
              height: 427,
            }
          : {
              src: "/images/trophies-stage-bottom.jpg",
              alt: `${site.brand} performers celebrating on stage with trophies`,
              width: 1024,
              height: 768,
            };

  return (
    <footer className="bg-[#0c0c11] pb-20 md:pb-0">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8 sm:py-8">
        <div className={`${isAboutPage ? "mx-auto max-w-lg " : ""}overflow-hidden rounded-2xl sm:rounded-3xl border border-[#2a241b] shadow-2xl`}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            quality={95}
            className="block h-auto w-full object-cover"
            sizes="(min-width: 1280px) 1216px, 94vw"
          />
        </div>
      </div>
    </footer>
  );
}

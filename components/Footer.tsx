import Image from "next/image";
import { site } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings-builtin";

export default function Footer({ showJournal: _showJournal = false, settings: _s }: { showJournal?: boolean; settings: SiteSettings }) {
  return (
    <footer className="bg-[#0c0c11] pb-20 md:pb-0">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-12">
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#2a241b] shadow-2xl">
          <Image
            src="/images/trophies-stage-bottom.jpg"
            alt={`${site.brand} performers celebrating on stage with trophies`}
            width={1024}
            height={768}
            quality={95}
            className="block h-auto w-full object-cover"
            sizes="(min-width: 1280px) 1216px, 94vw"
          />
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import TrialForm from "@/components/TrialForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a trial class",
  description: "Ask for a trial class: say who is dancing and what they would like to try.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section data-surface="cream">
      <div className="mx-auto grid max-w-[1280px] gap-14 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker rise">Contact</p>
          <h1 className="display rise rise-2 mt-3 text-[clamp(2.4rem,6vw,4.4rem)]">Book a trial class.</h1>
          <p className="rise rise-3 mt-6 text-lg leading-relaxed">
            Tell us who is dancing and what they would like to try. For the full schedule and class locations, the quickest way is to call.
          </p>

          <div className="rise rise-3 mt-10 rounded-2xl border border-[#2a241b] bg-[#14120e] p-6">
            <p className="kicker !text-marigold">Social Media</p>
            <ul className="mt-3 space-y-2 text-base">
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
          </div>
        </div>
        <div className="card p-6 sm:p-8">
          <TrialForm />
        </div>
      </div>
    </section>
  );
}

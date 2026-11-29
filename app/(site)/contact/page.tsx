import type { Metadata } from "next";
import TrialForm from "@/components/TrialForm";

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
        </div>
        <div className="card p-6 sm:p-8">
          <TrialForm />
        </div>
      </div>
    </section>
  );
}

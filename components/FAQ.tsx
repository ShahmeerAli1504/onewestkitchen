import { faqs } from "@/lib/faq";
import Reveal from "./Reveal";

/** Visible FAQ (native <details>, works without JS). Matches the FAQPage structured data. */
export default function FAQ() {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="relative bg-[#101010] py-28 md:py-40">
      <Reveal className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="rv eyebrow text-flame">Good to know</p>
          <h2 className="display mt-5 text-6xl leading-[0.9] md:text-7xl">
            <span className="block overflow-hidden"><span className="rv-line block">Questions?</span></span>
            <span className="block overflow-hidden"><span className="rv-line block text-flame">Answered.</span></span>
          </h2>        </div>
        <div className="lg:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="rv group border-b border-offwhite/10 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold text-offwhite marker:hidden [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-offwhite/20 text-flame transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-offwhite/70">{f.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

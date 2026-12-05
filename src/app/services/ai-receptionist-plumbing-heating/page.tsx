import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const path = "/services/ai-receptionist-plumbing-heating";
const title = "AI Receptionist for UK Plumbers & Heating Engineers";
const description =
  "Catch missed and after-hours calls, route urgent enquiries and follow up in GoHighLevel. Set up for your plumbing or heating business by Lawrence Oluwatobi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}${path}`,
    locale: "en_GB",
    type: "website",
  },
};

const bookingUrl = siteConfig.contact.calendar;

const examples = [
  {
    number: "01",
    quote: "We’ve got no hot water. Can someone call me back?",
    label: "Urgent enquiry",
    outcome:
      "Capture their postcode, callback number and the issue. If it meets your urgent-call rules, alert the person on call. If nobody is available, follow the fallback you agreed, without promising a visit.",
  },
  {
    number: "02",
    quote: "Can I book my annual boiler service?",
    label: "Routine booking",
    outcome:
      "Confirm the address is in your service area. Offer a slot only if the calendar and booking rules allow it. Otherwise, log a callback so your office can confirm availability.",
  },
  {
    number: "03",
    quote: "I need a quote for a new boiler.",
    label: "Quote enquiry",
    outcome:
      "Capture enough detail for a useful callback and assign the enquiry to your team. Record the next action in GoHighLevel so the lead doesn’t sit in a transcript.",
  },
];

const questions = [
  {
    question: "Can I keep my existing phone number?",
    answer:
      "Usually, yes. If your phone provider supports it, forward unanswered, busy or out-of-hours calls from your existing number. I check that with you before any call routing changes.",
  },
  {
    question: "Can it book jobs, or does it only take messages?",
    answer:
      "It can do either. For work with defined rules and a connected calendar, it can book from available slots. For work that needs an estimate, a technician’s judgement or a call from the office, it can capture the details and create a callback instead.",
  },
  {
    question: "What happens if the caller says it’s urgent?",
    answer:
      "The receptionist follows your agreed rules for alerting a person. It doesn’t diagnose the problem, act as an emergency service or promise that someone is on the way. We agree and test the fallback if the first person doesn’t answer.",
  },
  {
    question: "What goes into GoHighLevel after the call?",
    answer:
      "The workflow can save the caller’s contact details, postcode, job type and agreed next action. It can then create or update the relevant lead, assign a callback or record a booking, depending on how your pipeline is set up.",
  },
  {
    question: "What do you test before switching it on?",
    answer:
      "We run example calls for an urgent enquiry, a routine booking, an out-of-area postcode and an unavailable team member. I check where each one ends up and who sees it before it goes onto your live phone line.",
  },
];

export default function PlumbingHeatingReceptionistPage() {
  return (
    <div className="bg-[#f6f0e5] text-[#211e1b]">
      <section className="relative isolate overflow-hidden border-b border-[#211e1b]/15 pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-16 -z-10 select-none font-display text-[16rem] font-bold leading-none text-[#b92e37]/5 sm:text-[27rem]"
        >
          01
        </div>
        <div className="container grid max-w-6xl items-end gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#a0252d]">
              Call answering &amp; GoHighLevel setup
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl">
              AI receptionist for UK plumbing and heating businesses
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              When you’re on a job, the next caller shouldn’t have to try three
              more plumbers.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-[#514743]">
              I’m Lawrence, an independent automation specialist. I connect your
              phone line to GoHighLevel so a missed call can end with a callback
              assigned, an urgent enquiry routed or a routine job booked.
            </p>
            <a
              href={bookingUrl}
              className="mt-7 inline-flex min-h-12 items-center rounded-md bg-[#a0252d] px-5 py-3 font-semibold text-white hover:bg-[#841f26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Book a 30-minute call
            </a>
          </div>
          <aside className="rounded-2xl border border-[#211e1b]/15 bg-[#211e1b] p-6 text-[#f6f0e5] shadow-xl sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9699]">
              Example workflow
            </p>
            <p className="mb-6 mt-3 font-display text-2xl font-bold">
              From missed call to assigned callback
            </p>
            <ol className="divide-y divide-white/15 text-sm">
              {[
                ["01", "Call diverted", "Your team is busy or the office is closed."],
                ["02", "Details captured", "Issue, postcode and callback number."],
                ["03", "Next action assigned", "A GoHighLevel task goes to the right person."],
              ].map(([number, label, detail]) => (
                <li key={number} className="grid grid-cols-[2rem_1fr] gap-3 py-3">
                  <span className="font-mono text-[#ff9699]">{number}</span>
                  <span>
                    <strong className="block">{label}</strong>
                    <span className="text-[#ded3c6]">{detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="container max-w-6xl py-14 sm:py-20" aria-labelledby="scenarios">
        <h2 id="scenarios" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Three calls. Three different next steps.
        </h2>
        <p className="mt-3 max-w-xl text-[#514743]">
          A boiler service, an urgent callback and a replacement quote shouldn’t
          land in the same queue with the same instructions.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {examples.map((example) => (
            <article key={example.number} className="rounded-2xl border border-[#211e1b]/15 bg-white/40 p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a0252d]">
                {example.number} / {example.label}
              </p>
              <h3 className="my-3 font-display text-xl font-bold">{example.quote}</h3>
              <p className="leading-relaxed text-[#514743]">{example.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#211e1b]/15 bg-white/35" aria-labelledby="questions">
        <div className="container max-w-6xl py-14 sm:py-20">
          <h2 id="questions" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Before you forward a single call
          </h2>
          <dl className="mt-8 max-w-3xl divide-y divide-[#211e1b]/15">
            {questions.map(({ question, answer }) => (
              <div key={question} className="py-5">
                <dt className="font-display text-xl font-bold">{question}</dt>
                <dd className="mt-2 leading-relaxed text-[#514743]">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container max-w-6xl py-14 sm:py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Where does your next missed call go?
        </h2>
        <p className="mb-6 mt-3 max-w-xl text-[#514743]">
          Bring one example of a call your team missed. We’ll map what should
          happen next and decide what’s worth automating.
        </p>
        <a href={bookingUrl} className="font-semibold text-[#a0252d] underline underline-offset-4">
          Book a 30-minute call with Lawrence
        </a>
        <span className="mx-3 text-[#514743]" aria-hidden="true">/</span>
        <Link href="/services" className="font-semibold text-[#514743] underline underline-offset-4">
          Explore all services
        </Link>
      </section>
    </div>
  );
}

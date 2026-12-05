import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronDown, CircleCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { CallDesk } from "./CallDesk";
import s from "./landing.module.css";

const path = "/services/ai-receptionist-plumbing-heating";
const title = "AI Receptionist for UK Plumbers & Heating Engineers";
const description =
  "Catch missed and after-hours calls, route urgent enquiries and follow up in GoHighLevel. Set up for your plumbing or heating business by Lawrence Oluwatobi.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: `${siteConfig.url}${path}`, locale: "en_GB", type: "website" },
};

const bookingUrl = siteConfig.contact.calendar;
const checks = [
  ["Start with your phone line", "Keep your existing number where forwarding is supported. Start with the calls you miss, not a replacement for your office."],
  ["Decide what happens after the ring", "Set your service area, booking rules and who takes urgent calls. Each enquiry gets a clear next step in GoHighLevel."],
  ["Test it before anyone calls", "We test a routine job, a call outside your service area and an urgent handoff when nobody answers. You see where each one lands."],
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
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="trades-title">
        <div className={s.shell + " " + s.heroGrid}>
          <div className={s.pitch}>
            <p className={s.kicker}><span />AI receptionist for UK trades</p>
            <h1 id="trades-title">Catch the call.<br /><em>Keep the job.</em></h1>
            <p className={s.lead}>AI call answering for UK plumbing and heating businesses, with the follow-up built into GoHighLevel.</p>
            <p className={s.sub}>I’m Lawrence. I set up what happens when you can’t pick up, so your next enquiry becomes a callback, a booking or an alert to the right person.</p>
            <div className={s.actions}>
              <a className={s.primary} href={bookingUrl}>Book a 30-minute call <ArrowUpRight size={19} aria-hidden="true" /></a>
              <a className={s.secondary} href="#call-example">Try the call examples <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <p className={s.byline}>Independent setup <span /> Delivered remotely</p>
          </div>
          <CallDesk />
        </div>
      </section>

      <section className={s.setup} aria-labelledby="setup-title">
        <div className={s.shell}>
          <p className={s.kicker}><span />The setup</p>
          <h2 id="setup-title">Your rules. Your phone number.<br />A clear next step.</h2>
          <ol className={s.steps}>
            {checks.map(([label,detail],i)=>(
              <li key={label}>
                <span className={s.stage}>0{i+1}</span><h3>{label}</h3><p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.questions + " " + s.shell} aria-labelledby="questions-title">
        <div>
          <p className={s.kicker}><span />Before you switch on</p>
          <h2 id="questions-title">The questions you’d ask on a call.</h2>
          <p>What it can do, what it shouldn’t do, and where your enquiries go.</p>
        </div>
        <dl className={s.faq}>
          {questions.map(({ question, answer }) => (
            <div key={question}><dt><ChevronDown size={17} aria-hidden="true" />{question}</dt><dd>{answer}</dd></div>
          ))}
        </dl>
      </section>

      <section className={s.close} aria-labelledby="close-title">
        <div className={s.shell + " " + s.closeGrid}>
          <div>
            <p className={s.kicker}><span />One missed call is enough to start</p>
            <h2 id="close-title">Where does your next missed call go?</h2>
            <p>Bring an example. We’ll work out who should get it, what they need to know and what’s worth automating.</p>
          </div>
          <div className={s.closeActions}>
            <a href={bookingUrl} className={s.primary}>Book a 30-minute call <ArrowUpRight size={19} aria-hidden="true" /></a>
            <Link href="/services" className={s.back}><CircleCheck size={16} aria-hidden="true" /> Explore all services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

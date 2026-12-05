"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarCheck, ClipboardList, PhoneCall, Radio, Siren } from "lucide-react";
import s from "./landing.module.css";

const jobs = [
  {
    label: "Urgent call",
    icon: Siren,
    quote: "We’ve got no hot water. Can someone call me back?",
    kind: "No hot water",
    postcode: "M20",
    next: "On-call callback",
    status: "Routed to a person",
    detail: "If it meets your urgent-call rules, alert the person on call. If nobody answers, use your agreed fallback without promising a visit.",
  },
  {
    label: "Boiler service",
    icon: CalendarCheck,
    quote: "Can I book my annual boiler service?",
    kind: "Annual boiler service",
    postcode: "SK4",
    next: "Routine service slot",
    status: "Booked if available",
    detail: "Check the service area and offer a slot only when the calendar and your booking rules allow it. Otherwise, create a callback.",
  },
  {
    label: "New quote",
    icon: ClipboardList,
    quote: "I need a quote for a new boiler.",
    kind: "Boiler replacement quote",
    postcode: "M33",
    next: "Estimator callback",
    status: "Assigned for follow-up",
    detail: "Capture the job details and assign the enquiry to the person who handles estimates. The next action goes into GoHighLevel, not just a transcript.",
  },
];

export function CallDesk() {
  const [selected, setSelected] = useState(0);
  const job = jobs[selected]!;
  return (
    <figure className={s.desk} id="call-example" aria-labelledby="desk-title">
      <figcaption className={s.deskHead}>
        <span><Radio size={18} aria-hidden="true" /> <strong id="desk-title">The call desk</strong></span>
        <span className={s.demoBadge}>Interactive example</span>
      </figcaption>
      <div className={s.selectors} role="group" aria-label="Choose a call example">
        {jobs.map(({ label, icon: Icon }, i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} aria-controls="call-result">
            <Icon size={16} aria-hidden="true" /><span>{label}</span>
          </button>
        ))}
      </div>
      <div id="call-result" role="region" aria-label="Selected call and next action" aria-live="polite" className={s.flow}>
        <div className={s.call}>
          <div className={s.callLabel}><PhoneCall size={15} aria-hidden="true" /> Incoming call</div>
          <blockquote>“{job.quote}”</blockquote>
        </div>
        <div className={s.handoff} aria-hidden="true"><span /> <ArrowUpRight size={17} /> <span /></div>
        <div className={s.ticket}>
          <div className={s.ticketHead}><span>GoHighLevel handoff</span><span className={s.ticketStatus}>{job.status}</span></div>
          <dl>
            <div><dt>Enquiry</dt><dd>{job.kind}</dd></div>
            <div><dt>Postcode</dt><dd>{job.postcode}</dd></div>
            <div><dt>Next action</dt><dd>{job.next}</dd></div>
          </dl>
        </div>
        <p className={s.deskNote}>{job.detail}</p>
      </div>
      <p className={s.demoNote}>Illustrative only. No real calls or customer records.</p>
    </figure>
  );
}

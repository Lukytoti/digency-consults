const examples = [
  ["We’ve got no hot water. Can someone call me back?", "Routed to a person", "No hot water", "M20", "On-call callback", "Flag it under the business’s urgent-call rules. If nobody answers, use the agreed fallback, without promising a visit."],
  ["Can I book my annual boiler service?", "Book if a slot is available", "Annual boiler service", "SK4", "Routine service slot", "Check the service area and booking rules. If no slot can be offered, create a callback for the office."],
  ["I need a quote for a new boiler.", "Assigned for follow-up", "Boiler replacement quote", "M33", "Estimator callback", "Capture the details and assign them to the person who handles estimates. The next action goes into the CRM."]
];
document.querySelectorAll(".desk").forEach((desk)=>{
  const buttons=[...desk.querySelectorAll("button")], out=desk.querySelector(".result");
  Buttons();
  function Buttons(){buttons.forEach((button,i)=>button.addEventListener("click",()=>{
    const [quote,status,kind,postcode,next,note]=examples[i];
    buttons.forEach((b,k)=>b.setAttribute("aria-pressed",String(i===k)));
    out.querySelector("blockquote").textContent="“"+quote+"”";
    out.querySelector("[data-status]").textContent=status;
    out.querySelectorAll("dd").forEach((dd,k)=>dd.textContent=[kind,postcode,next][k]);
    out.querySelector("[data-note]").textContent=note;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const signal=desk.querySelector('.signal-wave');
      for (const animation of signal.getAnimations()) {
        if ('transitionProperty' in animation) continue;
        animation.cancel();
      }
      signal.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
      const ticket=out.querySelector('.ticket');
      for (const animation of ticket.getAnimations()) animation.cancel();
      ticket.animate([{transform:'translateY(7px)',boxShadow:'inset 4px 0 #a0252d'},{transform:'none',boxShadow:'inset 0 0 transparent'}],{duration:440,easing:'cubic-bezier(.22,1,.36,1)'});
    }
  }))}
});

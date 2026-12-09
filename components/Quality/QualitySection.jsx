"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  { id: "observe", title: "Observe", text: "Start with the expected behavior and the person trying to use the product." },
  { id: "reproduce", title: "Reproduce", text: "Follow the same steps, capture the conditions, and make the issue repeatable." },
  { id: "report", title: "Report", text: "Share concise steps, actual versus expected results, and helpful evidence." },
  { id: "verify", title: "Verify", text: "Retest the fix, then check nearby flows for regressions." },
];

export default function QualitySection() {
  const [active, setActive] = useState(0);
  return <section className="akash-quality" id="quality-approach">
    <div className="pj-head"><span className="pj-label">THE QA MINDSET</span><h2 className="pj-title">WHY THE SMALL DETAILS MATTER</h2></div>
    <div className="akash-quality__layout"><div><p>Quality is more than a checklist. It’s confidence that a real person can use the product as intended, across the situations that matter.</p><span className="akash-quality__aside">A FOUR-STEP LOOP · CLICK TO EXPLORE</span></div>
      <div className="akash-quality__steps" role="tablist" aria-label="QA process steps">
        {STEPS.map((step, index) => <button key={step.id} type="button" role="tab" aria-selected={active === index} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}><span>0{index + 1}</span>{step.title}<i>↗</i></button>)}
        <AnimatePresence mode="wait"><motion.p key={STEPS[active].id} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>{STEPS[active].text}</motion.p></AnimatePresence>
      </div>
    </div>
  </section>;
}

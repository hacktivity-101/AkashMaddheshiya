"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ITEMS = [
  {
    kind: "PROFESSIONAL EXPERIENCE",
    name: "Multiplatform Game QA",
    label: "KEYWORDS STUDIOS · PS4/PS5 · XBOX · PC · MOBILE",
    summary: "Manual and functional testing across tactical shooter, stealth, adventure, and strategy games. Work includes test-case execution, reproducing and verifying defects, regression passes, and investigating edge cases across supported platforms.",
    tags: ["Gameplay", "Functional", "Regression", "Defect tracking"],
  },
  {
    kind: "ACADEMIC PROJECT",
    name: "React Render",
    label: "MERN-STACK TEMPLATE ENGINE",
    summary: "A custom templating engine concept built with MongoDB, Express, React, and Node.js. The project explores reusable components and dynamic websites without requiring deep JavaScript knowledge.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    kind: "QA FOCUS",
    name: "Web & Application Testing",
    label: "MANUAL QA · EXPLORATORY MINDSET",
    summary: "A developing area of focus informed by frontend and full-stack development: checking expected behavior, form and navigation flows, responsive layouts, and how interface details affect a user journey.",
    tags: ["User flows", "UI behavior", "Responsive layouts", "Regression"],
  },
  {
    kind: "AUTOMATION FOUNDATIONS",
    name: "From manual checks to repeatable tests",
    label: "SELENIUM · TEST CASE DESIGN · CORE JAVA",
    summary: "Foundational test automation knowledge, basic Selenium, automation test-case design, test-script understanding, and Core Java fundamentals. This section reflects current learning rather than a claim of production automation ownership.",
    tags: ["Fundamentals", "Selenium basics", "Java basics"],
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const item = ITEMS[active];

  return (
    <section id="projects-section" className="akash-work-section">
      <div className="pj-head"><span className="pj-label">SELECTED WORK & QA FOCUS</span><h2 className="pj-title">HOW I LOOK CLOSER</h2></div>
      <div className="akash-work">
        <div className="akash-work__tabs" role="tablist" aria-label="Portfolio work">
          {ITEMS.map((entry, index) => <button key={entry.name} type="button" role="tab" aria-selected={active === index} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}><span>0{index + 1}</span>{entry.name}<i>↗</i></button>)}
        </div>
        <AnimatePresence mode="wait">
          <motion.article key={item.name} className="akash-work__detail" role="tabpanel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <span className="akash-work__kind">{item.kind}</span><div className="akash-work__number">0{active + 1}<span>/04</span></div>
            <h3>{item.name}</h3><span className="akash-work__label">{item.label}</span><p>{item.summary}</p>
            <div className="akash-work__tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

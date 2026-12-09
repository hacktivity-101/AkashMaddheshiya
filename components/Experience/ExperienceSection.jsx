"use client";

import { motion } from "framer-motion";

const RESPONSIBILITIES = [
  "Perform manual and functional testing on tactical shooter, stealth, adventure, and strategy games.",
  "Test across console, PC storefronts, Android, and iOS; execute client-specific test flows and regression checks.",
  "Reproduce, document, and verify defects; investigate gameplay inconsistencies and edge cases.",
  "Use GDK Manager, Neighborhood Manager, Nintendo Neighborhood, and PS5 Manager to simulate and test gameplay.",
  "Coordinate bug tracking and reporting with QA teams using Jira, Testmo, and MS Excel.",
];

export default function ExperienceSection() {
  return (
    <section id="experience-section" className="akash-experience">
      <div className="pj-head"><span className="pj-label">CAREER JOURNEY</span><h2 className="pj-title">PROFESSIONAL EXPERIENCE</h2></div>
      <motion.article className="akash-experience__card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
        <div className="akash-experience__top"><div><span className="akash-section-label">QA TESTER · GAME QUALITY</span><h3>Keywords Studios</h3><p>Gurgaon, Haryana</p></div><span className="akash-experience__date">FEB 2025 <i>—</i> PRESENT</span></div>
        <ul>{RESPONSIBILITIES.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul>
        <div className="akash-experience__platforms"><span>PS4 / PS5</span><span>Xbox One / Series X|S</span><span>PC · Steam · Epic · Microsoft Store</span><span>Android</span><span>iOS</span></div>
      </motion.article>
    </section>
  );
}

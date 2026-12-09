"use client";

import { motion } from "framer-motion";

export default function EducationSection() {
  return (
    <section id="education-section" className="akash-education">
      <div className="pj-head"><span className="pj-label">ACADEMIC BACKGROUND</span><h2 className="pj-title">BUILDING THE FOUNDATIONS</h2></div>
      <motion.article className="akash-education__card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div className="akash-education__icon"><i className="ri-graduation-cap-line" /></div>
        <div><span>BACHELOR’S DEGREE · JUNE 2024</span><h3>Bachelor of Computer Applications</h3><p>Cyber Security & Forensics</p><p className="akash-education__school">Babu Banarasi Das University</p></div>
        <span className="akash-education__mark" aria-hidden="true">BCA</span>
      </motion.article>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact-section" className="akash-contact">
      <motion.div className="akash-contact__inner" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <span className="akash-section-label">LET’S BUILD CONFIDENCE IN THE DETAILS</span>
        <h2>Have a product<br />worth getting <em>right?</em></h2>
        <p>Open to conversations about game QA, web and application testing, and quality-focused teams.</p>
        <a className="akash-button" href="mailto:maddyakash2136@gmail.com">EMAIL AKASH <span>↗</span></a>
        <div className="akash-contact__links">
          <a href="tel:+917080675701">+91 70806 75701</a>
          <a href="https://www.linkedin.com/in/akashmaddheshiya" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://github.com/hacktivity-101" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
      </motion.div>
    </section>
  );
}

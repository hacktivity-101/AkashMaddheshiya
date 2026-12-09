"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CertificateModal from "./CertificateModal";

const CREDENTIALS = [
  { id: "fqa", title: "FQA Tester", issuer: "Keywords Studios", category: "QUALITY ASSURANCE", code: "01", icon: "ri-gamepad-line", note: "Listed in Akash’s CV as FQA Tester – Keywords Studios." },
  { id: "testing", title: "Mastering Software Testing", issuer: "TrainerCentral", category: "QUALITY ASSURANCE", code: "02", icon: "ri-checkbox-circle-line", note: "Software testing credential listed in Akash’s CV." },
  { id: "mern", title: "MERN Stack Development", issuer: "Digipodium", category: "DEVELOPMENT", code: "03", icon: "ri-code-box-line", note: "MERN stack development credential listed in Akash’s CV." },
  { id: "mobile", title: "Mobile Application Development", issuer: "Babu Banarasi Das University", category: "DEVELOPMENT", code: "04", icon: "ri-smartphone-line", note: "Mobile application development credential listed in Akash’s CV." },
  { id: "ibm", title: "IBM Data Concepts", issuer: "IBM", category: "TECHNICAL", code: "05", icon: "ri-database-2-line", note: "IBM Data Concepts credential listed in Akash’s CV." },
];

const FILTERS = ["ALL", "QUALITY ASSURANCE", "DEVELOPMENT", "TECHNICAL"];

export default function Certificates() {
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(null);
  const filtered = filter === "ALL" ? CREDENTIALS : CREDENTIALS.filter((item) => item.category === filter);

  return (
    <section id="certificates-section" className="akash-certificates">
      <div className="pj-head"><span className="pj-label">LEARNING, CERTIFIED</span><h2 className="pj-title">MILESTONES IN THE TOOLKIT</h2></div>
      <div className="akash-certificates__intro"><p>Five credentials from software testing, game QA, application development, and data concepts.</p><span>SELECT A CARD TO EXPLORE ↗</span></div>
      <div className="akash-certificates__filters" role="group" aria-label="Filter certificates">
        {FILTERS.map((item) => <button key={item} type="button" className={filter === item ? "is-active" : ""} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <motion.div layout className="akash-certificates__grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, index) => <motion.button key={item.id} type="button" className="akash-cert-card" onClick={() => setSelected(item)} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.28, delay: index * 0.035 }} whileHover={{ y: -6 }}>
            <span className="akash-cert-card__top"><span>{item.category}</span><b>{item.code}</b></span><span className="akash-cert-card__icon"><i className={item.icon} /></span><span className="akash-cert-card__title">{item.title}</span><span className="akash-cert-card__issuer">{item.issuer}</span><span className="akash-cert-card__bottom">VIEW CREDENTIAL DETAILS <i>↗</i></span>
          </motion.button>)}
        </AnimatePresence>
      </motion.div>
      <CertificateModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

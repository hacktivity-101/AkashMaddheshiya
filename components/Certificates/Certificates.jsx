"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CREDENTIALS = [
  {
    id: "fqa-tester",
    title: "FQA Tester",
    issuer: "Keywords Studios",
    category: "QUALITY ASSURANCE",
    description: "Functional QA credential listed on my CV.",
  },
  {
    id: "mastering-software-testing",
    title: "Mastering Software Testing",
    issuer: "TrainerCentral",
    category: "QUALITY ASSURANCE",
    description: "Software testing credential listed on my CV.",
  },
  {
    id: "mern-development",
    title: "MERN Stack Development",
    issuer: "Digipodium",
    category: "DEVELOPMENT",
    description: "Development credential listed on my CV.",
  },
  {
    id: "mobile-application-development",
    title: "Mobile Application Development",
    issuer: "Babu Banarasi Das University",
    category: "DEVELOPMENT",
    description: "Mobile application development credential listed on my CV.",
  },
  {
    id: "ibm-data-concepts",
    title: "IBM Data Concepts",
    issuer: "IBM",
    category: "TECHNICAL",
    description: "Data concepts credential listed on my CV.",
  },
];

const CATEGORIES = ["ALL", "QUALITY ASSURANCE", "DEVELOPMENT", "TECHNICAL"];

const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const visibleCredentials =
    activeCategory === "ALL"
      ? CREDENTIALS
      : CREDENTIALS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="certificates-section"
      className="w-full px-6 sm:px-12 lg:px-20 py-24 bg-bg text-fg"
    >
      <div className="pj-head mb-8">
        <span className="pj-label">LEARNING &amp; CREDENTIALS</span>
        <h2 className="pj-title">milestones in the toolkit</h2>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={
              "px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all whitespace-nowrap cursor-pointer " +
              (activeCategory === category
                ? "bg-fg text-bg shadow-sm"
                : "bg-fg/5 text-fg-muted hover:text-fg hover:bg-fg/10")
            }
          >
            {category}
            {category === "ALL" ? " (" + CREDENTIALS.length + ")" : ""}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visibleCredentials.map((credential, index) => (
            <motion.article
              key={credential.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="cert-card group p-5 rounded-2xl bg-bg-alt border border-theme-border hover:border-accent transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-accent-soft border border-theme-border group-hover:border-accent/40 transition-colors flex flex-col items-center justify-center text-accent">
                  <span className="text-xs font-mono tracking-[0.3em] uppercase">
                    AKASH · CREDENTIAL
                  </span>
                  <span className="text-5xl font-bold tracking-tight mt-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-[10px] font-mono px-0 py-0.5 rounded-full bg-accent/10 text-accent font-semibold tracking-wider uppercase">
                    {credential.category}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-fg group-hover:text-accent transition-colors duration-300 line-clamp-2 mb-1.5">
                  {credential.title}
                </h3>
                <p className="text-xs font-medium text-fg-muted/90 mb-2">
                  {credential.issuer}
                </p>
                <p className="text-xs text-fg-muted line-clamp-2 leading-relaxed">
                  {credential.description}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-theme-border/60 flex items-center justify-between text-xs font-medium">
                <span className="text-fg-muted">Listed on CV</span>
                <span className="text-accent" aria-hidden="true">✳</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certificates;

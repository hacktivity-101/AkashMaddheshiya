"use client";

import React from "react";
import { motion } from "framer-motion";

const EDUCATION = [
  {
    educationLevel: "BACHELOR'S DEGREE",
    degree: "Bachelor of Computer Applications · Cyber Security & Forensics",
    institution: "Babu Banarasi Das University",
    period: "June 2024",
    description:
      "BCA graduate with a background in cyber security, forensics, and computer applications.",
  },
  {
    educationLevel: "INTERMEDIATE · CLASS XII",
    degree: "Intermediate",
    institution: "Board of High School and Intermediate Education UP",
    period: "May 2021",
    description: "Higher secondary education.",
  },
  {
    educationLevel: "HIGH SCHOOL",
    degree: "High School",
    institution: "Board of High School and Intermediate Education UP",
    period: "May 2019",
    description: "Secondary education.",
  },
];

const PLATFORMS = [
  {
    title: "PlayStation",
    platform: "CONSOLE",
    summary: "PlayStation 4 and PlayStation 5.",
  },
  {
    title: "Xbox",
    platform: "CONSOLE",
    summary: "Xbox One and Xbox Series X|S.",
  },
  {
    title: "PC storefronts",
    platform: "PC",
    summary: "Steam, Epic Games Store, and Microsoft Store.",
  },
  {
    title: "Mobile",
    platform: "ANDROID & IOS",
    summary: "Mobile game testing across Android and iOS.",
  },
  {
    title: "QA environments",
    platform: "TOOLS",
    summary:
      "GDK Manager, Neighborhood Manager, Nintendo Neighborhood, and PS5 Manager.",
  },
  {
    title: "Team reporting",
    platform: "COLLABORATION",
    summary: "Jira, Testmo, and MS Excel for bug tracking and reporting.",
  },
];

const EducationSection = () => (
  <section
    id="education-section"
    className="w-full px-6 sm:px-12 lg:px-20 py-24 bg-bg text-fg"
  >
    <div className="pj-head mb-12">
      <span className="pj-label">ACADEMIC BACKGROUND</span>
      <h2 className="pj-title">building the foundations</h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
      {EDUCATION.map((edu, idx) => (
        <motion.div
          key={edu.degree}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{
            duration: 0.6,
            delay: idx * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="edu-card group p-6 sm:p-8 rounded-3xl bg-bg-alt border border-theme-border hover:border-accent transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1"
        >
          <div>
            <span className="text-xs font-mono text-fg-muted uppercase tracking-widest">
              {String(idx + 1).padStart(2, "0")} // {edu.educationLevel}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-fg group-hover:text-accent transition-colors duration-300 my-4">
              {edu.degree}
            </h3>
            <h4 className="text-sm font-medium text-fg-muted mb-4">
              {edu.institution}
            </h4>
            <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
              {edu.description}
            </p>
          </div>
          <div className="pt-4 mt-6 border-t border-theme-border/60 text-xs font-bold font-mono text-accent">
            {edu.period}
          </div>
        </motion.div>
      ))}
    </div>

    <div id="achievements-section" className="pj-head mb-10 scroll-mt-24">
      <span className="pj-label">PLATFORM &amp; TOOLING</span>
      <h2 className="pj-title">testing environments</h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {PLATFORMS.map((item, idx) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{
            duration: 0.6,
            delay: idx * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="edu-card group p-6 sm:p-8 rounded-2xl bg-bg-alt border border-theme-border hover:border-accent transition-all duration-300 shadow-sm hover:shadow-lg"
        >
          <span className="text-xs font-semibold px-0 py-1 rounded-full bg-fg/5 text-accent uppercase tracking-wider mb-3 inline-block">
            {item.platform}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-fg group-hover:text-accent transition-colors duration-300 mb-2">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-fg-muted leading-relaxed">
            {item.summary}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default EducationSection;

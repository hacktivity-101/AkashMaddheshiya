"use client";

import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    company: "Keywords Studios",
    role: "QA Tester · Game Quality",
    period: "February 2025 – Present",
    location: "Gurgaon, Haryana",
    bullets: [
      "Perform manual and functional testing on tactical shooter, stealth, adventure, and strategy games.",
      "Test across console, PC storefronts, Android, and iOS; execute client-specific test flows and regression checks.",
      "Reproduce, document, and verify defects, and investigate gameplay inconsistencies and edge cases.",
      "Use platform test environments to simulate and validate gameplay.",
      "Coordinate bug tracking and reporting with QA teams using Jira, Testmo, and MS Excel.",
    ],
    tech: [
      "PlayStation 4 / 5",
      "Xbox One",
      "Xbox Series X|S",
      "Steam",
      "Epic Games Store",
      "Microsoft Store",
      "Android",
      "iOS",
      "GDK Manager",
      "Neighborhood Manager",
      "Nintendo Neighborhood",
      "PS5 Manager",
    ],
  },
];

const ExperienceSection = () => (
  <section
    id="experience-section"
    className="w-full px-6 sm:px-12 lg:px-20 py-24 bg-bg text-fg"
  >
    <div className="pj-head mb-12">
      <span className="pj-label">CAREER JOURNEY</span>
      <h2 className="pj-title">professional experience</h2>
    </div>

    <div className="flex flex-col gap-10">
      {EXPERIENCES.map((exp, idx) => (
        <motion.div
          key={exp.company + "-" + exp.role}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{
            duration: 0.6,
            delay: idx * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="exp-item group p-6 sm:p-8 lg:p-10 rounded-3xl bg-bg-alt border border-theme-border hover:border-accent/60 transition-all duration-300 shadow-sm hover:shadow-xl relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-theme-border">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-0 py-0.5 rounded-full bg-accent/10 text-accent font-semibold tracking-wider uppercase">
                  {String(idx + 1).padStart(2, "0")} // {exp.location}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg group-hover:text-accent transition-colors duration-300">
                {exp.role}
              </h3>
              <h4 className="text-base sm:text-lg font-medium text-fg-muted mt-1">
                {exp.company}
              </h4>
            </div>
            <div className="text-sm font-semibold tracking-wider text-fg-muted md:text-right bg-fg/5 px-4 py-2 rounded-full self-start md:self-center">
              {exp.period}
            </div>
          </div>

          <ul className="mt-6 flex flex-col gap-3 text-sm sm:text-base text-fg-muted font-medium leading-relaxed">
            {exp.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="text-accent text-base mt-0.5 font-bold shrink-0">
                  ➔
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-6 mt-6 border-t border-theme-border/60">
            {exp.tech.map((tool) => (
              <span
                key={tool}
                className="text-xs font-medium px-3 py-1 rounded-full bg-fg/5 text-fg hover:bg-accent/10 hover:text-accent transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ExperienceSection;

"use client";

import { motion } from "framer-motion";

const SKILL_GROUPS = [
  {
    label: "GAME QA",
    category: "Manual Testing",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Gameplay Validation",
      "Test-Case Execution",
      "Bug Reproduction",
    ],
    summary:
      "Hands-on quality checks for gameplay, client test flows, regressions, and defects across multiple platforms.",
  },
  {
    label: "PLATFORM COVERAGE",
    category: "Console, PC & Mobile",
    skills: [
      "PlayStation 4 / 5",
      "Xbox One",
      "Xbox Series X|S",
      "PC",
      "Android",
      "iOS",
    ],
    summary:
      "Game testing experience across console, PC storefronts, and mobile devices.",
  },
  {
    label: "TEST TOOLKIT",
    category: "Tools & Collaboration",
    skills: [
      "Jira",
      "Testmo",
      "MS Excel",
      "GDK Manager",
      "Neighborhood Manager",
      "Nintendo Neighborhood",
      "PS5 Manager",
    ],
    summary:
      "Tools used for test environments, defect tracking, and QA team reporting.",
  },
  {
    label: "AUTOMATION BASICS",
    category: "Learning Foundations",
    skills: [
      "Selenium (Basic)",
      "Test Automation Fundamentals",
      "Test-Case Design",
      "Core Java Fundamentals",
    ],
    summary:
      "Foundational automation knowledge and continued learning in test design and scripting concepts.",
  },
  {
    label: "WEB DEVELOPMENT",
    category: "Development Skills",
    skills: [
      "React",
      "Node.js",
      "Express.js",
      "JavaScript",
      "MongoDB",
      "MySQL",
      "Git",
    ],
    summary:
      "Development experience that helps me reason about application behavior, data flow, and edge cases.",
  },
];

const SkillsSection = () => (
  <section id="skills-section" className="w-full px-6 sm:px-12 lg:px-20 py-20 bg-bg text-fg">
    <div className="pj-head mb-10">
      <span className="pj-label">TOOLS, METHODS &amp; CRAFT</span>
      <h2 className="pj-title">a QA toolkit that keeps growing</h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {SKILL_GROUPS.map((group, idx) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="skill-card group p-6 sm:p-8 rounded-2xl bg-bg-alt border border-theme-border hover:border-accent transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-fg-muted uppercase tracking-widest">
                {String(idx + 1).padStart(2, "0")} // {group.label}
              </span>
              <span className="w-2 h-2 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 tracking-tight group-hover:text-accent transition-colors">
              {group.category}
            </h3>
            <p className="text-xs sm:text-sm text-fg-muted leading-relaxed mb-6">
              {group.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-theme-border/60">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium px-3 py-1 rounded-full bg-fg/5 text-fg group-hover:bg-accent/10 group-hover:text-accent transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default SkillsSection;

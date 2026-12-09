"use client";

import { motion } from "framer-motion";

const SKILLS = [
  { label: "01 / GAME QA", title: "Player-first testing", body: "Hands-on game testing across console, PC, Android, and iOS, with gameplay validation across tactical shooter, stealth, adventure, and strategy genres.", tags: ["Manual testing", "Functional testing", "Regression", "Bug reproduction"] },
  { label: "02 / QA PRACTICE", title: "Test. Record. Retest.", body: "Structured execution and clear defect follow-through, from running test cases to reproducing and verifying reported issues.", tags: ["Test case execution", "Bug reports", "Defect tracking", "Regression checks"] },
  { label: "03 / TEAM TOOLKIT", title: "Shared visibility", body: "Tools and game environments used to coordinate test execution and communicate findings with QA teams.", tags: ["Jira", "Testmo", "MS Excel", "GDK Manager", "PS5 Manager"] },
  { label: "04 / AUTOMATION BASICS", title: "Building the foundation", body: "Automation testing fundamentals and introductory practice. Current CV lists Selenium at a basic level, plus test-case design and Core Java fundamentals.", tags: ["Selenium · Basic", "Test automation fundamentals", "Test-case design", "Core Java fundamentals"] },
  { label: "05 / WEB DEVELOPMENT", title: "A builder’s perspective", body: "Web and application development knowledge that helps me reason about UI behavior, data flow, and how a feature may fail at its edges.", tags: ["React", "Node.js", "Express.js", "JavaScript", "MongoDB", "MySQL", "Git"] },
];

export default function SkillsSection() {
  return (
    <section id="skills-section" className="akash-skills">
      <div className="pj-head"><span className="pj-label">TOOLS, METHODS & CRAFT</span><h2 className="pj-title">A QA TOOLKIT THAT KEEPS GROWING</h2></div>
      <div className="akash-skills__grid">
        {SKILLS.map((skill, index) => <motion.article key={skill.title} className="akash-skill-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.5, delay: index * 0.07 }} whileHover={{ y: -5 }}>
          <span className="akash-skill-card__label">{skill.label}</span><span className="akash-skill-card__index">0{index + 1}</span><h3>{skill.title}</h3><p>{skill.body}</p><div>{skill.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </motion.article>)}
      </div>
    </section>
  );
}

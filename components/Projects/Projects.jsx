"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WORK = [
  {
    name: "React Render",
    role: "MERN Stack • Custom Templating Engine • Reusable Components",
    kind: "PERSONAL PROJECT",
    note:
      "A project for building dynamic websites without requiring deep JavaScript knowledge. It uses reusable components and a MERN stack, and strengthened my understanding of full-stack development, data flow, and application security.",
  },
  {
    name: "Multiplatform Game QA",
    role: "Manual • Functional • Regression • Defect Reproduction",
    kind: "PROFESSIONAL EXPERIENCE",
    note:
      "Game testing across tactical shooter, stealth, adventure, and strategy genres. Work includes test-case execution, client-specific flows, defect reproduction and verification, and gameplay edge-case investigation.",
  },
  {
    name: "Web & Application QA",
    role: "Application Testing • Quality Mindset",
    kind: "DEVELOPING FOCUS",
    note:
      "Building web and application QA skills while applying a user-focused approach to expected behavior, interface details, and edge cases.",
  },
  {
    name: "Test Automation Foundations",
    role: "Selenium (Basic) • Core Java • Test Automation Fundamentals",
    kind: "CURRENT LEARNING",
    note:
      "Foundational automation knowledge alongside manual QA experience and test-case design.",
  },
];

const Row = ({ item, index }) => (
  <li className="pj-row">
    <div className="pj-link group">
      <span className="pj-num">{String(index + 1).padStart(2, "0")}</span>
      <div className="pj-meta">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="pj-name text-fg group-hover:text-accent transition-colors">
            {item.name}
          </span>
        </div>
        <span className="pj-role">{item.role}</span>
        <span className="pj-note leading-relaxed">{item.note}</span>
      </div>
      <span className="pj-kind">{item.kind}</span>
      <span className="pj-arrow" aria-hidden="true">
        <span className="pj-dot">•</span>
      </span>
    </div>
  </li>
);

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = sectionRef.current.querySelectorAll(".pj-row");
      gsap.fromTo(
        rows,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects-section" ref={sectionRef}>
      <div className="pj-head">
        <span className="pj-label">SELECTED WORK &amp; QA FOCUS</span>
        <h2 className="pj-title">how I look closer</h2>
      </div>
      <ul className="pj-list">
        {WORK.map((item, index) => (
          <Row key={item.name} item={item} index={index} />
        ))}
      </ul>
    </section>
  );
};

export default Projects;

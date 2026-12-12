import React from "react";

const SERVICES = [
  {
    title: "Game Quality Assurance",
    body:
      "Manual and functional game testing across console, PC, Android, and iOS.",
  },
  {
    title: "Gameplay Validation",
    body:
      "Test-case execution, client-specific flows, regression checks, and edge-case investigation.",
  },
  {
    title: "Defect Tracking",
    body:
      "Reproducing, documenting, and verifying issues with QA teams using Jira, Testmo, and MS Excel.",
  },
  {
    title: "Development Perspective",
    body:
      "A BCA background, React Render project work, and web development skills that help me understand application behavior.",
  },
];

const SubHeader = () => (
  <div className="w-full flex flex-col items-start text-left px-4 md:px-0">
    <div className="w-full text-base md:text-lg lg:text-xl flex flex-col gap-3 md:gap-4 leading-relaxed text-left text-fg">
      <p className="font-medium">
        Hi, I&apos;m <span className="text-accent font-semibold">Akash Maddheshiya</span>,
        a QA Tester at Keywords Studios with hands-on game testing experience
        across console, PC, and mobile.
      </p>
      <p className="text-fg-muted">
        I test gameplay across tactical shooter, stealth, adventure, and
        strategy genres. My BCA in Cyber Security &amp; Forensics and web
        development background give me useful context when investigating how
        applications behave. I&apos;m also building my web QA and automation
        foundations.
      </p>
    </div>

    <div className="about-inline-services w-full mt-8 md:mt-12 h-auto">
      <div className="about-inline-services__head">
        <span className="about-inline-services__label">QA PRACTICE</span>
        <span className="text-xs text-fg-muted font-medium tracking-wider uppercase">
          PLAYER-FIRST TESTING
        </span>
      </div>
      <div className="about-inline-services__grid">
        {SERVICES.map((service) => (
          <article key={service.title} className="about-inline-services__item">
            <h4>{service.title}</h4>
            <p>{service.body}</p>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default SubHeader;

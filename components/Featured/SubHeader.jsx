import { assetPath } from "../../lib/assetPath";

const CORE_AREAS = [
  "Manual game testing",
  "Functional & regression testing",
  "Defect tracking with Jira & Testmo",
  "Web development: React & MERN",
];

export default function SubHeader() {
  return (
    <div className="akash-about-copy">
      <span className="akash-section-label">A LITTLE ABOUT ME</span>
      <h2>Curiosity is my<br /><em>favorite test tool.</em></h2>
      <p>I’m Akash Maddheshiya, a QA Tester at Keywords Studios with hands-on experience testing tactical shooter, stealth, adventure, and strategy games across console, PC, and mobile.</p>
      <p>My background in Cyber Security and Forensics and experience building with React, Node.js, and the MERN stack give me a developer’s perspective when I investigate how products behave. I’m also building my web/application QA and automation skills.</p>
      <div className="akash-about-copy__list">
        {CORE_AREAS.map((area, index) => <div key={area}><b>0{index + 1}</b><span>{area}</span><i>↗</i></div>)}
      </div>
      <a href={assetPath("/Akash-Maddheshiya-CV.pdf")} download="Akash-Maddheshiya-CV.pdf" className="akash-inline-link">VIEW / DOWNLOAD CV <span>↓</span></a>
    </div>
  );
}

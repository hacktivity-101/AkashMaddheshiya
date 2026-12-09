"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["ABOUT", "about"],
  ["EXPERIENCE", "experience-section"],
  ["SKILLS", "skills-section"],
  ["WORK", "projects-section"],
  ["CERTIFICATES", "certificates-section"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const activeTheme = document.documentElement.dataset.theme || "dark";
    setTheme(activeTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="akash-nav">
      <a className="akash-nav__brand" href="#hero-section" onClick={closeMenu}>AK<span>.</span></a>
      <button className="akash-nav__menu" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={open ? "ri-close-line" : "ri-menu-3-line"} />
      </button>
      <nav className={open ? "akash-nav__links is-open" : "akash-nav__links"} aria-label="Main navigation">
        {LINKS.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="akash-nav__contact" href="#contact-section" onClick={closeMenu}>LET’S TALK <i className="ri-arrow-up-right-line" /></a>
        <button className="akash-nav__theme" type="button" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={toggleTheme}>
          <i className={theme === "dark" ? "ri-sun-line" : "ri-moon-line"} />
        </button>
      </nav>
    </header>
  );
}

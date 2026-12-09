"use client";

import { useEffect, useState } from "react";
import { assetPath } from "../../lib/assetPath";

const ITEMS = [
  ["HOME", "hero-section"],
  ["ABOUT", "about"],
  ["QA PRACTICE", "quality-approach"],
  ["EXPERIENCE", "experience-section"],
  ["SELECTED WORK", "projects-section"],
  ["CERTIFICATES", "certificates-section"],
  ["CONTACT", "contact-section"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("akash-theme-v2");
    const active = saved === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = active;
    document.documentElement.classList.toggle("dark", active === "dark");
    setTheme(active);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("akash-theme-v2", next);
    setTheme(next);
  };

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="akash-nav">
        <a className="akash-nav__brand" href="#hero-section" onClick={closeMenu} aria-label="Akash Maddheshiya home">
          <span className="akash-nav__avatar"><img src={assetPath("/akash-portrait.png")} alt="" /></span>
          <span>AKASH MADHESHIYA</span>
        </a>
        <div className="akash-nav__controls">
          <button className="akash-nav__control akash-nav__theme" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
            {theme === "light" ? "LIGHT" : "DARK"}
          </button>
          <a className="akash-nav__control akash-nav__control--talk" href="#contact-section">LET&apos;S TALK <span aria-hidden="true">↗</span></a>
          <button className="akash-nav__control akash-nav__control--menu" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="akash-site-menu">
            {open ? "CLOSE" : "MENU"}
            <span className="akash-nav__dots" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      <div id="akash-site-menu" className={`akash-nav__overlay${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Main navigation">
          {ITEMS.map(([label, id], index) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} tabIndex={open ? 0 : -1}>
              {label}<span>0{index + 1}</span>
            </a>
          ))}
        </nav>
        <div className="akash-nav__overlay-meta"><span>AKASH MADHESHIYA · QA TESTER</span><span>INDIA · AVAILABLE FOR CONVERSATIONS</span></div>
      </div>
    </>
  );
}

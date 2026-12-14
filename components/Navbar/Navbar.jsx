
"use client";

import React, { useEffect, useState } from "react";
import { animated, useSpring } from "@react-spring/web";
import { Trail } from "./TrailText";

import LetsTalk from "./LetsTalk";
import MenuButton from "./MenuButton";
import Link from "next/link";
import MusicButton from "./MusicButton";
import { assetPath } from "../../lib/assetPath";

const ACCENT_BLUE = "#0F766E";

const LINKEDIN_URL = "https://www.linkedin.com/in/akashmaddheshiya";
const GITHUB_URL = "https://github.com/hacktivity-101";

const scrollToSection = (id) => {
  if (typeof window === "undefined") return;

  const target = id === "top" ? 0 : document.getElementById(id);
  if (target == null) return;

  const lenis = window.__lenis;

  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    return;
  }

  if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const MOBILE_NAV_ITEMS = [
  { label: "HOME", target: "top" },
  { label: "ABOUT", target: "about" },
  { label: "SKILLS", target: "skills-section" },
  { label: "WORK", target: "projects-section" },
  { label: "CERTIFICATES", target: "certificates-section" },
  { label: "EXPERIENCE", target: "experience-section" },
  { label: "EDUCATION", target: "education-section" },
  { label: "CONTACT", target: "contact-section" },
];

function Navbar() {
  const [rotate, setRotate] = useSpring(() => ({
    transform: "rotate(0deg)",
    config: { tension: 300, friction: 20, mass: 1 },
  }));

  const [open, set] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    set(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined" || !mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleMobileNav = (e, target) => {
    e.preventDefault();
    setMobileOpen(false);
    setRotate({ transform: "rotate(0deg)" });
    setTimeout(() => scrollToSection(target), 50);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setRotate({ transform: "rotate(0deg)" });
  };

  return (
    <>
      {/* Mobile Navbar */}
      <div
        className={`mobile-navbar fixed top-0 left-0 z-[100001] w-full px-5 py-5 lg:hidden transition-all duration-300 ${scrolled ? "bg-bg/85 backdrop-blur-md shadow-sm" : ""
          }`}
      >
        <div className="flex w-full items-center justify-between font-extrabold">
          <Link
            href="/"
            aria-label="Home"
            onClick={(e) => handleMobileNav(e, "top")}
            className="flex min-w-0 items-center gap-2.5 cursor-pointer hover:opacity-85 transition-opacity"
          >
            <img
              src={assetPath('/akash-profile.jpg')}
              alt="Akash Maddheshiya"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10 object-cover object-top shadow-2xl ring-2 ring-accent/30"
            />

            <span
              className="min-w-0 leading-tight tracking-wide font-semibold text-fg transition-colors duration-200"
              style={{
                maxWidth: "min(11.5rem, 32vw)",
                fontSize: "clamp(0.7rem, 3.5vw, 0.95rem)",
                letterSpacing: "-0.03em",
              }}
            >
              AKASH MADDHESHIYA
            </span>
          </Link>

          <div className="flex items-center">
            <MusicButton />

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="nav_btn_sm flex items-center justify-center cursor-pointer transition-colors duration-200 hover:!text-[#0F766E]"
              onMouseEnter={() =>
                !mobileOpen && setRotate({ transform: "rotate(90deg)" })
              }
              onMouseLeave={() =>
                !mobileOpen && setRotate({ transform: "rotate(0deg)" })
              }
              onClick={() => {
                const next = !mobileOpen;
                setMobileOpen(next);
                setRotate({
                  transform: next ? "rotate(45deg)" : "rotate(0deg)",
                });
              }}
            >
              <animated.div
                className="text-[0.55rem] leading-none"
                style={rotate}
              >
                {mobileOpen ? "✕" : "⬤ ⬤"}
              </animated.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100000] overflow-hidden lg:hidden transition-opacity duration-300 ${mobileOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
        aria-hidden={!mobileOpen}
        aria-modal={mobileOpen || undefined}
        role="dialog"
        aria-label="Site navigation"
      >
        <div
          className="absolute inset-0 bg-bg"
          onClick={closeMobileMenu}
        />

        <div className={`mobile-menu-content relative z-10 mx-auto flex w-full max-w-[900px] flex-col px-5 sm:px-8 ${mobileOpen ? "mobile-menu-content--open" : ""}`}>
          <nav className="mobile-menu-links" aria-label="Page sections">
            {MOBILE_NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={item.target === "top" ? "#" : `#${item.target}`}
                onClick={(e) => handleMobileNav(e, item.target)}
                className="mobile-menu-link group"
              >
                <span>{item.label}</span>
                <span className="mobile-menu-dot" aria-hidden="true">•</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu-contact">
            <div className="mobile-menu-contact-heading">
              <p>Let&apos;s build<br />something great.</p>
            </div>
            <a
              href="#contact-section"
              onClick={closeMobileMenu}
              className="mobile-menu-cta"
            >
              Get in touch <span aria-hidden="true">↗</span>
            </a>
            <div className="mobile-menu-socials">
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" onClick={closeMobileMenu}>LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={closeMobileMenu}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Navbar */}
      <div
        className={`hidden lg:block fixed top-0 left-0 w-full px-6 lg:px-20 z-[100001] transition-all duration-300 ${scrolled
          ? "bg-bg/85 backdrop-blur-md shadow-sm pt-4 pb-4"
          : "pt-10 pb-10"
          }`}
      >
        <div className="hidden lg:flex items-start justify-between">
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="Home"
              className="flex items-center gap-3 hover:opacity-85 transition-opacity"
            >
              <img
                src={assetPath('/akash-profile.jpg')}
                alt="Akash Maddheshiya"
                className="w-10 h-10 rounded-full object-cover border border-fg/10"
              />

              <span
                className="text-2xl tracking-wider uppercase font-extrabold text-fg transition-colors duration-200"
                style={{
                  fontWeight: 700,
                  fontFamily: "var(--font-inter), 'Inter', sans-serif",
                }}
              >
                AKASH MADDHESHIYA
              </span>
            </Link>
          </div>

          <div
            className="hidden lg:flex items-center justify-around"
            style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
          >
            <Trail open={open} className="flex">
              <MusicButton />
              <LetsTalk />

              {/* Desktop menu hover color */}
              <div
                className="transition-colors duration-200 hover:!text-[#0F766E]"
                style={{ "--menu-hover-color": ACCENT_BLUE }}
              >
                <MenuButton />
              </div>
            </Trail>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;

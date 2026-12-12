"use client";

import { useSpring, a } from "@react-spring/web";
import React, { useEffect, useRef, useState } from "react";

const LINKEDIN_URL = "https://www.linkedin.com/in/akashmaddheshiya";
const GITHUB_URL = "https://github.com/hacktivity-101";

const navItems = [
  { label: "HOME", target: "top" },
  { label: "ABOUT", target: "about" },
  { label: "SKILLS", target: "skills-section" },
  { label: "WORK", target: "projects-section" },
  { label: "CERTIFICATES", target: "certificates-section" },
  { label: "EXPERIENCE", target: "experience-section" },
  { label: "EDUCATION", target: "education-section" },
  { label: "CONTACT", target: "contact-section" },
];

const scrollToSection = (id) => {
  if (typeof window === "undefined") return;
  const target = id === "top" ? 0 : document.getElementById(id);
  if (!target) return;

  const lenis = window.__lenis;
  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const Menu = ({ open, onOutsideClick, onClose }) => {
  const ref = useRef(null);
  const outsideClickRef = useRef(onOutsideClick);
  const [visible, setVisible] = useState(open);
  const [contents, contentsApi] = useSpring(() => ({
    from: { y: 12, opacity: 0, rotateX: -3 },
  }));
  const [contact, contactApi] = useSpring(() => ({
    from: { y: 12, opacity: 0, rotateX: -3 },
  }));

  useEffect(() => {
    outsideClickRef.current = onOutsideClick;
  }, [onOutsideClick]);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        outsideClickRef.current?.(event);
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  useEffect(() => {
    contentsApi.stop();
    contactApi.stop();

    if (open) {
      setVisible(true);
      contentsApi.start({
        y: 0,
        opacity: 1,
        rotateX: 0,
        config: { tension: 260, friction: 28 },
      });
      contactApi.start({
        y: 0,
        opacity: 1,
        rotateX: 0,
        delay: 70,
        config: { tension: 260, friction: 28 },
      });
      return () => {
        contentsApi.stop();
        contactApi.stop();
      };
    }

    contentsApi.start({
      y: 8,
      opacity: 0,
      rotateX: -2,
      config: { tension: 280, friction: 30 },
    });
    contactApi.start({
      y: 8,
      opacity: 0,
      rotateX: -2,
      delay: 35,
      config: { tension: 280, friction: 30 },
      onRest: ({ finished }) => {
        if (finished) setVisible(false);
      },
    });
    return () => {
      contentsApi.stop();
      contactApi.stop();
    };
  }, [open, contentsApi, contactApi]);

  const handleNavClick = (event, target) => {
    event.preventDefault();
    scrollToSection(target);
    onClose?.();
  };

  if (!visible) return null;

  return (
    <div
      ref={ref}
      className="menu-dropdown absolute right-0 top-[4rem] z-50 flex flex-col"
    >
      <a.nav
        aria-label="Page sections"
        className="menu-dropdown-links"
        style={contents}
      >
        {navItems.map((item) => (
          <a
            key={item.target}
            href={item.target === "top" ? "#" : `#${item.target}`}
            onClick={(event) => handleNavClick(event, item.target)}
            className="menu-dropdown-link"
          >
            <span>{item.label}</span>
            <span aria-hidden="true">•</span>
          </a>
        ))}
      </a.nav>

      <a.div className="menu-dropdown-contact" style={contact}>
        <div className="menu-dropdown-contact-heading">
          <p>Let&apos;s build<br />something great.</p>
        </div>
        <a
          href="#contact-section"
          onClick={() => onClose?.()}
          className="menu-dropdown-cta"
        >
          <span>GET IN TOUCH</span>
          <span aria-hidden="true">↗</span>
        </a>
        <div className="menu-dropdown-socials">
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" onClick={() => onClose?.()}>
            <span>LINKEDIN</span><span aria-hidden="true">↗</span>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={() => onClose?.()}>
            <span>GITHUB</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </a.div>
    </div>
  );
};

export default Menu;

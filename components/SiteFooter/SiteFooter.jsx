"use client";

import React from "react";
import ContactIconLinks from "../Contact/ContactIconLinks";

const SiteFooter = () => (
  <footer id="main-footer">
    <div className="footer-top">
      <div className="footer-brand">
        <h1 className="f-logo">AKASH MADDHESHIYA</h1>
        <p className="f-desc">
          QA Tester · Game Quality
          <br />
          Quality through curiosity. Player first, always.
        </p>

        <div className="f-socials contact-icon-row" role="group" aria-label="Contact links">
          <ContactIconLinks />
        </div>
      </div>

      <div className="footer-links">
        <div className="f-col">
          <h3 className="text-accent">QA FOCUS</h3>
          <a href="#projects-section">Multiplatform Game QA</a>
          <a href="#projects-section">React Render</a>
          <a href="#skills-section">Automation Foundations</a>
        </div>
        <div className="f-col">
          <h3 className="text-accent">PORTFOLIO MAP</h3>
          <a href="#hero-section">Home</a>
          <a href="#about">About</a>
          <a href="#skills-section">Skills &amp; Tools</a>
          <a href="#experience-section">Experience</a>
          <a href="#certificates-section">Credentials</a>
          <a href="#education-section">Education</a>
          <a href="#contact-section">Contact</a>
        </div>
      </div>
    </div>

    <div className="footer-bottom grid grid-cols-1 md:grid-cols-3 items-center gap-3 md:gap-4">
      <p className="text-center md:text-left">
        © {new Date().getFullYear()} Akash Maddheshiya
      </p>
      <p className="text-center font-semibold tracking-wider text-sm">
        Quality through curiosity
      </p>
      <p className="text-center md:text-right">
        Game QA · Applications · Web
      </p>
    </div>
  </footer>
);

export default SiteFooter;

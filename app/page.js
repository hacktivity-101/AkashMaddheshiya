"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar/Navbar";
import HeroSection from "@/components/HeroSection/HeroSection";
import FeaturedVideo from "@/components/Featured/FeaturedVideo";
import Header from "@/components/Featured/Header";
import SubHeader from "@/components/Featured/SubHeader";
import SkillsSection from "@/components/Skills/SkillsSection";
import Projects from "@/components/Projects/Projects";
import Certificates from "@/components/Certificates/Certificates";
import ExperienceSection from "@/components/Experience/ExperienceSection";
import EducationSection from "@/components/Education/EducationSection";
import QualitySection from "@/components/Quality/QualitySection";
import HorizontalScroll from "@/components/HorizontalScroll/HorizontalScroll";
import Contact from "@/components/Contact/Contact";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";
import GradualBlur from "@/components/GradualBlur/GradualBlur";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const blurRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const blur = blurRef.current;
    const footer = document.getElementById("main-footer");
    if (!blur || !footer) return undefined;
    const updateBlur = () => {
      const show = window.scrollY > 20 && footer.getBoundingClientRect().top > window.innerHeight;
      gsap.to(blur, { autoAlpha: show ? 1 : 0, duration: 0.3, overwrite: true });
    };
    const trigger = ScrollTrigger.create({
      trigger: "#hero-section",
      start: "bottom bottom",
      endTrigger: footer,
      end: "top bottom",
      onEnter: updateBlur,
      onEnterBack: updateBlur,
      onLeave: updateBlur,
      onLeaveBack: updateBlur,
    });
    updateBlur();
    return () => trigger.kill();
  }, []);

  return (
    <SmoothScroll>
      <div className="bg-bg text-fg min-h-screen w-screen overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <div id="about" className="akash-about">
          <Header />
          <div className="akash-about__row"><FeaturedVideo /><SubHeader /></div>
        </div>
        <QualitySection />
        <SkillsSection />
        <Projects />
        <Certificates />
        <ExperienceSection />
        <EducationSection />
        <HorizontalScroll />
        <Contact />
        <SiteFooter />
        <div ref={blurRef} aria-hidden="true" className="akash-page-blur">
          <GradualBlur target="parent" position="bottom" height="6rem" strength={2} divCount={6} curve="bezier" opacity={0.9} zIndex={1} />
        </div>
      </div>
    </SmoothScroll>
  );
}

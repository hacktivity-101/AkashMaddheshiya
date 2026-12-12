"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { assetPath } from "../../lib/assetPath";
import ContactIconLinks from "../Contact/ContactIconLinks";

const HeroSection = () => {
  const mediaContainerRef = useRef(null);
  const videoRef = useRef(null);
  const loaderRef = useRef(null);
  const [loaderDone, setLoaderDone] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    gsap.set(mediaContainerRef.current, { autoAlpha: 0, scale: 1.04 });

    const timeline = gsap.timeline({
      onComplete: () => {
        setLoaderDone(true);
        document.body.style.overflow = "";
      },
    });

    timeline.to(
      loaderRef.current,
      { y: "-100%", duration: 1, ease: "power3.out" },
      2.1
    );
    timeline.to(
      mediaContainerRef.current,
      { autoAlpha: 1, scale: 1, duration: 1.1, ease: "power2.out" },
      2.25
    );

    return () => {
      timeline.kill();
      document.body.style.overflow = "";
    };
  }, []);

  const handleScrollToWork = (event) => {
    event.preventDefault();
    const target =
      document.getElementById("projects-section") ||
      document.getElementById("about");
    if (!target) return;

    const lenis = window.__lenis;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const togglePlay = async () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
      return;
    }

    try {
      videoRef.current.muted = false;
      await videoRef.current.play();
      setIsPlaying(true);
    } catch {
      videoRef.current.muted = true;
      await videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      <div
        id="loader"
        ref={loaderRef}
        className="fixed inset-0 z-[100002] flex flex-col items-center justify-center bg-[#0d0d11] text-[#F5F1EA]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center justify-center text-center px-4"
        >
          <img
            src={assetPath("/akash-profile.jpg")}
            alt=""
            className="mb-6 h-24 w-24 rounded-full border border-white/10 object-cover object-top ring-2 ring-accent/40"
          />
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-white/65">
            QA TESTER · GAME QUALITY
          </p>
          <div className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-widest uppercase">
            Akash Maddheshiya
          </div>
        </motion.div>
      </div>

      <section
        id="hero-section"
        className="relative min-h-[650px] h-screen w-full overflow-hidden select-none bg-bg text-fg transition-colors duration-300"
      >
        <div
          ref={mediaContainerRef}
          className="absolute inset-0 z-0 overflow-hidden bg-bg"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_52%,rgba(15,118,110,0.14),transparent_40%)]" />
          <div
            aria-hidden="true"
            className={
              "absolute inset-0 transition-opacity duration-700 " +
              (isPlaying ? "opacity-0 pointer-events-none" : "opacity-100")
            }
          >
            <img
              src={assetPath("/akash-intro-poster-light.jpg")}
              alt=""
              className="hero-theme-frame hero-frame-light"
            />
            <img
              src={assetPath("/akash-intro-poster-dark.jpg")}
              alt=""
              className="hero-theme-frame hero-frame-dark"
            />
          </div>
          <div
            aria-hidden="true"
            className={
              "hero-frame-overlay absolute inset-0 transition-opacity duration-700 " +
              (isPlaying ? "opacity-0" : "opacity-100")
            }
          />
          <video
            ref={videoRef}
            src={assetPath("/akash-intro-latest.mp4")}
            playsInline
            preload="none"
            onEnded={() => setIsPlaying(false)}
            className={
              "absolute inset-0 h-full w-full object-fill transition-opacity duration-700 " +
              (isPlaying ? "opacity-100" : "opacity-0 pointer-events-none")
            }
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={loaderDone ? "visible" : "hidden"}
          className="hero-copy absolute left-6 top-[15%] z-10 flex max-w-[590px] flex-col items-start text-left sm:left-12 lg:left-20"
        >
          <motion.span
            variants={itemVariants}
            className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-fg-muted"
          >
            HELLO, I&apos;M AKASH MADDHESHIYA
          </motion.span>

          <motion.div variants={itemVariants} className="mb-4 flex items-center gap-1.5">
            <div className="h-[1.5px] w-12 bg-accent" />
            <div className="h-2 w-2 rounded-full bg-accent" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mb-4 text-4xl font-black uppercase leading-[1.04] tracking-tight text-fg sm:text-5xl lg:text-6xl"
          >
            PLAYER FIRST.
            <br />
            DETAILS MATTER.
            <br />
            <span className="text-accent">QUALITY THROUGH CURIOSITY.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mb-7 max-w-[44ch] text-sm font-semibold leading-relaxed text-fg-muted"
          >
            I&apos;m a QA Tester at Keywords Studios, testing tactical shooter,
            stealth, adventure, and strategy games across console, PC, and
            mobile. I care about clear reproduction steps, dependable
            regression checks, and how every change feels to a player.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="hero-actions flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects-section"
              onClick={handleScrollToWork}
              className="hero-primary-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wide shadow-md transition-all active:scale-95"
            >
              <span>VIEW MY WORK</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={assetPath("/Akash_Maddheshiya_Resume.pdf")}
              download="Akash_Maddheshiya_Resume.pdf"
              className="hero-resume-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wide shadow-md transition-all active:scale-95"
            >
              <span>DOWNLOAD CV</span>
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="contact-icon-row hero-socials mt-6"
          >
            <ContactIconLinks />
          </motion.div>
        </motion.div>

        <div className="hero-video-prompt absolute bottom-8 right-6 z-20 flex flex-col items-center gap-3 sm:bottom-12 sm:right-12">
          <span className="hero-video-label text-xs font-mono uppercase tracking-[0.18em] text-fg-muted">
            INTRO VIDEO
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause intro video" : "Play intro video"}
            className="hero-video-control flex items-center gap-3 rounded-full border px-4 py-2.5 shadow-md backdrop-blur-sm transition-all active:scale-95"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-fg/10">
              {isPlaying ? "Ⅱ" : "▶"}
            </span>
            <span className="pr-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              {isPlaying ? "PAUSE INTRO" : "PLAY INTRO"}
            </span>
          </button>
        </div>
      </section>
    </>
  );
};

export default HeroSection;

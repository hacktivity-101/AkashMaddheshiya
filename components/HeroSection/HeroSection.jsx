"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { assetPath } from "../../lib/assetPath";

const HERO_VIDEO_ENABLED = process.env.NEXT_PUBLIC_HERO_VIDEO === "true";

export default function HeroSection() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!HERO_VIDEO_ENABLED || !videoRef.current) return;
    videoRef.current.play().catch(() => setPlaying(false));
  }, []);

  return (
    <section id="hero-section" className="akash-hero">
      <div className="akash-hero__backdrop" aria-hidden="true" />
      {HERO_VIDEO_ENABLED ? (
        <video
          ref={videoRef}
          className="akash-hero__media"
          src={assetPath("/akash-intro.mp4")}
          poster={assetPath("/akash-portrait.png")}
          muted
          loop
          playsInline
          autoPlay
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Akash Maddheshiya portfolio introduction video"
        />
      ) : (
        <img className="akash-hero__portrait" src={assetPath("/akash-portrait.png")} alt="Akash Maddheshiya" fetchPriority="high" />
      )}
      <div className="akash-hero__shade" aria-hidden="true" />
      <motion.div
        className="akash-hero__copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .8, ease: [.16, 1, .3, 1] }}
      >
        <div className="akash-hero__eyebrow"><i /> AKASH MADHESHIYA · QUALITY ASSURANCE</div>
        <h1>
          <span>GAME QA · APPLICATIONS · WEB</span>
          QUALITY ISN&apos;T A<br />CHECKPOINT.<br />
          <em>IT&apos;S A STANDARD.</em>
        </h1>
        <p className="akash-hero__role">QA TESTER <i>×</i> GAME TESTER <i>×</i> QUALITY ADVOCATE</p>
        <p className="akash-hero__intro">I test how products behave in real hands, on real devices, and through the edge cases that shape a player&apos;s experience.</p>
        <div className="akash-hero__actions">
          <a href="#experience-section" className="akash-button">EXPLORE MY WORK <span>↘</span></a>
          <a href={assetPath("/Akash-Maddheshiya-CV.pdf")} download="Akash-Maddheshiya-CV.pdf" className="akash-button akash-button--ghost">DOWNLOAD CV <span>↓</span></a>
        </div>
      </motion.div>
      <div className="akash-hero__video-slot">{HERO_VIDEO_ENABLED ? (playing ? "INTRO VIDEO PLAYING" : "INTRO VIDEO READY") : "INTRO VIDEO · SLOT READY FOR YOUR MP4"}</div>
      {HERO_VIDEO_ENABLED && (
        <button className="akash-hero__video-toggle" type="button" onClick={() => {
          if (!videoRef.current) return;
          if (playing) videoRef.current.pause();
          else videoRef.current.play().catch(() => setPlaying(false));
        }} aria-label={playing ? "Pause introduction video" : "Play introduction video"}>
          {playing ? "PAUSE VIDEO" : "PLAY VIDEO"} <span>{playing ? "Ⅱ" : "▶"}</span>
        </button>
      )}
      <div className="akash-hero__location">INDIA <span>·</span> QA TESTER AT KEYWORDS STUDIOS</div>
      <a href="#about" className="akash-hero__scroll">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}

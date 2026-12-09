"use client";

import { motion } from "framer-motion";

export default function Header() {
  return <div className="akash-about-heading" aria-label="Precision, quality, trust">
    <motion.span initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .65 }}>PRECISION</motion.span>
    <motion.span initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .65, delay: .08 }}>QUALITY</motion.span>
    <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65, delay: .15 }}>TRUST, DELIVERED.</motion.span>
  </div>;
}

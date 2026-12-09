"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;
    const handleKey = (event) => event.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [cert, onClose]);

  return <AnimatePresence>{cert && <motion.div className="akash-cert-modal" role="dialog" aria-modal="true" aria-labelledby="akash-cert-modal-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.div className="akash-cert-modal__card" initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }}>
      <button className="akash-cert-modal__close" type="button" onClick={onClose} aria-label="Close certificate details">×</button>
      <span className="akash-section-label">{cert.category} · {cert.code}/05</span>
      <div className="akash-cert-modal__seal"><i className={cert.icon} /></div>
      <h2 id="akash-cert-modal-title">{cert.title}</h2><p className="akash-cert-modal__issuer">{cert.issuer}</p><p>{cert.note}</p>
      <div className="akash-cert-modal__notice">CERTIFICATE SCAN SLOT<br /><span>Upload a PNG or JPG scan to display the original document here.</span></div>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

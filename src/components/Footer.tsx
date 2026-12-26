import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { FOUNDER } from "@/data/portfolio";
import BlurText from "./BlurText/BlurText";
import ShinyText from "./ShinyText/ShinyText";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const sigRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleFooterMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    footerRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    footerRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);

    if (sigRef.current) {
      const sRect = sigRef.current.getBoundingClientRect();
      sigRef.current.style.setProperty("--sx", `${e.clientX - sRect.left}px`);
      sigRef.current.style.setProperty("--sy", `${e.clientY - sRect.top}px`);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDER.email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("textarea");
      input.value = FOUNDER.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="site-footer"
      aria-label="Thank you and contact"
      onMouseMove={handleFooterMove}
    >
      <div className="footer-spotlight" aria-hidden="true" />

      <div className="exhibition-container footer-inner">
        <motion.div
          className="section-label-wrap footer-head"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="Thank You"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <motion.div
          className="footer-hero"
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ type: "spring", stiffness: 210, damping: 20 }}
        >
          <h2 className="footer-thankyou">
            <BlurText
              text="Thank you for scrolling this far."
              animateBy="words"
              direction="bottom"
              delay={60}
              blur={10}
              distance={26}
              trigger="view"
              color="#ffffff"
            />
          </h2>
          <p className="footer-note">
            Building something ambitious or want to talk craft? My inbox is
            always open.
          </p>

          <div className="footer-email-row">
            <motion.a
              href={`mailto:${FOUNDER.email}`}
              className="footer-email-link"
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
            >
              <span className="footer-email-text">{FOUNDER.email}</span>
              <ArrowUpRight
                size={26}
                strokeWidth={1.5}
                className="footer-email-arrow"
                aria-hidden="true"
              />
            </motion.a>
            <motion.button
              type="button"
              className={`footer-copy-btn ${copied ? "is-copied" : ""}`}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          ref={sigRef}
          className="footer-signature-wrap"
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ type: "spring", stiffness: 190, damping: 20 }}
          aria-hidden="true"
        >
          <span className="footer-signature">{FOUNDER.name}</span>
          <span className="footer-signature footer-signature-lit">
            {FOUNDER.name}
          </span>
        </motion.div>
      </div>
    </footer>
  );
}

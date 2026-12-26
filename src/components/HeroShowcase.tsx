import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FOUNDER } from "@/data/portfolio";
import LightTunnel from "./LightTunnel/LightTunnel";
import BlurText from "./BlurText/BlurText";

const HERO_SOCIALS = [
  { label: "GitHub", href: FOUNDER.github },
  { label: "LinkedIn", href: FOUNDER.linkedin },
  { label: "Resume", href: FOUNDER.resume },
];

export default function HeroShowcase() {
  return (
    <section id="top" className="hero-section" aria-label="Introduction">
      {/* Official React Bits LightTunnel — stark monochrome light on pitch black */}
      <div className="hero-bg-layer" aria-hidden="true">
        <LightTunnel
          cableColor="#71717a"
          pulseColor="#ffffff"
          tunnelColor="#27272a"
          tunnelOpacity={0.08}
          speed={0.12}
          flowDirection="inward"
          pulseSpeed={2.0}
          pulseLength={0.32}
          pulseDensity={0.5}
          cableCount={60}
          thickness={0.34}
          glow={0.95}
          brightness={1.1}
          colorVariance={false}
          grain
          grainIntensity={0.045}
          mouseInteraction
          mouseStrength={0.14}
          clickSurge
          intro
        />
      </div>

      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-center-overlay">
        <motion.div
          initial={{ opacity: 0, y: 42, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 18,
            mass: 0.85,
          }}
        >
          <h1 className="hero-name">{FOUNDER.name}</h1>

          <div className="hero-line">
            <BlurText
              text={FOUNDER.heroLine}
              trigger="load"
              animateBy="words"
              direction="bottom"
              delay={55}
              blur={8}
              distance={22}
              color="rgba(255, 255, 255, 0.92)"
            />
          </div>

          <motion.nav
            className="hero-socials"
            aria-label="Social links"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 19,
              delay: 0.42,
            }}
          >
            {HERO_SOCIALS.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.6}
                  className="hero-social-arrow"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </motion.nav>
        </motion.div>
      </div>
    </section>
  );
}

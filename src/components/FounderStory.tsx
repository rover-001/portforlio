import { motion } from "framer-motion";
import BlurText from "./BlurText/BlurText";
import CountUp from "./CountUp/CountUp";
import ShinyText from "./ShinyText/ShinyText";

const SHORT_BEATS = [
  {
    label: "Who",
    text: "Founder & CTO building real software from the metal up.",
  },
  {
    label: "Craft",
    text: "When a layer gets in the way, I rebuild it.",
  },
  {
    label: "Focus",
    text: "Rust internals, native desktops, and products people pay for.",
  },
  {
    label: "Bet",
    text: "Fast, durable tools always outlast fragile demos.",
  },
];

// Collective live totals fetched from Crates.io, npm, GitHub, and GitHub Releases
const STATS = [
  { value: 4805, suffix: "+", separator: ",", label: "Package & release downloads" },
  { value: 72, suffix: "", separator: "", label: "GitHub stars across repos" },
  { value: 30, suffix: "", separator: "", label: "Public repositories" },
  { value: 13, suffix: "", separator: "", label: "Published Rust crates" },
];

export default function FounderStory() {
  return (
    <section id="story" className="story-section" aria-label="Founder story">
      <div className="exhibition-container">
        <motion.div
          className="section-label-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="The Story"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <div className="story-beats">
          {SHORT_BEATS.map((beat, idx) => (
            <motion.article
              key={beat.label}
              className="story-beat"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 20,
                delay: idx * 0.06,
              }}
              whileHover={{ x: 10 }}
            >
              <span className="story-label">{beat.label}</span>
              <h2 className="story-statement">
                <BlurText
                  text={beat.text}
                  animateBy="words"
                  direction="bottom"
                  delay={45}
                  blur={8}
                  distance={20}
                  trigger="view"
                  color="#ffffff"
                />
              </h2>
            </motion.article>
          ))}
        </div>

        <div className="proof-strip">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="proof-item"
              initial={{ opacity: 0, y: 32, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
                delay: idx * 0.07,
              }}
              whileHover={{ y: -6, scale: 1.03 }}
            >
              <span className="proof-value tabular">
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  separator={stat.separator}
                  mode="roll"
                  easing="spring"
                  duration={1.35}
                  delay={0.08 + idx * 0.08}
                  replayOnHover
                />
              </span>
              <span className="proof-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

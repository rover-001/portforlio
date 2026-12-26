import { motion } from "framer-motion";
import { TIMELINE_ITEMS } from "@/data/portfolio";

export default function Timeline() {
  return (
    <section id="timeline" className="timeline-section" aria-label="Timeline">
      <div className="container">
        <div className="section-intro">
          <h2 className="section-heading">Timeline</h2>
          <span className="section-kicker tabular">2024 — 2026</span>
        </div>

        <div className="timeline-list">
          {TIMELINE_ITEMS.map((item) => (
            <motion.div
              key={`${item.year}-${item.title}`}
              className="timeline-row"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="timeline-year">{item.year}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";
import { FLAGSHIP_PROJECTS, type ProjectEntry } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

interface FlagshipWorkProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export default function FlagshipWork({ onSelectProject }: FlagshipWorkProps) {
  return (
    <section id="work" className="work-section" aria-label="Selected work">
      <div className="container">
        <div className="section-intro">
          <h2 className="section-heading">Selected work</h2>
          <span className="section-kicker tabular">01 — 04</span>
        </div>

        <div className="flagship-list">
          {FLAGSHIP_PROJECTS.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const isReverse = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                className={`flagship-row ${isReverse ? "reverse" : ""}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flagship-copy">
                  <div className="flagship-meta-line">
                    <span className="flagship-meta-index">{num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.kindLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular">{project.year}</span>
                  </div>

                  <h3 className="flagship-title">{project.title}</h3>
                  {project.subtitle && (
                    <p className="flagship-subtitle">{project.subtitle}</p>
                  )}

                  <p className="flagship-desc">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="flagship-points">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="flagship-stack">
                    {project.stack.join(" · ")}
                  </div>

                  <div className="flagship-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <span>{project.liveLabel || "Visit site"}</span>
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <Github size={15} strokeWidth={1.75} />
                        <span>Source code</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="flagship-media-wrap">
                  <button
                    type="button"
                    className="flagship-media-btn"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open larger view of ${project.title}`}
                  >
                    <div className="flagship-frame">
                      <ProjectVisual project={project} />
                    </div>
                    <span className="flagship-inspect-hint">Expand view</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

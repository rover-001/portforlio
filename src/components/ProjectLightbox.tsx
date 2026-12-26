import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { ProjectEntry } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

interface ProjectLightboxProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export default function ProjectLightbox({
  project,
  onClose,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close project view"
            >
              <X size={18} strokeWidth={1.75} />
            </button>

            <div className="lightbox-media">
              <ProjectVisual project={project} priority />
            </div>

            <div className="lightbox-body">
              <div className="flagship-meta-line" style={{ marginBottom: 12 }}>
                <span>{project.kindLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular">{project.year}</span>
              </div>

              <h3 className="flagship-title" style={{ marginBottom: 10 }}>
                {project.title}
              </h3>

              {project.subtitle && (
                <p className="flagship-subtitle">{project.subtitle}</p>
              )}

              <p className="flagship-desc" style={{ maxWidth: "68ch" }}>
                {project.description}
              </p>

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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

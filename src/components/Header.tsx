import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FLAGSHIP_PROJECTS,
  FOUNDER,
  type ProjectEntry,
} from "@/data/portfolio";

interface HeaderProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export default function Header({ onSelectProject }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <div className="dock-header-wrap">
        <header className="dock-header">
          <a href="#top" className="brand-mark">
            {FOUNDER.name}
          </a>

          <nav className="header-nav" aria-label="Flagship projects">
            {FLAGSHIP_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className="nav-link-btn"
                onClick={() => onSelectProject(project)}
              >
                {project.title}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <a href={`mailto:${FOUNDER.email}`} className="btn-primary">
              Get in touch
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {FLAGSHIP_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className="mobile-drawer-item"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectProject(project);
                }}
              >
                <span>{project.title}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </button>
            ))}
            <a
              href={`mailto:${FOUNDER.email}`}
              className="mobile-drawer-item"
              onClick={() => setMenuOpen(false)}
            >
              <span>Get in touch</span>
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

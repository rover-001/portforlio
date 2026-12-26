import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_FILTERS,
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type ArchiveCategory,
  type ProjectEntry,
} from "@/data/portfolio";
import ShinyText from "./ShinyText/ShinyText";

const WORK_META: Record<string, string> = {
  anarc: "Agentic Browser",
  instantlead: "Outbound SaaS",
  hirecode: "Technical Hiring",
  threadloom: "Rust Framework",
  "lumania-shell": "Hyprland Shell",
};

function preloadProjectImages(projects: ProjectEntry[]) {
  projects.forEach((project) => {
    if (!project.image) return;
    const img = new Image();
    img.decoding = "sync";
    img.src = project.image;
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }
  });
}

function GridPlate({ project, idx }: { project: ProjectEntry; idx: number }) {
  const href = project.liveUrl || project.githubUrl || "#";

  return (
    <motion.article
      className="grid-plate"
      initial={{ opacity: 0, y: 48, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        type: "spring",
        stiffness: 190,
        damping: 20,
        delay: Math.min((idx % 2) * 0.08, 0.16),
      }}
    >
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="grid-plate-link"
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
      >
        <div className="grid-plate-media">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="eager"
              decoding="sync"
              style={
                project.fit === "contain"
                  ? {
                      objectFit: "contain",
                      backgroundColor: "#0a0a0d",
                      padding: "24px",
                    }
                  : undefined
              }
            />
          ) : null}
        </div>
        <div className="grid-plate-caption">
          <div className="grid-plate-left">
            <h3 className="grid-plate-title">{project.title}</h3>
            <span className="grid-plate-meta">{project.kindLabel}</span>
          </div>
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            className="grid-plate-arrow"
            aria-hidden="true"
          />
        </div>
      </motion.a>
    </motion.article>
  );
}

function MoreBuildsGrid() {
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [36, -54]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-24, 72]);

  const filteredArchive = useMemo(() => {
    if (activeFilter === "all") return ARCHIVE_PROJECTS;
    return ARCHIVE_PROJECTS.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  const leftProjects = useMemo(
    () => filteredArchive.filter((_, i) => i % 2 === 0),
    [filteredArchive],
  );
  const rightProjects = useMemo(
    () => filteredArchive.filter((_, i) => i % 2 === 1),
    [filteredArchive],
  );

  return (
    <motion.div
      key="more-work-panel"
      className="more-work-section"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 230, damping: 22 }}
    >
      <div className="more-work-head">
        <ShinyText
          text="More Builds"
          color="#8a8a93"
          shineColor="#ffffff"
          speed={3.2}
          className="section-shiny-label"
        />

        <div
          className="archive-filters"
          role="tablist"
          aria-label="Filter projects"
        >
          {ARCHIVE_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <motion.button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
                className={`archive-filter-btn ${
                  isSelected ? "is-selected" : ""
                }`}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                {isSelected && (
                  <motion.span
                    layoutId="archive-filter-underline"
                    className="archive-filter-underline"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 26,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div ref={gridRef} className="stagger-grid">
        <motion.div className="stagger-col" style={{ y: leftColY }}>
          {leftProjects.map((project, idx) => (
            <GridPlate key={project.id} project={project} idx={idx * 2} />
          ))}
        </motion.div>

        <motion.div
          className="stagger-col stagger-col-down"
          style={{ y: rightColY }}
        >
          {rightProjects.map((project, idx) => (
            <GridPlate key={project.id} project={project} idx={idx * 2 + 1} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function SelectedWork() {
  const [hovered, setHovered] = useState<ProjectEntry | null>(null);
  const [showAll, setShowAll] = useState(false);
  const indexRef = useRef<HTMLDivElement>(null);

  // Magnetic floating cursor preview physics for flagship rows
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const springX = useSpring(cursorX, { stiffness: 260, damping: 24, mass: 0.38 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 24, mass: 0.38 });
  const springRotate = useSpring(rawRotate, { stiffness: 220, damping: 20 });

  const lastXRef = useRef(0);
  const tiltTimerRef = useRef<number | null>(null);

  // Preload flagship images immediately; warm archive images in idle time
  useEffect(() => {
    preloadProjectImages(FLAGSHIP_PROJECTS);

    const idleTimer = window.setTimeout(() => {
      preloadProjectImages(ARCHIVE_PROJECTS);
    }, 600);

    return () => {
      window.clearTimeout(idleTimer);
      if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!indexRef.current) return;
    const rect = indexRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - lastXRef.current;
    lastXRef.current = x;

    cursorX.set(x);
    cursorY.set(y);
    rawRotate.set(Math.max(-7, Math.min(7, dx * 0.28)));

    if (tiltTimerRef.current) window.clearTimeout(tiltTimerRef.current);
    tiltTimerRef.current = window.setTimeout(() => {
      rawRotate.set(0);
    }, 100);
  };

  return (
    <section id="work" className="work-exhibition" aria-label="Selected work">
      <div className="exhibition-container">
        <motion.div
          className="section-label-wrap"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="Selected Work"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <div
          ref={indexRef}
          className={`work-index ${hovered ? "has-hover" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            setHovered(null);
            rawRotate.set(0);
          }}
        >
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isActive = hovered?.id === project.id;
            const href = project.liveUrl || project.githubUrl || "#";

            return (
              <motion.a
                key={project.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`work-row ${isActive ? "is-active" : ""}`}
                initial={{ opacity: 0, y: 38, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 19,
                  delay: idx * 0.05,
                }}
                whileTap={{ scale: 0.985 }}
                onMouseEnter={() => setHovered(project)}
                onFocus={() => setHovered(project)}
                onBlur={() => setHovered(null)}
              >
                <span className="work-row-title">{project.title}</span>
                <span className="work-row-meta">
                  {WORK_META[project.id] || project.kindLabel}
                  <span className="work-row-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular">{project.year}</span>
                </span>
                <ArrowUpRight
                  size={24}
                  strokeWidth={1.5}
                  className="work-row-arrow"
                  aria-hidden="true"
                />
              </motion.a>
            );
          })}

          <AnimatePresence>
            {hovered && (
              <motion.div
                className="work-cursor-preview"
                style={{
                  x: springX,
                  y: springY,
                  rotate: springRotate,
                }}
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                aria-hidden="true"
              >
                <div className="work-cursor-preview-inner">
                  {FLAGSHIP_PROJECTS.map((project) => (
                    <img
                      key={project.id}
                      src={project.image}
                      alt=""
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className={`work-preview-img ${
                        hovered.id === project.id ? "is-current" : ""
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Centered button to reveal/hide the staggered image grid of all other projects */}
        <motion.div
          className="archive-toggle-wrap"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
        >
          <motion.button
            type="button"
            className={`archive-toggle-btn ${showAll ? "is-open" : ""}`}
            aria-expanded={showAll}
            whileHover={{ y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            onMouseEnter={() => preloadProjectImages(ARCHIVE_PROJECTS)}
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>
              {showAll ? "Show fewer projects" : "View all projects"}
            </span>
            <span className="archive-toggle-icon" aria-hidden="true">
              {showAll ? (
                <ArrowUp size={15} strokeWidth={1.6} />
              ) : (
                <ArrowDown size={15} strokeWidth={1.6} />
              )}
            </span>
          </motion.button>
        </motion.div>

        <AnimatePresence initial={false}>
          {showAll && <MoreBuildsGrid />}
        </AnimatePresence>

        {/* Keep decoded flagship images permanently cached off-screen before first hover */}
        <div className="work-preload-pool" aria-hidden="true">
          {FLAGSHIP_PROJECTS.map((project) => (
            <img
              key={project.id}
              src={project.image}
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

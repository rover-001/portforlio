import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_FILTERS,
  ARCHIVE_PROJECTS,
  type ArchiveCategory,
  type ProjectEntry,
} from "@/data/portfolio";

interface WorkArchiveProps {
  onSelectProject: (project: ProjectEntry) => void;
}

export default function WorkArchive({ onSelectProject }: WorkArchiveProps) {
  const [filter, setFilter] = useState<ArchiveCategory>("all");

  const visible =
    filter === "all"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((project) => project.category.includes(filter));

  return (
    <section id="archive" className="archive-section" aria-label="More work">
      <div className="container">
        <div className="archive-header">
          <div>
            <h2 className="section-heading">More shipped work</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter archive">
            {ARCHIVE_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`filter-btn ${active ? "active" : ""}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="archive-list">
          {visible.map((project) => (
            <button
              key={project.id}
              type="button"
              className="archive-row"
              onClick={() => onSelectProject(project)}
            >
              <span className="archive-title">{project.title}</span>
              <span className="archive-desc">{project.description}</span>
              <span className="archive-kind tabular">{project.kindLabel}</span>
              <ArrowUpRight
                size={18}
                strokeWidth={1.75}
                className="archive-arrow"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

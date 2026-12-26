import { useState } from "react";
import type { ProjectEntry } from "@/data/portfolio";
import InstantleadPreview from "./InstantleadPreview";

interface ProjectVisualProps {
  project: ProjectEntry;
  compact?: boolean;
  priority?: boolean;
}

export default function ProjectVisual({
  project,
  compact = false,
  priority = false,
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  if (project.visualKind === "instantlead") {
    return <InstantleadPreview compact={compact} />;
  }

  if (!project.image || failed) {
    return (
      <div className="fallback-visual">
        <span className="fallback-visual-title">{project.title}</span>
        <span className="fallback-visual-sub">{project.kindLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} — ${project.kindLabel}`}
      referrerPolicy="no-referrer"
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      style={
        project.fit === "contain"
          ? {
              objectFit: "contain",
              backgroundColor: "#0a0a0d",
              padding: compact ? "10px" : "24px",
            }
          : undefined
      }
    />
  );
}

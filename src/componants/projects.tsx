import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
} from "@mui/material";
import { Github, Zap } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { itim } from "./fonts/fonts";
import React, { useRef, useState } from "react";

interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
  linkText?: string;
  github?: string;
  color: string;
  tag: string;
  category: string[];
  fit?: "cover" | "contain";
}

const projects: ProjectItem[] = [
  {
    title: "Anarc",
    description:
      "AI-native, keyboard-first Linux browser built in Rust with Zed's GPUI Kit and Chromium Embedded Framework (CEF). Combines Arc-style Spaces, pinned apps, and split views with a built-in multi-agent workspace, unified Ask Anarc bar, Content Shield, and WASM plugins.",
    tech: ["Rust", "GPUI", "CEF", "AI Agents", "Linux"],
    image: "/projects/anarc.svg",
    link: "https://anarc.si",
    linkText: "CHECK IT OUT",
    color: "#536DFE",
    tag: "AI BROWSER",
    category: ["systems", "ai", "linux"],
  },
  {
    title: "HireCode",
    description:
      "Live SaaS platform for technical hiring with AI candidate ranking, interactive coding challenges, and refactoring tasks. Multi-tenant PostgreSQL schema and REST API layer.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/projects/hirecode.png",
    link: "https://hirecode.live/",
    linkText: "CHECK IT OUT",
    color: "#45B7D1",
    tag: "LIVE SAAS",
    category: ["saas"],
  },
  {
    title: "Lumania Shell",
    description:
      "Full desktop shell for Omarchy / Hyprland built with Quickshell and Rust helpers. Replaces the status bar with a sleek screen frame, Dynamic Island, and pop-out panels for media, notifications, launcher, wallpapers, workspaces, and quick settings.",
    tech: ["QML", "Quickshell", "Hyprland", "Rust", "Wayland"],
    image: "/projects/lumania-shell.png",
    link: "https://omarchyplugins.com/plugin.html?id=lumania.island",
    linkText: "MARKETPLACE",
    github: "https://github.com/rover-001/lumania-shell",
    color: "#58E1FF",
    tag: "MARKETPLACE",
    category: ["linux"],
  },
  {
    title: "GPU Mesh (rgpu)",
    description:
      "High-performance remote GPU engine and Khronos-compliant transparent Vulkan remoting ICD in Rust. Exposes remote physical GPUs across LAN as native Vulkan devices with sub-second batched asset loading and 64KB xxh3 dirty-chunk sync.",
    tech: ["Rust", "Vulkan", "ICD", "Networking", "Distributed"],
    image: "/projects/gpu-mesh.svg",
    github: "https://github.com/rover-001/gpu-mesh",
    color: "#C77DFF",
    tag: "VULKAN & RUST",
    category: ["systems"],
  },
  {
    title: "Heald",
    description:
      "Universal memory and rules engine CLI for AI coding agents published on Crates.io. Keeps Antigravity, Claude Code, Cursor, Hermes, and Codex reading from unified rules and budget-aware project memory.",
    tech: ["Rust", "CLI", "Crates.io", "MCP", "AI Agents"],
    image: "/projects/heald.png",
    link: "https://crates.io/crates/heald",
    linkText: "CRATES.IO",
    github: "https://github.com/rover-001/heald",
    color: "#FFD100",
    tag: "CRATES.IO",
    category: ["systems", "ai"],
  },
  {
    title: "Checkmate",
    description:
      "Goal-driven mode for AI coding agents (Claude Code, Cursor, Codex, OpenCode) with zero dependencies and 101 passing tests. Eliminates filler and drives agents to reach the user's win condition in the fewest moves and lowest token count.",
    tech: ["JavaScript", "Node.js", "AI Agents", "Claude Code", "Zero-Deps"],
    image: "/projects/checkmate.svg",
    github: "https://github.com/rover-001/checkmate",
    color: "#7BF1A8",
    tag: "AI AGENT MODE",
    category: ["ai"],
    fit: "contain",
  },
  {
    title: "Threadloom",
    description:
      "Full-stack Rust framework for building WASM web apps, desktop, and Android. Features fine-grained reactive signals, a JSX-like view! proc-macro, distaff CLI, and Vercel/Actix server runtimes.",
    tech: ["Rust", "WASM", "Tokio", "Proc Macros", "Framework"],
    image: "/projects/threadloom.png",
    link: "https://distaff.vercel.app/",
    linkText: "DOCS & DEMO",
    github: "https://github.com/rover-001/threadloom",
    color: "#4ECDC4",
    tag: "FRAMEWORK",
    category: ["systems"],
  },
  {
    title: "Voxel",
    description:
      "Interactive 3D isometric voxel diorama sandbox & living world builder for Omarchy / Hyprland desktops. Features snappable modular blocks, autonomous wandering wildlife AI, drifting blossom particles, and a floating 3D clock.",
    tech: ["QML", "Quickshell", "Hyprland", "3D Isometric", "Linux"],
    image: "/projects/voxel.png",
    link: "https://omarchyplugins.com/plugin.html?id=voxel",
    linkText: "MARKETPLACE",
    github: "https://github.com/rover-001/voxel",
    color: "#95D5B2",
    tag: "MARKETPLACE",
    category: ["linux"],
  },
  {
    title: "Gather",
    description:
      "Decentralized, zero-friction event media capture and live camera wall platform. Guests scan a QR to shoot asynchronously with zero install, backed by a Fastify server, sub-8ms Canvas wall, WebRTC offline P2P mesh, and React Native Expo app.",
    tech: ["TypeScript", "Fastify", "WebRTC", "React Native", "P2P"],
    image: "/projects/gather.svg",
    github: "https://github.com/rover-001/Gather",
    color: "#FF9F1C",
    tag: "P2P MEDIA",
    category: ["saas"],
  },
  {
    title: "PeerDraw",
    description:
      "Zero-server collaborative canvas. Share a link and start drawing with your team in real-time — no accounts, no setup, with gesture controls and low-latency WebRTC.",
    tech: ["Astro", "WebRTC", "P2P", "TypeScript"],
    image: "/projects/peerdraw.png",
    link: "https://peerdraw.vercel.app/",
    linkText: "LIVE APP",
    github: "https://github.com/rover-001/Realim",
    color: "#9B59B6",
    tag: "P2P WEBRTC",
    category: ["saas"],
  },
  {
    title: "Pern",
    description:
      "Offline-first local AI desktop & mobile assistant running embedded Llama engines entirely on-device with zero cloud API keys, zero data leaks, and persistent memory.",
    tech: ["Rust", "Tauri", "React", "llama.cpp", "GGUF"],
    image: "/projects/pern.png",
    link: "https://pern.iparthsharma.me/",
    linkText: "LIVE SITE",
    github: "https://github.com/rover-001/pern",
    color: "#FFA07A",
    tag: "LOCAL AI",
    category: ["ai", "saas"],
  },
  {
    title: "Load Balancer",
    description:
      "Production-grade Layer 4 (TCP) & Layer 7 (HTTP) reverse proxy and load balancer in Rust. Implements weighted round-robin, least connections, token-bucket rate limiting, TLS termination, and 51 integration tests.",
    tech: ["Rust", "Tokio", "Networking", "TLS", "Concurrency"],
    image: "/projects/load-balancer.svg",
    github: "https://github.com/rover-001/load-balancer",
    color: "#FF6B6B",
    tag: "SYSTEMS & NETWORKING",
    category: ["systems"],
  },
  {
    title: "Yapster",
    description:
      "Social platform with a high-throughput backend in Rust (Axum) and a cross-platform mobile app in Flutter (Riverpod). Deployed to Azure with Kubernetes for auto-scaling.",
    tech: ["Rust", "Axum", "Flutter", "Kubernetes", "Azure"],
    image: "/projects/yapster.png",
    link: "https://play.google.com/store/apps/details?id=com.yapster.avina",
    linkText: "PLAY STORE",
    color: "#FF85A1",
    tag: "MOBILE APP",
    category: ["saas"],
    fit: "contain",
  },
  {
    title: "Zen Lock",
    description:
      "Minimal, customizable lock screen plugin for Omarchy Linux (Hyprland / Quickshell). Features dynamic wallpaper blur, dimming transitions, and a custom CLI daemon.",
    tech: ["QML", "Hyprland", "Linux", "Quickshell", "Shell"],
    image: "/projects/zen-lock.png",
    link: "https://omarchyplugins.com/plugin.html?id=zen.lock",
    linkText: "MARKETPLACE",
    github: "https://github.com/rover-001/zen-lock",
    color: "#A8DADC",
    tag: "MARKETPLACE",
    category: ["linux"],
  },
  {
    title: "Whimsy",
    description:
      "Playful desktop widget suite for Omarchy Linux with real-time PipeWire audio FFT visualizers, MPRIS vinyl/cassette music player, hardware telemetry daemons, and drag-and-drop customization.",
    tech: ["QML", "Python", "PipeWire", "Quickshell", "Linux"],
    image: "/projects/whimsy.png",
    link: "https://omarchyplugins.com/plugin.html?id=whimsy",
    linkText: "MARKETPLACE",
    github: "https://github.com/rover-001/whimsy",
    color: "#E0AAFF",
    tag: "MARKETPLACE",
    category: ["linux"],
  },
  {
    title: "tokio-rs",
    description:
      "From-scratch asynchronous runtime in Rust. Features a custom event-loop executor, mio::Poll reactor for epoll/kqueue event demultiplexing, non-blocking TCP streams, and unsafe RawWaker vtables.",
    tech: ["Rust", "MIO", "Async Runtime", "epoll", "Low-Level"],
    image: "/projects/tokio-rs.svg",
    github: "https://github.com/rover-001/tokio-rs",
    color: "#F4A261",
    tag: "SYSTEMS RUST",
    category: ["systems"],
  },
  {
    title: "lazy-mcp",
    description:
      "\"npx for MCP servers\" written in Rust and published on Crates.io. Install your full MCP server catalog once and pay context token cost only for the tools your AI agent actually loads on demand.",
    tech: ["Rust", "MCP", "Crates.io", "CLI", "AI Agents"],
    image: "/projects/lazy-mcp.svg",
    link: "https://crates.io/crates/lazy-mcp-proxy",
    linkText: "CRATES.IO",
    github: "https://github.com/rover-001/lazy-mcp",
    color: "#4ECDC4",
    tag: "CRATES.IO",
    category: ["systems", "ai"],
  },
  {
    title: "recursive-thinking-mcp",
    description:
      "Published MCP server that forces AI agents through a structured 5-phase reasoning loop, cutting token usage ~70% via dynamic context compression.",
    tech: ["MCP", "TypeScript", "Node.js", "AI Agents"],
    image: "/projects/recursive-thinking-mcp.svg",
    github: "https://github.com/rover-001/recursive-thinking-mcp",
    color: "#F1C40F",
    tag: "NPM PACKAGE",
    category: ["ai"],
  },
];

const categories = [
  { id: "all", label: "ALL" },
  { id: "systems", label: "SYSTEMS & RUST" },
  { id: "ai", label: "AI & AGENTS" },
  { id: "saas", label: "SAAS & APPS" },
  { id: "linux", label: "LINUX & DESKTOP" },
];

const ProjectCard = ({ project, index }: { project: ProjectItem; index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  // Smooth out the rotation values
  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(
    useTransform(y, [-100, 100], [6, -6]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(x, [-100, 100], [-6, 6]),
    springConfig,
  );

  function handleMouse(event: React.MouseEvent) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = ((event.clientX - centerX) / (rect.width / 2)) * 100;
    const mouseY = ((event.clientY - centerY) / (rect.height / 2)) * 100;

    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      style={{ perspective: 1000, height: "100%" }}
    >
      <Box
        ref={cardRef}
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
        sx={{
          height: "100%",
          cursor: "pointer",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            inset: -15,
            zIndex: 0,
            background: "transparent",
          },
        }}
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            height: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Card
            sx={{
              height: "100%",
              background: "#FFF",
              border: "4px solid #000",
              boxShadow: "10px 10px 0px #000",
              borderRadius: "20px",
              display: "flex",
              flexDirection: "column",
              overflow: "visible",
              position: "relative",
              transition: "box-shadow 0.2s, transform 0.2s",
              "&:hover": {
                boxShadow: "14px 14px 0px #000",
              },
            }}
          >
            {/* Tag Sticker */}
            <Box
              sx={{
                position: "absolute",
                top: -14,
                right: -8,
                bgcolor: "#000",
                color: "#FFF",
                px: 2,
                py: 0.5,
                borderRadius: "6px",
                zIndex: 10,
                transform: "rotate(4deg)",
                fontWeight: 900,
                fontSize: "0.8rem",
                border: "2px solid #FFF",
                boxShadow: "2px 2px 0px rgba(0,0,0,0.4)",
              }}
            >
              {project.tag}
            </Box>

            {/* Responsive 16:9 Image Container */}
            <Box
              sx={{
                width: "100%",
                aspectRatio: "16 / 9",
                background: project.fit === "contain" ? "#0E1318" : project.color,
                borderBottom: "4px solid #000",
                borderTopLeftRadius: "16px",
                borderTopRightRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={project.image}
                alt={project.title}
                loading="lazy"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: project.fit === "contain" ? "contain" : "cover",
                  objectPosition: "top center",
                  p: project.fit === "contain" ? 1.5 : 0,
                  transition: "transform 0.35s ease",
                  "&:hover": {
                    transform: project.fit === "contain" ? "scale(1.02)" : "scale(1.04)",
                  },
                }}
              />
            </Box>

            <CardContent
              sx={{
                p: { xs: 2.5, md: 3 },
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                className={itim.className}
                variant="h4"
                sx={{
                  fontWeight: 900,
                  color: "#000",
                  mb: 1.5,
                  fontSize: { xs: "1.6rem", md: "1.85rem" },
                }}
              >
                {project.title}
              </Typography>

              <Typography
                className={itim.className}
                sx={{
                  color: "#222",
                  mb: 3,
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  lineHeight: 1.35,
                }}
              >
                {project.description}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
                {project.tech.map((tech: string, i: number) => (
                  <motion.div key={i} whileHover={{ scale: 1.08, rotate: 4 }}>
                    <Chip
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: "#FFF",
                        color: "#000",
                        border: "3px solid #000",
                        fontWeight: 900,
                        boxShadow: "3px 3px 0px #000",
                        fontFamily: "Itim",
                        cursor: "default",
                      }}
                    />
                  </motion.div>
                ))}
              </Box>

              <Box sx={{ mt: "auto", display: "flex", gap: 2 }}>
                <Button
                  fullWidth
                  variant="contained"
                  component="a"
                  href={project.link || project.github}
                  target="_blank"
                  sx={{
                    bgcolor: project.color,
                    color: "#000",
                    border: "4px solid #000",
                    boxShadow: "6px 6px 0px #000",
                    fontWeight: 900,
                    borderRadius: "12px",
                    fontSize: "0.95rem",
                    "&:hover": {
                      bgcolor: project.color,
                      boxShadow: "2px 2px 0px #000",
                      transform: "translate(2px, 2px)",
                    },
                  }}
                >
                  {project.link ? (
                    <>
                      {project.linkText || "CHECK IT OUT"}{" "}
                      <Zap size={18} style={{ marginLeft: 8 }} />
                    </>
                  ) : (
                    <>
                      VIEW CODE <Github size={18} style={{ marginLeft: 8 }} />
                    </>
                  )}
                </Button>
                {project.github && project.link && (
                  <IconButton
                    component="a"
                    href={project.github}
                    target="_blank"
                    aria-label={`View ${project.title} on GitHub`}
                    sx={{
                      border: "4px solid #000",
                      boxShadow: "6px 6px 0px #000",
                      bgcolor: "#FFF",
                      borderRadius: "12px",
                      "&:hover": {
                        bgcolor: "#f0f0f0",
                        boxShadow: "2px 2px 0px #000",
                        transform: "translate(2px, 2px)",
                      },
                    }}
                  >
                    <Github color="#000" />
                  </IconButton>
                )}
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Box>
    </motion.div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <Box
      id="projects"
      sx={{ py: 12, px: { xs: 2.5, md: 8, lg: 12 }, position: "relative" }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          opacity: 0.05,
          backgroundImage: "radial-gradient(#000 10%, transparent 10%)",
          backgroundSize: "30px 30px",
        }}
      />

      <Box sx={{ textAlign: "center", mb: 6 }}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          <Typography
            className={itim.className}
            variant="h2"
            sx={{
              fontWeight: 900,
              display: "inline-block",
              background: "#FFD100",
              padding: "15px 40px",
              border: "6px solid #000",
              boxShadow: "12px 12px 0px #000",
              transform: "rotate(-2deg)",
              fontSize: { xs: "2.5rem", md: "4rem" },
              mb: 3,
            }}
          >
            EPIC PROJECTS 🚀
          </Typography>
        </motion.div>

        {/* Category Filter Chips */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mt: 2,
          }}
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <Box
                component={motion.button}
                key={cat.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.id)}
                sx={{
                  cursor: "pointer",
                  fontFamily: "Itim",
                  fontSize: { xs: "0.85rem", md: "1rem" },
                  fontWeight: 900,
                  px: { xs: 2, md: 3 },
                  py: 1,
                  borderRadius: "10px",
                  border: "3px solid #000",
                  bgcolor: isSelected ? "#000" : "#FFF",
                  color: isSelected ? "#FFF" : "#000",
                  boxShadow: isSelected
                    ? "4px 4px 0px #FFD100"
                    : "4px 4px 0px #000",
                  transform: isSelected ? "rotate(-1deg)" : "none",
                  transition: "background-color 0.15s, color 0.15s",
                  outline: "none",
                }}
              >
                {cat.label}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* ✅ Balanced, responsive 2-column grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
          },
          gap: { xs: 4, md: 6 },
          alignItems: "stretch",
          maxWidth: "1400px",
          mx: "auto",
        }}
      >
        {filteredProjects.map((project, idx) => (
          <Box
            key={project.title}
            sx={{
              transition: "transform 0.3s cubic-bezier(.4,2,.6,1)",
              "&:hover": {
                zIndex: 2,
                transform: "scale(1.02) rotate(-0.5deg)",
              },
            }}
          >
            <ProjectCard project={project} index={idx} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Projects;

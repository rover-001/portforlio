export type ProjectVisualKind = "image" | "instantlead";

export type ArchiveCategory = "all" | "systems" | "ai" | "saas" | "linux";

export interface ProjectEntry {
  id: string;
  title: string;
  subtitle?: string;
  year: string;
  kindLabel: string;
  description: string;
  highlights?: string[];
  stack: string[];
  image?: string;
  visualKind?: ProjectVisualKind;
  fit?: "cover" | "contain";
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  category: Exclude<ArchiveCategory, "all">[];
  flagship?: boolean;
}

export const FOUNDER = {
  name: "Parth Sharma",
  heroLine: "Founder & systems engineer building products that last.",
  email: "sharmaparth.developer@gmail.com",
  github: "https://github.com/rover-001",
  linkedin: "https://www.linkedin.com/in/itzparthsharma",
  discord: "https://discord.gg/sauHKcy2Zc",
  resume: "/assets/aistudio/sharmaparth_resume_172b1f51.pdf",
};

export const FLAGSHIP_PROJECTS: ProjectEntry[] = [
  {
    id: "anarc",
    title: "Anarc",
    subtitle: "A native, agentic desktop browser built in Rust.",
    year: "2026",
    kindLabel: "Desktop Browser · Rust & GPUI",
    description:
      "Most AI browser attempts bolt scripts onto headless Chrome and hope nothing breaks. Anarc is built natively for Linux and Windows using Zed's GPUI Kit and CEF — bringing AI agents directly into your visible browser window through MCP with human-in-the-loop guardrails.",
    highlights: [
      "Visible Agent Mode via local MCP using compact viewport snapshots instead of heavy headless DOM dumps.",
      "Isolated Spaces, pinned apps, and split views to keep client logins and workflows cleanly separated.",
      "Safety guardrails pause before sensitive form submissions, purchases, or state-changing actions.",
      "Extensible CLI and Cordis WASI plugin architecture for custom browser automation.",
    ],
    stack: ["Rust", "GPUI", "CEF", "MCP", "WASI", "Linux & Windows"],
    image: "/projects/anarc.webp",
    liveUrl: "https://anarc.si",
    liveLabel: "Visit anarc.si",
    category: ["systems", "ai", "linux"],
    flagship: true,
  },
  {
    id: "lumania-shell",
    title: "Lumania Shell",
    subtitle: "A fast, modular Hyprland desktop shell for Omarchy Linux.",
    year: "2026",
    kindLabel: "Omarchy Marketplace · Linux",
    description:
      "Full Hyprland desktop shell built with Quickshell and native Rust helpers, featuring a screen frame, Dynamic Island, launcher, media visualizer, and pop-out control panels.",
    highlights: [
      "Ships prebuilt native Rust helpers for audio visualization, wallpaper colors, and system status.",
      "Replaces the default bar with unified media, notifications, workspaces, and quick-setting panels.",
      "Distributed directly through the Omarchy plugin marketplace with 23 GitHub stars.",
    ],
    stack: ["QML", "Quickshell", "Hyprland", "Rust", "Wayland"],
    image: "/projects/lumania-shell.webp",
    liveUrl: "https://omarchyplugins.com/plugin.html?id=lumania.island",
    liveLabel: "Marketplace",
    githubUrl: "https://github.com/rover-001/lumania-shell",
    category: ["linux", "systems"],
    flagship: true,
  },
  {
    id: "instantlead",
    title: "Instantlead",
    subtitle: "Cold email infrastructure and Unibox built for founders.",
    year: "2026",
    kindLabel: "B2B SaaS · Sales Engagement",
    description:
      "Outbound sales breaks down across disconnected sending tools, scattered replies, and burned domains. Instantlead brings campaign execution, a unified reply inbox, deliverability diagnostics, and native booking links into one calm workspace built for founders, agencies, and lean teams.",
    highlights: [
      "Centralized Unibox to triage prospect replies, track positive response intent, and move deals forward.",
      "Built-in SPF, DKIM, and DMARC diagnostics with bounce circuit breakers to protect sender reputation.",
      "Native calendar booking links and automated CRM stage syncing without third-party glue.",
      "Remote OAuth MCP server so Claude, Codex, and Cursor can draft and operate campaigns directly.",
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "OAuth MCP", "SMTP/IMAP"],
    image: "/projects/instantlead.webp",
    liveUrl: "https://instantlead.si",
    liveLabel: "Visit instantlead.si",
    category: ["saas", "ai"],
    flagship: true,
  },
  {
    id: "hirecode",
    title: "HireCode",
    subtitle: "Technical hiring built to spot real engineers in the AI era.",
    year: "2025–2026",
    kindLabel: "Live SaaS · Co-Founder & CTO",
    description:
      "AI made resume spam and copy-pasted take-homes effortless. HireCode is a live SaaS platform helping startups identify engineers who can actually reason, debug, and architect — combining interactive coding and refactoring assessments with structured AI candidate ranking.",
    highlights: [
      "Interactive coding and real-world refactoring assessments focused on engineering judgment over trivia.",
      "Multi-tenant PostgreSQL architecture and clean REST API layer engineered for startup hiring pipelines.",
      "AI-assisted candidate ranking and real-time leaderboards that shorten review cycles.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/projects/hirecode.webp",
    liveUrl: "https://hirecode.live/",
    liveLabel: "Visit hirecode.live",
    category: ["saas"],
    flagship: true,
  },
  {
    id: "threadloom",
    title: "Threadloom",
    subtitle: "One Rust framework for web, desktop, and Android.",
    year: "2026",
    kindLabel: "Open Source · Systems Framework",
    description:
      "A full-stack Rust framework built around fine-grained reactive signals instead of virtual DOM diffing. Write UI once with the JSX-like view! proc-macro, manage builds with the distaff CLI, and target WebAssembly, native desktop, and Android from a single codebase.",
    highlights: [
      "Fine-grained signal graph updates only the exact DOM nodes affected — zero VDOM reconciliation overhead.",
      "Ergonomic view! procedural macro compiled straight to typed Rust across platforms.",
      "Ships with the distaff CLI and first-class server runtimes for Actix and Vercel deployments.",
    ],
    stack: ["Rust", "WASM", "Tokio", "Proc Macros", "Actix"],
    image: "/projects/threadloom.webp",
    liveUrl: "https://distaff.vercel.app/",
    liveLabel: "Read docs",
    githubUrl: "https://github.com/rover-001/threadloom",
    category: ["systems"],
    flagship: true,
  },
];

export const ARCHIVE_PROJECTS: ProjectEntry[] = [
  {
    id: "whimsy",
    title: "Whimsy",
    year: "2026",
    kindLabel: "Omarchy Marketplace · Linux",
    description:
      "Desktop widget suite for Omarchy Linux featuring real-time PipeWire audio FFT visualizers, MPRIS player, and hardware telemetry daemons.",
    stack: ["QML", "Python", "PipeWire", "Quickshell"],
    image: "/projects/whimsy.webp",
    liveUrl: "https://omarchyplugins.com/plugin.html?id=whimsy",
    liveLabel: "Marketplace",
    githubUrl: "https://github.com/rover-001/whimsy",
    category: ["linux"],
  },
  {
    id: "checkmate",
    title: "Checkmate",
    year: "2026",
    kindLabel: "Open Source · AI Workflow",
    description:
      "Goal-driven mode for AI coding agents (v2.0): 97.2% pass rate vs 86.8% baseline while cutting over 53% of output tokens (271 vs 585 median, 201 in ultra).",
    stack: ["JavaScript", "Node.js", "AI Agents"],
    image: "/projects/checkmate.svg",
    githubUrl: "https://github.com/rover-001/checkmate",
    category: ["ai"],
  },
  {
    id: "zen-lock",
    title: "Zen Lock",
    year: "2026",
    kindLabel: "Omarchy Marketplace · Linux",
    description:
      "Minimal lock screen plugin for Omarchy Linux with dynamic wallpaper blur, smooth dimming transitions, and a custom CLI daemon.",
    stack: ["QML", "Hyprland", "Quickshell", "Linux"],
    image: "/projects/zen-lock.webp",
    liveUrl: "https://omarchyplugins.com/plugin.html?id=zen.lock",
    liveLabel: "Marketplace",
    githubUrl: "https://github.com/rover-001/zen-lock",
    category: ["linux"],
  },
  {
    id: "pern",
    title: "Pern",
    year: "2026",
    kindLabel: "Local AI · Desktop & Mobile",
    description:
      "Offline-first local AI assistant running embedded Llama engines on-device with zero cloud API keys, zero data leaks, and persistent memory.",
    stack: ["Rust", "Tauri", "React", "llama.cpp"],
    image: "/projects/pern.svg",
    liveUrl: "https://pern.iparthsharma.me/",
    liveLabel: "Live site",
    githubUrl: "https://github.com/rover-001/pern",
    category: ["ai", "saas"],
  },
  {
    id: "voxel",
    title: "Voxel",
    year: "2026",
    kindLabel: "Omarchy Marketplace · Linux",
    description:
      "Interactive 3D isometric voxel diorama builder for Hyprland desktops with snappable blocks, wandering wildlife, and drifting particles.",
    stack: ["QML", "Quickshell", "Hyprland", "3D Isometric"],
    image: "/projects/voxel.webp",
    liveUrl: "https://omarchyplugins.com/plugin.html?id=voxel",
    liveLabel: "Marketplace",
    githubUrl: "https://github.com/rover-001/voxel",
    category: ["linux"],
  },
  {
    id: "heald",
    title: "Heald",
    year: "2026",
    kindLabel: "Crates.io · AI CLI",
    description:
      "Universal memory and rules engine CLI for AI coding agents. Keeps Claude Code, Cursor, Codex, and Antigravity reading from one budget-aware project memory.",
    stack: ["Rust", "CLI", "Crates.io", "MCP"],
    image: "/projects/heald.svg",
    liveUrl: "https://crates.io/crates/heald",
    liveLabel: "Crates.io",
    githubUrl: "https://github.com/rover-001/heald",
    category: ["systems", "ai"],
  },
  {
    id: "gpu-mesh",
    title: "GPU Mesh (rgpu)",
    year: "2026",
    kindLabel: "Systems · Vulkan ICD",
    description:
      "Khronos-compliant transparent Vulkan remoting ICD in Rust exposing remote physical GPUs over LAN with 64KB xxh3 dirty-chunk sync.",
    stack: ["Rust", "Vulkan", "ICD", "Networking"],
    image: "/projects/gpu-mesh.svg",
    githubUrl: "https://github.com/rover-001/gpu-mesh",
    category: ["systems"],
  },
  {
    id: "yapster",
    title: "Yapster",
    year: "2025",
    kindLabel: "Startup · Co-Founder & CTO",
    description:
      "Social platform powered by a high-throughput Rust (Axum) backend, Flutter mobile app, and auto-scaling Kubernetes deployment on Azure.",
    stack: ["Rust", "Axum", "Flutter", "Kubernetes", "Azure"],
    image: "/projects/yapster.svg",
    liveUrl: "https://play.google.com/store/apps/details?id=com.yapster.avina",
    liveLabel: "Play Store",
    category: ["saas"],
  },
  {
    id: "load-balancer",
    title: "Load Balancer",
    year: "2025",
    kindLabel: "Systems · Networking",
    description:
      "Layer 4 (TCP) and Layer 7 (HTTP) reverse proxy in Rust with weighted round-robin, least connections, token-bucket rate limiting, and TLS termination.",
    stack: ["Rust", "Tokio", "TLS", "Networking"],
    image: "/projects/load-balancer.svg",
    githubUrl: "https://github.com/rover-001/load-balancer",
    category: ["systems"],
  },
  {
    id: "recursive-thinking-mcp",
    title: "recursive-thinking-mcp",
    year: "2025",
    kindLabel: "NPM · MCP Server",
    description:
      "Structured 5-phase reasoning MCP server designed to guide AI agents through problems while cutting context token usage via compression.",
    stack: ["MCP", "TypeScript", "Node.js"],
    image: "/projects/recursive-thinking-mcp.svg",
    githubUrl: "https://github.com/rover-001/recursive-thinking-mcp",
    category: ["ai"],
  },
  {
    id: "lazy-mcp",
    title: "lazy-mcp",
    year: "2026",
    kindLabel: "Crates.io · MCP Proxy",
    description:
      "On-demand MCP server proxy written in Rust so AI agents only pay context-token cost for the tools they actually load.",
    stack: ["Rust", "MCP", "Crates.io", "CLI"],
    image: "/projects/lazy-mcp.svg",
    liveUrl: "https://crates.io/crates/lazy-mcp-proxy",
    liveLabel: "Crates.io",
    githubUrl: "https://github.com/rover-001/lazy-mcp",
    category: ["systems", "ai"],
  },
  {
    id: "tokio-rs",
    title: "tokio-rs",
    year: "2025",
    kindLabel: "Systems · Async Runtime",
    description:
      "From-scratch async runtime in Rust with a custom executor, mio::Poll reactor for epoll/kqueue, non-blocking TCP, and RawWaker vtables.",
    stack: ["Rust", "MIO", "epoll", "Low-Level"],
    image: "/projects/tokio-rs.svg",
    githubUrl: "https://github.com/rover-001/tokio-rs",
    category: ["systems"],
  },
  {
    id: "peerdraw",
    title: "PeerDraw",
    year: "2025",
    kindLabel: "P2P WebRTC · Canvas",
    description:
      "Zero-server collaborative drawing canvas. Share a link and sketch together in real time with no accounts and low-latency WebRTC.",
    stack: ["Astro", "WebRTC", "TypeScript", "P2P"],
    image: "/projects/peerdraw.svg",
    liveUrl: "https://peerdraw.vercel.app/",
    liveLabel: "Live app",
    githubUrl: "https://github.com/rover-001/Realim",
    category: ["saas"],
  },
  {
    id: "gather",
    title: "Gather",
    year: "2025",
    kindLabel: "P2P Media · Full Stack",
    description:
      "Zero-friction event camera wall where guests scan a QR to shoot asynchronously, backed by Fastify, a Canvas wall, and WebRTC P2P sync.",
    stack: ["TypeScript", "Fastify", "WebRTC", "React Native"],
    image: "/projects/gather.svg",
    githubUrl: "https://github.com/rover-001/Gather",
    category: ["saas"],
  },
];

// Curated dark-toned assets for the 4 tilted upward-scrolling hero columns.
// Strictly real project captures + Instantlead's crafted dark UI miniature (zero AI art).
const byId = (id: string) =>
  [...FLAGSHIP_PROJECTS, ...ARCHIVE_PROJECTS].find((p) => p.id === id)!;

export const HERO_COLUMNS: ProjectEntry[][] = [
  [byId("anarc"), byId("heald"), byId("hirecode"), byId("whimsy")],
  [byId("instantlead"), byId("threadloom"), byId("pern"), byId("anarc")],
  [byId("hirecode"), byId("whimsy"), byId("instantlead"), byId("heald")],
  [byId("threadloom"), byId("pern"), byId("anarc"), byId("hirecode")],
];

export const STORY_BEATS = [
  {
    num: "01",
    label: "Who I am",
    statement:
      "I am a founder and systems engineer who builds <em>real products</em> from the metal up.",
    detail:
      "I co-founded and serve as CTO at Yapster and HireCode while completing my B.Tech in Computer Science at Amritsar Group of Colleges. I spend most days alternating between Rust internals, product engineering, and shipping software directly to paying users.",
  },
  {
    num: "02",
    label: "How I build",
    statement:
      "When the layer underneath gets in the way, I do not wrap around it — I <em>rebuild it</em>.",
    detail:
      "That habit led from writing an async runtime and a Vulkan remoting ICD in Rust to shipping a native agentic desktop browser and a cross-platform reactive framework. Every layer should be fast, inspectable, and honest about what it does.",
  },
  {
    num: "03",
    label: "What I have made",
    statement:
      "Four flagship products spanning native desktops, outbound revenue, hiring, and <em>Rust tooling</em>.",
    detail:
      "Anarc rethinks how humans and AI agents share a browser. Instantlead turns messy cold outbound into one dependable workspace. HireCode helps startups separate real engineers from copy-paste resumes. Threadloom brings fine-grained reactivity to Rust across web, desktop, and Android.",
  },
  {
    num: "04",
    label: "Where it is going",
    statement:
      "AI is splitting software into fragile demos and durable tools. I am betting everything on the <em>second kind</em>.",
    detail:
      "Whether it is an agent interacting safely inside your visible browser window, a developer publishing a zero-VDOM Rust app, or a startup closing its next hire or customer — durability, speed, and taste win over hype.",
  },
];

export const PROOF_STATS = [
  { value: "4", label: "Flagship products shipped" },
  { value: "2", label: "Startups co-founded as CTO" },
  { value: "2", label: "Rust crates published on Crates.io" },
  { value: "4", label: "Linux marketplace plugins live" },
];

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: "2026",
    title: "Anarc, Instantlead & Threadloom",
    description:
      "Shipping Anarc (native Rust/GPUI agentic browser), Instantlead (B2B outbound and Unibox SaaS with remote OAuth MCP), Threadloom (cross-platform Rust framework), Heald, GPU Mesh, and Omarchy desktop plugins.",
  },
  {
    year: "2025–2026",
    title: "HireCode",
    description:
      "Building a live SaaS platform for technical hiring with interactive coding and refactoring assessments, AI candidate ranking, multi-tenant PostgreSQL schema, and REST API layer.",
  },
  {
    year: "2025",
    title: "Yapster",
    description:
      "Architected the high-throughput Rust (Axum) backend, shipped the cross-platform Flutter app to Google Play, and deployed auto-scaling infrastructure on Azure Kubernetes Service.",
  },
  {
    year: "2024",
    title: "Co-Founder & CTO",
    description:
      "Stepped into founding engineering leadership across Yapster and HireCode — owning architecture decisions, full-stack execution, infrastructure, and shipping cadence.",
  },
  {
    year: "Ongoing",
    title: "B.Tech in Computer Science",
    description:
      "Pursuing Computer Science at Amritsar Group of Colleges while building companies, publishing crates, and contributing to open-source systems tooling.",
  },
];

export const ARCHIVE_FILTERS: { id: ArchiveCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "systems", label: "Systems & Rust" },
  { id: "ai", label: "AI & Agents" },
  { id: "saas", label: "SaaS & Apps" },
  { id: "linux", label: "Linux" },
];

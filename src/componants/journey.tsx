import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import { itim } from "./fonts/fonts";

const getAcademicYear = () => {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  let diff = currentYear - 2024;
  if (currentMonth >= 6) diff += 1; // Academic year rolls over in July
  
  if (diff <= 1) return "1st Year";
  if (diff === 2) return "2nd Year";
  if (diff === 3) return "3rd Year";
  if (diff === 4) return "4th Year";
  return "Graduated";
};

const milestones = [
  {
    year: "2026",
    title: "SYSTEMS & OPEN SOURCE",
    description:
      "Built Anarc (keyboard-first Rust/GPUI Linux browser), GPU Mesh (transparent Vulkan remoting), Checkmate & Heald (AI agent tooling on Crates.io), Threadloom, and shipped Lumania Shell & Voxel on the Omarchy Linux Marketplace.",
    color: "#FFD100",
  },
  {
    year: "2026",
    title: "HIRECODE",
    description:
      "Building a live SaaS platform for technical hiring with interactive coding challenges, refactoring tasks, and real-time leaderboards. Designed multi-tenant PostgreSQL schema and REST API layer.",
    color: "#FF6B6B",
  },
  {
    year: "2025",
    title: "YAPSTER",
    description:
      "Architected and built production-grade backend in Rust (Axum). Shipped cross-platform mobile app in Flutter. Deployed to Azure with Kubernetes for container orchestration and auto-scaling.",
    color: "#4ECDC4",
  },
  {
    year: "2024",
    title: "CO-FOUNDER & CTO",
    description:
      "Co-founder & CTO at Yapster & HireCode. Leading technology decisions, architecting full-stack systems, and managing CI/CD pipelines.",
    color: "#9B59B6",
  },
  {
    year: "Ongoing",
    title: "B.TECH CS",
    description: `Pursuing B.Tech in Computer Science at Amritsar Group of Colleges (${getAcademicYear()}).`,
    color: "#45B7D1",
  },
];

const Journey = () => {
  return (
    <Box id="story" sx={{ py: 10, overflow: "hidden" }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            className={itim.className}
            variant="h2"
            sx={{
              fontWeight: 900,
              display: "inline-block",
              fontSize: { xs: "1.8rem", sm: "2.8rem", md: "3.75rem" },
              background: "#FF6B6B",
              padding: { xs: "8px 18px", sm: "10px 30px" },
              border: "5px solid #000",
              boxShadow: { xs: "6px 6px 0px #000", sm: "10px 10px 0px #000" },
              transform: "rotate(-1deg)",
              maxWidth: "calc(100vw - 32px)",
              boxSizing: "border-box",
              color: "#FFF",
              mb: 4,
            }}
          >
            MY STORY SO FAR
          </Typography>
        </Box>

        <Box sx={{ position: "relative" }}>
          {/* SQUIGGLY LINE */}
          <Box
            sx={{
              position: "absolute",
              left: { xs: 20, md: "50%" },
              top: 0,
              bottom: 0,
              width: 8,
              bgcolor: "#000",
              transform: { md: "translateX(-50%)" },
              borderRadius: "10px",
            }}
          />

          {milestones.map((milestone, index) => (
            <Box
              key={index}
              component={motion.div}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              sx={{
                display: "flex",
                justifyContent: {
                  xs: "flex-start",
                  md: index % 2 === 0 ? "flex-start" : "flex-end",
                },
                mb: 8,
                position: "relative",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              {/* Dot */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 20, md: "50%" },
                  top: 30,
                  width: 30,
                  height: 30,
                  bgcolor: milestone.color,
                  border: "4px solid #000",
                  borderRadius: "8px",
                  transform: "translateX(-50%) rotate(45deg)",
                  zIndex: 2,
                  boxShadow: "4px 4px 0px #000",
                }}
              />

              <Box
                sx={{
                  width: { xs: "calc(100% - 54px)", md: "42%" },
                  ml: { xs: "48px", md: 0 },
                  p: { xs: 2, sm: 3 },
                  bgcolor: "#FFF",
                  border: "4px solid #000",
                  boxShadow: {
                    xs: "4px 4px 0px #000",
                    md: `${index % 2 === 0 ? "-8px" : "8px"} 8px 0px #000`,
                  },
                  borderRadius: "15px",
                  boxSizing: "border-box",
                  textAlign: { xs: "left", md: index % 2 === 0 ? "right" : "left" },
                  transform: `rotate(${index % 2 === 0 ? "-1deg" : "1deg"})`,
                }}
              >
                <Typography
                  className={itim.className}
                  variant="h5"
                  sx={{
                    color: milestone.color,
                    fontWeight: 900,
                    mb: 1,
                    WebkitTextStroke: "1px #000",
                  }}
                >
                  {milestone.year}
                </Typography>
                <Typography
                  className={itim.className}
                  variant="h4"
                  sx={{ color: "#000", fontWeight: 900, mb: 1 }}
                >
                  {milestone.title}
                </Typography>
                <Typography
                  className={itim.className}
                  variant="h6"
                  sx={{ color: "#333", lineHeight: 1.4, fontWeight: 600 }}
                >
                  {milestone.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Journey;

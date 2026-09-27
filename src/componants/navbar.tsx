import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { itim } from "./fonts/fonts";
import { RefObject } from "react";

interface NavProps {
  aboutRef: RefObject<HTMLDivElement | null>;
  projectsRef: RefObject<HTMLDivElement | null>;
  skillsRef: RefObject<HTMLDivElement | null>;
  storyRef?: RefObject<HTMLDivElement | null>;
}

export default function Nav({
  aboutRef,
  projectsRef,
  skillsRef,
  storyRef,
}: NavProps) {
  const scrollToElement = (ref?: RefObject<HTMLDivElement | null>) => {
    ref?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { label: "ABOUT", ref: aboutRef, color: "#FF6B6B" },
    ...(storyRef ? [{ label: "STORY", ref: storyRef, color: "#FFD100" }] : []),
    { label: "SKILLS", ref: skillsRef, color: "#4ECDC4" },
    { label: "PROJECTS", ref: projectsRef, color: "#45B7D1" },
  ];

  return (
    <Box
      component={motion.div}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      sx={{
        display: "flex",
        position: "fixed",
        top: { xs: 12, md: 20 },
        left: 0,
        right: 0,
        margin: "0 auto",
        zIndex: 1000,
        gap: { xs: 0.5, sm: 1, md: 2 },
        padding: { xs: "6px 8px", sm: "6px 12px", md: "10px 20px" },
        background: "#FFF",
        border: "4px solid #000",
        boxShadow: { xs: "4px 4px 0px #000", md: "6px 6px 0px #000" },
        borderRadius: "15px",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
        width: "fit-content",
        maxWidth: "calc(100vw - 24px)",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          background: "#FFD100",
          border: "3px solid #000",
          width: { xs: 32, md: 40 },
          height: { xs: 32, md: 40 },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          cursor: "pointer",
          mr: { xs: 0.5, md: 2 },
          boxShadow: "2px 2px 0px #000",
          flexShrink: 0,
          "&:active": {
            transform: "translate(1px, 1px)",
            boxShadow: "1px 1px 0px #000",
          },
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Typography
          className={itim.className}
          variant="h5"
          sx={{ fontWeight: 900, fontSize: { xs: "1.1rem", md: "1.5rem" } }}
        >
          P
        </Typography>
      </Box>

      {navItems.map((item) => (
        <Typography
          key={item.label}
          className={itim.className}
          sx={{
            cursor: "pointer",
            fontWeight: 900,
            fontSize: { xs: "0.72rem", sm: "0.85rem", md: "1rem" },
            padding: { xs: "4px 6px", sm: "4px 8px", md: "5px 12px" },
            border: "3px solid transparent",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
            flexShrink: 0,
            "&:hover": {
              background: item.color,
              border: "3px solid #000",
              boxShadow: "3px 3px 0px #000",
              borderRadius: "8px",
              color: "#FFF",
              transform: "rotate(-3deg) scale(1.08)",
            },
          }}
          onClick={() => scrollToElement(item.ref)}
        >
          {item.label}
        </Typography>
      ))}
    </Box>
  );
}

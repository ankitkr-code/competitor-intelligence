"use client";

import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { PugmarkLogo } from "@/components/ui";

// Auth shell, Pugmark flat style: the sign-in and register card sits
// centered on the plain light background, logo centered above it. One
// short fade on mount, nothing else moving.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f7f8fa",
        px: 2,
        py: 5,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: 440 }}
      >
        <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
          <PugmarkLogo />
        </Box>
        {children}
      </motion.div>
    </Box>
  );
}

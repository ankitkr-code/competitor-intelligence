"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import BusinessIcon from "@mui/icons-material/Business";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InsightsIcon from "@mui/icons-material/Insights";
import IntegrationIcon from "@mui/icons-material/IntegrationInstructions";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import StyleIcon from "@mui/icons-material/Style";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/motion";
import { PugmarkLogo } from "@/components/ui";
import { getCurrentUser, logoutUser } from "@/services/auth";
import type { AuthUser } from "@/types";

// Pugmark app shell: white sidebar on desktop, white top bar on mobile.
// The workspace name and user come from the real /api/auth/me response.
// Nothing here is hard-coded.

const DRAWER_WIDTH = 248;

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/competitors", label: "Competitors", icon: BusinessIcon },
  { href: "/intelligence", label: "Intelligence", icon: InsightsIcon },
  { href: "/battlecards", label: "Battlecards", icon: StyleIcon },
  { href: "/integrations", label: "Integrations", icon: IntegrationIcon },
];

function isActive(pathname: string, href: string) {
  return href === "/dashboard" ? pathname === href : pathname.startsWith(href);
}

const MotionLink = motion(Link);

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getCurrentUser()
      .then((u) => {
        if (!cancelled) setUser(u);
      })
      .catch(() => {
        // Pages themselves redirect on 401. The shell just shows a
        // minimal state until then.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSignOut() {
    await logoutUser();
    router.push("/login");
    router.refresh();
  }

  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#ffffff" }}>
      <Box sx={{ px: 2.5, pb: 2, pt: 2.5 }}>
        <Link href="/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
          <PugmarkLogo />
        </Link>
      </Box>
      <List sx={{ flex: 1, px: 1.5, py: 1 }}>
        {NAV.map(({ href, label }) => {
          const active = isActive(pathname, href);
          return (
            <ListItemButton
              key={href}
              component={MotionLink}
              href={href}
              selected={active}
              onClick={() => setMobileOpen(false)}
              whileTap={{ scale: 0.99 }}
              sx={{
                position: "relative",
                borderRadius: "8px",
                mb: 0.5,
                px: 1.75,
                py: 1,
                color: active ? "#4338ca" : "#374151",
                backgroundColor: "transparent",
                "&:hover": { backgroundColor: "#f3f4f6" },
                "&.Mui-selected": { backgroundColor: "transparent" },
                "&.Mui-selected:hover": { backgroundColor: "#e0e7ff" },
              }}
            >
              {active ? (
                <motion.span
                  layoutId="nav-active-item"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 8,
                    background: "#eef2ff",
                  }}
                />
              ) : null}
              <ListItemText
                primary={label}
                sx={{ position: "relative", zIndex: 1 }}
                primaryTypographyProps={{ fontSize: "0.92rem", fontWeight: active ? 700 : 500 }}
              />
            </ListItemButton>
          );
        })}
      </List>
      <Box sx={{ borderTop: "1px solid #e5e7eb", p: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar sx={{ width: 36, height: 36, fontSize: "0.9rem" }}>
            {user ? user.name.slice(0, 1).toUpperCase() : "?"}
          </Avatar>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, display: "block" }} noWrap>
              {user ? user.name : "Loading…"}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block" }} noWrap>
              {user ? `${user.organization.name} · ${user.role}` : "Your workspace"}
            </Typography>
          </Box>
          <IconButton
            onClick={handleSignOut}
            aria-label="Sign out"
            sx={{ color: "text.secondary", "&:hover": { color: "text.primary", backgroundColor: "#f3f4f6" } }}
          >
            <LogoutIcon fontSize="small" />
          </IconButton>
        </Box>
        {user ? (
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }} noWrap>
            {user.email}
          </Typography>
        ) : null}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f7f8fa" }}>
      {/* Mobile top bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { lg: "none" },
          backgroundColor: "#ffffff",
          color: "text.primary",
          borderBottom: "1px solid #e5e7eb",
          "@media print": { display: "none" },
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton edge="start" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
            <Link href="/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
              <PugmarkLogo compact />
            </Link>
          </Box>
          <IconButton onClick={handleSignOut} aria-label="Sign out">
            <LogoutIcon />
          </IconButton>
        </Toolbar>
        <Box sx={{ display: "flex", gap: 1, overflowX: "auto", px: 2, pb: 1.5 }}>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Box
                key={href}
                component={MotionLink}
                href={href}
                whileTap={{ scale: 0.97 }}
                sx={{
                  display: "inline-flex",
                  flexShrink: 0,
                  alignItems: "center",
                  gap: 0.75,
                  borderRadius: "8px",
                  border: "1px solid",
                  borderColor: active ? "#4f46e5" : "#e5e7eb",
                  px: 1.5,
                  py: 0.75,
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: active ? "#ffffff" : "#374151",
                  backgroundColor: active ? "#4f46e5" : "#ffffff",
                  textDecoration: "none",
                }}
              >
                <Icon sx={{ fontSize: 16 }} />
                {label}
              </Box>
            );
          })}
        </Box>
      </AppBar>

      {/* Desktop sidebar and mobile drawer, both white. */}
      <Box component="nav" sx={{ width: { lg: DRAWER_WIDTH }, flexShrink: { lg: 0 }, "@media print": { display: "none" } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: DRAWER_WIDTH },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", lg: "block" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: DRAWER_WIDTH },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Page content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` },
          px: { xs: 2, sm: 3, lg: 4 },
          py: { xs: 2, lg: 4 },
          pt: { xs: 17, lg: 4 },
          maxWidth: 1152,
          mx: "auto",
          "@media print": { maxWidth: "none", px: 0, py: 0 },
        }}
      >
        <PageTransition>{children}</PageTransition>
      </Box>
    </Box>
  );
}

// Shared design-system pieces, Pugmark flat style. Presentation only:
// no data fetching, no mock content, no invented numbers.

import Link from "next/link";
import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CardMui from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import MuiLink from "@mui/material/Link";

type Tone = "neutral" | "green" | "red" | "amber" | "indigo" | "slate";

const toneStyles: Record<Tone, { backgroundColor: string; color: string }> = {
  neutral: { backgroundColor: "#f3f4f6", color: "#475569" },
  slate: { backgroundColor: "#f3f4f6", color: "#475569" },
  green: { backgroundColor: "#ecfdf5", color: "#047857" },
  red: { backgroundColor: "#fef2f2", color: "#b91c1c" },
  amber: { backgroundColor: "#fffbeb", color: "#b45309" },
  indigo: { backgroundColor: "#eef2ff", color: "#4338ca" },
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <Chip
      label={children}
      size="small"
      sx={{
        height: 22,
        fontSize: "0.72rem",
        fontWeight: 600,
        borderRadius: "6px",
        ...toneStyles[tone],
        "& .MuiChip-label": { px: 1 },
      }}
    />
  );
}

// Flat white card. The border and radius come from the theme. Pages add
// their own inner padding (usually a Box with p: 3), so this wrapper
// adds none. `disablePadding` is kept for compatibility with pages that
// pass it; it changes nothing.
export function Card({
  children,
  sx,
}: {
  children: ReactNode;
  sx?: object;
  disablePadding?: boolean;
}) {
  return <CardMui sx={{ ...sx }}>{children}</CardMui>;
}

// The Pugmark logo from the design board: solid indigo rounded square
// with a white "P.", the name beside it, and the subtitle under the
// name. `compact` drops the subtitle for tight headers.
export function PugmarkLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
      <Box
        aria-hidden
        sx={{
          display: "flex",
          height: 36,
          width: 36,
          flexShrink: 0,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          backgroundColor: "#4f46e5",
          color: "#ffffff",
          fontSize: "1.05rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        P.
      </Box>
      <Box sx={{ lineHeight: 1.2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: "1rem", whiteSpace: "nowrap" }}>
          Pugmark
        </Typography>
        {!compact && (
          <Typography variant="caption" sx={{ color: "text.secondary", whiteSpace: "nowrap" }}>
            Competitor Intelligence
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
      <Box sx={{ minWidth: 0 }}>
        {eyebrow ? (
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
            {eyebrow}
          </Typography>
        ) : null}
        <Typography variant="h4" component="h1" sx={{ mt: 0.5, fontSize: { xs: "1.55rem", sm: "1.85rem" } }}>
          {title}
        </Typography>
        {description ? (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.75, maxWidth: 720, fontSize: "0.95rem" }}>
            {description}
          </Typography>
        ) : null}
      </Box>
      {actions ? (
        <Box sx={{ display: "flex", flexShrink: 0, flexWrap: "wrap", gap: 1 }}>{actions}</Box>
      ) : null}
    </Box>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", px: 3, py: 5, textAlign: "center" }}>
      {icon ? (
        <Box
          sx={{
            display: "flex",
            height: 44,
            width: 44,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "10px",
            backgroundColor: "#eef2ff",
            color: "primary.main",
          }}
        >
          {icon}
        </Box>
      ) : null}
      <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: 700 }}>
        {title}
      </Typography>
      {description ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, maxWidth: 440, lineHeight: 1.6 }}>
          {description}
        </Typography>
      ) : null}
      {action ? <Box sx={{ mt: 2 }}>{action}</Box> : null}
    </Box>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <MuiLink
      component={Link}
      href={href}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        fontSize: "0.875rem",
        fontWeight: 600,
        color: "text.secondary",
        "&:hover": { color: "primary.main" },
      }}
    >
      {children}
    </MuiLink>
  );
}

// Convenience re-export so pages can use MUI buttons without importing
// from @mui/material every time.
export { Button };

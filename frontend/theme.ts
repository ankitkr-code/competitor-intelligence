// MUI theme, Pugmark flat style.
//
// The look, from the Pugmark design board: light gray page background,
// flat white cards with a thin border, a white sidebar with a soft
// indigo active item, solid indigo primary buttons and outlined
// secondary buttons. No glass, no gradients, no blur. Buttons are
// rectangular with a modest radius, never pill shaped. Everything else
// is standard MUI, so the whole app gets the same treatment from this
// one file.

import { createTheme } from "@mui/material/styles";

export const BORDER = "#e5e7eb";
export const PAGE_BG = "#f7f8fa";
export const INDIGO = "#4f46e5";
export const INDIGO_DARK = "#4338ca";
export const ACTIVE_BG = "#eef2ff";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: INDIGO,
      dark: INDIGO_DARK,
      light: "#a5b4fc",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#475569",
      light: "#94a3b8",
      contrastText: "#ffffff",
    },
    background: {
      default: PAGE_BG,
      paper: "#ffffff",
    },
    text: {
      primary: "#111827",
      secondary: "#5b6474",
    },
    success: { main: "#059669" },
    warning: { main: "#d97706" },
    error: { main: "#dc2626" },
    info: { main: "#0284c7" },
    divider: BORDER,
  },
  typography: {
    fontFamily:
      "var(--font-inter), Inter, ui-sans-system, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    h3: { fontWeight: 700, letterSpacing: "-0.01em" },
    h4: { fontWeight: 700, letterSpacing: "-0.01em" },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700, fontSize: "1rem" },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: PAGE_BG,
        },
        a: { textDecoration: "none" },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          border: `1px solid ${BORDER}`,
          borderRadius: 12,
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "#ffffff",
        },
        elevation1: { border: `1px solid ${BORDER}`, boxShadow: "0 1px 2px rgba(17, 24, 39, 0.05)" },
        elevation2: { border: `1px solid ${BORDER}`, boxShadow: "0 2px 8px rgba(17, 24, 39, 0.07)" },
        elevation3: { border: `1px solid ${BORDER}`, boxShadow: "0 4px 16px rgba(17, 24, 39, 0.09)" },
        elevation8: { border: `1px solid ${BORDER}`, boxShadow: "0 8px 28px rgba(17, 24, 39, 0.12)" },
        elevation24: { border: `1px solid ${BORDER}`, boxShadow: "0 16px 48px rgba(17, 24, 39, 0.16)" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          backgroundColor: INDIGO,
          "&:hover": { backgroundColor: INDIGO_DARK },
        },
        outlined: {
          backgroundColor: "#ffffff",
          borderColor: "#d1d5db",
          color: "#111827",
          "&:hover": { backgroundColor: "#f3f4f6", borderColor: "#9ca3af" },
        },
        outlinedError: {
          backgroundColor: "#ffffff",
          borderColor: "#d1d5db",
          color: "#b91c1c",
          "&:hover": { backgroundColor: "#fef2f2", borderColor: "#fca5a5" },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#ffffff",
            borderRadius: 8,
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 8,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#d1d5db" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#9ca3af" },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 600,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#ffffff",
          color: "#111827",
          borderRight: `1px solid ${BORDER}`,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #eef0f3",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          color: "#5b6474",
          "&.Mui-selected": { color: INDIGO },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: INDIGO, height: 2 },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: "1px solid transparent",
        },
        standardError: { borderColor: "#fecaca" },
        standardWarning: { borderColor: "#fde68a" },
        standardInfo: { borderColor: "#bae6fd" },
        standardSuccess: { borderColor: "#a7f3d0" },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: INDIGO,
          color: "#ffffff",
          fontWeight: 700,
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          "&.Mui-checked": { color: INDIGO },
          "&.Mui-checked + .MuiSwitch-track": { backgroundColor: INDIGO },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "#9ca3af",
          "&.Mui-checked": { color: INDIGO },
        },
      },
    },
  },
});

export default theme;

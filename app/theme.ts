import { createTheme } from "@mui/material/styles";

// Dark, high-contrast theme in the spirit of baunfire.com's premium-minimal
// aesthetic, but with its own identity: an electric-violet accent, slightly
// tighter spacing, and filled (not text-only) primary actions.
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7C5CFF",
      contrastText: "#0A0A0F",
    },
    secondary: {
      main: "#22D3B5",
    },
    background: {
      default: "#0A0A0F",
      paper: "#121218",
    },
    text: {
      primary: "#F5F5F7",
      secondary: "#9A9AA8",
    },
    divider: "rgba(255, 255, 255, 0.08)",
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Helvetica, Arial, sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "clamp(2.75rem, 8vw, 5.5rem)",
      lineHeight: 1.05,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
      letterSpacing: "-0.01em",
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
    body1: {
      fontSize: "1.05rem",
      lineHeight: 1.7,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.02em",
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: "1.5rem",
          paddingBlock: "0.7rem",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(255, 255, 255, 0.08)",
        },
      },
    },
  },
});

export default theme;

// src/theme.js
import { createTheme } from "@mui/material/styles";

export const getAppTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "light" ? "#1976d2" : "#90caf9",
      },
      secondary: {
        main: "#ffb74d", // acento (naranja suave)
      },
      background: {
        default: mode === "light" ? "#f4f6f8" : "#0b1120",
        paper: mode === "light" ? "#ffffff" : "#111827",
      },
      text: {
        primary: mode === "light" ? "#111827" : "#e5e7eb",
        secondary: mode === "light" ? "#6b7280" : "#9ca3af",
      },
    },
    shape: {
      borderRadius: 12, // ⬅️ bordes redondeados globales
    },
    typography: {
      fontFamily:
        "'Inter', 'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontSize: 14,
      h6: {
        fontWeight: 600,
      },
      button: {
        fontWeight: 500,
      },
    },
    components: {
      // 🔘 Botones modernos
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            textTransform: "none",
            borderRadius: 999,
            paddingInline: 16,
            paddingBlock: 8,
            transition:
              "transform 0.12s ease, box-shadow 0.12s ease, background-color 0.12s ease",
            "&:hover": {
              transform: "translateY(-1px)",
              boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
            },
          },
        },
      },
      // 🧊 Papers con animación suave (tarjetas)
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          },
        },
      },
    },
  });

// opcional: theme por defecto (light) si lo necesitas en algún lado
const theme = getAppTheme("light");
export default theme;

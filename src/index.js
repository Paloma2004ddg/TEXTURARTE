// src/index.js
import React, { useState, useMemo } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.js";
import reportWebVitals from "./reportWebVitals";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { getAppTheme } from "./theme";

const Root = () => {
  const [mode, setMode] = useState("light"); // 🌗 estado del tema

  const theme = useMemo(() => getAppTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App mode={mode} setMode={setMode} />
    </ThemeProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);

reportWebVitals();

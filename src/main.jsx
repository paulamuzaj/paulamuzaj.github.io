import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/fragment-mono/400.css";
import "@fontsource-variable/inter-tight";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

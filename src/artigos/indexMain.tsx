import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ArtigosIndexPage from "./ArtigosIndexPage";
import "../index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ArtigosIndexPage />
  </StrictMode>,
);

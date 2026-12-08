import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SupervisaoPage from "./SupervisaoPage";
import "../index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SupervisaoPage />
  </StrictMode>,
);

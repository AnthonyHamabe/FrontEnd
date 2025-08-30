import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import Register from "./Register.tsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Register />
  </StrictMode>
);

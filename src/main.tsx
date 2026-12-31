import { RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { router } from "@/router";

import "./index.css";

const element = document.getElementById("root");

if (!element) {
  throw new Error("Missing application root");
}

// Start in the device's light or dark setting; once the app renders, Settings > Display
// can change it (shell/AppShell.tsx).
document.documentElement.classList.toggle(
  "dark",
  window.matchMedia("(prefers-color-scheme: dark)").matches,
);

createRoot(element).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

// src/main.tsx
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./app/routes";
import "./styles/global.css";
import DevThemePanel from "./dev/DevThemePanel";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
      {import.meta.env.DEV && <DevThemePanel />}
    </BrowserRouter>
  </React.StrictMode>
);

// createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <BrowserRouter basename={import.meta.env.BASE_URL}>
//       <AppRoutes />
//     </BrowserRouter>
//   </React.StrictMode>
// );
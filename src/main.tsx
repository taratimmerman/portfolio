import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import { getBasename } from "./router/routerBasename";
import { routes } from "./router/routes";

const router = createBrowserRouter(routes, {
  basename: getBasename(import.meta.env.BASE_URL),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

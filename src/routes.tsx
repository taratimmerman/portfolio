import { type RouteObject } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { ROUTES } from "./routePaths";

export const routes: RouteObject[] = [
  { path: ROUTES.home, element: <Home /> },
  { path: "*", element: <NotFound /> },
];

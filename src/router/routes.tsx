import { type RouteObject } from "react-router";
import { RootLayout } from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound/NotFound";
import RockPaperScissorsTara from "../pages/RockPaperScissorsTara/RockPaperScissorsTara";
import { ROUTES } from "./routePaths";

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.home, element: <Home /> },
      {
        path: ROUTES.rockPaperScissorsTara,
        element: <RockPaperScissorsTara />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Books } from "./pages/Books";
import { Members } from "./pages/Members";
import { Checkouts } from "./pages/Checkouts";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "books", Component: Books },
      { path: "members", Component: Members },
      { path: "checkouts", Component: Checkouts },
    ],
  },
]);

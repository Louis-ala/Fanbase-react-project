import { createBrowserRouter } from "react-router"
import MainLayout from "../layouts/MainLayout.tsx"
import HomePage from "../pages/HomePage.tsx"
import FilmsPage from "../pages/FilmsPage.tsx"
import FilmDetailPage from "../pages/FilmDetailPage.tsx"
import PeoplePage from "../pages/PeoplePage.tsx"
import PersonDetailPage from "../pages/PersonDetailPage.tsx"
import LocationsPage from "../pages/LocationsPage.tsx"
import LocationDetailPage from "../pages/LocationDetailPage.tsx"
import NotFoundPage from "../pages/NotFoundPage.tsx"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "films", Component: FilmsPage },
      { path: "films/:id", Component: FilmDetailPage },
      { path: "people", Component: PeoplePage },
      { path: "people/:id", Component: PersonDetailPage },
      { path: "locations", Component: LocationsPage },
      { path: "locations/:id", Component: LocationDetailPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
])

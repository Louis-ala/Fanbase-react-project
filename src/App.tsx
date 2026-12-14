import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar.tsx'
import HomePage from './pages/HomePage.tsx'
import FilmsPage from './pages/FilmsPage.tsx'
import FilmDetailPage from './pages/FilmDetailPage.tsx'
import PeoplePage from './pages/PeoplePage.tsx'
import PersonDetailPage from './pages/PersonDetailPage.tsx'
import LocationsPage from './pages/LocationsPage.tsx'
import LocationDetailPage from './pages/LocationDetailPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/films/:id" element={<FilmDetailPage />} />
        <Route path="/people" element={<PeoplePage />} />
        <Route path="/people/:id" element={<PersonDetailPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/locations/:id" element={<LocationDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App

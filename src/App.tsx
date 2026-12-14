import { Route, Routes, useLocation } from 'react-router'
import Navbar from './components/Navbar.tsx'
import HomePage from './pages/HomePage.tsx'
import FilmsPage from './pages/FilmsPage.tsx'
import FilmDetailPage from './pages/FilmDetailPage.tsx'
import PeoplePage from './pages/PeoplePage.tsx'
import PersonDetailPage from './pages/PersonDetailPage.tsx'
import LocationsPage from './pages/LocationsPage.tsx'
import LocationDetailPage from './pages/LocationDetailPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

// Couleur de la scène selon la rubrique (films, personnages, lieux)
function rubrique(pathname: string) {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/films')) return 'films'
  if (pathname.startsWith('/people')) return 'people'
  if (pathname.startsWith('/locations')) return 'locations'
  return 'other'
}

function App() {
  const { pathname } = useLocation()

  return (
    <>
      <header className="lintel">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6">
          <span className="font-display text-xl text-paper sm:text-2xl">FanBase Studio Ghibli</span>
          <Navbar />
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-2 py-6 sm:px-6 sm:py-10">
        <div className="butai min-h-[calc(100dvh-11rem)]" data-section={rubrique(pathname)}>
          {/* La clé relance l'animation : une nouvelle planche glisse à chaque page */}
          <div key={pathname} className="planche-entre px-4 py-8 sm:px-10 sm:py-12">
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
          </div>
        </div>
      </div>
    </>
  )
}

export default App

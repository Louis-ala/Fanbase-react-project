import { useEffect, useState } from 'react'
import type { Film } from '../types/ghibli.ts'
import { getFilms } from '../services/api/ghibli.ts'
import FilmCard from '../components/FilmCard.tsx'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { normaliser } from '../utils/normaliser.ts'

function FilmsPage() {
  const [films, setFilms] = useState<Film[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recherche, setRecherche] = useState('')
  const [realisateur, setRealisateur] = useState('')
  const [tri, setTri] = useState('annee-asc')

  useEffect(() => {
    const controller = new AbortController()

    async function loadFilms() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getFilms(controller.signal)
        setFilms(data)
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError instanceof Error ? fetchError.message : 'Erreur inconnue')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadFilms()
    return () => controller.abort()
  }, [])

  const realisateurs = [...new Set(films.map((film) => film.director))].sort()

  const termeRecherche = normaliser(recherche)
  const filmsFiltres = films.filter(
    (film) =>
      normaliser(film.title).includes(termeRecherche) &&
      (realisateur === '' || film.director === realisateur),
  )

  const filmsTries = filmsFiltres.sort((first, second) => {
    if (tri === 'titre') {
      return first.title.localeCompare(second.title, 'fr')
    }
    if (tri === 'annee-desc') {
      return Number(second.release_date) - Number(first.release_date)
    }
    if (tri === 'note') {
      return Number(second.rt_score) - Number(first.rt_score)
    }
    return Number(first.release_date) - Number(second.release_date)
  })

  return (
    <main>
      <h1 className="mt-0 mb-8 text-[clamp(2.25rem,9vw,3.75rem)] text-paper">Films</h1>

      <section
        aria-label="Recherche et filtres"
        className="mb-6 grid gap-4 border-2 border-wood-950 bg-[var(--stage-deep)] p-4 sm:grid-cols-[2fr_1fr_1fr] sm:p-5"
      >
        <div>
          <label htmlFor="recherche-film" className="etiquette">
            Rechercher un film
          </label>
          <input
            id="recherche-film"
            type="search"
            placeholder="Ex. Totoro"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
            className="champ"
          />
        </div>

        <div>
          <label htmlFor="filtre-realisateur" className="etiquette">
            Réalisateur
          </label>
          <select
            id="filtre-realisateur"
            value={realisateur}
            onChange={(event) => setRealisateur(event.target.value)}
            className="champ"
          >
            <option value="">Tous</option>
            {realisateurs.map((nom) => (
              <option key={nom} value={nom}>
                {nom}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="tri-films" className="etiquette">
            Trier par
          </label>
          <select
            id="tri-films"
            value={tri}
            onChange={(event) => setTri(event.target.value)}
            className="champ"
          >
            <option value="annee-asc">Année (plus ancien)</option>
            <option value="annee-desc">Année (plus récent)</option>
            <option value="titre">Titre (A → Z)</option>
            <option value="note">Meilleure note</option>
          </select>
        </div>
      </section>

      {!isLoading && !error && (
        <p aria-live="polite" className="tabular mb-5 font-bold text-paper">
          {filmsTries.length} film{filmsTries.length > 1 ? 's' : ''} affiché
          {filmsTries.length > 1 ? 's' : ''}
        </p>
      )}

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : filmsTries.length === 0 ? (
        <p className="planche inline-block px-5 py-3 font-bold">Aucun film trouvé.</p>
      ) : (
        <section
          aria-label="Liste des films"
          className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-5 sm:gap-6"
        >
          {filmsTries.map((film) => (
            <FilmCard
              key={film.id}
              id={film.id}
              title={film.title}
              image={film.image}
              director={film.director}
              releaseDate={film.release_date}
              rtScore={film.rt_score}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default FilmsPage

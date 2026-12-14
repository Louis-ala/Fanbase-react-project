import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Film, Person } from '../types/ghibli.ts'
import { getFilms, getPerson, idDepuisUrl } from '../services/api/ghibli.ts'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'

function PersonDetailPage() {
  const { id } = useParams()
  const [person, setPerson] = useState<Person | null>(null)
  const [films, setFilms] = useState<Film[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPerson() {
      setIsLoading(true)
      setError(null)
      setPerson(null)

      try {
        const [personData, filmsData] = await Promise.all([
          getPerson(id ?? '', controller.signal),
          getFilms(controller.signal),
        ])

        if (personData === null) {
          setError('Ce personnage n’existe pas.')
          return
        }
        setPerson(personData)
        setFilms(filmsData)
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

    loadPerson()
    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return <Loader />
  }

  if (error || !person) {
    return (
      <main>
        <ErrorMessage message={error ?? 'Impossible de charger ce personnage.'} />
        <Link to="/people" className="retour">← Tous les personnages</Link>
      </main>
    )
  }

  // URLs -> ids -> films complets
  const filmIds = person.films.map(idDepuisUrl)
  const filmsDuPersonnage = films.filter((film) => filmIds.includes(film.id))

  return (
    <main>
      <Link to="/people" className="retour">← Tous les personnages</Link>
      <article className="planche mt-5">
        <div className="bandeau-personnage border-b-2 border-wood-950 px-5 pt-12 pb-5 sm:px-8">
          <h1 className="m-0 text-[clamp(2rem,8vw,3.75rem)] [overflow-wrap:anywhere]">{person.name}</h1>
        </div>

        <div className="p-5 sm:p-8">
          <dl className="cases">
          <div>
            <dt>Genre</dt>
            <dd>{person.gender}</dd>
          </div>
          <div>
            <dt>Âge</dt>
            <dd>{person.age || 'Non renseigné'}</dd>
          </div>
          <div>
            <dt>Couleur des yeux</dt>
            <dd>{person.eye_color}</dd>
          </div>
          <div>
            <dt>Couleur des cheveux</dt>
            <dd>{person.hair_color}</dd>
          </div>
          </dl>

          <h2 className="mt-8 mb-4 text-2xl">Apparaît dans</h2>
          {filmsDuPersonnage.length === 0 ? (
            <p className="m-0 text-ink-soft">Aucun film renseigné.</p>
          ) : (
            <ul className="correspondances vers-film">
              {filmsDuPersonnage.map((film) => (
                <li key={film.id}>
                  <Link to={`/films/${film.id}`}>
                    {film.title} <span className="tabular font-normal">({film.release_date})</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </main>
  )
}

export default PersonDetailPage

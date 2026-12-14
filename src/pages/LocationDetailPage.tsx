import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Film, Location, Person } from '../types/ghibli.ts'
import { getFilms, getLocation, getPeople, idDepuisUrl } from '../services/api/ghibli.ts'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'

function afficher(valeur: string) {
  return valeur === 'TODO' || valeur === '' ? 'Non renseigné' : valeur
}

function LocationDetailPage() {
  const { id } = useParams()
  const [location, setLocation] = useState<Location | null>(null)
  const [films, setFilms] = useState<Film[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadLocation() {
      setIsLoading(true)
      setError(null)
      setLocation(null)

      try {
        const [locationData, filmsData, peopleData] = await Promise.all([
          getLocation(id ?? '', controller.signal),
          getFilms(controller.signal),
          getPeople(controller.signal),
        ])

        if (locationData === null) {
          setError('Ce lieu n’existe pas.')
          return
        }
        setLocation(locationData)
        setFilms(filmsData)
        setPeople(peopleData)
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

    loadLocation()
    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return <Loader />
  }

  if (error || !location) {
    return (
      <main>
        <ErrorMessage message={error ?? 'Impossible de charger ce lieu.'} />
        <Link to="/locations" className="retour">← Tous les lieux</Link>
      </main>
    )
  }

  const filmIds = location.films.map(idDepuisUrl)
  const filmsDuLieu = films.filter((film) => filmIds.includes(film.id))
  const residentIds = location.residents.map(idDepuisUrl)
  const residents = people.filter((person) => residentIds.includes(person.id))

  return (
    <main>
      <Link to="/locations" className="retour">← Tous les lieux</Link>
      <article className="planche mt-5">
        <div className="bandeau-lieu border-b-2 border-wood-950 px-5 pt-12 pb-5 sm:px-8">
          <h1 className="m-0 text-[clamp(2rem,8vw,3.75rem)] [overflow-wrap:anywhere]">{location.name}</h1>
        </div>

        <div className="p-5 sm:p-8">
          <dl className="cases">
          <div>
            <dt>Climat</dt>
            <dd>{afficher(location.climate)}</dd>
          </div>
          <div>
            <dt>Terrain</dt>
            <dd>{afficher(location.terrain)}</dd>
          </div>
          <div>
            <dt>Surface d’eau</dt>
            <dd>{location.surface_water === 'TODO' ? 'Non renseigné' : `${location.surface_water} %`}</dd>
          </div>
          </dl>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <section>
              <h2 className="mt-0 mb-4 text-2xl">Films</h2>
              {filmsDuLieu.length === 0 ? (
                <p className="m-0 text-ink-soft">Aucun film renseigné.</p>
              ) : (
                <ul className="correspondances vers-film">
                  {filmsDuLieu.map((film) => (
                    <li key={film.id}>
                      <Link to={`/films/${film.id}`}>{film.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="mt-0 mb-4 text-2xl">Habitants</h2>
              {residents.length === 0 ? (
                <p className="m-0 text-ink-soft">Aucun habitant renseigné.</p>
              ) : (
                <ul className="correspondances vers-personnage">
                  {residents.map((person) => (
                    <li key={person.id}>
                      <Link to={`/people/${person.id}`}>{person.name}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </article>
    </main>
  )
}

export default LocationDetailPage

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Film, Location, Person } from '../types/ghibli.ts'
import { getFilms, getLocation, getPeople, idDepuisUrl } from '../services/api/ghibli.ts'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'

// L'API met "TODO" quand l'information n'est pas renseignée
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
        // Le lieu ne contient que des URLs : on charge aussi les films
        // et les personnages pour afficher leurs noms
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
        <Link to="/locations">← Tous les lieux</Link>
      </main>
    )
  }

  // URLs -> ids -> objets complets ("TODO" ne correspond à aucun id, il est ignoré)
  const filmIds = location.films.map(idDepuisUrl)
  const filmsDuLieu = films.filter((film) => filmIds.includes(film.id))
  const residentIds = location.residents.map(idDepuisUrl)
  const residents = people.filter((person) => residentIds.includes(person.id))

  return (
    <main>
      <Link to="/locations">← Tous les lieux</Link>
      <article>
        <h1>{location.name}</h1>

        <dl>
          <dt>Climat</dt>
          <dd>{afficher(location.climate)}</dd>
          <dt>Terrain</dt>
          <dd>{afficher(location.terrain)}</dd>
          <dt>Surface d’eau</dt>
          <dd>{location.surface_water === 'TODO' ? 'Non renseigné' : `${location.surface_water} %`}</dd>
        </dl>

        <h2>Films</h2>
        {filmsDuLieu.length === 0 ? (
          <p>Aucun film renseigné.</p>
        ) : (
          <ul>
            {filmsDuLieu.map((film) => (
              <li key={film.id}>
                <Link to={`/films/${film.id}`}>{film.title}</Link>
              </li>
            ))}
          </ul>
        )}

        <h2>Habitants</h2>
        {residents.length === 0 ? (
          <p>Aucun habitant renseigné.</p>
        ) : (
          <ul>
            {residents.map((person) => (
              <li key={person.id}>
                <Link to={`/people/${person.id}`}>{person.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </article>
    </main>
  )
}

export default LocationDetailPage

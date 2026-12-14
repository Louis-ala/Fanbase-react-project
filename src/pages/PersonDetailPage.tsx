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
        // Le personnage ne contient que les URLs de ses films :
        // on charge aussi la liste des films pour afficher leurs titres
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
        <Link to="/people">← Tous les personnages</Link>
      </main>
    )
  }

  // URLs -> ids -> films complets
  const filmIds = person.films.map(idDepuisUrl)
  const filmsDuPersonnage = films.filter((film) => filmIds.includes(film.id))

  return (
    <main>
      <Link to="/people">← Tous les personnages</Link>
      <article>
        <h1>{person.name}</h1>

        <dl>
          <dt>Genre</dt>
          <dd>{person.gender}</dd>
          <dt>Âge</dt>
          <dd>{person.age || 'Non renseigné'}</dd>
          <dt>Couleur des yeux</dt>
          <dd>{person.eye_color}</dd>
          <dt>Couleur des cheveux</dt>
          <dd>{person.hair_color}</dd>
        </dl>

        <h2>Apparaît dans</h2>
        {filmsDuPersonnage.length === 0 ? (
          <p>Aucun film renseigné.</p>
        ) : (
          <ul>
            {filmsDuPersonnage.map((film) => (
              <li key={film.id}>
                <Link to={`/films/${film.id}`}>{film.title}</Link> ({film.release_date})
              </li>
            ))}
          </ul>
        )}
      </article>
    </main>
  )
}

export default PersonDetailPage

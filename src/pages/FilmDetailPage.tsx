import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import type { Film, Person } from '../types/ghibli.ts'
import { getFilm, getPeople, idDepuisUrl } from '../services/api/ghibli.ts'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'

function FilmDetailPage() {
  const { id } = useParams()
  const [film, setFilm] = useState<Film | null>(null)
  const [people, setPeople] = useState<Person[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadFilm() {
      setIsLoading(true)
      setError(null)
      setFilm(null)

      try {
        // Le film ne contient que les URLs de ses personnages :
        // on charge aussi la liste des personnages pour afficher leurs noms
        const [filmData, peopleData] = await Promise.all([
          getFilm(id ?? '', controller.signal),
          getPeople(controller.signal),
        ])

        if (filmData === null) {
          setError('Ce film n’existe pas.')
          return
        }
        setFilm(filmData)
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

    loadFilm()
    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return <Loader />
  }

  if (error || !film) {
    return (
      <main>
        <ErrorMessage message={error ?? 'Impossible de charger ce film.'} />
        <Link to="/films">← Tous les films</Link>
      </main>
    )
  }

  // URLs -> ids -> personnages complets
  // (".../people/" donne un id vide : il ne correspond à aucun personnage, il est ignoré)
  const personnageIds = film.people.map(idDepuisUrl)
  const personnagesDuFilm = people.filter((person) => personnageIds.includes(person.id))

  return (
    <main>
      <Link to="/films">← Tous les films</Link>
      <article>
        <h1>{film.title}</h1>
        <p lang="ja">{film.original_title}</p>
        <img src={film.image} alt={`Affiche de ${film.title}`} width="250" />
        <p>{film.description}</p>

        <dl>
          <dt>Réalisateur</dt>
          <dd>{film.director}</dd>
          <dt>Producteur</dt>
          <dd>{film.producer}</dd>
          <dt>Année de sortie</dt>
          <dd>{film.release_date}</dd>
          <dt>Durée</dt>
          <dd>{film.running_time} min</dd>
          <dt>Note Rotten Tomatoes</dt>
          <dd>{film.rt_score}/100</dd>
        </dl>

        <h2>Personnages</h2>
        {personnagesDuFilm.length === 0 ? (
          <p>Aucun personnage renseigné.</p>
        ) : (
          <ul>
            {personnagesDuFilm.map((person) => (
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

export default FilmDetailPage

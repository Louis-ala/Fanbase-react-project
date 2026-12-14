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
        <Link to="/films" className="retour">← Tous les films</Link>
      </main>
    )
  }

  const personnageIds = film.people.map(idDepuisUrl)
  const personnagesDuFilm = people.filter((person) => personnageIds.includes(person.id))

  return (
    <main>
      <Link to="/films" className="retour">← Tous les films</Link>
      <article className="planche relative mt-5 grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,17rem)_1fr]">
        <img
          src={film.image}
          alt={`Affiche de ${film.title}`}
          width="250"
          className="w-full max-w-[17rem] border-2 border-wood-950 shadow-[0_14px_26px_-12px_rgb(0_0_0/0.7)]"
        />

        <div className="lg:pr-20">
          <h1 className="m-0 text-[clamp(2rem,7vw,3rem)] text-kaki-deep">{film.title}</h1>
          {/* Titre original écrit verticalement, comme sur une planche japonaise */}
          <p
            lang="ja"
            className="mt-2 mb-0 text-xl font-bold text-ink-soft lg:absolute lg:top-8 lg:right-6 lg:m-0 lg:text-3xl lg:tracking-[0.2em] lg:[writing-mode:vertical-rl]"
          >
            {film.original_title}
          </p>
          <p className="mt-5 max-w-[68ch] text-[1.05rem]">{film.description}</p>

          <dl className="cases mt-6">
          <div>
            <dt>Réalisateur</dt>
            <dd>{film.director}</dd>
          </div>
          <div>
            <dt>Producteur</dt>
            <dd>{film.producer}</dd>
          </div>
          <div>
            <dt>Année de sortie</dt>
            <dd>{film.release_date}</dd>
          </div>
          <div>
            <dt>Durée</dt>
            <dd>{film.running_time} min</dd>
          </div>
          <div>
            <dt>Note Rotten Tomatoes</dt>
            <dd>{film.rt_score}/100</dd>
          </div>
          </dl>
        </div>

        <section className="md:col-span-2">
          <h2 className="mt-0 mb-4 text-2xl">Personnages</h2>
          {personnagesDuFilm.length === 0 ? (
            <p className="m-0 text-ink-soft">Aucun personnage renseigné.</p>
          ) : (
            <ul className="correspondances vers-personnage">
              {personnagesDuFilm.map((person) => (
                <li key={person.id}>
                  <Link to={`/people/${person.id}`}>{person.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </article>
    </main>
  )
}

export default FilmDetailPage

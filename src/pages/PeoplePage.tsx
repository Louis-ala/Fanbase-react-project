import { useEffect, useState } from 'react'
import type { Person } from '../types/ghibli.ts'
import { getPeople } from '../services/api/ghibli.ts'
import PersonCard from '../components/PersonCard.tsx'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { normaliser } from '../utils/normaliser.ts'

function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recherche, setRecherche] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadPeople() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getPeople(controller.signal)
        setPeople(data)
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

    loadPeople()
    return () => controller.abort()
  }, [])

  const termeRecherche = normaliser(recherche)
  const peopleVisibles = people
    .filter((person) => normaliser(person.name).includes(termeRecherche))
    .sort((first, second) => first.name.localeCompare(second.name, 'fr'))

  return (
    <main>
      <h1 className="mt-0 mb-8 text-[clamp(2.25rem,9vw,3.75rem)] text-paper">Personnages</h1>

      <section
        aria-label="Recherche"
        className="mb-8 max-w-xl border-2 border-wood-950 bg-[var(--stage-deep)] p-4 sm:p-5"
      >
        <label htmlFor="recherche-personnage" className="etiquette">
          Rechercher un personnage
        </label>
        <input
          id="recherche-personnage"
          type="search"
          placeholder="Ex. Chihiro"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
          className="champ"
        />
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : peopleVisibles.length === 0 ? (
        <p className="planche inline-block px-5 py-3 font-bold">Aucun personnage trouvé.</p>
      ) : (
        <section
          aria-label="Liste des personnages"
          className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-5 sm:gap-6"
        >
          {peopleVisibles.map((person) => (
            <PersonCard
              key={person.id}
              id={person.id}
              name={person.name}
              gender={person.gender}
              age={person.age}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default PeoplePage

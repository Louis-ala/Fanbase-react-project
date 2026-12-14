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

  // 1. On filtre par nom  2. On trie par ordre alphabétique
  const termeRecherche = normaliser(recherche)
  const peopleVisibles = people
    .filter((person) => normaliser(person.name).includes(termeRecherche))
    .sort((first, second) => first.name.localeCompare(second.name, 'fr'))

  return (
    <main>
      <h1>Personnages</h1>

      <section aria-label="Recherche">
        <label htmlFor="recherche-personnage">Rechercher un personnage</label>
        <input
          id="recherche-personnage"
          type="search"
          placeholder="Ex. Chihiro"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
        />
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : peopleVisibles.length === 0 ? (
        <p>Aucun personnage trouvé.</p>
      ) : (
        <section aria-label="Liste des personnages">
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

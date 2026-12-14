import { useEffect, useState } from 'react'
import type { Location } from '../types/ghibli.ts'
import { getLocations } from '../services/api/ghibli.ts'
import LocationCard from '../components/LocationCard.tsx'
import Loader from '../components/Loader.tsx'
import ErrorMessage from '../components/ErrorMessage.tsx'
import { normaliser } from '../utils/normaliser.ts'

function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recherche, setRecherche] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadLocations() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getLocations(controller.signal)
        setLocations(data)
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

    loadLocations()
    return () => controller.abort()
  }, [])

  // 1. On filtre par nom  2. On trie par ordre alphabétique
  const termeRecherche = normaliser(recherche)
  const locationsVisibles = locations
    .filter((location) => normaliser(location.name).includes(termeRecherche))
    .sort((first, second) => first.name.localeCompare(second.name, 'fr'))

  return (
    <main>
      <h1>Lieux</h1>

      <section aria-label="Recherche">
        <label htmlFor="recherche-lieu">Rechercher un lieu</label>
        <input
          id="recherche-lieu"
          type="search"
          placeholder="Ex. Irontown"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
        />
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : locationsVisibles.length === 0 ? (
        <p>Aucun lieu trouvé.</p>
      ) : (
        <section aria-label="Liste des lieux">
          {locationsVisibles.map((location) => (
            <LocationCard
              key={location.id}
              id={location.id}
              name={location.name}
              climate={location.climate}
              terrain={location.terrain}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default LocationsPage

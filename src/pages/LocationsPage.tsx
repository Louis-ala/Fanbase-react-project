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

  const termeRecherche = normaliser(recherche)
  const locationsVisibles = locations
    .filter((location) => normaliser(location.name).includes(termeRecherche))
    .sort((first, second) => first.name.localeCompare(second.name, 'fr'))

  return (
    <main>
      <h1 className="mt-0 mb-8 text-[clamp(2.25rem,9vw,3.75rem)] text-paper">Lieux</h1>

      <section
        aria-label="Recherche"
        className="mb-8 max-w-xl border-2 border-wood-950 bg-[var(--stage-deep)] p-4 sm:p-5"
      >
        <label htmlFor="recherche-lieu" className="etiquette">
          Rechercher un lieu
        </label>
        <input
          id="recherche-lieu"
          type="search"
          placeholder="Ex. Irontown"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
          className="champ"
        />
      </section>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : locationsVisibles.length === 0 ? (
        <p className="planche inline-block px-5 py-3 font-bold">Aucun lieu trouvé.</p>
      ) : (
        <section
          aria-label="Liste des lieux"
          className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-5 sm:gap-6"
        >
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

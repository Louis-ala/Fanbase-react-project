import { Link } from 'react-router'

type LocationCardProps = {
  id: string
  name: string
  climate: string
  terrain: string
}

function LocationCard({ id, name, climate, terrain }: LocationCardProps) {
  return (
    <article className="planche planche-lien flex flex-col">
      <div className="bandeau-lieu flex min-h-28 items-end border-b-2 border-wood-950 px-4 pt-6 pb-3">
        <h2 className="m-0 text-xl">
          <Link to={`/locations/${id}`}>{name}</Link>
        </h2>
      </div>
      {/* L'API met "TODO" quand l'information n'est pas renseignée */}
      <div className="credits px-4 pb-1 text-sm [&>*:first-child]:border-t-0">
        <p>Climat : {climate === 'TODO' ? 'Non renseigné' : climate}</p>
        <p>Terrain : {terrain === 'TODO' ? 'Non renseigné' : terrain}</p>
      </div>
    </article>
  )
}

export default LocationCard

import { Link } from 'react-router'

type LocationCardProps = {
  id: string
  name: string
  climate: string
  terrain: string
}

function LocationCard({ id, name, climate, terrain }: LocationCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/locations/${id}`}>{name}</Link>
      </h2>
      {/* L'API met "TODO" quand l'information n'est pas renseignée */}
      <p>Climat : {climate === 'TODO' ? 'Non renseigné' : climate}</p>
      <p>Terrain : {terrain === 'TODO' ? 'Non renseigné' : terrain}</p>
    </article>
  )
}

export default LocationCard

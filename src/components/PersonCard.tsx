import { Link } from 'react-router'

type PersonCardProps = {
  id: string
  name: string
  gender: string
  age: string
}

function PersonCard({ id, name, gender, age }: PersonCardProps) {
  return (
    <article className="planche planche-lien flex flex-col">
      <div className="bandeau-personnage flex min-h-28 items-end border-b-2 border-wood-950 px-4 pt-6 pb-3">
        <h2 className="m-0 text-xl">
          <Link to={`/people/${id}`}>{name}</Link>
        </h2>
      </div>
      <div className="credits px-4 pb-1 text-sm [&>*:first-child]:border-t-0">
        <p>Genre : {gender}</p>
        <p>Âge : {age || 'Non renseigné'}</p>
      </div>
    </article>
  )
}

export default PersonCard

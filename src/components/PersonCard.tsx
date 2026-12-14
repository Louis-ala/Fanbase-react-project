import { Link } from 'react-router'

type PersonCardProps = {
  id: string
  name: string
  gender: string
  age: string
}

function PersonCard({ id, name, gender, age }: PersonCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/people/${id}`}>{name}</Link>
      </h2>
      <p>Genre : {gender}</p>
      <p>Âge : {age || 'Non renseigné'}</p>
    </article>
  )
}

export default PersonCard

import { Link } from 'react-router'

type FilmCardProps = {
  id: string
  title: string
  image: string
  director: string
  releaseDate: string
  rtScore: string
}

function FilmCard({ id, title, image, director, releaseDate, rtScore }: FilmCardProps) {
  return (
    <article>
      <img src={image} alt={`Affiche de ${title}`} width="150" />
      <h2>
        <Link to={`/films/${id}`}>{title}</Link>
      </h2>
      <p>
        {releaseDate} · {director}
      </p>
      <p>Note : {rtScore}/100</p>
    </article>
  )
}

export default FilmCard

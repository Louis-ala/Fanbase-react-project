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
    <article className="planche planche-lien flex flex-col">
      <img
        src={image}
        alt={`Affiche de ${title}`}
        width="150"
        loading="lazy"
        className="aspect-[2/3] w-full border-b-2 border-wood-950 bg-paper-dim object-cover"
      />
      <div className="flex flex-1 flex-col p-4">
        <h2 className="m-0 mb-3 text-lg">
          <Link to={`/films/${id}`}>{title}</Link>
        </h2>
        <div className="credits mt-auto text-sm">
          <p>
            <span className="tabular font-bold">{releaseDate}</span> · {director}
          </p>
          <p className="tabular">Note : {rtScore}/100</p>
        </div>
      </div>
    </article>
  )
}

export default FilmCard

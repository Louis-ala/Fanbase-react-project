import { Link } from 'react-router'

function HomePage() {
  return (
    <main className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
      <div className="planche p-6 sm:p-10">
        <h1 className="m-0 text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.95] text-ink">
          FanBase Studio Ghibli
        </h1>
        <p className="mt-6 mb-0 max-w-[40ch] text-lg text-ink-soft">
          Découvrez les films, personnages et lieux des films du Studio Ghibli.
        </p>
      </div>

      {/* Trois planches empilées : les portes vers chaque rubrique */}
      <div className="flex flex-col gap-4">
        <Link to="/films" className="porte bg-kaki">
          Voir les films
        </Link>
        <Link to="/people" className="porte bg-indigo">
          Personnages
        </Link>
        <Link to="/locations" className="porte bg-moss">
          Lieux
        </Link>
      </div>
    </main>
  )
}

export default HomePage

import { Link } from 'react-router'

function HomePage() {
  return (
    <main>
      <h1>FanBase Studio Ghibli</h1>
      <p>Découvrez les films, personnages et lieux des films du Studio Ghibli.</p>
      <Link to="/films">Voir les films</Link>
    </main>
  )
}

export default HomePage

import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main>
      <h1>Page introuvable</h1>
      <p>L’adresse demandée ne correspond à aucune page.</p>
      <Link to="/">Retour à l’accueil</Link>
    </main>
  )
}

export default NotFoundPage

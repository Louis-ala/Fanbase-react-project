import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <main className="planche max-w-2xl p-6 sm:p-10">
      <h1 className="m-0 text-4xl text-kaki-deep sm:text-5xl">Page introuvable</h1>
      <p className="mt-4 text-lg">L’adresse demandée ne correspond à aucune page.</p>
      <Link to="/" className="porte mt-6 inline-flex bg-kaki text-2xl">
        Retour à l’accueil
      </Link>
    </main>
  )
}

export default NotFoundPage

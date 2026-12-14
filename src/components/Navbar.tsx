import { NavLink } from 'react-router'

// NavLink ajoute automatiquement la classe "active" et aria-current="page" sur le lien actif
function Navbar() {
  return (
    <nav aria-label="Navigation principale">
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0 sm:gap-3">
        <li>
          <NavLink to="/" end className="plaque">
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/films" className="plaque">
            Films
          </NavLink>
        </li>
        <li>
          <NavLink to="/people" className="plaque">
            Personnages
          </NavLink>
        </li>
        <li>
          <NavLink to="/locations" className="plaque">
            Lieux
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

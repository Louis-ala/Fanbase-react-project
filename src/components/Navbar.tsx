import { NavLink } from 'react-router'

// NavLink ajoute automatiquement la classe "active" et aria-current="page" sur le lien actif
function Navbar() {
  return (
    <nav aria-label="Navigation principale">
      <ul>
        <li>
          <NavLink to="/" end>
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink to="/films">Films</NavLink>
        </li>
        <li>
          <NavLink to="/people">Personnages</NavLink>
        </li>
        <li>
          <NavLink to="/locations">Lieux</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

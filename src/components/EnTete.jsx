import { Link, NavLink } from "react-router";

export default function EnTete() {
  return (
    <header className="entete">
      <div className="entete-interieur">
        <Link to="/" className="logo">
          Kin<span>Resto</span>
        </Link>
        <nav className="nav" aria-label="Navigation principale">
          <NavLink to="/" end>
            Restaurants
          </NavLink>
          <NavLink to="/reserver">Réserver une table</NavLink>
          <NavLink to="/favoris">
            Mes favoris {/* ÉTAPE 6 : afficher le nombre de favoris : <span className="compteur">…</span> */}
          </NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
        </nav>
      </div>
    </header>
  );
}

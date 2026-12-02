import { Link } from "react-router";
import { formaterPrix } from "../data/restaurants.js";
import BoutonFavori from "./BoutonFavori.jsx";

export default function CarteRestaurant({ restaurant }) {
  const { id, titre, categorie, jour, heure, lieu, prix, tags } = restaurant;
  return (
    <article className="carte">
      <span className="categorie">{categorie}</span>
      <h3>{titre}</h3>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <div className="actions">
        <BoutonFavori id={id} />
        <Link to={`/restaurant/${id}`} className="lien-detail">
          Voir le détail →
        </Link>
      </div>
    </article>
  );
}

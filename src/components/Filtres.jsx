import { categories } from "../data/restaurants.js";

// Composant prêt : il affiche les boutons de catégorie et le champ de recherche.
// Il ne sait pas où sont gardées les valeurs : il les reçoit en props.
export default function Filtres({ categorie, recherche, onChoisirCategorie, onChangerRecherche }) {
  return (
    <div className="barre-outils">
      <div className="filtres" role="group" aria-label="Filtrer par catégorie">
        {categories.map((nom) => (
          <button
            key={nom}
            type="button"
            className="filtre"
            aria-pressed={categorie === nom}
            onClick={() => onChoisirCategorie(nom)}
          >
            {nom}
          </button>
        ))}
      </div>
      <label>
        <span className="visuellement-cache">Rechercher un restaurant</span>
        <input
          className="champ"
          type="search"
          placeholder="Rechercher un restaurant…"
          value={recherche}
          onChange={(e) => onChangerRecherche(e.target.value)}
        />
      </label>
    </div>
  );
}

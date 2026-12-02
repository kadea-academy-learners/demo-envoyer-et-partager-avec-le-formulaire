import { useState } from "react";

// ÉTAPE 6 : ce bouton garde son propre état : chaque carte a « son » favori,
// et l'en-tête ne sait rien. Remplacer ce useState par useFavoris().
export default function BoutonFavori() {
  const [favori, setFavori] = useState(false);
  return (
    <button
      type="button"
      className={favori ? "bouton" : "bouton bouton-secondaire"}
      aria-pressed={favori}
      onClick={() => setFavori(!favori)}
    >
      {favori ? "♥ Favori" : "♡ Ajouter aux favoris"}
    </button>
  );
}

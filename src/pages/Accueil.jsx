import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Filtres from "../components/Filtres.jsx";
import CarteRestaurant from "../components/CarteRestaurant.jsx";
import Chargement from "../components/Chargement.jsx";
import MessageErreur from "../components/MessageErreur.jsx";
import { chargerRestaurants } from "../api.js";
import { filtrerRestaurants } from "../data/restaurants.js";

export default function Accueil() {
  const [restaurants, setRestaurants] = useState([]);
  const [statut, setStatut] = useState("chargement"); // "chargement" | "erreur" | "succes"
  const [essai, setEssai] = useState(0); // changer ce nombre relance l'effet

  useEffect(() => {
    let ignorer = false; // passe à true si le composant disparaît avant la réponse

    async function charger() {
      try {
        const donnees = await chargerRestaurants();
        if (!ignorer) {
          setRestaurants(donnees);
          setStatut("succes");
        }
      } catch {
        if (!ignorer) {
          setStatut("erreur");
        }
      }
    }

    charger();
    return () => {
      ignorer = true;
    };
  }, [essai]);

  function reessayer() {
    setStatut("chargement");
    setEssai((n) => n + 1);
  }

  const [searchParams, setSearchParams] = useSearchParams();
  // Les valeurs viennent de l'adresse : /?categorie=Grillades&q=poulet
  const categorie = searchParams.get("categorie") ?? "Tous";
  const recherche = searchParams.get("q") ?? "";

  // Copie les paramètres actuels, change une seule valeur, puis met l'adresse à jour.
  function mettreAJour(cle, valeur, options) {
    const params = new URLSearchParams(searchParams);
    if (valeur === "" || valeur === "Tous") {
      params.delete(cle);
    } else {
      params.set(cle, valeur);
    }
    setSearchParams(params, options);
  }

  const visibles = filtrerRestaurants(restaurants, categorie, recherche);

  return (
    <>
      <h1>Où manger à Kinshasa ?</h1>
      <Filtres
        categorie={categorie}
        recherche={recherche}
        onChoisirCategorie={(nom) => mettreAJour("categorie", nom)}
        onChangerRecherche={(texte) => mettreAJour("q", texte, { replace: true })}
      />
      {statut === "chargement" && <Chargement message="Chargement des restaurants…" />}
      {statut === "erreur" && (
        <MessageErreur
          message="Impossible de charger les restaurants. Vérifie que l'API est lancée (npm run api)."
          onReessayer={reessayer}
        />
      )}
      {statut === "succes" &&
        (visibles.length === 0 ? (
          <p className="vide">Aucun restaurant ne correspond à ta recherche.</p>
        ) : (
          <ul className="grille">
            {visibles.map((restaurant) => (
              <li key={restaurant.id}>
                <CarteRestaurant restaurant={restaurant} />
              </li>
            ))}
          </ul>
        ))}
    </>
  );
}

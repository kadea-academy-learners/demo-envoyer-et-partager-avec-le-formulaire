import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Chargement from "../components/Chargement.jsx";
import MessageErreur from "../components/MessageErreur.jsx";
import BoutonFavori from "../components/BoutonFavori.jsx";
import { chargerRestaurant } from "../api.js";
import { formaterPrix } from "../data/restaurants.js";

export default function DetailRestaurant() {
  const { id } = useParams(); // toujours une chaîne : "3", jamais 3
  const navigate = useNavigate();
  // Le résultat garde l'id pour lequel il a été chargé.
  const [resultat, setResultat] = useState({ id: null, statut: "chargement", restaurant: null });
  // Si l'id de l'adresse a changé, l'ancien résultat ne compte plus : on est en chargement.
  const statut = resultat.id === id ? resultat.statut : "chargement";
  const restaurant = resultat.restaurant;

  useEffect(() => {
    let ignorer = false;

    async function charger() {
      try {
        const donnees = await chargerRestaurant(id);
        if (ignorer) return;
        if (donnees === null) {
          setResultat({ id, statut: "introuvable", restaurant: null });
        } else {
          setResultat({ id, statut: "succes", restaurant: donnees });
        }
      } catch {
        if (!ignorer) setResultat({ id, statut: "erreur", restaurant: null });
      }
    }

    charger();
    return () => {
      ignorer = true; // une réponse qui arrive après un changement d'id est ignorée
    };
  }, [id]); // l'effet se relance quand l'id de l'adresse change

  if (statut === "chargement") return <Chargement message="Chargement du restaurant…" />;
  if (statut === "erreur") {
    return <MessageErreur message="Impossible de charger ce restaurant. Vérifie que l'API est lancée." />;
  }
  if (statut === "introuvable") {
    return (
      <section className="detail">
        <h1>Restaurant introuvable</h1>
        <p>Aucun restaurant ne porte le numéro « {id} ».</p>
        <Link to="/" className="bouton">
          Retour aux restaurants
        </Link>
      </section>
    );
  }

  const { titre, categorie, jour, heure, lieu, prix, description, tags = [] } = restaurant;
  return (
    <section className="detail">
      <button type="button" className="bouton bouton-secondaire" onClick={() => navigate(-1)}>
        ← Retour
      </button>
      <p className="categorie">{categorie}</p>
      <h1>{titre}</h1>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      {description && <p>{description}</p>}
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <BoutonFavori id={id} />
      <p>
        <Link to={`/?categorie=${categorie}`}>Voir tous les restaurants « {categorie} »</Link>
      </p>
    </section>
  );
}

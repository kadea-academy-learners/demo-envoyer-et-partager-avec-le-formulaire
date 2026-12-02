import { useEffect, useState } from "react";
import { chargerRestaurants } from "../api.js";

// ÉTAPE 2 : renvoyer un objet { champ: message } ; vide si tout est correct.
// Règles : nom d'au moins 2 lettres ; téléphone congolais (0 puis 8 ou 9, 10 chiffres) ;
// un restaurant choisi ; de 1 à 12 personnes ; une date à partir d'aujourd'hui.
function valider() {
  return {};
}

export default function Reserver() {
  const [restaurants, setRestaurants] = useState([]);

  // La liste des restaurants du menu déroulant (comme au J3).
  useEffect(() => {
    let ignorer = false;
    chargerRestaurants()
      .then((donnees) => {
        if (!ignorer) setRestaurants(donnees);
      })
      .catch(() => {});
    return () => {
      ignorer = true;
    };
  }, []);

  // ÉTAPE 1 : cinq états et cinq gestionnaires, comme au module 7.
  // Les remplacer par UN objet valeurs et UN gestionnaire changer qui utilise l'attribut name.
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [restaurantId, setRestaurantId] = useState("");
  const [personnes, setPersonnes] = useState("2");
  const [date, setDate] = useState("");

  function envoyer(e) {
    e.preventDefault();
    // ÉTAPE 2 : valider, ranger les erreurs dans un état, s'arrêter s'il y en a.
    valider();
    // ÉTAPE 3 : envoyer avec creerReservation, gérer l'état de l'envoi
    // (« Envoi en cours… », message d'échec), puis rediriger vers /merci?numero=<id>.
  }

  return (
    <>
      <h1>Réserver une table</h1>
      <form className="formulaire" onSubmit={envoyer} noValidate>
        <Champ nom="nom" libelle="Ton nom">
          <input id="nom" name="nom" value={nom} onChange={(e) => setNom(e.target.value)} />
        </Champ>
        <Champ nom="telephone" libelle="Téléphone">
          <input id="telephone" name="telephone" type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
        </Champ>
        <Champ nom="restaurantId" libelle="Restaurant">
          <select id="restaurantId" name="restaurantId" value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)}>
            <option value="">— Choisir —</option>
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.titre}
              </option>
            ))}
          </select>
        </Champ>
        <Champ nom="personnes" libelle="Nombre de personnes (1 à 12)">
          <input id="personnes" name="personnes" type="number" min="1" max="12" value={personnes} onChange={(e) => setPersonnes(e.target.value)} />
        </Champ>
        <Champ nom="date" libelle="Date">
          <input id="date" name="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Champ>
        <button className="bouton">Confirmer la réservation</button>
      </form>
    </>
  );
}

// Un label, le champ reçu en children, et le message d'erreur s'il y en a un.
function Champ({ nom, libelle, erreur, children }) {
  return (
    <div className="champ-groupe">
      <label htmlFor={nom}>{libelle}</label>
      {children}
      {erreur && <p className="erreur-champ">{erreur}</p>}
    </div>
  );
}

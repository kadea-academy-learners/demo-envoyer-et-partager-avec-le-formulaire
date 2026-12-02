// Toutes les communications avec l'API sont regroupées ici.
// Lancer l'API dans un second terminal avec : npm run api
export const URL_API = "http://localhost:3000";

// GET /restaurants : la liste complète.
export async function chargerRestaurants() {
  const reponse = await fetch(`${URL_API}/restaurants`);
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status}`);
  }
  return reponse.json();
}

// GET /restaurants/:id : un seul restaurant, ou null s'il n'existe pas.
export async function chargerRestaurant(id) {
  const reponse = await fetch(`${URL_API}/restaurants/${id}`);
  if (reponse.status === 404) {
    return null;
  }
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status}`);
  }
  return reponse.json();
}

// ÉTAPE 3 : POST /reservations.
// Envoie la réservation en JSON (method, headers avec Content-Type, body avec JSON.stringify),
// vérifie reponse.ok, puis renvoie la réservation enregistrée par le serveur : elle contient le nouvel id.
export async function creerReservation(reservation) {}

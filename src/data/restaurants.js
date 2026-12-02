// Les outils de Kin Resto : catégories, filtre et format du prix.

export const categories = ["Tous", "Congolais", "Grillades", "Fast-food", "Végétarien"];

// Les restaurants ne sont plus écrits ici : ils viennent de l'API (db.json, voir src/api.js).

// Renvoie les restaurants de la catégorie choisie dont le nom contient la recherche.
export function filtrerRestaurants(liste, categorie, recherche) {
  const texte = recherche.trim().toLowerCase();
  return liste.filter((restaurant) => {
    const bonneCategorie = categorie === "Tous" || restaurant.categorie === categorie;
    const bonNom = restaurant.titre.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });
}

// 15000 → "Environ 15 000 FC par personne".
export function formaterPrix(prix) {
  return `Environ ${prix.toLocaleString("fr-FR")} FC par personne`;
}

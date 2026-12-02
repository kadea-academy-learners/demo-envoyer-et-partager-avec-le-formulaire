# Déroulé de la démo du J4 (≈ 75 min)

Après chaque étape : un commit (`git commit -am "étape N : …"`).
En cas de blocage : `git checkout origin/solution -- chemin/du/fichier`.

## Partie A — Le formulaire de réservation (40 min)

### 0. Le constat (3 min)
`npm run api` et `npm run dev`, puis ouvrir « Réserver une table » : le formulaire s'affiche mais n'envoie rien, et rien n'est vérifié.

### 1. Un seul objet d'état et un seul gestionnaire (10 min) — `Reserver.jsx`
Remplacer les cinq `useState` par :
```jsx
const VIDE = { nom: "", telephone: "", restaurantId: "", personnes: "2", date: "" };
const [valeurs, setValeurs] = useState(VIDE);

function changer(e) {
  const { name, value } = e.target;
  setValeurs({ ...valeurs, [name]: value });
}
```
Puis, sur chaque champ : `value={valeurs.nom}` et `onChange={changer}`. L'attribut `name` doit être identique à la clé de l'objet.

### 2. La validation à l'envoi (12 min)
Écrire `valider(valeurs)`, qui renvoie un objet `{ champ: message }` :
```js
function valider(valeurs) {
  const erreurs = {};
  if (valeurs.nom.trim().length < 2) erreurs.nom = "Indique ton nom (au moins 2 lettres).";
  if (!/^0[89]\d{8}$/.test(valeurs.telephone.replace(/\s/g, ""))) {
    erreurs.telephone = "Numéro congolais à 10 chiffres, par exemple 0812345678.";
  }
  if (valeurs.restaurantId === "") erreurs.restaurantId = "Choisis un restaurant.";
  const personnes = Number(valeurs.personnes);
  if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
    erreurs.personnes = "Entre 1 et 12 personnes.";
  }
  const aujourdhui = new Date().toISOString().slice(0, 10);
  if (valeurs.date === "" || valeurs.date < aujourdhui) {
    erreurs.date = "Choisis une date à partir d'aujourd'hui.";
  }
  return erreurs;
}
```
Dans le composant : `const [erreurs, setErreurs] = useState({});`, puis dans `envoyer` :
```js
const trouvees = valider(valeurs);
setErreurs(trouvees);
if (Object.keys(trouvees).length > 0) return;
```
Et sur chaque `Champ` : `erreur={erreurs.nom}` (etc.). Vérifier : envoyer le formulaire vide affiche cinq messages.

### 3. L'envoi en POST (15 min) — `api.js` puis `Reserver.jsx`
```js
export async function creerReservation(reservation) {
  const reponse = await fetch(`${URL_API}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reservation),
  });
  if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
  return reponse.json();
}
```
Dans le composant : un état `envoi` (`"repos"`, `"en-cours"`, `"echec"`), le bouton désactivé avec « Envoi en cours… », un message si l'envoi échoue, et la redirection :
```js
const cree = await creerReservation({ ...valeurs, personnes: Number(valeurs.personnes) });
navigate(`/merci?numero=${cree.id}`);
```
Vérifier : la réservation apparaît sur http://localhost:3000/reservations et dans `db.json`, avec un `id` créé par le serveur.
Montrer le piège : sans `JSON.stringify`, json-server répond une erreur 500.

## Partie B — Les favoris partagés avec un contexte (35 min)

### Le problème (5 min)
Cliquer sur « Ajouter aux favoris » sur une carte, ouvrir le détail du même restaurant : le bouton a oublié. L'en-tête ne compte rien.
Chaque bouton a son propre `useState`. Faire descendre la liste en props depuis `App` traverserait `Layout`, les pages, les listes… : c'est le *prop drilling*.

### 4. Le contexte, le fournisseur et le hook (12 min) — `src/contexte/`
Trois fichiers (React exige qu'un fichier de composants n'exporte que des composants) :
```js
// FavorisContext.js
import { createContext } from "react";
export const FavorisContext = createContext(null);
```
```jsx
// FavorisProvider.jsx
const CLE = "kin-resto-favoris";
export default function FavorisProvider({ children }) {
  const [ids, setIds] = useState(() => JSON.parse(localStorage.getItem(CLE)) ?? []);
  useEffect(() => { localStorage.setItem(CLE, JSON.stringify(ids)); }, [ids]);
  function basculer(id) {
    setIds((actuels) => actuels.includes(id) ? actuels.filter((x) => x !== id) : [...actuels, id]);
  }
  return <FavorisContext value={{ ids, basculer }}>{children}</FavorisContext>;
}
```
```js
// useFavoris.js
export function useFavoris() {
  const valeur = useContext(FavorisContext);
  if (valeur === null) throw new Error("useFavoris doit être utilisé à l'intérieur de <FavorisProvider>.");
  return valeur;
}
```

### 5. Brancher le fournisseur (3 min) — `main.jsx`
```jsx
<BrowserRouter>
  <FavorisProvider>
    <App />
  </FavorisProvider>
</BrowserRouter>
```

### 6. Lire le contexte (8 min) — `BoutonFavori.jsx`, `EnTete.jsx`
Dans le bouton : `const { ids, basculer } = useFavoris(); const favori = ids.includes(id);` et `onClick={() => basculer(id)}`.
Dans l'en-tête : `const { ids } = useFavoris();` puis `<span className="compteur">{ids.length}</span>`.
Vérifier : le compteur bouge, le bouton reste coché sur la page de détail, et tout survit à un rechargement (F5).

### 7. La page Mes favoris (7 min) — `MesFavoris.jsx`
Charger les restaurants comme sur l'accueil, puis `restaurants.filter((r) => ids.includes(r.id))`, avec un message quand la liste est vide.

### Quand ne PAS utiliser de contexte
Les valeurs du formulaire ne servent qu'à `Reserver` : elles restent dans un `useState` local. Le contexte est pour une donnée lue par des composants éloignés.

## Clôture
`npm run lint` et `npm run build` sans erreur, puis `git diff origin/solution`. Annoncer la pratique du J5 : la même chose sur Kin Agenda.

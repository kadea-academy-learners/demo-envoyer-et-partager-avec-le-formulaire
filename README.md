# Kin Resto — démo du J4 : les formulaires et l'état partagé

Application de démonstration de l'atelier du J4 (Module 8). Le routage (J1) et le chargement depuis l'API (J3) sont terminés.
Il reste deux nouveautés à coder pendant la démo, repérées par les commentaires `ÉTAPE` :

1. **Le formulaire de réservation** : un seul objet d'état, un seul gestionnaire, la validation, puis l'envoi en `POST` à l'API.
2. **Les favoris partagés** : un contexte pour que le bouton « Ajouter aux favoris », le compteur de l'en-tête et la page Mes favoris partagent la même liste.

- Branche `main` : l'état de départ, à utiliser pendant la démo.
- Branche `solution` : le résultat attendu à la fin de la démo.

## Lancer le projet

```bash
node -v            # 22.22 ou plus
npm install
npm run api        # terminal 1 : l'API sur http://localhost:3000
npm run dev        # terminal 2 : l'application sur http://localhost:5173
```

Les réservations envoyées s'ajoutent dans `db.json` (http://localhost:3000/reservations).
Pour revenir à l'état de départ : arrêter l'API, `npm run api:reset`, relancer `npm run api`.

| Fichier | Étapes |
|---|---|
| `src/pages/Reserver.jsx` | 1 et 2 : un objet d'état, un gestionnaire, la validation |
| `src/api.js` | 3 : `creerReservation` en `POST` |
| `src/contexte/` | 4 : le contexte, le fournisseur et le hook `useFavoris` |
| `src/main.jsx` | 5 : entourer l'application avec le fournisseur |
| `src/components/BoutonFavori.jsx`, `EnTete.jsx` | 6 : lire les favoris depuis le contexte |
| `src/pages/MesFavoris.jsx` | 7 : la page qui liste les favoris |

Le déroulé détaillé est dans [`DEMO.md`](DEMO.md).

# pmx-laser · Appli laser LS1309

Journal des jobs, maintenance, matières (réglage retenu, photos), pièces d'usure, temps par lentille et par matière, fiche machine.
Un seul fichier `index.html`, données enregistrées dans le navigateur de chaque poste (localStorage + IndexedDB pour les photos), pas de synchro.

- `manifest.json` : id absolu `/pmx-laser/` (ne pas mettre `./`, collision avec les autres applis github.io).
- `sw.js` : réseau d'abord sans cache HTTP ; changer `VERSION` à chaque mise en ligne.
- Pastille « ← Hub » : `pmx-hub/retour.js`, visible seulement si ouvert avec `?from=hub`.

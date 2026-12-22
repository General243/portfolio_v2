# Portfolio de Bitulu Beni

Portfolio bilingue (français, anglais) : sécurité réseau, analyse cybersécurité, SOC et automatisation.

React, TypeScript, Vite, Tailwind CSS et shadcn/ui. Chaque page est générée en HTML au moment du build.

## Commandes

```sh
npm ci              # installer les dépendances
npm run dev         # serveur local sur http://localhost:8080
npm run check       # types, lint et tests
npm run build       # version de production dans dist/
npm run preview     # consulter dist/ en local
```

## Où modifier le contenu

| Élément | Fichier |
| --- | --- |
| E-mail, GitHub, LinkedIn, CV | `src/config/site.ts` |
| Statuts, dépôts, captures, justificatifs | `src/content/projects.ts` |
| Textes français | `src/content/fr.ts` |
| Textes anglais | `src/content/en.ts` |

Une valeur `null` affiche un emplacement provisoire à la place d'un lien.

**Modifier le CV :** changer les textes dans `scripts/cv.mjs`, puis lancer `node scripts/cv.mjs` (Edge ou Chrome requis).

**Ajouter une capture :** déposer l'image (WebP de préférence) dans `public/projets/<slug>/`, puis l'ajouter à `screenshots` avec ses dimensions et sa description.

## Déploiement

Vercel lit `vercel.json` et publie `dist/`. Si le domaine change, mettre à jour `url` dans `src/config/site.ts` et l'adresse du sitemap dans `public/robots.txt`.

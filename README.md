# Portfolio — Yendouname Odette Kanssouguiba

Site vitrine personnel **thème sombre**, sobre et animé, pour présenter le parcours, les compétences, les projets et un formulaire de contact.

**Stack :** **React 19**, **Vite**, **Tailwind CSS 3**, **PostCSS**, **Framer Motion**, **Lucide React**.

---

## Démarrage

```bash
npm install
npm run dev
```

| Script            | Action                          |
|-------------------|---------------------------------|
| `npm run dev`     | Serveur de développement (Vite) |
| `npm run build`   | Build de production → `dist/`   |
| `npm run preview` | Prévisualiser le build local    |
| `npm run lint`    | ESLint                          |

---

## Contenu et fichiers `public/`

Les textes, liens, projets, formation et contact sont centralisés dans **`src/content.js`**.

À conserver pour un build cohérent avec le site actuel :

| Fichier | Rôle |
|---------|------|
| `public/images/odette-portrait.jpeg` | Photo du hero |
| `public/assets/CV_Odette_Structure_Professionnelle.pdf` | CV (lien « Télécharger le CV » dans le hero) |

Les visuels des **cartes projets** utilisent des URLs de démonstration dans `content.js` ; vous pouvez les remplacer par vos propres images locales dans `public/` si besoin.

---

## Architecture du code

- **`src/App.jsx`** — structure de la page, loader, barre de progression au scroll, popup formulaire.
- **`src/components/`** — sections (hero, à propos, compétences, projets, formation, qualités, langues, contact, navigation, footer, etc.).
- **`src/index.css`** — directives Tailwind, polices, utilitaires globaux.
- **`tailwind.config.js`**, **`postcss.config.js`** — configuration Tailwind / PostCSS.

Variables d’environnement : **non requises** pour un déploiement statique classique (build Vite → hébergement sur GitHub Pages, Netlify, Vercel, etc.).

---

## Formulaire de contact

Envoi via [FormSubmit](https://formsubmit.co) : URL définie dans `content.js` (`contact.formAction`). Au premier message, suivre la procédure d’activation éventuelle sur l’email cible.

---

## Dépôt

Projet : **portfolio-odette** (compte GitHub **odettekans-cloud**), selon la configuration distante `origin` de votre clone.

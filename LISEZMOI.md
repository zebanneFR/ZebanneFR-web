# ZebanneFR – site Next.js

Projet Next.js (React) avec composants animés dans le style React Bits.

## Lancer chez toi (Node.js 18+)
    npm install
    npm run dev      -> http://localhost:3000

## Où modifier quoi
- `data/site.js` : vidéos, jeux, squad, clips, FAQ, liens
- `components/Site.jsx` : la page
- `components/reactbits.jsx` : composants animés
- `app/globals.css` : styles
- `public/images/` : images

## Vrai composant React Bits "Flux Lines"
    npm install
    npx shadcn@latest add @react-bits/FluxLines-JS-CSS

## Déploiement
Pousse sur GitHub, puis importe le dépôt dans Vercel (Next.js détecté automatiquement).

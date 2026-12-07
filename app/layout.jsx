import './globals.css'

export const metadata = {
  title: 'ZebanneFR – CS2, Minecraft & jeux entre amis',
  description: 'Chaîne YouTube et Twitch de ZebanneFR : CS2, Minecraft, Valorant, Rocket League et jeux entre amis.',
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎮</text></svg>" },
}

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#04091a' }

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=Barlow:wght@400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  )
}

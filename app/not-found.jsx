import FaultyTerminal from '@/components/FaultyTerminal'

export const metadata = { title: 'Page introuvable – ZebanneFR' }

export default function NotFound() {
  return (
    <main className="nf">
      <div className="nfbg">
        <FaultyTerminal tint="#2ea8ff" scale={1.5} timeScale={0.4} brightness={0.6} curvature={0.15} mouseReact={false} />
      </div>
      <div className="nfc">
        <h1>404</h1>
        <p>Page introuvable. Le serveur a dû crasher en plein round.</p>
        <a className="btn" href="/">Retour au lobby</a>
      </div>
    </main>
  )
}

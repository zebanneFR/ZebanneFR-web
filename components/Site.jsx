'use client'

import { useState, useEffect, useRef } from 'react'
import { FadeContent, useInView } from './reactbits'
import { HugeiconsIcon } from '@hugeicons/react'
import { FootballIcon } from '@hugeicons/core-free-icons'
import SplitText from './SplitText'
import TextType from './TextType'
import ShinyText from './ShinyText'
import CountUp from './CountUp'
import SpotlightCard from './SpotlightCard'
import Magnet from './Magnet'
import TiltedCard from './TiltedCard'
import LogoLoop from './LogoLoop'
import LaserFlow from './LaserFlow'
import LightRays from './LightRays'
import PixelTransition from './PixelTransition'
import ElectricBorder from './ElectricBorder'
import GradualBlur from './GradualBlur'
import ProfileCard from './ProfileCard'
import ClickSpark from './ClickSpark'
import FluxLines from './FluxLines'
import TargetCursor from './TargetCursor'
import DecryptedText from './DecryptedText'
import StarBorder from './StarBorder'
import { AVATAR, CH, SUB, TW, WORDS, MARQUEE, ICONS, NAV, VIDEOS, YT, FILTERS, GAMES, SQUAD, CLIPS, FAQ } from '../data/site'

// Bloc d'herbe Minecraft en vue isométrique : dessus plein, faces latérales atténuées, frange d'herbe crénelée.
const GrassBlock = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <path d="M12 2l9 5-9 5-9-5z" />
    <path d="M3 7l9 5v10l-9-5z" opacity=".45" />
    <path d="M21 7l-9 5v10l9-5z" opacity=".7" />
    <path d="M3 7l9 5v3l-2-1.1v1.5L7.5 13v-1l-2-1.1v1.4L3 10.9z" />
    <path d="M21 7l-9 5v3l2.5-1.4v1.2l2-1.1v-1.4l2-1.1v1.2L21 10.9z" />
  </svg>
)

const Icon = ({ name }) => (
  <i className="gi">
    {name === 'ball' ? <HugeiconsIcon icon={FootballIcon} size="1em" />
      : name === 'block' ? <GrassBlock />
      : name ? <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d={ICONS[name]} /></svg>
      : <svg className="dia" viewBox="0 0 24 24" width=".6em" height=".6em" fill="currentColor" aria-hidden="true"><path d="M12 2l10 10-10 10L2 12z" /></svg>}
  </i>
)

const GAME_LOGOS = MARQUEE.map(([t, ic]) => ({ title: t, node: <span className="gl"><Icon name={ic} />{t}</span> }))

const Ext = ({ href, className = 'btn', children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
)

function Goal() {
  const [ref, seen] = useInView({ threshold: 0.4 })
  return (
    <div className="goal">
      <h3>Objectif : 100 abonnés</h3>
      <div className="bar" ref={ref}><i style={{ width: seen ? '22%' : '0%' }} /></div>
      <small>22 / 100 abonnés. Chaque abonnement fait avancer la barre.</small>
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState('Toutes')
  const shown = VIDEOS.filter((v) => filter === 'Toutes' || v.g === filter)
  const [host, setHost] = useState('')
  useEffect(() => { setHost(location.hostname) }, [])
  // Lecteur intégré : <dialog> natif (Échap, focus et fond assombri gérés par le navigateur).
  const [playing, setPlaying] = useState(null)
  const dlg = useRef(null)
  const twRef = useRef(null)
  useEffect(() => { playing ? dlg.current.showModal() : dlg.current.close() }, [playing])

  return (
    <ClickSpark sparkColor="#8fe1ff" sparkCount={10} sparkRadius={22}>
      <GradualBlur target="page" position="bottom" height="4rem" strength={1.5} zIndex={15} />
      <div className="fl"><FluxLines colors={['#2ea8ff', '#8fe1ff', '#6f5cff']} turbulence={0.6} shimmer={0.6} glow={1} opacity={0.4} paused mouseStrength={0.3} mouseDampening={0.4} clickSwirl={false} /></div>
      <TargetCursor targetSelector="a, button, summary" cursorColor="#8fe1ff" />

      <nav>
        <a className="logo" href="#top"><img src={AVATAR} alt="Avatar ZebanneFR" /><span>ZEBANNE<b>FR</b></span></a>
        <div className="links">
          {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="keep" href={SUB} target="_blank" rel="noopener noreferrer">S’abonner</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="rays"><LightRays raysOrigin="top-center" raysColor="#8fe1ff" raysSpeed={0.5} lightSpread={0.7} rayLength={1.6} intensity={0.6} opacity={0.45} mouseInfluence={0.05} cursorShadow={false} clickPulse={false} /></div>
        <div className="hc">
          <img className="av" src={AVATAR} alt="Avatar de ZebanneFR" />
          <h1><SplitText text="ZEBANNEFR" tag="span" /></h1>
          <div className="sub"><TextType text={WORDS} as="span" typingSpeed={70} deletingSpeed={35} pauseDuration={1500} cursorCharacter="▌" cursorColor="#2ea8ff" cursorGlide={false} /></div>
          <p>Du CS2, du Minecraft, du Valorant, du Rocket League et des jeux entre amis. Chaque vidéo, je progresse un peu plus au montage.</p>
          <div className="note" role="note"><span className="nt"><i />En pause</span><p>Je publie rarement : ça fait plusieurs mois sans nouvelle vidéo ni projet en cours. Les lives Twitch sont aussi occasionnels.</p></div>
          <Magnet><Ext href={CH}>Voir la chaîne</Ext></Magnet>
          <Magnet><Ext href={TW} className="btn p">Mon Twitch</Ext></Magnet>
          <Magnet><a className="btn o" href="#videos">Voir les vidéos</a></Magnet>
        </div>
      </header>

      <div className="mq"><LogoLoop logos={GAME_LOGOS} speed={50} logoHeight={26} gap={56} pauseOnHover ariaLabel="Jeux de la chaîne" /></div>

      <FadeContent id="stats">
        <div className="stats">
          <SpotlightCard className="stat" spotlightColor="#2ea8ff"><b><CountUp to={22} duration={1.2} /></b><small>abonnés</small></SpotlightCard>
          <SpotlightCard className="stat" spotlightColor="#2ea8ff"><b><CountUp to={5} duration={1.2} /></b><small>vidéos</small></SpotlightCard>
          <SpotlightCard className="stat" spotlightColor="#2ea8ff"><b><CountUp to={4} duration={1.2} /></b><small>jeux joués</small></SpotlightCard>
          <SpotlightCard className="stat" spotlightColor="#2ea8ff"><b>Rare</b><small>rythme de publication</small></SpotlightCard>
          <SpotlightCard className="stat" spotlightColor="#2ea8ff"><b>FR</b><small>contenu en français</small></SpotlightCard>
        </div>
      </FadeContent>

      <FadeContent id="videos">
        <h2><DecryptedText text="Dernières vidéos" animateOn="view" sequential speed={40} /></h2>
        <p className="lead">Les parties entre amis, du plus récent au plus ancien. Clique sur une vidéo pour la regarder ici.</p>
        <div className="filters">
          {FILTERS.map((f) => <button key={f} className={'f' + (filter === f ? ' on' : '')} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="vids">
          {shown.map((v) => (
            <a key={v.id} className="vid" href={YT(v.id)} onClick={(e) => { e.preventDefault(); setPlaying(v) }}>
              <TiltedCard imageSrc={v.img} altText={v.title} containerHeight="auto" imageWidth="100%" imageHeight="auto" radius={0} rotateAmplitude={8} scaleOnHover={1.03} glare={0.3} showTooltip={false} flipOnClick={false}>
                <span className="dur">{v.dur}</span>
              </TiltedCard>
              <div className="in"><h3>{v.title}</h3><small>{v.meta}</small></div>
            </a>
          ))}
        </div>
      </FadeContent>

      <FadeContent id="jeux">
        <h2><DecryptedText text="Les jeux" animateOn="view" sequential speed={40} /></h2>
        <p className="lead">Là où ça se passe sur la chaîne.</p>
        <div className="games">
          {GAMES.map(([t, d]) => <SpotlightCard key={t} className="game" spotlightColor="#6f5cff"><h3>{t}</h3><p>{d}</p></SpotlightCard>)}
        </div>
      </FadeContent>

      <FadeContent id="squad">
        <h2><DecryptedText text="La squad" animateOn="view" sequential speed={40} /></h2>
        <p className="lead">Les potes avec qui je joue.</p>
        <div className="squad">
          {SQUAD.map((n) => (
            <PixelTransition key={n} className="sq" aspectRatio="45%" gridSize={8} pixelColor="#2ea8ff"
              firstContent={<div className="sq1">{n}</div>}
              secondContent={<div className="sq2"><b>{n[0]}</b><small>GG {n}</small></div>} />
          ))}
        </div>
      </FadeContent>

      <FadeContent id="twitch">
        <div className="laser"><LaserFlow surfaceRef={twRef} color="#9146ff" intensity={1.1} speed={0.8} dust={0.8} streaks={1} fog={0.15} mouseInteraction={false} /></div>
        <h2><DecryptedText text="Sur Twitch" animateOn="view" sequential speed={40} /></h2>
        <div className="tw" ref={twRef}>
          <div>
            <h3>zebanne_fr</h3>
            <p>Des lives occasionnels où je joue un peu de tout, sans programme fixe : CS2, Valorant, Rocket League et ce qui me passe par la tête.</p>
            <p>Je débute en live, donc chaque stream est une occasion d’apprendre.</p>
            <div className="tags">{['CS2', 'Valorant', 'Rocket League', 'Random', 'Lives rares'].map((t) => <span key={t}><ShinyText text={t} color="#cdb6ff" shineColor="#ffffff" speed={3} /></span>)}</div>
          </div>
          <Magnet><Ext href={TW} className="btn p">Ouvrir Twitch</Ext></Magnet>
        </div>
      </FadeContent>

      <FadeContent id="clips">
        <h2><DecryptedText text="Clips Twitch" animateOn="view" sequential speed={40} /></h2>
        <p className="lead">Quelques moments de mes lives. Ils datent un peu, mais ils sont toujours là.</p>
        <div className="clips">
          {host && CLIPS.map(([slug, title, meta]) => (
            <div className="clipc" key={slug}>
              <div className="clip">
                <iframe src={`https://clips.twitch.tv/embed?clip=${encodeURIComponent(slug)}&parent=${host}&autoplay=false`} allowFullScreen loading="lazy" title={'Clip : ' + title} />
              </div>
              <h3>{title}</h3><small>{meta}</small>
            </div>
          ))}
          <div className="all"><Ext href={TW + '/clips'} className="btn p">Voir tous les clips</Ext></div>
        </div>
      </FadeContent>

      <FadeContent id="apropos">
        <h2><DecryptedText text="À propos" animateOn="view" sequential speed={40} /></h2>
        <div className="two">
          <div>
            <p>Salut, moi c’est Zebanne. Sur la chaîne, tu trouves du CS2 et des jeux entre amis, avec d’autres jeux qui arrivent au fil du temps.</p>
            <p>Je débute en montage : chaque vidéo est une occasion d’apprendre et de faire mieux que la précédente. Ici on joue pour s’amuser, sans prise de tête. Je publie rarement : il peut se passer plusieurs mois entre deux vidéos, et les lives sont occasionnels.</p>
            <ElectricBorder color="#2ea8ff" borderRadius={0} speed={0.6} chaos={0.3} glow={0.4}><Goal /></ElectricBorder>
          </div>
          <ProfileCard avatarUrl={AVATAR} name="ZebanneFR" title="CS2 · Minecraft · jeux entre amis" handle="ZebanneFR" status="Lives occasionnels"
            statusColor="#9146ff" contactText="S’abonner" onContactClick={() => window.open(SUB, '_blank', 'noopener')} backdropColor="#081433" />
        </div>
      </FadeContent>

      <FadeContent id="faq">
        <h2><DecryptedText text="Questions fréquentes" animateOn="view" sequential speed={40} /></h2>
        {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </FadeContent>

      <div className="cta">
        <h2><DecryptedText text="Rejoins l’aventure" animateOn="view" sequential speed={40} /></h2>
        <p className="lead" style={{ margin: '0 auto 22px' }}>Abonne-toi sur YouTube, suis-moi sur Twitch et passe un petit coucou en commentaire.</p>
        <Magnet><StarBorder as="a" href={SUB} target="_blank" rel="noopener noreferrer" className="sb" color="#ffffff" backgroundColor="#2ea8ff" textColor="#04091a" radius={0}>S’abonner</StarBorder></Magnet>
        <Magnet><Ext href={TW} className="btn p">Suivre sur Twitch</Ext></Magnet>
        <Magnet><Ext href={CH} className="btn o">Ouvrir sur YouTube</Ext></Magnet>
      </div>

      <dialog className="player" ref={dlg} onClose={() => setPlaying(null)} onClick={(e) => e.target === dlg.current && setPlaying(null)}>
        {playing && (
          <>
            <div className="pv">
              <iframe src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`} title={playing.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
            <div className="pbar">
              <h3>{playing.title}</h3>
              <Ext href={YT(playing.id)} className="btn o">Ouvrir sur YouTube</Ext>
              <button className="btn" onClick={() => setPlaying(null)}>Fermer</button>
            </div>
          </>
        )}
      </dialog>

      <footer>© 2026 ZebanneFR · Site fan-made, pas affilié à YouTube ni à Twitch.</footer>
    </ClickSpark>
  )
}

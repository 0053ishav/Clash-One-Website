import { useEffect, useMemo, useState } from 'react'
import './App.css'

const TOWN_HALL_BASE = 'https://cdn.clashwidget.online/v2/home/townhalls'
const VILLAGER_BASE = 'https://cdn.clashwidget.online/v2/home/others/villager'

type Scene = {
  id: number
  firstLevel: number
  secondLevel?: number
  chapter: string
  title: string
  description: string
  atmosphere: 'grass' | 'sunset' | 'snow' | 'night'
  villager?: number
}

const scenes: Scene[] = [
  { id: 1, firstLevel: 1, secondLevel: 2, chapter: 'A village begins', title: 'Every legend starts somewhere.', description: 'A small clearing. A Town Hall. A world of possibilities waiting beyond the walls.', atmosphere: 'grass', villager: 1 },
  { id: 2, firstLevel: 3, secondLevel: 4, chapter: 'First foundations', title: 'Build your corner of the world.', description: 'New defenses rise, new paths open, and your village begins to find its shape.', atmosphere: 'grass' },
  { id: 3, firstLevel: 5, secondLevel: 6, chapter: 'Growing stronger', title: 'There is always room to grow.', description: 'The village gets busier. Every upgrade makes the next decision matter a little more.', atmosphere: 'sunset', villager: 2 },
  { id: 4, firstLevel: 7, secondLevel: 8, chapter: 'A bigger ambition', title: 'The horizon keeps moving.', description: 'Bolder structures. Bigger plans. A village no longer content to stand still.', atmosphere: 'sunset' },
  { id: 5, firstLevel: 9, secondLevel: 10, chapter: 'Into the unknown', title: 'Progress changes everything.', description: 'Your village takes on a new character as each generation pushes further.', atmosphere: 'snow', villager: 3 },
  { id: 6, firstLevel: 11, secondLevel: 12, chapter: 'A new age', title: 'The world gets more ambitious.', description: 'The scale grows, the details multiply, and the village becomes a statement.', atmosphere: 'snow' },
  { id: 7, firstLevel: 13, secondLevel: 14, chapter: 'Beyond the familiar', title: 'Keep raising the standard.', description: 'Every era brings a different challenge and another reason to keep building.', atmosphere: 'night', villager: 4 },
  { id: 8, firstLevel: 15, secondLevel: 16, chapter: 'The late game', title: 'A village forged over time.', description: 'A long journey lives in every wall, tower, and hard-earned upgrade.', atmosphere: 'night' },
  { id: 9, firstLevel: 17, secondLevel: 18, chapter: 'The frontier', title: 'There is still another level.', description: 'The frontier keeps shifting. Your story is still being written.', atmosphere: 'night', villager: 5 },
  { id: 10, firstLevel: 19, chapter: 'The next chapter', title: 'Your village. Your next move.', description: 'Nineteen Town Hall generations. One journey that is still yours to shape.', atmosphere: 'night' },
]

function getTownHallUrl(level: number): string {
  return `${TOWN_HALL_BASE}/${level}.png`
}

function getVillagerUrl(number: number): string {
  return `${VILLAGER_BASE}/${number}.png`
}

function App() {
  const [activeScene, setActiveScene] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [failedImages, setFailedImages] = useState<Set<number>>(() => new Set())

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const index = Number((entry.target as HTMLElement).dataset.sceneIndex)
          if (Number.isInteger(index)) setActiveScene(index)
        }
      }
    }, { rootMargin: '-35% 0px -45% 0px', threshold: 0 })
    const targets = document.querySelectorAll<HTMLElement>('[data-scene-index]')
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const currentScene = scenes[activeScene] ?? scenes[0]
  const activeVillager = useMemo(() => currentScene.villager, [currentScene])

  const markImageFailed = (level: number) => {
    setFailedImages((previous) => new Set(previous).add(level))
  }

  return (
    <div className="site-shell townhall-site">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Clash One home">
          <span className="brand-mark">C1</span><span>CLASH ONE</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          <a href="#journey" onClick={() => setMenuOpen(false)}>The journey</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">Get the app <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="world-hero atmosphere-grass">
          <div className="world-sky" aria-hidden="true" />
          <div className="world-land world-land-back" aria-hidden="true" />
          <div className="world-land world-land-front" aria-hidden="true" />
          <div className="hero-content">
            <p className="world-kicker"><span className="world-pulse" /> YOUR VILLAGE, THROUGH THE AGES</p>
            <h1>One village.<br /><em>Nineteen eras.</em></h1>
            <p className="hero-description">A journey through every Town Hall. Watch the village evolve, one generation at a time.</p>
            <a className="button button-primary" href="#journey">Explore the journey <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-townhall">
            <img src={getTownHallUrl(1)} alt="Town Hall level 1" fetchPriority="high" onError={() => markImageFailed(1)} />
            {failedImages.has(1) && <span className="asset-fallback">Town Hall 01</span>}
          </div>
          <div className="hero-caption">THE BEGINNING <span>TH 01</span></div>
        </section>

        <div className="journey-progress" aria-label={`Scene ${activeScene + 1} of ${scenes.length}`}>
          <span style={{ transform: `scaleX(${(activeScene + 1) / scenes.length})` }} />
        </div>
        <section className="journey-intro" id="journey">
          <span className="section-kicker">THE TOWN HALL CHRONICLE</span>
          <h2>It was never just<br />about the next level.</h2>
          <p>Scroll through the generations. The landscape shifts as the village grows.</p>
        </section>

        <div className="timeline">
          {scenes.map((scene, index) => (
            <section className={`timeline-scene atmosphere-${scene.atmosphere}`} key={scene.id} data-scene-index={index} id={`era-${scene.id}`}>
              <div className="scene-backdrop" aria-hidden="true">
                <div className="scene-sun" />
                <div className="scene-ridge ridge-one" />
                <div className="scene-ridge ridge-two" />
                <div className="scene-ground" />
                <div className="scene-grid" />
              </div>
              <div className="scene-copy">
                <span className="scene-chapter">{scene.chapter}</span>
                <h2>{scene.title}</h2>
                <p>{scene.description}</p>
                <span className="scene-count">ERA {String(scene.id).padStart(2, '0')} <i /> TOWN HALL {String(scene.firstLevel).padStart(2, '0')}{scene.secondLevel ? ` — ${String(scene.secondLevel).padStart(2, '0')}` : ''}</span>
              </div>
              <div className={`townhall-pair ${scene.secondLevel ? '' : 'single-townhall'}`}>
                {[scene.firstLevel, scene.secondLevel].filter((level): level is number => level !== undefined).map((level, hallIndex) => (
                  <figure className={`townhall-figure hall-${hallIndex + 1}`} key={level}>
                    <span className="townhall-shadow" />
                    <img src={getTownHallUrl(level)} alt={`Town Hall level ${level}`} loading="lazy" decoding="async" onError={() => markImageFailed(level)} />
                    {failedImages.has(level) && <span className="asset-fallback">TH {String(level).padStart(2, '0')}</span>}
                    <figcaption><span> TOWN HALL </span>{String(level).padStart(2, '0')}</figcaption>
                  </figure>
                ))}
              </div>
              {activeVillager === scene.villager && scene.villager && (
                <div className="villager-placeholder" key={scene.villager} aria-label="Villager character placeholder">
                  <div className="villager-speech">Another chapter. Another upgrade.</div>
                  <img src={getVillagerUrl(scene.villager)} alt="Villager character placeholder" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} />
                  <span>VILLAGER ASSET SLOT</span>
                </div>
              )}
              <span className="scene-edge-label">CLASH ONE <b>·</b> THE VILLAGE CHRONICLE</span>
            </section>
          ))}
        </div>

        <section className="features-section" id="features">
          <div className="features-copy">
            <span className="section-kicker">BUILT FOR THE NEXT MOVE</span>
            <h2>Enjoy the journey.<br /><em>Own the details.</em></h2>
            <p>Clash One keeps your progression in view, so planning your village feels as good as building it.</p>
            <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">Get Clash One <span aria-hidden="true">↗</span></a>
          </div>
          <div className="feature-cards">
            <article><span>01</span><h3>Track every upgrade</h3><p>Keep Home Village and Builder Base progression organized.</p></article>
            <article><span>02</span><h3>Plan your timers</h3><p>Know what is running and what finishes next.</p></article>
            <article><span>03</span><h3>Stay in control</h3><p>Make your next move with a clear view of your village.</p></article>
          </div>
        </section>

        <section className="closing-section atmosphere-night" id="about">
          <div className="closing-stars" aria-hidden="true" />
          <img src={getTownHallUrl(19)} alt="Town Hall level 19" loading="lazy" />
          <div>
            <span className="section-kicker">THE STORY CONTINUES</span>
            <h2>What will you<br /><em>build next?</em></h2>
            <a className="button button-primary" href="https://play.google.com/store/apps/details?id=com.strngelabs.clashone" target="_blank" rel="noreferrer">Get Clash One <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">C1</span><span>CLASH ONE</span></a>
        <p>Plan your village. Own your progression.</p>
        <div className="footer-links"><a href="/apps/clash-one/privacy-policy">Privacy</a><a href="/apps/clash-one/terms-of-service">Terms</a><a href="mailto:strngeapps@gmail.com">Support</a></div>
        <span className="copyright">© {new Date().getFullYear()} Strnge Labs</span>
      </footer>
    </div>
  )
}

export default App

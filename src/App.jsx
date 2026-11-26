import { useLayoutEffect } from 'react'
import './styles.css'
import * as d from './data.js'
import Shot from './art.jsx'
import { initAnimations, initExtras } from './motion.js'
import photo from './assets/sifra.jpeg'
import heroBg from './assets/hero-bg.svg'

const icons = {
  grid: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></>,
  sparkle: <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />,
  file: <path d="M7 3h7l5 5v13H7zM14 3v5h5" />,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.5 3-5.5 6-5.5s6 2 6 5.5M16 5a3 3 0 010 6M18 14.5c2 .7 3 2.3 3 5.5" /></>,
  database: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3 3 7 3s7-1.3 7-3v-6" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
}
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
)
const Points = ({ items }) => (
  <ul className="tick">{items.map(t => <li key={t}>{t}</li>)}</ul>
)
const Chips = ({ items }) => (
  <div className="chips">{items.map(c => <span className="chip" key={c}>{c}</span>)}</div>
)
const Cards = ({ items }) => (
  <ul className="cred">
    {items.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}
  </ul>
)
const nav = [['about','About'],['services','Services'],['projects','Samples'],['process','Process'],['skills','Skills'],['contact','Hire me']]
const logos = ['NB', 'CP']
// Real images: drop files named project-1 ... project-6 into src/assets/projects/
const found = import.meta.glob('./assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const realImage = n => Object.entries(found).find(([k]) => new RegExp(`/project-${n}\\.`).test(k))?.[1]

export default function App() {
  useLayoutEffect(() => { initAnimations(); initExtras() }, [])
  const p = d.profile
  const hire = p.fiverr || '#top'
  return (
    <>
      <nav><div className="wrap">
        <a className="brand" href="#top">{p.short}</a>
        <ul>{nav.map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul>
      </div></nav>

      <header className="hero" id="top">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="wrap">
          <div>
            <h1>{p.name}</h1>
            <div className="role">{p.role}</div>
            <p className="lead">{p.lead}</p>
            <div className="btns">
              <a className="btn primary" href="#services">See my services</a>
              <a className="btn ghost" href="#projects">View sample work</a>
            </div>
          </div>
          <div className="portrait">
            <div className="frame"><img src={photo} alt="Portrait of Sifra Basayar" width="640" height="850" /></div>
            <span className="badge b1"><i />Data entry</span>
            <span className="badge b2"><i />Lead generation</span>
            <span className="badge b3"><i />Double-checked work</span>
          </div>
        </div>
      </header>

      <div className="wrap statswrap"><div className="stats">
        {d.stats.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}
      </div></div>

      <section id="about"><div className="wrap about">
        <figure className="aboutpic">
          <img src={photo} alt="Sifra Basayar" loading="lazy" width="640" height="850" />
          <figcaption><span className="live" />Available for new orders</figcaption>
        </figure>
        <div>
          <div className="head"><h2>About me</h2></div>
          {d.about.map(t => <p key={t}>{t}</p>)}
          <div className="facts">
            {d.facts.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}
          </div>
        </div>
      </div></section>

      <section id="services" className="alt"><div className="wrap">
        <div className="head"><h2>Services I provide</h2><p>Everything you need to keep your data accurate and your sales pipeline full.</p></div>
        <div className="svcgrid">
          {d.services.map(([ic, t, b]) => (
            <article className="svc" key={t}><div className="ic"><Icon name={ic} /></div><h3>{t}</h3><p>{b}</p></article>
          ))}
        </div>
      </div></section>

      <section id="projects"><div className="wrap">
        <div className="head"><h2>Sample projects</h2><p>Examples of the work I deliver and how I approach it.</p></div>
        <div className="note">These are sample projects built with fictional data to show my process and quality. They are not past client work.</div>
        <div className="grid">
          {d.samples.map((x, i) => (
            <article className="p" key={x.title}>
              {realImage(i + 1)
                ? <div className="shot real"><img src={realImage(i + 1)} alt={x.title} loading="lazy" /><span className="ribbon">Sample</span></div>
                : <div className="shot"><Shot kind={x.kind} /><span className="ribbon">Sample</span></div>}
              <h3>{x.title}</h3>
              <p className="goal">{x.goal}</p>
              <Points items={x.points} />
              <div className="meta"><b>Tools:</b> {x.tools}<br /><b>Deliverable:</b> {x.deliver}</div>
            </article>
          ))}
        </div>
      </div></section>

      <section id="process" className="alt"><div className="wrap">
        <div className="head"><h2>How I work</h2><p>A simple process so you always know what happens next.</p></div>
        <div className="steps">
          {d.steps.map(([n, t, b]) => <div className="step" key={n}><b>{n}</b><h3>{t}</h3><p>{b}</p></div>)}
        </div>
      </div></section>

      <section id="skills"><div className="wrap">
        <div className="head"><h2>Technical and soft skills</h2></div>
        <div className="skills">
          {Object.entries(d.skills).map(([k, v]) => <div className="sk" key={k}><h3>{k}</h3><Chips items={v} /></div>)}
        </div>
      </div></section>

      <section id="experience" className="alt"><div className="wrap">
        <div className="head"><h2>Relevant experience</h2><p>Work that built my accuracy, process and automation skills.</p></div>
        <div className="tl">
          {d.jobs.map((j, i) => (
            <div className="job" key={j.title}>
              <div className="jobhead"><span className="logo">{logos[i]}</span><div><h3>{j.title}</h3><div className="org">{j.org}</div></div></div>
              <Points items={j.points} />
            </div>
          ))}
        </div>
      </div></section>

      <section id="credentials"><div className="wrap two">
        <div><h3>Training</h3><Cards items={d.training} /></div>
        <div><h3>Education and languages</h3><Cards items={d.education} /></div>
      </div></section>

      <section id="contact" className="contact">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="wrap">
          <h2>Ready to get your data work done right?</h2>
          <p>Message me on Fiverr with your task and I’ll reply with a clear plan and a quick sample.</p>
          <div className="btns">
            <a className="btn primary" href={hire} rel="noopener">Hire me on Fiverr</a>
            <a className="btn ghost" href="#services">Review services</a>
          </div>
        </div>
      </section>
      <footer className="end"><div className="wrap">© 2026 {p.name} · Virtual Assistant · Sri Lanka</div></footer>
    </>
  )
}

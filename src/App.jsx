import { useEffect, useState } from 'react'
import { person, about, highlights, skills, projects, jobs, education } from './content.js'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

const sections = ['about', 'skills', 'projects', 'experience', 'contact']

// The id of the section being read, or '' at the top of the page.
function useCurrentSection() {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = sections.filter((id) => document.getElementById(id).getBoundingClientRect().top <= line)
      setCurrent(atEnd ? 'contact' : passed.at(-1) ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return current
}

function Header() {
  const current = useCurrentSection()
  const mark = (href) => (href === `#${current}` ? 'location' : undefined)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" onClick={close}>
          <img src="/images/photo.webp" alt="" width="36" height="36" />
          {person.firstName}
        </a>
        <button className="menu-button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {links.map(([label, href]) => <a key={href} href={href} aria-current={mark(href)} onClick={close}>{label}</a>)}
          <a className="button small" href="#contact" aria-current={mark('#contact')} onClick={close}>Contact</a>
        </nav>
      </div>
    </header>
  )
}

const Tags = ({ items }) => <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div>
        <p className="status">Open to freelance and full-time work</p>
        <h1>I build fast, modern web apps with <em>React</em></h1>
        <p className="lead">
          I’m {person.fullName}, a full stack MERN developer with {person.experience} of experience, now also working with AI tools and cloud deployments.
        </p>
        <div className="actions">
          <a className="button" href="#projects">See my projects</a>
          <a className="button ghost" href={person.resume} {...external}>View resume</a>
        </div>
      </div>
      <div className="portrait">
        <img src="/images/photo.webp" alt={person.fullName} width="440" height="566" />
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="band" id="about">
      <div className="wrap split">
        <h2>About me</h2>
        <div>
          <div className="prose">{about.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="highlights">
            {highlights.map((h) => <div key={h.value}><dt>{h.value}</dt><dd>{h.label}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="band" id="skills">
      <div className="wrap split">
        <h2>Skills</h2>
        <div className="skills">
          {skills.map((s) => (
            <div className="skill-row" key={s.group}><h3>{s.group}</h3><Tags items={s.items} /></div>
          ))}
        </div>
      </div>
    </section>
  )
}

const List = ({ title, items }) => (
  <div>
    <h4>{title}</h4>
    <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
  </div>
)

function Projects() {
  return (
    <section className="band tinted" id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="projects">
          {projects.map((p) => (
            <article key={p.title} className="project">
              <div className="project-intro">
                <h3>{p.title}</h3>
                <p className="kind">Built at {p.company}</p>
                <p>{p.summary}</p>
                <Tags items={p.tags} />
              </div>
              <div className="project-detail">
                <List title="What the product does" items={p.features} />
                <List title="What I built" items={p.built} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="band" id="experience">
      <div className="wrap split">
        <h2>Experience</h2>
        <div>
          {jobs.map((j) => (
            <article className="job" key={j.company}>
              <h3>{j.role}</h3>
              <p className="job-meta">{j.link ? <a href={j.link} {...external}>{j.company}</a> : <span>{j.company}</span>}<span>{j.dates}</span></p>
              <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
          <article className="job">
            <h3>Education</h3>
            {education.map((e) => <p className="degree" key={e.degree}><strong>{e.degree}</strong><br />{e.school}</p>)}
          </article>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Have a project or a role in mind?</h2>
        <div className="reach">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={`tel:${person.phone.replaceAll(' ', '')}`}>{person.phone}</a>
        </div>
        <nav className="contact-links" aria-label="Contact links">
          <a href={person.whatsapp} {...external}>WhatsApp</a>
          <a href={person.linkedin} {...external}>LinkedIn</a>
          <a href={person.github} {...external}>GitHub</a>
          <a href={person.resume} {...external}>Resume</a>
        </nav>
        <p className="copyright">© {Math.max(2027, new Date().getFullYear())} {person.fullName}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main><Hero /><About /><Skills /><Projects /><Experience /></main>
      <Contact />
    </>
  )
}

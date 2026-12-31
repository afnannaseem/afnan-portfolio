import { about, profile } from '../data/content'
import portrait from '../assets/afnan.webp'
import './About.css'

// Portrait on a lit stage, with a chrome orbit passing behind and in front of it.
export default function About() {
  return (
    <section id="about" className="band solid about">
      <div className="wrap grid">
        <figure className="stage">
          <div className="halo" aria-hidden="true" />
          <svg className="orbit back" viewBox="0 0 400 140" aria-hidden="true">
            <ellipse cx="200" cy="70" rx="190" ry="52" />
          </svg>
          <img src={portrait} alt={`Portrait of ${profile.name}`} width="900" height="1348" loading="lazy" decoding="async" />
          <svg className="orbit front" viewBox="0 0 400 140" aria-hidden="true">
            <path d="M10 70 A190 52 0 0 0 390 70" />
            <circle className="sat" cx="372" cy="96" r="6" />
          </svg>
          <figcaption>
            <b>{profile.name}</b>
            <span>{profile.location}</span>
          </figcaption>
        </figure>

        <div className="copy">
          <h2 className="h2">Hi, I&apos;m <em>Afnan.</em></h2>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <dl className="stats">
            {about.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

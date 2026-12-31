import { profile } from '../data/content'
import './Hero.css'

export default function Hero() {
  const [first, last] = profile.name.split(' ')
  return (
    <section id="top" className="hero">
      <div className="meta">
        {profile.meta.map((m) => (
          <div key={m.label}>
            <b>{m.label}</b>
            <span>{m.value}</span>
          </div>
        ))}
      </div>
      <div>
        <h1>
          <span className="w"><span>{first}</span></span>{' '}
          <span className="w"><span>{last}</span></span>
        </h1>
        <div className="under">
          <p>
            {profile.role} who makes <em>{profile.tagline}</em>
          </p>
          <div className="scroll-cue"><i />Scroll to align</div>
        </div>
      </div>
    </section>
  )
}

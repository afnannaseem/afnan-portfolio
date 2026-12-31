import { profile } from '../data/content'
import './Hero.css'

// Desktop: name top-left, 3D on the right, and one bottom row of tagline, facts and scroll cue.
// Phones: facts first, then name, tagline and cue.
export default function Hero() {
  const [first, last] = profile.name.split(' ')
  return (
    <section id="top" className="hero">
      <h1>
        <span className="w"><span>{first}</span></span>{' '}
        <span className="w"><span>{last}</span></span>
      </h1>
      <p className="tag">
        {profile.role} who makes <em>{profile.tagline}</em>
      </p>
      <div className="meta">
        {profile.meta.map((m) => (
          <div key={m.label}>
            <b>{m.label}</b>
            <span>{m.value}</span>
          </div>
        ))}
      </div>
      <div className="scroll-cue"><i />Scroll to align</div>
    </section>
  )
}

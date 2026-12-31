import { useEffect, useState } from 'react'
import { contact, profile } from '../data/content'
import { scrollToHash } from '../lib/store'
import './Contact.css'

function useIslamabadTime() {
  const fmt = () => {
    try {
      return new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' })
    } catch {
      return ''
    }
  }
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Contact() {
  const time = useIslamabadTime()
  const links = [
    contact.linkedin && { href: contact.linkedin, label: 'LinkedIn' },
    contact.github && { href: contact.github, label: 'GitHub', alt: true },
    contact.email && { href: `mailto:${contact.email}`, label: contact.email, alt: true },
  ].filter(Boolean)

  return (
    <section id="contact" className="band contact">
      <div className="glow" />
      <div className="wrap inner">
        <span className="muted">Open to technical project manager and technical product roles</span>
        <div className="big">
          Let&apos;s make your<br /><em>next launch</em> boring.
        </div>
        <div className="row2">
          <p>
            The good kind of boring: on time, no surprises, everyone knew the plan. Remote from Pakistan or relocation,
            already comfortable in US Central hours.
          </p>
          <div className="links">
            {links.map((l) => (
              <a key={l.label} href={l.href} className={l.alt ? 'alt' : ''} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
            <a
              href="#work"
              className={links.length ? 'alt' : ''}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#work')
              }}
            >
              See the work
            </a>
          </div>
        </div>
        <footer>
          <span>{profile.name}, Islamabad</span>
          {time && <span>Islamabad {time}</span>}
          <span>Real-time 3D with React Three Fiber</span>
        </footer>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { contact, profile } from '../data/content'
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
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const links = [
    contact.email && { href: `mailto:${contact.email}`, label: 'Email me' },
    contact.linkedin && { href: contact.linkedin, label: 'LinkedIn', alt: true, ext: true },
    contact.github && { href: contact.github, label: 'GitHub', alt: true, ext: true },
  ].filter(Boolean)

  return (
    <section id="contact" className="band contact">
      <div className="glow" />
      <div className="wrap inner">
        <span className="muted">Open to technical project manager, technical product and technical program manager roles</span>
        <div className="big">
          Let&apos;s make your<br /><em>next launch</em> boring.
        </div>
        <div className="row2">
          <p>
            The good kind of boring: on time, no surprises, everyone knew the plan. Remote from Pakistan or relocation,
            already comfortable in US Central hours.
          </p>
          <div className="reach">
            <div className="links">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={l.alt ? 'alt' : ''}
                  {...(l.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
            {contact.email && (
              <div className="mail">
                <span>{contact.email}</span>
                <button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
              </div>
            )}
          </div>
        </div>
        <footer>
          <span>{profile.name}, Islamabad</span>
          {time && <span>Islamabad {time}</span>}
        </footer>
      </div>
    </section>
  )
}

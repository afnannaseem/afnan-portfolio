import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { store, scrollToHash } from '../lib/store'
import './Header.css'

const LINKS = [
  { href: '#top', label: 'Start', note: 'the orbit' },
  { href: '#about', label: 'About', note: 'who I am' },
  { href: '#work', label: <><em>Selected</em> work</>, note: 'four projects' },
  { href: '#approach', label: 'Approach', note: 'how I run delivery' },
  { href: '#path', label: 'Path', note: '2024 to now' },
  { href: '#contact', label: 'Contact', note: 'say hello' },
]

// Name in one corner, an "Index" button in the other. The menu opens as a full-screen sweep.
export default function Header() {
  const [open, setOpen] = useState(false)
  const openBtn = useRef()
  const closeBtn = useRef()

  useEffect(() => {
    if (open) {
      store.lenis?.stop()
      closeBtn.current?.focus()
    } else {
      store.lenis?.start()
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToHash(href)
  }

  return (
    <>
      <header className="hdr">
        <a className="mark" href="#top" onClick={(e) => go(e, '#top')}>
          <i />
          {profile.name}
        </a>
        <button ref={openBtn} className="open" aria-expanded={open} aria-controls="site-index" onClick={() => setOpen(true)}>
          Index <span><b /><b /></span>
        </button>
      </header>

      <div id="site-index" className={`idx${open ? ' on' : ''}`} role="dialog" aria-label="Site index" aria-hidden={!open}>
        <button
          ref={closeBtn}
          className="close"
          onClick={() => {
            setOpen(false)
            openBtn.current?.focus()
          }}
        >
          Close
        </button>
        <nav>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} tabIndex={open ? 0 : -1}>
              {l.label} <small>{l.note}</small>
            </a>
          ))}
        </nav>
        <aside>
          <p>{profile.role}. I make {profile.tagline.replace(/\.$/, '')}.</p>
          <span>{profile.location}. {profile.hours}.</span>
        </aside>
      </div>
    </>
  )
}

import { marquee } from '../data/content'
import './Marquee.css'

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="mq" aria-label={`Clients and partners: ${marquee.join(', ')}`}>
      <div aria-hidden="true">
        {items.map((n, i) => (
          <span key={i}>{i % 2 ? <em>{n}</em> : n}</span>
        ))}
      </div>
    </div>
  )
}

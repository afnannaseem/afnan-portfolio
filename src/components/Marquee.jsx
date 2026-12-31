import { marquee } from '../data/content'
import './Marquee.css'

// Every PNG in assets/logos, keyed by file name.
const logos = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/logos/*.png', { eager: true, import: 'default' })).map(([path, url]) => [
    path.split('/').pop().replace('.png', ''),
    url,
  ]),
)

function Item({ item }) {
  const src = item.logo && logos[item.logo]
  return (
    <span className="mq-item">
      {src ? <img src={src} alt="" style={{ height: item.h }} loading="lazy" decoding="async" /> : <b>{item.name}</b>}
    </span>
  )
}

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="mq" aria-label={`Clients and partners: ${marquee.map((m) => m.name).join(', ')}`}>
      <div className="mq-track" aria-hidden="true">
        {items.map((m, i) => <Item key={i} item={m} />)}
      </div>
    </div>
  )
}

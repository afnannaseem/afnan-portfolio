import { toolkit } from '../data/content'
import './Toolkit.css'

export default function Toolkit() {
  return (
    <section id="kit" className="band solid kit">
      <div className="wrap">
        <h2 className="h2">
          Technical enough for the <em>architecture review.</em> Organized enough to own the RAID log.
        </h2>
        <div className="kg">
          {toolkit.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

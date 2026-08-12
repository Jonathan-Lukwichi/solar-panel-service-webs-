import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

export default function System() {
  useReveal()
  const { system, ui } = useContent()
  return (
    <section className="section prod" id="system">
      <div className="container prod__grid">
        <div className="reveal">
          <p className="eyebrow">{system.eyebrow}</p>
          <h2 className="display prod__name">{system.name}</h2>
          <p className="prod__sub">{system.sub}</p>

          <ul className="prop__stats">
            {system.stats.map(([n, label]) => (
              <li key={label}><b>{n}</b><span>{label}</span></li>
            ))}
          </ul>

          <p className="prod__desc">{system.desc}</p>
          <div className="prod__price"><b>{system.price}</b></div>
          <div className="prod__actions">
            <a className="btn btn--gold" href="#quote">{ui.getQuote}</a>
            <a className="btn btn--ghost" href="#how">{ui.seeHow}</a>
          </div>
        </div>
        <div className="prod__media reveal">
          <img src={system.heroImage} alt={system.name} />
        </div>
      </div>
    </section>
  )
}

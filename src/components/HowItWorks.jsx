import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

export default function HowItWorks() {
  useReveal()
  const { how, system } = useContent()
  return (
    <section className="section craft" id="how">
      <div className="container craft__grid">
        <div className="craft__media reveal">
          <img src={system.afterImg} alt="Solar roof" />
        </div>
        <div className="reveal">
          <p className="eyebrow">{how.eyebrow}</p>
          <h2 className="display">{how.title}</h2>
          <p className="prod__desc">{how.intro}</p>
          <ul className="feat">
            {how.list.map(([k, v]) => (
              <li key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

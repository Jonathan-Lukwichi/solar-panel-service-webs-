import { useReveal } from '../lib/useReveal'
import { useContent } from '../lib/i18n'

export default function BeforeAfter() {
  useReveal()
  const { beforeAfter: ba, system } = useContent()
  return (
    <section className="section ba" id="difference">
      <div className="container">
        <div className="ba__head reveal">
          <p className="eyebrow">{ba.eyebrow}</p>
          <h2 className="display">{ba.title}</h2>
        </div>
        <div className="ba__grid">
          <figure className="ba__card reveal">
            <div className="ba__media">
              <img src={system.beforeImg} alt={ba.beforeLabel} />
              <span className="ba__badge ba__badge--before">{ba.beforeLabel}</span>
            </div>
            <figcaption>{ba.beforeText}</figcaption>
          </figure>
          <figure className="ba__card reveal">
            <div className="ba__media">
              <img src={system.afterImg} alt={ba.afterLabel} />
              <span className="ba__badge ba__badge--after">{ba.afterLabel}</span>
            </div>
            <figcaption>{ba.afterText}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

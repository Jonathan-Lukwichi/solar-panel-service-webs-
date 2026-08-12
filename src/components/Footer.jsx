import { useContent } from '../lib/i18n'

export default function Footer() {
  const { brand, ui } = useContent()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <span className="nav__mono">{brand.monogram}</span>
              <span className="nav__word">{brand.name}</span>
            </div>
            <p className="footer__tag">{brand.tagline}</p>
          </div>
          <nav className="footer__links" aria-label="Footer">
            <a href="#difference">{ui.footer.difference}</a>
            <a href="#how">{ui.footer.how}</a>
            <a href="#system">{ui.footer.system}</a>
            <a href="#quote">{ui.footer.quote}</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </nav>
        </div>
        <div className="footer__credit">
          <span className="footer__crown">♛</span>
          <span><b>Made by LWC Group Marketing</b> — Your partner in marketing design</span>
        </div>

        <div className="footer__legal">
          <span>© {2026} {brand.name}. {ui.rights}</span>
          <span>{brand.tagline}</span>
        </div>
      </div>
    </footer>
  )
}

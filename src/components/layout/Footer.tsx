import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { navigation } from '../../content/navigation';
import { site } from '../../content/site';
import NewsletterForm from '../newsletter/NewsletterForm';
export default function Footer() {
  return (
    <footer className="site-footer" itemScope itemType="https://schema.org/Organization">
      <meta itemProp="name" content={site.name} />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" aria-label="JCE Rennes — accueil">
              <img
                src="/assets/brand/logos/jci-rennes-white.svg"
                alt="JCI Rennes et sa métropole"
                width="170"
                height="120"
                loading="lazy"
              />
            </Link>
            <p>
              Des jeunes qui s’engagent.
              <br />
              Un territoire qui avance.
            </p>
            <span>Rennes & sa métropole</span>
          </div>
          <nav aria-label="Navigation du pied de page">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <Link to="/evenements">L’agenda</Link>
            <Link to="/contact">
              Contact <ArrowUpRight size={15} />
            </Link>
            <Link to="/nous-rejoindre">
              Nous rejoindre <ArrowUpRight size={15} />
            </Link>
            {site.socials.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
          <NewsletterForm />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JCE Rennes et sa métropole</span>
          <div>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/politique-confidentialite">Confidentialité</Link>
            <Link to="/plan-du-site">Plan du site</Link>
          </div>
          <span className="draft-label">V0.1 · Aperçu local</span>
        </div>
      </div>
    </footer>
  );
}

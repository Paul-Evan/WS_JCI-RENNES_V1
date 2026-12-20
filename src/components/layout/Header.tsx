import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ArrowUpRight } from 'lucide-react';
import { navigation, contactLink, joinLink } from '../../content/navigation';
import { preloadRoute } from '../../utils/preload';
import { MenuPanel } from '../navigation/MenuPanel';
export default function Header() {
  const row = useRef<HTMLDivElement>(null),
    logo = useRef<HTMLAnchorElement>(null),
    measure = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ count: 0, contact: false, join: true });
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  useLayoutEffect(() => {
    const recalculate = () => {
      if (!row.current || !logo.current || !measure.current) return;
      const widths = Array.from(measure.current.children).map(
        (x) => x.getBoundingClientRect().width,
      );
      const available =
        row.current.clientWidth - logo.current.getBoundingClientRect().width - 24 - 4;
      const candidate = (count: number, contact: boolean, join: boolean) => {
        const burger = count < 4 || !contact || !join;
        const navWidth = count
          ? widths.slice(0, count).reduce((a, b) => a + b, 0) + (count - 1) * 24
          : 0;
        const controls = (join ? widths[5] : 0) + (contact ? widths[4] : 0) + (burger ? 48 : 0);
        const n = Number(join) + Number(contact) + Number(burger);
        return navWidth + controls + Math.max(0, n - 1) * 12 + (count ? 24 : 0);
      };
      let next = { count: 0, contact: false, join: false };
      for (let count = 4; count >= 0; count--) {
        if (candidate(count, true, true) <= available) {
          next = { count, contact: true, join: true };
          break;
        }
      }
      if (!next.join && candidate(0, false, true) <= available)
        next = { count: 0, contact: false, join: true };
      setFit((old) =>
        old.count === next.count && old.contact === next.contact && old.join === next.join
          ? old
          : next,
      );
    };
    const ro = new ResizeObserver(recalculate);
    if (row.current) ro.observe(row.current);
    if (logo.current) ro.observe(logo.current);
    if (measure.current) ro.observe(measure.current);
    recalculate();
    void document.fonts.ready.then(recalculate);
    return () => ro.disconnect();
  }, []);
  const hidden = [
    ...navigation.slice(fit.count),
    ...(!fit.contact ? [contactLink] : []),
    ...(!fit.join ? [joinLink] : []),
  ];
  useEffect(() => {
    if (!hidden.length && open) {
      const frame = requestAnimationFrame(() => setOpen(false));
      return () => cancelAnimationFrame(frame);
    }
  }, [hidden.length, open]);
  return (
    <header className="site-header">
      <div className="header-inner" ref={row}>
        <Link ref={logo} className="brand" to="/" aria-label="JCE Rennes — accueil">
          <img
            src="/assets/brand/logos/jci-rennes.svg"
            alt="JCI Rennes et sa métropole"
            width="145"
            height="103"
          />
        </Link>
        <nav className="priority-nav" aria-label="Navigation principale">
          {navigation.slice(0, fit.count).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onPointerEnter={() => preloadRoute(item.to)}
              onFocus={() => preloadRoute(item.to)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          {fit.contact && (
            <NavLink to="/contact" className="button button--secondary">
              Contact
            </NavLink>
          )}
          {fit.join && (
            <NavLink to="/nous-rejoindre" className="button button--primary">
              Nous rejoindre
              <ArrowUpRight size={17} aria-hidden="true" />
            </NavLink>
          )}
          {hidden.length > 0 && (
            <button
              className="icon-button menu-toggle"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              aria-controls="priority-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={24} />
            </button>
          )}
        </div>
      </div>
      <div className="header-measure" aria-hidden="true" ref={measure}>
        {navigation.map((item) => (
          <span className="nav-measure" key={item.to}>
            {item.label}
          </span>
        ))}
        <span className="button button--secondary">Contact</span>
        <span className="button button--primary">
          Nous rejoindre
          <ArrowUpRight size={17} />
        </span>
      </div>
      <MenuPanel open={open} onClose={() => setOpen(false)}>
        <nav aria-label="Navigation complémentaire">
          {hidden.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onPointerEnter={() => preloadRoute(item.to)}
              onFocus={() => preloadRoute(item.to)}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
      </MenuPanel>
    </header>
  );
}

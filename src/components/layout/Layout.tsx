import { useEffect, useLayoutEffect, useRef, Suspense } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { routeMeta } from '../../config/routes';
import { content } from '../../content/repository';
export default function Layout() {
  const location = useLocation(),
    navigationType = useNavigationType();
  const previous = useRef(location.key),
    positions = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const key = location.key;
    const save = () => positions.current.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.key]);
  useEffect(() => {
    const path = location.pathname;
    const type = path.startsWith('/actions/')
      ? 'actions'
      : path.startsWith('/actualites/')
        ? 'articles'
        : path.startsWith('/evenements/')
          ? 'events'
          : path.startsWith('/bureau/')
            ? 'members'
            : null;
    const entity = type ? content.find(type, path.split('/').at(-1) || '') : undefined;
    const meta = entity
      ? { title: entity.title, description: entity.summary }
      : routeMeta[path] || {
          title: 'Page introuvable',
          description: 'Cette page n’existe pas ou son contenu n’a pas encore été publié.',
        };
    document.title = `${meta.title} — JCE Rennes`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', meta.description);
    let observer: MutationObserver | undefined;
    const restore = () => {
      if (location.hash) {
        let id: string;
        try {
          id = decodeURIComponent(location.hash.slice(1));
        } catch {
          return true;
        }
        const element = document.getElementById(id);
        if (!element) return false;
        element.scrollIntoView({ behavior: 'instant', block: 'start' });
        return true;
      }
      if (navigationType === 'POP') window.scrollTo(0, positions.current.get(location.key) || 0);
      else window.scrollTo(0, 0);
      return true;
    };
    const frame = requestAnimationFrame(() => {
      if (!restore()) {
        observer = new MutationObserver(() => {
          if (restore()) observer?.disconnect();
        });
        observer.observe(document.getElementById('main-content')!, {
          subtree: true,
          childList: true,
        });
      }
      if (previous.current !== location.key && !location.hash)
        document.getElementById('main-content')?.focus({ preventScroll: true });
      previous.current = location.key;
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [location, navigationType]);
  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>
      {import.meta.env.DEV && (
        <div className="preview-banner">
          V0.1 · Aperçu local <span>— contenus à valider avant publication</span>
        </div>
      )}
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="page-loader" role="status">
              Le collectif se prépare…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

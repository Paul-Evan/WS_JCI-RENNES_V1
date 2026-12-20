import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

import {
  Board,
  Actions,
  News,
  Events,
  Congress,
  Contact,
  Join,
  Legal,
  NotFound,
} from '@route-pages';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="bureau" element={<Board />} />
        <Route path="bureau/:slug" element={<Board />} />
        <Route path="actions" element={<Actions />} />
        <Route path="actions/:slug" element={<Actions />} />
        <Route path="actualites" element={<News />} />
        <Route path="actualites/:slug" element={<News />} />
        <Route path="evenements" element={<Events />} />
        <Route path="evenements/:slug" element={<Events />} />
        {[
          'rennes-2028',
          'rennes-2028/equipe',
          'rennes-2028/programme',
          'rennes-2028/informations-pratiques',
          'rennes-2028/partenaires',
        ].map((path) => (
          <Route key={path} path={path} element={<Congress />} />
        ))}
        <Route path="contact" element={<Contact />} />
        <Route path="nous-rejoindre" element={<Join />} />
        {['mentions-legales', 'politique-confidentialite', 'plan-du-site'].map((path) => (
          <Route key={path} path={path} element={<Legal />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

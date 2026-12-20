import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

// Les imports eager du build SSR garantissent des routes synchrones et complètes.
export async function render(path: string): Promise<string> {
  const html = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
  if (html.includes('<!--$!-->')) throw new Error(`Suspense non résolu au prérendu : ${path}`);
  return html;
}

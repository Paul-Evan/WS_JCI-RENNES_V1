const loaders: Record<string, () => Promise<unknown>> = {
  bureau: () => import('../pages/Board'),
  actions: () => import('../pages/Actions'),
  actualites: () => import('../pages/News'),
  evenements: () => import('../pages/Events'),
  'rennes-2028': () => import('../pages/Congress'),
  contact: () => import('../pages/Contact'),
  'nous-rejoindre': () => import('../pages/Join'),
};
const loaded = new Set<string>();
export function preloadRoute(path: string) {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (connection?.saveData || connection?.effectiveType === '2g') return;
  const key = path.split('/')[1];
  if (loaded.has(key)) return;
  const load = loaders[key];
  if (load) {
    loaded.add(key);
    void load().catch(() => loaded.delete(key));
  }
}

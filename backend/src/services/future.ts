// Contrats uniquement : aucun client distant créé et aucune collecte activée.
export interface NewsletterService {
  subscribe(email: string, consent: boolean): Promise<{ status: 'unconfigured' | 'subscribed' }>;
}
export interface EditorialAssistant {
  createDraft(
    prompt: string,
  ): Promise<{ status: 'draft'; body: string; requiresHumanApproval: true }>;
}
export interface FutureServices {
  database: 'supabase-unconfigured';
  analytics: 'posthog-disabled';
  payments: 'helloasso-widget-only';
  newsletter: 'unconfigured';
  editorialAssistant: 'unconfigured';
}
export const futureServices: FutureServices = {
  database: 'supabase-unconfigured',
  analytics: 'posthog-disabled',
  payments: 'helloasso-widget-only',
  newsletter: 'unconfigured',
  editorialAssistant: 'unconfigured',
};

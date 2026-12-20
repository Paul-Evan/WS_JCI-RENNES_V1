export interface InquiryInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  privacy: boolean;
  website: string;
  startedAt: number;
}
export async function submitInquiry(kind: 'contact' | 'join', input: InquiryInput) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(`/api/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal: controller.signal,
    });
    const data = (await response.json()) as { message?: string; code?: string };
    if (!response.ok || data.code !== 'SENT')
      throw new Error(data.message || 'Votre demande n’a pas pu être transmise.');
    return data.message || 'Message transmis.';
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError')
      throw new Error(
        'Le délai de réponse est dépassé. La transmission de votre demande n’est pas confirmée.',
        { cause: error },
      );
    if (error instanceof TypeError)
      throw new Error('Le service est inaccessible. Vérifiez que le backend local est démarré.', {
        cause: error,
      });
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
export interface NewsletterAdapter {
  subscribe(email: string): Promise<{ status: 'unconfigured' | 'subscribed' }>;
}
export const newsletterService: NewsletterAdapter = {
  subscribe: async () => ({ status: 'unconfigured' }),
};
